import asyncio, random, math
from datetime import datetime, timezone, timedelta
import pytest
from bridge import Bridge, SensorConfig, to_utc, iso

T0 = datetime(2026, 12, 8, 12, 0, tzinfo=timezone.utc)

def mk(**kw):
    cfg = SensorConfig("s1", "load", "%", 53.5, 10.0, trigger_high=80, reset_low=70, ttl_seconds=600,
                       stale_window_s=300, noise_eps=0.05, implication="x", recommended_action="y", **kw)
    clock = {"now": T0}
    return Bridge([cfg], clock=lambda: clock["now"]), clock

def feed(b, clock, series, step=10):
    evs, hooks = [], []
    async def go():
        async def hook(e): hooks.append(e)
        b.on_critical(hook)
        for i, v in enumerate(series):
            clock["now"] = T0 + timedelta(seconds=i * step)
            e = await b.process({"sensor_id": "s1", "value": v, "ts": clock["now"]})
            if e: evs.append(e)
    asyncio.run(go())
    return evs, hooks

def test_noisy_stream_hysteresis_one_transition_each():
    rnd = random.Random(7)
    # растёт до 90, потом шумит ВОКРУГ порога 80 (79..81), затем падает до 60
    series = [50 + i for i in range(40)] + [80 + rnd.uniform(-1.5, 1.5) for _ in range(60)] + [90 - i for i in range(40)]
    naive = sum((a >= 80) != (b >= 80) for a, b in zip(series, series[1:]))
    b, clock = mk()
    evs, hooks = feed(b, clock, series)
    kinds = [e["state"]["status"] for e in evs]
    assert naive > 4                                   # без гистерезиса был бы дребезг
    assert kinds == ["CRITICAL_TRANSITION", "RECOVERY"]  # с гистерезисом ровно один вход и один выход
    assert len(hooks) == 1                             # push только при критическом переходе

def test_bad_config_and_input():
    with pytest.raises(ValueError):
        SensorConfig("x", "m", "u", 0, 0, trigger_high=10, reset_low=10)
    b, _ = mk()
    with pytest.raises(ValueError):
        asyncio.run(b.ingest({"sensor_id": "s1", "value": None}))  # нет данных != 0
    with pytest.raises(KeyError):
        asyncio.run(b.ingest({"sensor_id": "nope", "value": 1}))

def test_utc_normalization():
    assert iso(to_utc("2026-12-08T13:00:00+01:00")) == "2026-12-08T12:00:00Z"
    assert iso(to_utc("2026-12-08T12:00:00")) == "2026-12-08T12:00:00Z"
    assert iso(to_utc(0)) == "1970-01-01T00:00:00Z"

def test_envelope_fields_and_ttl_expiry():
    b, clock = mk()
    evs, _ = feed(b, clock, [60, 85])
    e = evs[0]
    assert {"sensor_id", "h3_index", "timestamp_utc", "ttl_seconds", "state", "implication",
            "confidence", "recommended_action"} <= e.keys()
    assert {"status", "metric", "current_value", "delta", "unit"} <= e["state"].keys()
    h = e["h3_index"]
    clock["now"] = T0 + timedelta(seconds=30)
    assert len(b.active_anomalies(h)) == 1
    clock["now"] = T0 + timedelta(seconds=10 + 601)  # TTL вышел
    assert b.active_anomalies(h) == []

def test_zombie_excluded_and_blind_declared():
    b, clock = mk()
    feed(b, clock, [60, 85] + [85.0] * 40)  # значение замерло, ответы продолжают приходить (400 с > окна 300 с)
    st = b.sensors["s1"]
    assert b.health(st) == "ZOMBIE_STALE"
    assert b.active_anomalies(st.h3_index) == []   # зомби не участвует в решениях
    assert b.confidence(st, clock["now"]) == 0.0
    s = b.summary()
    assert s["sensor_health"]["s1"] == "ZOMBIE_STALE" and s["blind_domains"] == ["s1"]
    clock["now"] += timedelta(hours=2)
    assert b.health(st) == "BLIND"

def test_mcp_tool_and_resource():
    from bridge import build_server
    from fastmcp import Client
    b, clock = mk()
    evs, _ = feed(b, clock, [60, 85])
    clock["now"] = T0 + timedelta(seconds=15)
    async def go():
        async with Client(build_server(b)) as c:
            r = await c.call_tool("get_active_anomalies", {"h3_index": evs[0]["h3_index"]})
            res = await c.read_resource("sensor://state/summary")
            return r, res
    r, res = asyncio.run(go())
    assert "s1" in str(r) and "sensor_health" in str(res)

def test_backlog_debt_recovery_not_settled_at_once():
    b, clock = mk()
    # 80..90 держится 10 минут, потом падает ниже reset_low=70 ненадолго: порог сброса пройден, долг остался
    series = [60] + [90] * 60 + [65] * 6 + [40] * 60
    evs, _ = feed(b, clock, series)
    rec = [e for e in evs if e["state"]["status"] == "RECOVERY"][0]
    assert rec["state"]["backlog_debt"] > 0 and rec["state"]["recovery"] == "RECOVERING"
    assert "долг" in rec["implication"]
    st = b.sensors["s1"]
    assert b.recovery(st) == "SETTLED" and st.debt == 0.0      # хвост ушёл только потом

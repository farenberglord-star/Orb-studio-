import asyncio
from datetime import datetime, timezone, timedelta
from bridge import Bridge, to_utc
from orb_live import LIVE_CONFIG, parse_roads, poll

def doc(upd, mx, tunnel, ok=4, total=4):
    return {"updated": upd, "sources_ok": ok, "sources_total": total,
            "summary": {"max_delay_min": mx, "elbtunnel": [{"kind": "jam", "delay_min": tunnel}] if tunnel else []}}

def test_incomplete_sources_give_no_zero():
    assert parse_roads(doc("2026-12-08T12:00:00Z", 0, 0, ok=3)) == []       # не прочитали всё -> не «0»
    assert parse_roads({"summary": {}}) == []

def test_roads_to_transitions_and_blind():
    base = datetime(2026, 12, 8, 12, 0, tzinfo=timezone.utc)
    clock = {"now": base}
    b = Bridge(LIVE_CONFIG, clock=lambda: clock["now"])
    got = []
    async def go():
        async def hook(e): got.append(e["sensor_id"])
        b.on_critical(hook)
        for i, (mx, tun) in enumerate([(5, 0), (30, 12), (28, 11), (10, 3), (0, 0)]):
            t = base + timedelta(minutes=10 * i); clock["now"] = t
            for raw in parse_roads(doc(t.isoformat(), mx, tun)):
                await b.process(raw)
    asyncio.run(go())
    assert got == ["hh_max_jam_delay", "elbtunnel_delay"]
    kinds = [e["state"]["status"] for e in b.events]
    assert kinds.count("CRITICAL_TRANSITION") == 2 and kinds.count("RECOVERY") == 2
    # ноль неделями — не зомби; но источник замолчал на 2 часа — слепота
    clock["now"] += timedelta(minutes=20)
    assert set(b.summary()["sensor_health"].values()) == {"OK"}
    clock["now"] += timedelta(hours=2)
    assert b.summary()["blind_domains"] == ["elbtunnel_delay", "hh_max_jam_delay"]

def test_poll_survives_network_error():
    b = Bridge(LIVE_CONFIG)
    stop = asyncio.Event()
    def bad(): raise OSError("down")
    async def go():
        t = asyncio.create_task(poll(b, stop, every=0.05, fetch=bad))
        await asyncio.sleep(0.12); stop.set(); await t
    asyncio.run(go())
    assert b.summary()["blind_domains"]  # данных нет — это видно, а не «всё спокойно»

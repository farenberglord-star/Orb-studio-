"""Sensor Bridge — прототип шлюза: сырая телеметрия -> структурированный контекст для ИИ-агента.

Запуск MCP-сервера с симулятором:   python3 bridge.py
Тесты:                              python3 -m pytest test_bridge.py -q

Слои: приём (asyncio.Queue, любые источники) -> состояние и гистерезис ->
нормализация (UTC, h3, confidence) -> конверт события -> MCP (tool, resource, webhook).
Это индикатор, не решение: шлюз ничего не отправляет во внешний мир, кроме вызова хуков.
"""
from __future__ import annotations

import asyncio
import math
import random
from dataclasses import dataclass, field, asdict
from datetime import datetime, timezone, timedelta
from typing import Awaitable, Callable, Optional, Union

import h3

H3_RES = 7  # ~5 км2 на гексагон; для города достаточно

# ---------- конфигурация порогов (пример) ----------
@dataclass
class SensorConfig:
    sensor_id: str
    metric: str
    unit: str
    lat: float
    lon: float
    trigger_high: float          # вход в аномалию: значение >= trigger_high
    reset_low: float             # выход: значение <= reset_low (должен быть < trigger_high)
    ttl_seconds: int = 900       # сколько аномалия считается актуальной без обновлений
    stale_window_s: int = 1800   # столько без изменения выше шума = ZOMBIE_STALE
    noise_eps: float = 0.05      # изменение меньше этого — «не изменилось» (фон/округление)
    check_frozen: bool = True    # False для величин, у которых «ноль неделями» — норма (пробки): там слепоту ловит возраст замера
    drain_factor: float = 1.0    # сколько «долга» (ед·мин) гасит 1 ед запаса ниже reset_low за минуту; рабочее допущение
    implication: str = ""
    recommended_action: str = ""

    def __post_init__(self):
        if not self.reset_low < self.trigger_high:
            raise ValueError(f"{self.sensor_id}: reset_low must be < trigger_high (иначе нет гистерезиса)")

EXAMPLE_CONFIG = [
    SensorConfig("elbtunnel_queue", "queue_length", "m", 53.5446, 9.9419,
                 trigger_high=1500, reset_low=900, ttl_seconds=900, stale_window_s=1200, noise_eps=5,
                 implication="Затор у туннеля: соседние объезды получат поток через 15–40 мин.",
                 recommended_action="Не выбирать объезд без проверки его загрузки; перепроверить через 10 мин."),
    SensorConfig("harburg_wind", "wind_gust", "m/s", 53.46, 9.98,
                 trigger_high=20, reset_low=14, ttl_seconds=1800, stale_window_s=3600, noise_eps=0.1,
                 implication="Шквалистый ветер: ограничения на мостах и кранах возможны.",
                 recommended_action="Учесть предупреждение DWD; не планировать высотные работы."),
]

# ---------- время ----------
def to_utc(ts: Union[str, int, float, datetime]) -> datetime:
    """Любая метка времени -> aware datetime в UTC. Наивное время считаем UTC (и это надо знать)."""
    if isinstance(ts, datetime):
        dt = ts
    elif isinstance(ts, (int, float)):
        dt = datetime.fromtimestamp(ts, tz=timezone.utc)
    else:
        dt = datetime.fromisoformat(str(ts).replace("Z", "+00:00"))
    return (dt if dt.tzinfo else dt.replace(tzinfo=timezone.utc)).astimezone(timezone.utc)

def iso(dt: datetime) -> str:
    return dt.astimezone(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")

# ---------- состояние датчика ----------
@dataclass
class SensorState:
    cfg: SensorConfig
    h3_index: str
    value: Optional[float] = None
    ts: Optional[datetime] = None            # время последнего замера
    last_change_ts: Optional[datetime] = None  # когда значение в последний раз заметно менялось
    rate: float = 0.0                        # Δ/Δt, ед/с
    active: bool = False                     # внутри аномалии (память гистерезиса)
    anomaly_ts: Optional[datetime] = None
    debt: float = 0.0                        # накопленный долг очереди, ед·мин (Backlog Integrator)

@dataclass
class Event:
    sensor_id: str
    h3_index: str
    timestamp_utc: str
    ttl_seconds: int
    state: dict
    implication: str
    confidence: float
    recommended_action: str
    kind: str  # CRITICAL_TRANSITION | RECOVERY

    def to_dict(self) -> dict:
        d = asdict(self)
        d["state"]["status"] = self.kind
        return d

Hook = Callable[[dict], Awaitable[None]]

class Bridge:
    def __init__(self, configs: list[SensorConfig], clock: Callable[[], datetime] | None = None):
        self.clock = clock or (lambda: datetime.now(timezone.utc))
        self.sensors = {c.sensor_id: SensorState(c, h3.latlng_to_cell(c.lat, c.lon, H3_RES)) for c in configs}
        self.queue: asyncio.Queue = asyncio.Queue(maxsize=10_000)
        self.hooks: list[Hook] = []        # точка расширения: push агенту (webhook, очередь, чат)
        self.events: list[dict] = []       # журнал переходов (последние 500)
        self.singularities: dict = {"as_of": None, "items": []}  # LOCAL_SINGULARITY (мультимасштаб), см. multiscale.py

    # --- приём: REST/MQTT-адаптеры вызывают только это ---
    async def ingest(self, raw: dict) -> None:
        """raw: {sensor_id, value, ts?}. Неизвестный датчик или нечисловое значение отбрасываем громко."""
        if raw.get("sensor_id") not in self.sensors:
            raise KeyError(f"unknown sensor_id {raw.get('sensor_id')!r}")
        v = raw.get("value")
        if not isinstance(v, (int, float)) or isinstance(v, bool) or math.isnan(v):
            raise ValueError("value must be a number")  # «нет данных» не превращаем в 0
        await self.queue.put({**raw, "ts": raw.get("ts") or self.clock()})

    def on_critical(self, hook: Hook) -> None:
        self.hooks.append(hook)

    async def run(self, stop: asyncio.Event) -> None:
        while not stop.is_set():
            try:
                raw = await asyncio.wait_for(self.queue.get(), 0.2)
            except asyncio.TimeoutError:
                continue
            await self.process(raw)

    # --- ядро: состояние + гистерезис ---
    async def process(self, raw: dict) -> Optional[dict]:
        st = self.sensors[raw["sensor_id"]]
        cfg, now = st.cfg, to_utc(raw["ts"])
        v = float(raw["value"])
        if st.ts and now <= st.ts:
            return None  # устаревший или повторный замер: порядок времени не нарушаем
        prev, prev_ts = st.value, st.ts
        delta = 0.0 if prev is None else v - prev
        st.rate = 0.0 if prev_ts is None else delta / max((now - prev_ts).total_seconds(), 1e-9)
        if prev is None or abs(delta) > cfg.noise_eps:
            st.last_change_ts = now
        if prev is not None:  # 19. Backlog Integrator: избыток над reset_low копится, запас ниже него гасит
            dt_min = (now - prev_ts).total_seconds() / 60
            if st.active or st.debt > 0 or prev > cfg.reset_low:
                if st.active or st.debt > 0:
                    st.debt = max(0.0, st.debt + max(prev - cfg.reset_low, 0) * dt_min
                                  - max(cfg.reset_low - prev, 0) * dt_min * cfg.drain_factor)
        st.value, st.ts = v, now

        kind = None
        if not st.active and v >= cfg.trigger_high:
            st.active, st.anomaly_ts, kind = True, now, "CRITICAL_TRANSITION"
        elif st.active and v <= cfg.reset_low:
            st.active, kind = False, "RECOVERY"
        if kind is None:
            return None  # события только при реальном переходе; дребезг между порогами молчит

        ev = Event(cfg.sensor_id, st.h3_index, iso(now), cfg.ttl_seconds,
                   {"status": kind, "metric": cfg.metric, "current_value": v,
                    "delta": round(delta, 4), "rate_per_s": round(st.rate, 6), "unit": cfg.unit,
                    "backlog_debt": round(st.debt, 2), "recovery": self.recovery(st)},
                   cfg.implication if kind == "CRITICAL_TRANSITION" else ("Показатель ниже порога сброса, но накопленный долг ещё не погашен." if st.debt > 0 else "Показатель вернулся ниже порога сброса."),
                   self.confidence(st, now),
                   cfg.recommended_action if kind == "CRITICAL_TRANSITION" else ("Не возвращать полную нагрузку, пока долг не погашен." if st.debt > 0 else "Снять ограничения после повторной проверки."),
                   kind).to_dict()
        self.events = (self.events + [ev])[-500:]
        if kind == "CRITICAL_TRANSITION":
            for h in self.hooks:
                try:
                    await h(ev)
                except Exception as e:  # сбой хука не должен ронять приём
                    self.events.append({"hook_error": repr(e), "sensor_id": cfg.sensor_id})
        return ev

    # --- свежесть, зомби, видимость ---
    def confidence(self, st: SensorState, now: datetime) -> float:
        """1.0 для свежего замера, затухает с возрастом; зомби -> 0."""
        if st.ts is None or self.health(st, now) != "OK":
            return 0.0
        age = (now - st.ts).total_seconds()
        return round(math.exp(-age / max(st.cfg.ttl_seconds, 1)), 3)

    def health(self, st: SensorState, now: datetime | None = None) -> str:
        """OK / BLIND (нет замеров или замер старше stale_window) / ZOMBIE_STALE (приходит, но не меняется)."""
        now = now or self.clock()
        if st.ts is None or (now - st.ts).total_seconds() > st.cfg.stale_window_s:
            return "BLIND"
        if st.cfg.check_frozen and (now - st.last_change_ts).total_seconds() > st.cfg.stale_window_s:
            return "ZOMBIE_STALE"
        return "OK"

    def recovery(self, st: SensorState) -> str:
        """ACTIVE (внутри аномалии) / RECOVERING (порог сброса пройден, долг > 0) / SETTLED."""
        if st.active:
            return "ACTIVE"
        return "RECOVERING" if st.debt > 0.01 else "SETTLED"

    # --- запросы агента ---
    def active_anomalies(self, h3_index: str) -> list[dict]:
        now, out = self.clock(), []
        for st in self.sensors.values():
            if not st.active or st.h3_index != h3_index:
                continue
            if (now - st.ts).total_seconds() > st.cfg.ttl_seconds:
                continue  # аномалия истекла по TTL: молчание не значит «всё ещё плохо»
            if self.health(st, now) != "OK":
                continue  # зомби и слепые датчики не участвуют в решениях
            out.append({"sensor_id": st.cfg.sensor_id, "h3_index": st.h3_index, "metric": st.cfg.metric,
                        "current_value": st.value, "unit": st.cfg.unit, "since_utc": iso(st.anomaly_ts),
                        "expires_utc": iso(st.ts + timedelta(seconds=st.cfg.ttl_seconds)),
                        "confidence": self.confidence(st, now), "implication": st.cfg.implication})
        return out

    def summary(self) -> dict:
        """Sensor Health Header + активные триггеры. Агент читает это первым."""
        now = self.clock()
        health = {sid: self.health(st, now) for sid, st in self.sensors.items()}
        active = [a for h in {s.h3_index for s in self.sensors.values()} for a in self.active_anomalies(h)]
        recovering = [{"sensor_id": s.cfg.sensor_id, "backlog_debt": round(s.debt, 2), "unit": s.cfg.unit + "·мин",
                       "advice": "Показатель уже ниже порога, но хвост не рассосался: не возвращать полную нагрузку."}
                      for s in self.sensors.values() if self.recovery(s) == "RECOVERING" and health[s.cfg.sensor_id] == "OK"]
        sg = self.singularities
        fresh = bool(sg["as_of"]) and (now - sg["as_of"]).total_seconds() <= 1800
        return {"as_of_utc": iso(now), "sensor_health": health,
                "recovering": recovering, "local_singularities": sg["items"] if fresh else [],
                "blind_domains": sorted(s for s, h in health.items() if h != "OK"),
                "rule": "Выводы по датчикам не в статусе OK запрещены; нет данных не значит нормально.",
                "active_anomalies": active}

# ---------- источники ----------
async def simulated_source(bridge: Bridge, stop: asyncio.Event, period: float = 0.5, seed: int = 1) -> None:
    """Симулятор потока: синус + шум; один датчик замораживается (проверка зомби)."""
    rnd, t = random.Random(seed), 0
    while not stop.is_set():
        t += 1
        for sid, st in bridge.sensors.items():
            c = st.cfg
            mid, amp = (c.trigger_high + c.reset_low) / 2, (c.trigger_high - c.reset_low)
            frozen = sid == "harburg_wind" and t > 40
            v = st.value if frozen and st.value is not None else mid + amp * math.sin(t / 15) + rnd.gauss(0, amp * 0.05)
            await bridge.ingest({"sensor_id": sid, "value": v})
        await asyncio.sleep(period)

# MQTT/REST: достаточно вызвать `await bridge.ingest({...})` из любого адаптера
# (aiomqtt on_message, FastAPI POST /ingest). Шлюз от протокола не зависит.

# ---------- MCP ----------
def build_server(bridge: Bridge):
    from fastmcp import FastMCP
    mcp = FastMCP("sensor-bridge")

    @mcp.tool
    def get_active_anomalies(h3_index: str) -> list[dict]:
        """Актуальные (не истёкшие по TTL, не зомби) аномалии в гексагоне h3."""
        return bridge.active_anomalies(h3_index)

    @mcp.resource("sensor://state/summary")
    def state_summary() -> dict:
        """Манифест видимости датчиков и компактная сводка активных триггеров."""
        return bridge.summary()

    return mcp

if __name__ == "__main__":
    async def push(ev: dict):  # пример хука: здесь был бы POST агенту
        print("PUSH", ev["sensor_id"], ev["state"]["current_value"], ev["confidence"])

    async def main():
        b, stop = Bridge(EXAMPLE_CONFIG), asyncio.Event()
        b.on_critical(push)
        asyncio.create_task(b.run(stop))
        asyncio.create_task(simulated_source(b, stop))
        await build_server(b).run_async()  # stdio

    asyncio.run(main())

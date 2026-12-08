"""Живой источник для Sensor Bridge: наш /api/v1/roads (Autobahn GmbH, Гамбург, обновление ~10 мин).

Что берём: самая длинная задержка в пробках по всему Гамбургу и задержка у Эльбтуннеля (А7).
Правило «нет данных ≠ 0»: если источники трасс прочитаны не все (sources_ok < sources_total),
нулевую задержку не засылаем, а пропускаем замер; тогда датчик со временем станет BLIND.

Запуск (локально, нужен доступ в сеть):  python3 orb_live.py          — опрос раз в 5 минут, печать переходов
                                          python3 orb_live.py --once  — один опрос и сводка
"""
from __future__ import annotations
import asyncio, json, sys, urllib.request
from datetime import timezone
from bridge import Bridge, SensorConfig, to_utc, iso
from multiscale import find_singularities

BASE = "https://orbstudio.org"

LIVE_CONFIG = [
    SensorConfig("hh_max_jam_delay", "max_jam_delay", "min", 53.5511, 9.9937,
                 trigger_high=25, reset_low=12, ttl_seconds=1800, stale_window_s=1800, check_frozen=False,
                 implication="Тяжёлая пробка в районе Гамбурга: объезды получат поток через 15–40 мин.",
                 recommended_action="Не выбирать объезд, не проверив его загрузку; перепроверить через 10 мин."),
    SensorConfig("elbtunnel_delay", "elbtunnel_jam_delay", "min", 53.5435, 9.8870,
                 trigger_high=10, reset_low=4, ttl_seconds=1800, stale_window_s=1800, check_frozen=False,
                 implication="Задержка у Эльбтуннеля (А7): южный въезд в Гамбург и объезды через центр под нагрузкой.",
                 recommended_action="Свериться с картой перед выездом; не обещать время прибытия по старым данным."),
]

def parse_roads(doc: dict) -> list[dict]:
    """Ответ /api/v1/roads -> замеры для шлюза. Пустой список, если картина неполная."""
    s = doc.get("summary") or {}
    if doc.get("sources_ok") is None or doc.get("sources_ok") != doc.get("sources_total"):
        return []  # часть трасс не прочитана: «нет пробок» утверждать нельзя
    ts = doc.get("updated")
    if not ts or "max_delay_min" not in s:
        return []
    tunnel = max([(i.get("delay_min") or 0) for i in s.get("elbtunnel") or [] if i.get("kind") == "jam"] or [0])
    return [{"sensor_id": "hh_max_jam_delay", "value": float(s["max_delay_min"]), "ts": ts},
            {"sensor_id": "elbtunnel_delay", "value": float(tunnel), "ts": ts}]

def parse_singularities(doc: dict) -> list[dict]:
    complete = doc.get("sources_ok") is not None and doc.get("sources_ok") == doc.get("sources_total")
    return find_singularities([i for i in doc.get("jams") or [] if not i.get("future")], complete)

def fetch_roads(base: str = BASE) -> dict:
    with urllib.request.urlopen(urllib.request.Request(base + "/api/v1/roads", headers={"User-Agent": "sensor-bridge/0.1"}), timeout=20) as r:
        return json.load(r)

async def poll(bridge: Bridge, stop: asyncio.Event, every: float = 300, fetch=fetch_roads) -> None:
    while not stop.is_set():
        try:
            doc = await asyncio.to_thread(fetch)
            for raw in parse_roads(doc):
                await bridge.ingest(raw)
            if parse_roads(doc):  # только полная картина
                bridge.singularities = {"as_of": to_utc(doc["updated"]), "items": parse_singularities(doc)}
        except Exception as e:  # сеть упала — молчим, датчик сам станет BLIND по возрасту замера
            print("poll error:", repr(e), file=sys.stderr)
        try:
            await asyncio.wait_for(stop.wait(), every)
        except asyncio.TimeoutError:
            pass

async def main(once: bool) -> None:
    b, stop = Bridge(LIVE_CONFIG), asyncio.Event()
    async def push(ev): print("PUSH", ev["sensor_id"], ev["state"]["current_value"], ev["state"]["unit"], "conf", ev["confidence"])
    b.on_critical(push)
    asyncio.create_task(b.run(stop))
    if once:
        doc = await asyncio.to_thread(fetch_roads)
        for raw in parse_roads(doc):
            await b.process(raw)
        if parse_roads(doc):
            b.singularities = {"as_of": to_utc(doc["updated"]), "items": parse_singularities(doc)}
        print(json.dumps(b.summary(), ensure_ascii=False, indent=1)); return
    await poll(b, stop)

if __name__ == "__main__":
    asyncio.run(main("--once" in sys.argv))

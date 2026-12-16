import test from "node:test";
import assert from "node:assert/strict";
import { summarize, urls, cetToUtc, cetStamp, STATIONS } from "../src/lombardy-air.js";

const now = Date.parse("2026-12-16T18:06:00Z");
const h = (id, data, valore, stato = "VA") => ({ idsensore: id, data, valore: String(valore), stato, idoperatore: "1" });
const no2 = [
  h("5504", "2026-12-16T16:00:00.000", 62.9), h("5504", "2026-12-16T15:00:00.000", 76.5), h("5504", "2026-12-16T14:00:00.000", -9999, "NA"),
  h("5586", "2026-12-16T16:00:00.000", 73.3), h("5586", "2026-12-16T15:00:00.000", 210),
  h("30163", "2026-12-16T16:00:00.000", 50.4),
];
const pm = [h("20429", "2026-12-15T00:00:00.000", 85), h("20429", "2026-12-14T00:00:00.000", 46), h("6931", "2026-12-15T00:00:00.000", 41),
  h("20529", "2026-12-15T00:00:00.000", 55), h("9961", "2026-12-15T00:00:00.000", 55)];

test("lombardy: CET timestamps convert to UTC and back", () => {
  assert.equal(new Date(cetToUtc("2026-12-16T16:00:00.000")).toISOString(), "2026-12-16T15:00:00.000Z");
  assert.equal(cetStamp(Date.parse("2026-12-16T15:00:00Z")), "2026-12-16T16:00:00");
  assert.equal(cetToUtc("garbage"), null);
});

test("lombardy: summary per station, invalid rows dropped and counted, EU limits", () => {
  const r = summarize(no2, pm, [], now);
  assert.equal(r.ok, true);
  assert.equal(r.latest_measurement_at, "2026-12-16T15:00:00Z");
  assert.equal(r.lag_hours, 3.1);
  const mi = r.stations.find((s) => s.city === "Milano");
  assert.equal(mi.no2_hourly.latest.value, 62.9);
  assert.equal(mi.no2_hourly.window_24h.valid, 2); assert.equal(mi.no2_hourly.window_24h.invalid, 1);
  assert.equal(mi.no2_hourly.window_24h.mean, 69.7);
  assert.equal(mi.pm10_daily.latest.day, "2026-12-15"); assert.equal(mi.pm10_daily.window_14d.days_above_eu_daily_limit, 1);
  assert.equal(mi.pm25_daily.window_14d.days_above_eu_daily_limit, undefined); // у PM2.5 нет суточной нормы ЕС
  assert.equal(r.stations.find((s) => s.city === "Bergamo").no2_hourly.window_24h.hours_above_eu_1h_limit, 1);
  const bs = r.stations.find((s) => s.city === "Brescia");
  assert.equal(bs.pm25_daily.status, "no_signal"); assert.equal(bs.pm25_daily.latest, null); // нет строк — не ноль
});

test("lombardy: no answer is not ok; registry fills names and coordinates", () => {
  assert.equal(summarize(null, null, null, now).ok, false);
  assert.equal(summarize([], [], [], now).ok, false);
  const r = summarize(no2, pm, [{ idsensore: "5504", nomestazione: "Milano v.Marche", lat: "45.496", lng: "9.190" }], now);
  const mi = r.stations[0]; assert.equal(mi.station, "Milano v.Marche"); assert.equal(mi.lat, 45.496);
  assert.equal(r.stations[1].lat, null);
});

test("lombardy: urls ask only our sensors and a bounded window", () => {
  const u = urls(now);
  for (const s of STATIONS) { assert.ok(decodeURIComponent(u.no2).includes("'" + s.no2 + "'")); assert.ok(decodeURIComponent(u.pm).includes("'" + s.pm10 + "'")); }
  assert.match(decodeURIComponent(u.no2.replace(/\+/g, " ")), /data >= '2026-12-15T13:06:00'/);
  assert.ok(u.registry.includes("ib47-atvt"));
});

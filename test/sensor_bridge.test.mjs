import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { latLngToCell, cellToParent } from "h3-js";
import { ingest, emptyState, activeAnomalies, bridgeSummary, readingsFrom, toUtc } from "../src/sensor-bridge.js";
const T0 = Date.UTC(2026, 11, 8, 12);
function rnd(seed) { return () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }; }
test("noisy surge: one CRITICAL and one RECOVERY despite chatter around the trigger", () => {
  const st = emptyState(), r = rnd(7), ev = []; let flips = 0, prev = null;
  for (let i = 0; i < 200; i++) {
    const v = 60 + 130 * Math.sin(Math.PI * i / 199) + (r() - 0.5) * 30, now = T0 + i * 360e3;
    if (prev != null && (prev >= 150) !== (v >= 150)) flips++; prev = v;
    const e = ingest(st, { sensor_id: "elbe-st-pauli", value: v, timestamp: new Date(now).toISOString() }, now); if (e) ev.push(e);
  }
  assert.ok(flips > 2); assert.deepEqual(ev.map((e) => e.event), ["CRITICAL_TRANSITION", "RECOVERY"]);
  assert.ok(ev[0].timestamp_utc.endsWith("Z")); for (const k of ["sensor_id", "h3_index", "ttl_seconds", "state", "implication", "confidence", "recommended_action"]) assert.ok(k in ev[0]);
});
test("low direction (Kaub), out of order, TTL, h3 parent", () => {
  const st = emptyState();
  assert.equal(ingest(st, { sensor_id: "rhine-kaub", value: 79, timestamp: T0 }, T0), null);           // dwell 2
  assert.equal(ingest(st, { sensor_id: "rhine-kaub", value: 78, timestamp: T0 + 60e3 }, T0 + 60e3).event, "CRITICAL_TRANSITION");
  assert.equal(ingest(st, { sensor_id: "rhine-kaub", value: 120, timestamp: T0 + 30e3 }, T0 + 60e3), null); assert.equal(st.stats.ignored_out_of_order, 1);
  const cell = latLngToCell(50.0853, 7.765, 8);
  assert.equal(activeAnomalies(st, cellToParent(cell, 4), T0 + 120e3).length, 1);
  assert.equal(activeAnomalies(st, latLngToCell(53.55, 9.99, 8), T0 + 120e3).length, 0);
  assert.equal(activeAnomalies(st, null, T0 + 7 * 3600e3).length, 0);
  assert.equal(bridgeSummary(emptyState()).active_triggers, 0);
  assert.equal(toUtc("2026-12-08T13:00:00+01:00").getTime(), T0); assert.equal(toUtc("2026-12-08T12:00:00").getTime(), T0);
});
test("readings from our sensors", () => {
  const rd = readingsFrom({ hydro: { stations: [{ station: "st_pauli", ok: true, water_level_cm: 900, measured_at: "2026-12-08T12:00:00+01:00", high_water_vs_mean: { mean_high_water_cm: 712 } }] },
    rhine: { stations: [{ station: "kaub", ok: true, water_level_cm: 140, measured_at: "2026-12-08T12:00:00+01:00" }] }, roads: { updated: "2026-12-08T11:00:00Z", summary: { elbtunnel: [{ delay_min: 35 }] } } });
  assert.deepEqual(rd.map((x) => [x.sensor_id, x.value]), [["elbe-st-pauli", 188], ["rhine-kaub", 140], ["a7-elbtunnel", 35]]);
});
test("sensor bridge wired", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  for (const s of ['name: "get_active_anomalies"', 'name === "get_active_anomalies"', 'p === "/api/v1/sensor-bridge"', '"sensor://state/summary"', "sensorBridgeTick(env)"]) assert.ok(w.includes(s), s);
});

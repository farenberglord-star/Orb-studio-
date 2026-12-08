import { test } from "node:test";
import assert from "node:assert/strict";
import { emptyState, ingestAll, neighborsFrom, checkDrift, bridgeSummary } from "../src/sensor-bridge.js";
const T0 = Date.parse("2026-12-08T00:00:00Z"), M = 60e3;
const station = (name, v, ts) => ({ shortname: name, timeseries: [{ shortname: "W", currentMeasurement: { value: v, timestamp: new Date(ts).toISOString() } }] });
function run(n, offsetFrom = Infinity, off = 0) {
  const st = emptyState(), ev = [];
  for (let i = 0; i < n; i++) {
    const ts = T0 + i * 6 * M, tide = 150 * Math.sin(i / 20);
    ev.push(...ingestAll(st, { sensor_id: "elbe-st-pauli", value: tide + (i >= offsetFrom ? off : 0), timestamp: new Date(ts).toISOString() }, ts + 20e3));
    const nb = neighborsFrom([station("SEEMANNSHÖFT", 500 + tide + 3 * Math.sin(i), ts), station("SCHULAU", 480 + tide, ts), station("KAUB", 80, ts)]);
    ev.push(...checkDrift(st, nb, ts + 20e3));
  }
  return { st, ev };
}
test("neighborsFrom picks configured gauges by name", () => {
  const nb = neighborsFrom([station("SEEMANNSHÖFT", 1, T0), station("BINGEN", 2, T0), station("ST. GOAR", 3, T0), station("DRESDEN", 4, T0)]);
  assert.deepEqual(nb["elbe-st-pauli"].map((x) => x.name), ["SEEMANNSHÖFT"]);
  assert.deepEqual(nb["rhine-kaub"].map((x) => x.name), ["BINGEN", "ST. GOAR"]);
});
test("no drift when gauges agree; trigger is corroborated after warmup", () => {
  const { st, ev } = run(60);
  assert.ok(!ev.some((e) => e.event === "CALIBRATION_DRIFT"));
  const s = bridgeSummary(st, T0 + 60 * 6 * M).sensors[0];
  assert.equal(s.health, "OK"); assert.equal(s.cross_check.corroborated, true);
});
test("sudden offset on our gauge raises CALIBRATION_DRIFT and lowers confidence", () => {
  const { st, ev } = run(70, 50, 60);
  const e = ev.find((x) => x.event === "CALIBRATION_DRIFT");
  assert.ok(e); assert.equal(e.recommended_action, "RECHECK_CROSS_MODALITY"); assert.ok(e.implication.includes("SEEMANNSHÖFT"));
  const s = bridgeSummary(st, T0 + 70 * 6 * M).sensors[0];
  assert.equal(s.health, "CALIBRATION_DRIFT"); assert.equal(s.cross_check.corroborated, false);
});
test("drift does not fire during warmup", () => {
  const { ev } = run(25, 5, 80);
  assert.ok(!ev.some((e) => e.event === "CALIBRATION_DRIFT"));
});

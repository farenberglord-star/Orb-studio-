import { test } from "node:test";
import assert from "node:assert/strict";
import { emptyState, ingestAll, neighborsFrom, checkDrift, bridgeSummary } from "../src/sensor-bridge.js";
const T0 = Date.parse("2026-12-08T00:00:00Z"), M = 60e3;
const station = (name, v, ts) => ({ shortname: name, timeseries: [{ shortname: "W", currentMeasurement: { value: v, timestamp: new Date(ts).toISOString() } }] });
function run(n, offsetFrom = Infinity, off = 0, id = "rhine-kaub") {
  const st = emptyState(), ev = [];
  for (let i = 0; i < n; i++) {
    const ts = T0 + i * 6 * M, lvl = id === "rhine-kaub" ? 150 + 20 * Math.sin(i / 40) : 150 * Math.sin((2 * Math.PI * i * 6) / 745);
    const lag = id === "rhine-kaub" ? lvl : 150 * Math.sin((2 * Math.PI * (i * 6 - 30)) / 745);   // сосед: прилив на 30 мин позже
    ev.push(...ingestAll(st, { sensor_id: id, value: Math.round(lvl + (i >= offsetFrom ? off : 0)), timestamp: new Date(ts).toISOString() }, ts + 20e3));
    const names = id === "rhine-kaub" ? ["BINGEN", "SANKT GOAR"] : ["SEEMANNSHÖFT", "SCHULAU"];
    ev.push(...checkDrift(st, neighborsFrom([station(names[0], 300 + lag + 2 * Math.sin(i), ts), station(names[1], 280 + lag, ts)]), ts + 20e3));
  }
  return { st, ev };
}
test("neighborsFrom picks configured gauges by name", () => {
  const nb = neighborsFrom([station("SEEMANNSHÖFT", 1, T0), station("BINGEN", 2, T0), station("ST. GOAR", 3, T0), station("DRESDEN", 4, T0)]);
  assert.deepEqual(nb["elbe-st-pauli"].map((x) => x.name), ["SEEMANNSHÖFT"]);
  assert.deepEqual(nb["rhine-kaub"].map((x) => x.name), ["BINGEN", "ST. GOAR"]);
});
test("no drift when gauges agree; trigger is corroborated after warmup", () => {
  const { st, ev } = run(90);
  assert.ok(!ev.some((e) => e.event === "CALIBRATION_DRIFT"));
  const s = bridgeSummary(st, T0 + 90 * 6 * M).sensors[0];
  assert.equal(s.health, "OK"); assert.equal(s.cross_check.corroborated, true);
});
test("sudden offset on our gauge raises CALIBRATION_DRIFT and lowers confidence", () => {
  const { st, ev } = run(110, 70, 40);
  const e = ev.find((x) => x.event === "CALIBRATION_DRIFT");
  assert.ok(e); assert.equal(e.recommended_action, "RECHECK_CROSS_MODALITY"); assert.ok(e.implication.includes("BINGEN"));
  const s = bridgeSummary(st, T0 + 110 * 6 * M).sensors[0];
  assert.equal(s.health, "CALIBRATION_DRIFT"); assert.equal(s.cross_check.corroborated, false);
});
test("drift does not fire during warmup", () => {
  const { ev } = run(25, 5, 80);
  assert.ok(!ev.some((e) => e.event === "CALIBRATION_DRIFT"));
});
test("tide arriving 30 min later at the neighbour is not drift", () => {
  const { st, ev } = run(400, Infinity, 0, "elbe-st-pauli");
  assert.ok(!ev.some((e) => e.event === "CALIBRATION_DRIFT"));
  assert.equal(bridgeSummary(st, T0 + 400 * 6 * M).sensors[0].cross_check.corroborated, true);
});
test("a lasting 40 cm offset on a tidal gauge is caught", () => {
  const { ev } = run(500, 300, 40, "elbe-st-pauli");
  assert.ok(ev.some((e) => e.event === "CALIBRATION_DRIFT"));
});

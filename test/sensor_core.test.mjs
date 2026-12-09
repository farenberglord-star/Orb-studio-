import { test } from "node:test";
import assert from "node:assert/strict";
import { emptyState, ingestAll, checkSilence, tremorRatio, bridgeSummary, activeAnomalies } from "../src/sensor-bridge.js";
const T0 = Date.parse("2026-12-08T00:00:00Z"), M = 60e3;
const feed = (st, id, vals, step = 6) => { const ev = []; vals.forEach((v, i) => ev.push(...ingestAll(st, { sensor_id: id, value: v, timestamp: new Date(T0 + i * step * M).toISOString() }, T0 + i * step * M + 30e3))); return ev; };

test("ZOMBIE_STALE: frozen tide gauge is flagged and suppressed", () => {
  const st = emptyState(); const ev = feed(st, "elbe-st-pauli", Array(15).fill(40));
  assert.ok(ev.some((e) => e.event === "ZOMBIE_STALE" && e.recommended_action === "SUPPRESS_SENSOR" && e.envelope_version === "2.0"));
  assert.equal(st.sensors["elbe-st-pauli"].health, "ZOMBIE_STALE");
});
test("Tunnel delay (noise:false) is never zombie", () => {
  const st = emptyState(); const ev = feed(st, "a7-elbtunnel", Array(30).fill(0));
  assert.ok(!ev.some((e) => e.event === "ZOMBIE_STALE"));
});
test("SILENCE_ANOMALY after 3x usual gap, once", () => {
  const st = emptyState(); feed(st, "elbe-cuxhaven", [10, 12, 14, 16, 18]);
  const last = T0 + 4 * 6 * M;
  assert.equal(checkSilence(st, last + 10 * M).length, 0);
  const e = checkSilence(st, last + 40 * M); assert.equal(e[0].event, "SILENCE_ANOMALY"); assert.ok(e[0].implication.includes("no data"));
  assert.equal(checkSilence(st, last + 50 * M).length, 0);
  assert.ok(activeAnomalies(st, null, last + 50 * M).some((a) => a.signal_type === "SILENCE_ANOMALY"));
});
test("PRE_FAILURE_TREMOR on growing jitter inside thresholds", () => {
  const smooth = Array.from({ length: 22 }, (_, i) => 150 + 10 * Math.sin(i / 4));
  const shaky = Array.from({ length: 10 }, (_, i) => 150 + 10 * Math.sin((22 + i) / 4) + (i % 2 ? 9 : -9));
  const tr = tremorRatio([...smooth, ...shaky], 8, 4); assert.ok(tr.ratio > 2);
  const st = emptyState(); const ev = feed(st, "rhine-kaub", [...smooth, ...shaky]);
  assert.ok(ev.some((e) => e.event === "PRE_FAILURE_TREMOR" && e.physics_constraint.cooldown_seconds > 0));
  assert.equal(st.sensors["rhine-kaub"].status, "NORMAL");
});
test("Tide alone (sharp low-water turn) is not tremor", () => {
  const tide = (i) => { const ph = ((i * 6) % 745) / 745; return Math.round(ph < 0.6 ? -350 * Math.sin(Math.PI * ph / 0.6) : 120 * Math.sin(Math.PI * (ph - 0.6) / 0.4)); };
  const st = emptyState(); const ev = feed(st, "elbe-st-pauli", Array.from({ length: 300 }, (_, i) => tide(i)));
  assert.ok(!ev.some((e) => e.event === "PRE_FAILURE_TREMOR"));
});
test("LATE_OUT_OF_ORDER flagged, not triggering", () => {
  const st = emptyState(); feed(st, "rhine-kaub", [120, 121, 122]);
  const ev = ingestAll(st, { sensor_id: "rhine-kaub", value: 10, timestamp: new Date(T0).toISOString().replace("00:00:00", "00:00:01") }, T0 + 60 * M);
  assert.equal(ev.length, 0); // same-ish time within allowed lateness
  const ev2 = ingestAll(st, { sensor_id: "rhine-kaub", value: 10, timestamp: new Date(T0 - 60 * M).toISOString() }, T0 + 60 * M);
  assert.equal(ev2[0].event, "LATE_OUT_OF_ORDER"); assert.equal(st.sensors["rhine-kaub"].status, "NORMAL");
});
test("clock skew lowers confidence; summary v2", () => {
  const st = emptyState(); const ts = T0;
  ingestAll(st, { sensor_id: "rhine-kaub", value: 120, timestamp: new Date(ts).toISOString() }, ts + 2 * 3600e3);
  const s = bridgeSummary(st, ts + 2 * 3600e3); assert.equal(s.envelope_version, "2.0");
  const k = s.sensors[0]; assert.equal(k.clock_skew_s, 7200); assert.ok(k.confidence < 0.6);
});

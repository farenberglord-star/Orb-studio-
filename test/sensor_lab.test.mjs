import { test } from "node:test";
import assert from "node:assert/strict";
import { parseSpec, evaluate, LAB_PRESETS } from "../src/sensor-lab.js";
const T0 = Date.parse("2026-12-01T00:00:00Z"), H = 36e5;
const ser = (vals, step = 0.5) => vals.map((v, i) => ({ t: T0 + i * step * H, v }));
test("spec validation", () => {
  assert.ok(parseSpec({ source: "x", block: "above" }).error);
  assert.ok(parseSpec({ source: "radar:crypto", block: "above" }).error);
  assert.ok(parseSpec({ source: "radar:crypto", block: "above", trigger: 60, reset: 70 }).error);
  for (const p of LAB_PRESETS) assert.ok(!parseSpec(p).error, p.id);
});
test("below with hysteresis and dwell", () => {
  const r = evaluate(ser([120, 100, 89, 88, 87, 95, 99, 101, 102, 103], 0.25), parseSpec({ source: "gauge:rhine-kaub", block: "below", trigger: 90, reset: 100, dwell: 2 }));
  assert.deepEqual(r.backtest.events.map((e) => e.event), ["ON", "OFF"]); assert.equal(r.now.active, false);
});
test("jump must hold", () => {
  const r = evaluate(ser([50, 50, 50, 50, 50, 65, 50, 50, 64, 65, 66, 66, 67]), parseSpec({ source: "radar:crypto", block: "jump", size: 10, hold_h: 1.5 }));
  assert.equal(r.backtest.times_fired, 1); assert.equal(r.backtest.events[0].event, "JUMP_UP");
});
test("frozen and verdict", () => {
  const r = evaluate(ser([...Array(10).fill(0).map((_, i) => 40 + i), ...Array(60).fill(49)]), parseSpec({ source: "radar:economy", block: "frozen", hours: 6 }));
  assert.equal(r.now.active, true); assert.ok(r.verdict_ru.includes("горит"));
});
test("tremor fires on growing jitter", () => {
  const calm = Array.from({ length: 40 }, (_, i) => 50 + (i % 2)), wild = Array.from({ length: 8 }, (_, i) => 50 + (i % 2 ? 12 : -12));
  const r = evaluate(ser([...calm, ...wild]), parseSpec({ source: "radar:crypto", block: "tremor", factor: 3, window: 6 }));
  assert.ok(r.backtest.events.some((e) => e.event.startsWith("TREMOR")));
});
test("silence", () => {
  const pts = ser([1, 2, 3, 4, 5]); pts.push({ t: pts[4].t + 5 * H, v: 6 });
  const r = evaluate(pts, parseSpec({ source: "radar:geo", block: "silence" }), pts[5].t + 60e3);
  assert.equal(r.backtest.times_fired, 1);
});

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
import { LAB_BLOCKS, LAB_SOURCES } from "../src/sensor-lab.js";
import { CRYSTAL_BRIDGES } from "../src/crystal_bridges.js";
test("every lab bridge exists in the Crystal Library", () => {
  const ids = new Set(CRYSTAL_BRIDGES.map((b) => b.id));
  for (const b of Object.values(LAB_BLOCKS)) for (const x of b.bridges) assert.ok(ids.has(x), x);
  for (const s of Object.values(LAB_SOURCES)) for (const x of s.bridges || []) assert.ok(ids.has(x), x);
});
test("rhythm: quiet weekend is usual, quiet Tuesday is not", () => {
  const pts = []; const start = Date.parse("2026-11-02T00:00:00Z"); // Monday
  for (let i = 0; i < 4 * 7 * 4; i++) { const t = start + i * 6 * H, dow = new Date(t).getUTCDay(); pts.push({ t, v: dow === 0 || dow === 6 ? 2 : 10 + (i % 3) }); }
  pts.push({ t: pts[pts.length - 1].t + 6 * H, v: 10 });   // usual Monday
  const usual = evaluate(pts, parseSpec({ source: "news:economy", block: "rhythm", k: 2, side: "low" }));
  assert.equal(usual.now.active, false);
  const odd = [...pts.slice(0, -1), { t: pts[pts.length - 1].t, v: 1 }];
  assert.equal(evaluate(odd, parseSpec({ source: "news:economy", block: "rhythm", k: 2, side: "low" })).now.active, true);
});
test("two blocks combine with AND", () => {
  const sp = parseSpec({ source: "outlets:geo", block: "above", trigger: 50, reset: 40, dwell: 1, block2: "frozen", "2.hours": 1 });
  assert.equal(sp.and.block, "frozen");
  const r = evaluate(ser([30, 60, 70, 80, 60, 60, 60, 60]), sp);
  assert.deepEqual(r.backtest.events.map((e) => e.event), ["BOTH_ON"]);
  assert.ok(r.bridges.includes("outlet_concentration") && r.bridges.includes("quiet_or_broken"));
  assert.ok(parseSpec({ source: "radar:geo", block: "above", trigger: 1, block2: "nope" }).error);
});

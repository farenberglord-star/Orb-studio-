import { test } from "node:test";
import assert from "node:assert/strict";
import { groupShift, hampelReport, HP_FRAGILE } from "../src/hampel.js";
const F = { war: { w: 40 } };
const mk = (src, w, hits = []) => ({ source: src, weight: w, hits });
test("group removal finds the outlets that carry the index", () => {
  const scored = [mk("A", 95, ["war"]), mk("B", 92, ["war"]), mk("A", 90, ["war"]), mk("C", 40), mk("D", 38), mk("E", 35), mk("F", 33), mk("G", 30), mk("H", 30), mk("I", 28), mk("J", 25), mk("K", 22), mk("L", 20), mk("M", 18)];
  const g = groupShift(scored, F);
  assert.equal(g.k, 2); assert.deepEqual(new Set(g.down.outlets), new Set(["a", "b"])); assert.ok(g.down.shift < 0); assert.ok(g.range[0] <= g.base && g.range[1] >= g.base);
  const r = hampelReport([{ id: "geo", lvl: g.base, hampel: g }]);
  assert.equal(r.radars[0].fragile, Math.abs(g.down.shift) >= HP_FRAGILE || Math.abs(g.up.shift) >= HP_FRAGILE);
});
test("evenly spread index barely moves", () => {
  const scored = Array.from({ length: 24 }, (_, i) => mk("S" + (i % 12), 50));
  const g = groupShift(scored, F); assert.ok(Math.abs(g.down.shift) <= 1 && Math.abs(g.up.shift) <= 1);
  assert.equal(hampelReport([]).verdict, "collecting");
});
import { byzantine } from "../src/hampel.js";
test("Byzantine bound n >= 3f+1", () => { assert.equal(byzantine(3), 0); assert.equal(byzantine(4), 1); assert.equal(byzantine(8), 2); assert.equal(byzantine(10), 3); assert.equal(byzantine(0), 0); });

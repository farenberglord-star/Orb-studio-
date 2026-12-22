import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { autocorr, myrdalSeries, myrdalReport } from "../src/myrdal.js";

const T0 = 490000; let seed = 5; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; };
const diffs = (a) => new Map(a.map((v, i) => [T0 + i, v]));
test("positive autocorrelation = spiral, negative beyond rounding = bounce, noise = random steps", () => {
  const n = 500; let p = 0; const mom = Array.from({ length: n }, () => (p = 0.7 * p + rnd() * 4));
  assert.equal(myrdalSeries(diffs(mom)).pattern, "spiral");
  let q = 0; const back = Array.from({ length: n }, () => { const e = rnd() * 4, v = e - 0.7 * q; q = e; return v; });
  assert.equal(myrdalSeries(diffs(back)).pattern, "bounce");
  assert.equal(myrdalSeries(diffs(Array.from({ length: n }, () => rnd() * 6))).pattern, "random_steps");
});
test("rounding alone is not a bounce: a smooth drift read as whole numbers", () => {
  const lv = Array.from({ length: 501 }, (_, i) => Math.round(50 + 0.15 * i + 0.4 * Math.sin(i / 7))); const d = lv.slice(1).map((v, i) => v - lv[i]);
  assert.notEqual(myrdalSeries(diffs(d)).pattern, "bounce");
});
test("too few hours or a flat radar: collecting; autocorr with gaps is honest", () => {
  assert.equal(myrdalSeries(diffs([1, 2, 3])).pattern, "collecting"); assert.equal(myrdalSeries(diffs(Array(300).fill(0))).pattern, "collecting"); assert.equal(myrdalReport([]).verdict, "collecting");
  assert.equal(autocorr(new Map([[1, 1], [5, 2]]), 1), null);
});
test("wiring", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /p === "\/api\/v1\/myrdal"/); assert.match(w, /name: "get_myrdal"/); assert.match(w, /tool: "get_myrdal"/);
  assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), /get_myrdal/); assert.match(readFileSync(new URL("../public/.well-known/agent.json", import.meta.url), "utf8"), /api\/v1\/myrdal/);
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parfitSeries, parfitReport } from "../src/parfit.js";

const DAY = 864e5, T0 = Date.UTC(2026, 10, 1);
// n суток, 48 получасовых замеров; step(i,d) — изменение за получас
function mk(days, stepFn, start = 50) {
  const rows = []; let v = start;
  for (let d = 0; d < days; d++) for (let i = 0; i < 48; i++) { rows.push({ ts: T0 + d * DAY + i * 18e5, c: v }); v += stepFn(i, d); }
  return rows;
}
test("a day made of small steps is counted as small-step, a day with one big step is not", () => {
  const drift = parfitSeries(mk(8, () => 0.5), "c");   // 47 шагов по 0,5 = 23,5 пункта за сутки, ни одного шага ≥ 10
  assert.equal(drift.pattern, "adds_up"); assert.equal(drift.small_step_days_share, 1); assert.ok(drift.net_from_small_steps_share >= 0.9, JSON.stringify(drift));
  const jumps = parfitSeries(mk(8, (i) => (i === 20 ? 14 : (i === 21 ? -14 : 0)) + (i === 22 ? 14 : 0)), "c"); // один крупный шаг в сутки, итог ≥ 10
  assert.equal(jumps.small_step_days, 0); assert.equal(jumps.pattern, "jumps");
});
test("not enough moving days -> collecting, never a verdict from nothing", () => {
  assert.equal(parfitSeries(mk(8, () => 0), "c").pattern, "collecting");
  assert.equal(parfitSeries([], "c").pattern, "collecting");
  assert.equal(parfitReport([]).verdict, "collecting");
});
test("gaps in the data and null levels are skipped, not turned into steps or zeros", () => {
  const rows = mk(8, () => 0.5).filter((r, i) => i % 3 !== 0);   // дырявый ряд: шагов меньше порога суток
  assert.equal(parfitSeries(rows, "c").days_read, 0);
  const nul = mk(8, () => 0.5).map((r) => ({ ...r, c: null })); assert.equal(parfitSeries(nul, "c").pattern, "collecting");
});
test("report has the rule, honest limits and the wiring is in place", () => {
  const r = parfitReport(mk(8, () => 0.5)); assert.equal(r.verdict, "mostly_adds_up"); assert.match(r.rule, /nothing moved/); assert.match(r.caveat, /flicker/);
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /p === "\/api\/v1\/parfit"/); assert.match(w, /name: "get_parfit"/); assert.match(w, /tool: "get_parfit"/);
  assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), /get_parfit/);
  assert.match(readFileSync(new URL("../public/.well-known/agent.json", import.meta.url), "utf8"), /api\/v1\/parfit/);
});

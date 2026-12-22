import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dagumSeries, dagumReport } from "../src/dagum.js";

const DAY = 864e5, T0 = Date.UTC(2026, 10, 2); // понедельник
// n суток; level(i, d) — значение в полу-часе i суток d
const mk = (n, f) => { const rows = []; for (let d = 0; d < n; d++) for (let i = 0; i < 48; i++) rows.push({ ts: T0 + d * DAY + i * 18e5, c: f(i, d) }); return rows; };
const now = (n) => T0 + n * DAY - 18e5;

test("a clean daily wave is found as rhythm, and the current value inside it is not unusual", () => {
  const rows = mk(20, (i) => 50 + 10 * Math.sin((2 * Math.PI * i) / 48) + (i * 7919) % 3 * 0.1);
  const s = dagumSeries(rows, "c", now(20)); assert.equal(s.pattern, "rhythm_dominates"); assert.ok(s.rhythm_share > 0.9, JSON.stringify(s)); assert.ok(s.daily_swing_points > 15);
  assert.equal(s.now.unusual_after_adjustment, false);
});
test("a level that is high only because of the usual hour is explained by the rhythm; a real jump is not", () => {
  const wave = (i) => 50 + 10 * Math.sin((2 * Math.PI * i) / 48);
  const calm = dagumSeries(mk(20, wave), "c", now(20)); assert.ok(Math.abs(calm.now.adjusted_vs_usual) < 1, JSON.stringify(calm.now));
  const jump = mk(20, (i, d) => wave(i) + (d === 19 && i === 47 ? 25 : 0)); const j = dagumSeries(jump, "c", now(20));
  assert.equal(j.now.unusual_after_adjustment, true); assert.ok(j.now.adjusted_vs_usual > 20);
});
test("noise without rhythm, too little history, null levels", () => {
  let x = 7; const noise = mk(20, () => { x = (x * 16807) % 2147483647; return 50 + (x % 1000) / 100; });
  assert.notEqual(dagumSeries(noise, "c", now(20)).pattern, "rhythm_dominates");
  assert.equal(dagumSeries(mk(5, () => 50), "c").pattern, "collecting"); assert.equal(dagumSeries([], "c").pattern, "collecting");
  assert.equal(dagumSeries(mk(20, () => null), "c").pattern, "collecting"); assert.equal(dagumReport([]).verdict, "collecting");
});
test("stale last reading gives no 'now'", () => {
  const s = dagumSeries(mk(20, (i) => 50 + (i % 6)), "c", now(20) + 10 * 3600e3); assert.equal(s.now, null);
});
test("report has rule and honest limits; wiring in place", () => {
  const r = dagumReport(mk(20, (i) => 50 + 10 * Math.sin((2 * Math.PI * i) / 48)), now(20)); assert.equal(r.verdict, "mostly_rhythm"); assert.match(r.rule, /clock, not the world/); assert.match(r.caveat, /not X-11-ARIMA/);
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /p === "\/api\/v1\/dagum"/); assert.match(w, /name: "get_dagum"/); assert.match(w, /tool: "get_dagum"/);
  assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), /get_dagum/); assert.match(readFileSync(new URL("../public/.well-known/agent.json", import.meta.url), "utf8"), /api\/v1\/dagum/);
});

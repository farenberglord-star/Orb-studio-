import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { hourlyDiffs, hourlyReturns, grangerTest, grangerSeries, grangerReport } from "../src/granger.js";

const H = 36e5, T0 = Math.floor(Date.UTC(2026, 10, 20) / H);
let seed = 12345; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; };
const map = (arr) => new Map(arr.map((v, i) => [T0 + i, v]));
test("when x leads y by one hour, the test finds x helps predict y and not the other way", () => {
  const n = 400, x = Array.from({ length: n }, () => rnd()), y = x.map((_, i) => (i ? 0.9 * x[i - 1] : 0) + 0.2 * rnd());
  const s = grangerSeries(map(x), map(y)); assert.equal(s.pattern, "radar_leads", JSON.stringify(s)); assert.equal(s.best_lag_h, 1); assert.ok(s.best_r > 0.8);
  assert.ok(grangerTest(y, x).p > 0.01);
});
test("independent noise: no lead; too few hours: collecting; the crypto radar is never counted", () => {
  const n = 400, a = Array.from({ length: n }, () => rnd()), b = Array.from({ length: n }, () => rnd());
  assert.equal(grangerSeries(map(a), map(b)).pattern, "no_lead"); assert.equal(grangerSeries(map(a.slice(0, 50)), map(b.slice(0, 50))).pattern, "collecting");
  const rows = [], candles = []; let px = 100;
  for (let i = 0; i < 400; i++) { const ts = (T0 + i) * H; const k = 50 + (i ? 0 : 0); rows.push({ ts, c: 50 + i % 3, g: 50, k: 50 + 20 * (a[i] > 0 ? 1 : 0), b: 50, p: 50, e: 50, n: 50, j: 50, w: 50 }); px *= Math.exp(0.01 * b[i]); candles.push([ts / 1000, px, px, px, px]); }
  const r = grangerReport(rows, candles, T0 * H + 400 * H); const c = r.radars.find((s) => s.id === "crypto"); assert.equal(c.includes_price_by_design, true);
  assert.ok(!r.radars_leading_price.includes("crypto")); assert.match(r.rule, /not a cause/); assert.match(r.caveat, /Not financial advice/);
});
test("hourly helpers skip gaps and null levels", () => {
  const rows = [{ ts: T0 * H, c: 50 }, { ts: (T0 + 1) * H + 5, c: 53 }, { ts: (T0 + 3) * H, c: 60 }, { ts: (T0 + 4) * H, c: null }];
  const d = hourlyDiffs(rows, "c"); assert.equal(d.get(T0 + 1), 3); assert.equal(d.has(T0 + 3), false); assert.equal(d.size, 1);
  assert.equal(hourlyReturns([[0, 1, 1, 1, 0]]).size, 0);
});
test("wiring", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /p === "\/api\/v1\/granger"/); assert.match(w, /name: "get_granger"/); assert.match(w, /tool: "get_granger"/);
  assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), /get_granger/); assert.match(readFileSync(new URL("../public/.well-known/agent.json", import.meta.url), "utf8"), /api\/v1\/granger/);
});

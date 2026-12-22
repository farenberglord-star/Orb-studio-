import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { leontiefReport } from "../src/leontief.js";
const H = 36e5, T0 = Math.floor(Date.UTC(2026, 10, 1) / H);
let seed = 7; const rnd = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296) - 0.5;
// радар a — случайные шаги; радар b повторяет шаг a часом позже (+ малый шум); c — независимый
const build = (n) => { let a = 50, b = 50, c = 50, pa = 0; const rows = []; for (let i = 0; i < n; i++) { const da = rnd() * 6; a += da; b += pa * 0.9 + rnd() * 0.6; c += rnd() * 6; pa = da; rows.push({ ts: (T0 + i) * H + 600, g: 50, k: 50 + (i % 2), b: a, p: b, e: c, n: 50, j: 50, w: 50 }); } return rows; };
test("a follower is found, an independent radar is not, still radars are left out", () => {
  const r = leontiefReport(build(500));
  assert.ok(r.links.some((l) => l.from === "budget" && l.to === "politics"), JSON.stringify(r.links));
  assert.ok(!r.links.some((l) => l.from === "economy" || l.to === "economy"));
  assert.ok(r.radars_left_out.includes("geo")); assert.equal(r.verdict, "spill_over_found");
});
test("too little history: collecting, never an invented link", () => {
  const r = leontiefReport(build(40)); assert.equal(r.verdict, "collecting"); assert.equal(r.links.length, 0);
  assert.equal(leontiefReport([]).verdict, "collecting");
});
test("honest limits and wiring", () => {
  const r = leontiefReport(build(500)); assert.match(r.caveat, /Common causes/); assert.match(r.rule, /not a cause/);
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /p === "\/api\/v1\/leontief"/); assert.match(w, /name: "get_leontief"/); assert.match(w, /tool: "get_leontief"/);
  assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), /get_leontief/); assert.match(readFileSync(new URL("../public/.well-known/agent.json", import.meta.url), "utf8"), /api\/v1\/leontief/);
});

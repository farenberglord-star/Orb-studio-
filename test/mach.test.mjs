import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { jacobi, corrMatrix, machReport } from "../src/mach.js";

const H = 36e5, T0 = Math.floor(Date.UTC(2026, 10, 20) / H);
let seed = 99; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; };
const mk = (n, f) => { const rows = []; const lv = Array(8).fill(50); for (let i = 0; i < n; i++) { const d = f(i); lv.forEach((_, j) => (lv[j] += d[j])); rows.push({ ts: (T0 + i) * H, g: lv[0], k: lv[1], b: lv[2], p: lv[3], e: lv[4], n: lv[5], j: lv[6], w: lv[7] }); } return rows; };
test("jacobi finds the eigenvalues of a known matrix", () => {
  const e = jacobi([[2, 1], [1, 2]]); assert.ok(Math.abs(e[0].value - 3) < 1e-9 && Math.abs(e[1].value - 1) < 1e-9);
});
test("eight radars driven by one common factor: one number; independent radars: many", () => {
  const common = mk(400, () => { const c = rnd(); return Array.from({ length: 8 }, () => 4 * c + 0.5 * rnd()); });
  const a = machReport(common); assert.equal(a.verdict, "one_number"); assert.ok(a.first_component_share > 0.85, JSON.stringify(a.component_shares));
  const indep = mk(400, () => Array.from({ length: 8 }, () => rnd()));
  const b = machReport(indep); assert.equal(b.verdict, "many_numbers"); assert.ok(b.components_for_80pct >= 5); assert.ok(b.effective_dimensions > 5);
});
test("too little history or a flat radar: collecting, not a made-up number", () => {
  assert.equal(machReport([]).verdict, "collecting"); assert.equal(machReport(mk(60, () => Array.from({ length: 8 }, () => rnd()))).verdict, "collecting");
  const flat = mk(400, () => [0, ...Array.from({ length: 7 }, () => rnd())]); const r = machReport(flat); assert.equal(r.verdict, "collecting"); assert.equal(r.first_component_share, undefined);
  assert.equal(corrMatrix([[1, 1, 1], [1, 2, 3]]), null);
});
test("wiring", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /p === "\/api\/v1\/mach"/); assert.match(w, /name: "get_mach"/); assert.match(w, /tool: "get_mach"/);
  assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), /get_mach/); assert.match(readFileSync(new URL("../public/.well-known/agent.json", import.meta.url), "utf8"), /api\/v1\/mach/);
});

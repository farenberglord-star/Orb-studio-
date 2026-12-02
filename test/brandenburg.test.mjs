import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { brandenburgReport, findJumps } from "../src/brandenburg.js";
const now = Date.UTC(2026, 11, 2, 12), S = 18e5, D = 864e5;
function data(masked) {
  const ix = [], st = []; const jt = now - 3 * D;
  for (let t = now - 30 * D; t <= now; t += S) ix.push({ ts: t, g: t >= jt && t < jt + 6 * 3600e3 ? 70 : 40, k: 40, b: 40, p: 40, e: 40, n: 40, j: 40, w: 40 });
  for (const r of ["crypto", "budget", "politics", "economy", "energy", "justice", "web"]) for (let t = now - 30 * D; t < now; t += 3600e3) { if (masked && t > jt && t <= jt + 6 * 3600e3 && (t / 3600e3) % 3) continue; st.push({ radar: r, first_ts: t }); }
  return { ix, st };
}
test("brandenburg: jump found, masking measured", () => {
  const m = data(true); assert.equal(findJumps(m.ix).length, 1);
  const r = brandenburgReport(m.ix, m.st, now); assert.equal(r.jumps_30d, 1); assert.ok(r.median_others_ratio < 0.7); assert.equal(r.verdict, "loud_stories_mask_others");
  const u = brandenburgReport(data(false).ix, data(false).st, now); assert.equal(u.verdict, "no_masking_seen");
});
test("brandenburg wired", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  for (const re of ['name: "get_brandenburg"', 'tool: "get_brandenburg"', 'name === "get_brandenburg"', 'p === "/api/v1/brandenburg"', "get_brandenburg ("]) assert.ok(w.includes(re), re);
  assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), /get_brandenburg/);
  assert.match(readFileSync(new URL("../public/.well-known/agent.json", import.meta.url), "utf8"), /api\/v1\/brandenburg/);
  assert.match(readFileSync(new URL("../public/tools/scientists.html", import.meta.url), "utf8"), /\/api\/v1\/brandenburg/);
});

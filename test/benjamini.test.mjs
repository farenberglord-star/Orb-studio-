import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { benjaminiReport, bhSelect, normCdf } from "../src/benjamini.js";
test("benjamini: BH and a real shift", () => {
  assert.ok(Math.abs(normCdf(1.96) - 0.975) < 1e-3);
  assert.deepEqual([...bhSelect([0.001, 0.2, 0.03, 0.9], 0.1)].sort(), [0, 2]);
  const now = Date.UTC(2026, 11, 2), rows = []; let s = 3; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let i = 1440; i > 0; i--) { const ts = now - i * 18e5; rows.push({ ts, g: 50 + 6 * (rnd() - 0.5) + (i <= 4 ? 30 : 0), k: 40 + 6 * (rnd() - 0.5) }); }
  const r = benjaminiReport(rows, [["geo", "g"], ["crypto", "k"]], now);
  assert.ok(r.survivors.some((t) => t.radar === "geo")); assert.ok(!r.survivors.some((t) => t.radar === "crypto"));
});
test("benjamini wired", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /name: "get_benjamini"/); assert.match(w, /tool: "get_benjamini"/); assert.match(w, /name === "get_benjamini"/); assert.match(w, /p === "\/api\/v1\/benjamini"/);
  assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), /get_benjamini/);
  assert.match(readFileSync(new URL("../public/.well-known/agent.json", import.meta.url), "utf8"), /api\/v1\/benjamini/);
  assert.match(readFileSync(new URL("../public/tools/scientists.html", import.meta.url), "utf8"), /\/api\/v1\/benjamini/);
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { winsorReport, theilSen, winsorMean } from "../src/winsor.js";
import { michotteReport } from "../src/michotte.js";

test("winsor: one spike moves the mean and the line, not the winsorized mean or Theil-Sen", () => {
  const now = Date.UTC(2026, 11, 2, 8), rows = [];
  for (let i = 47; i >= 0; i--) rows.push({ ts: now - i * 18e5, g: 50, k: 40 + (47 - i) * 0.2 });
  rows[46].g = 95; rows[47].g = 95;
  const r = winsorReport(rows, [["geo", "g"], ["crypto", "k"]], now);
  assert.equal(r.radars.geo.verdict, "spike_driven"); assert.equal(r.radars.crypto.verdict, "steady");
  assert.ok(Math.abs(theilSen([[0, 0], [1, 1], [2, 2], [3, 3], [4, 40]]) - 1) < 1e-9); assert.ok(winsorMean([1, 1, 1, 1, 100], 0.25) < 5);
});
test("michotte: headlines before jumps against ordinary half-hours", () => {
  const now = Date.UTC(2026, 11, 2, 8), rows = [], life = [];
  for (let i = 0; i < 300; i++) { const ts = now - (300 - i) * 18e5; rows.push({ ts, g: i % 20 === 0 ? 70 : 50 }); life.push({ radar: "geo", first_ts: ts - 6e5 }); }
  const r = michotteReport(rows, life, [["geo", "g"]], now);
  assert.equal(r.radars.geo.verdict, "headlines_as_usual_before_jumps"); assert.ok(r.all_radars.lift < 1.5);
});
test("winsor and michotte wired into worker, llms.txt, agent.json and the portal", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  for (const s of ["winsor", "michotte"]) {
    assert.match(w, new RegExp(`name: "get_${s}"`)); assert.match(w, new RegExp(`tool: "get_${s}"`)); assert.match(w, new RegExp(`name === "get_${s}"`)); assert.match(w, new RegExp(`p === "/api/v1/${s}"`));
    assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), new RegExp(`get_${s}`));
    assert.match(readFileSync(new URL("../public/.well-known/agent.json", import.meta.url), "utf8"), new RegExp(`api/v1/${s}`));
    assert.match(readFileSync(new URL("../public/tools/scientists.html", import.meta.url), "utf8"), new RegExp(`get_${s}`));
  }
});

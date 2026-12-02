import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dvoretzkyReport, dkwEps } from "../src/dvoretzky.js";
import { slepianReport } from "../src/slepian.js";

test("dvoretzky: band and effective readings", () => {
  assert.ok(Math.abs(dkwEps(100) - 0.1358) < 1e-3);
  const now = Date.UTC(2026, 11, 2), rows = []; let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) % 100;
  for (let i = 0; i < 1440; i++) rows.push({ ts: now - (1440 - i) * 18e5, g: 50 + Math.round(10 * Math.sin(i / 200)), k: rnd() });
  const r = dvoretzkyReport(rows, [["geo", "g"], ["crypto", "k"]], now);
  assert.equal(r.radars.geo.verdict, "percentile_uncertain"); assert.equal(r.radars.crypto.verdict, "percentile_ok");
});
test("slepian: an outlet that repeats another adds little", async () => {
  const now = Date.UTC(2026, 11, 2, 12), rows = [], base = ["estonia closes border with russia", "inflation in euro area falls to 3.7 percent", "bitcoin bounces above 61000 after worst month", "un finds likely war crimes in lebanon"];
  for (const o of ["a.com", "b.com"]) base.forEach((h, i) => rows.push({ source: o, headline: h, first_ts: now - 3600e3 + i }));
  ["c", "d", "e"].forEach((o, j) => ["alpha " + j + " solar storm hits grid", "beta " + j + " harbour strike in rotterdam", "gamma " + j + " new chip plant opens in dresden"].forEach((h, i) => rows.push({ source: o + ".com", headline: h + " " + "xyz".repeat(j + 1), first_ts: now - 3600e3 + i })));
  const r = await slepianReport(rows, now);
  const a = r.outlets.find((x) => x.outlet === "a.com"), c = r.outlets.find((x) => x.outlet === "c.com");
  assert.ok(a.new_share < c.new_share);
});
test("dvoretzky and slepian wired", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  for (const s of ["dvoretzky", "slepian"]) { assert.match(w, new RegExp(`name: "get_${s}"`)); assert.match(w, new RegExp(`tool: "get_${s}"`)); assert.match(w, new RegExp(`name === "get_${s}"`)); assert.match(w, new RegExp(`p === "/api/v1/${s}"`));
    assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), new RegExp(`get_${s}`));
    assert.match(readFileSync(new URL("../public/.well-known/agent.json", import.meta.url), "utf8"), new RegExp(`api/v1/${s}`));
    assert.match(readFileSync(new URL("../public/tools/scientists.html", import.meta.url), "utf8"), new RegExp(`/api/v1/${s}`)); }
});

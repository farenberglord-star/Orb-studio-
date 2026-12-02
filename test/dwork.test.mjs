import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { leaveOneOut, dworkReport } from "../src/dwork.js";
const F = { war: { w: 50 } };
test("dwork: one loud outlet carries the index", () => {
  const loud = Array.from({ length: 5 }, (_, i) => ({ source: "loud.com", weight: 90, hits: ["war"], title: "a" + i }));
  const calm = Array.from({ length: 7 }, (_, i) => ({ source: "calm" + i + ".de", weight: 20, hits: [], title: "b" + i }));
  const r = leaveOneOut([...loud, ...calm], F);
  assert.equal(r.top[0].outlet, "loud"); assert.ok(r.max_abs_shift >= 10);
  const rep = dworkReport([{ id: "geo", lvl: r.base, dwork: r }]);
  assert.equal(rep.verdict, "some_radars_rest_on_one_outlet"); assert.equal(rep.radars_resting_on_one[0].outlet, "loud");
});
test("dwork: even outlets do not carry it", () => {
  const items = Array.from({ length: 12 }, (_, i) => ({ source: "s" + i, weight: 50, hits: [], title: "t" + i }));
  const r = leaveOneOut(items, F); assert.ok(r.max_abs_shift < 10);
  assert.equal(dworkReport([]).verdict, "collecting");
});
test("dwork wired", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  for (const re of [/name: "get_dwork"/, /tool: "get_dwork"/, /name === "get_dwork"/, /p === "\/api\/v1\/dwork"/, /get_dwork \(/]) assert.match(w, re);
  assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), /get_dwork/);
  assert.match(readFileSync(new URL("../public/.well-known/agent.json", import.meta.url), "utf8"), /api\/v1\/dwork/);
  assert.match(readFileSync(new URL("../public/tools/scientists.html", import.meta.url), "utf8"), /\/api\/v1\/dwork/);
});

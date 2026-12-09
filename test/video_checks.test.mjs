import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { CRYSTAL_BRIDGES } from "../src/crystal_bridges.js";
const D = JSON.parse(readFileSync(new URL("../public/data/video-checks.json", import.meta.url)));
const ids = new Set(CRYSTAL_BRIDGES.map((b) => b.id));
test("video checks: three languages, sources, known statuses, bridges exist", () => {
  for (const c of D.checks) {
    for (const k of ["title", "verdict", "agent_rule"]) for (const l of ["ru", "de", "en"]) assert.ok(c[k][l], c.id + " " + k + " " + l);
    for (const x of c.claims) { assert.ok(["confirmed", "partly", "opinion", "wrong"].includes(x.status)); for (const l of ["ru", "de", "en"]) { assert.ok(x[l]); assert.ok(x["note_" + l]); } assert.ok(x.sources.length && x.sources.every((u) => u.startsWith("https://"))); }
    for (const m of c.missing) assert.ok(m.source.startsWith("https://"));
    for (const b of c.bridges) assert.ok(ids.has(b), b);
  }
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pinskerReport, divergence } from "../src/pinsker.js";
const now = Date.UTC(2026, 11, 2, 12), D = 864e5;
const base = ["bank raises interest rates again", "markets watch central bank rates", "inflation figures surprise traders", "bond yields climb after inflation data", "central bank holds rates steady"];
function rows(todayTitles) { const r = [];
  for (let d = 1; d <= 37; d++) for (let i = 0; i < 25; i++) r.push({ radar: "economy", headline: base[(i + d) % 5] + " " + (i % 3 ? "" : "today"), first_ts: now - d * D - (i + 1) * 3e6 });
  todayTitles.forEach((t, i) => r.push({ radar: "economy", headline: t, first_ts: now - (i + 1) * 2e6 })); return r; }
test("pinsker: new subject is flagged, usual mix is not", () => {
  const shifted = pinskerReport(rows(Array.from({ length: 25 }, (_, i) => "volcano eruption forces airport closure " + ["iceland", "flights", "ash"][i % 3])), now);
  assert.equal(shifted.radars[0].verdict, "subject_shifted"); assert.ok(shifted.radars[0].pinsker_bound >= shifted.radars[0].tv_measured - 0.05);
  const usual = pinskerReport(rows(Array.from({ length: 25 }, (_, i) => base[i % 5] + " " + (i % 3 ? "" : "today"))), now);
  assert.equal(usual.radars[0].verdict, "usual_mix");
});
test("pinsker: Pinsker bound holds for counted distributions", () => {
  const P = { c: new Map([["a", 3], ["b", 1]]), n: 4 }, Q = { c: new Map([["a", 1], ["b", 3]]), n: 4 };
  const d = divergence(P, Q); assert.ok(Math.sqrt(d.kl / 2) >= d.tv - 0.15);
});
test("pinsker wired", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  for (const re of [/name: "get_pinsker"/, /tool: "get_pinsker"/, /name === "get_pinsker"/, /p === "\/api\/v1\/pinsker"/, /get_pinsker \(/]) assert.match(w, re);
  assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), /get_pinsker/);
  assert.match(readFileSync(new URL("../public/.well-known/agent.json", import.meta.url), "utf8"), /api\/v1\/pinsker/);
  assert.match(readFileSync(new URL("../public/tools/scientists.html", import.meta.url), "utf8"), /\/api\/v1\/pinsker/);
});

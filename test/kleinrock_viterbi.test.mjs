import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { kleinrockReport } from "../src/kleinrock.js";
import { viterbiReport, viterbiPath } from "../src/viterbi.js";
const now = Date.UTC(2026, 11, 2, 12);
test("kleinrock: busy journal is near full load", () => {
  const rows = Array.from({ length: 40 }, (_, i) => ({ ts: now - i * 18e5, runs: 6, fetched: 6 * (i % 2 ? 27 : 15), asked: 300, skipped: i % 2 ? 30 : 0, timeout: i % 2 ? 20 : 2, http: 0, empty: 0 }));
  const r = kleinrockReport(rows, now); assert.equal(r.verdict, "near_full_load"); assert.ok(r.by_load.high_third.failed > r.by_load.low_third.failed);
  const calm = kleinrockReport(rows.map((x) => ({ ...x, fetched: 6 * 10, skipped: 0 })), now); assert.equal(calm.verdict, "load_comfortable");
});
test("viterbi: one-off readings are flicker, a real change stays", () => {
  assert.deepEqual(viterbiPath([0, 0, 0, 2, 0, 0, 0]), [0, 0, 0, 0, 0, 0, 0]);
  assert.deepEqual(viterbiPath([0, 0, 0, 2, 2, 2, 2, 2]).slice(-3), [2, 2, 2]);
  const regs = Array.from({ length: 48 }, (_, i) => (i % 2 ? "storm" : "nervous"));
  const rows = regs.map((g, i) => ({ ts: now - (47 - i) * 18e5, regime: g }));
  rows.forEach((r, i) => { if (i % 6 === 0) r.regime = "nervous"; });
  const flick = Array.from({ length: 48 }, (_, i) => ({ ts: now - (47 - i) * 18e5, regime: i % 7 === 3 ? "storm" : "nervous" }));
  const r = viterbiReport(flick, now); assert.equal(r.verdict, "regime_flickers"); assert.equal(r.regime_now_most_likely, "nervous");
});
test("kleinrock and viterbi wired", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  for (const s of ["kleinrock", "viterbi"]) { for (const re of [`name: "get_${s}"`, `tool: "get_${s}"`, `name === "get_${s}"`, `p === "/api/v1/${s}"`, `get_${s} (`]) assert.ok(w.includes(re), re);
    assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), new RegExp(`get_${s}`));
    assert.match(readFileSync(new URL("../public/.well-known/agent.json", import.meta.url), "utf8"), new RegExp(`api/v1/${s}`));
    assert.match(readFileSync(new URL("../public/tools/scientists.html", import.meta.url), "utf8"), new RegExp(`/api/v1/${s}`)); }
});
import { worstFeeds } from "../src/kleinrock.js";
test("kleinrock: worst feeds ranked by failed share", () => {
  const w = worstFeeds([{ url: "https://a.example/rss", ok: 9, timeout: 1 }, { url: "https://news.google.com/rss?q=x", ok: 2, timeout: 6, http: 4 }, { url: "https://c.example", ok: 1 }]);
  assert.equal(w[0].feed, "news.google.com/rss?q=x"); assert.equal(w.length, 2);
});

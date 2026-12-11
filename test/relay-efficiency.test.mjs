import test from "node:test";
import assert from "node:assert/strict";
import { scoutScores, discoveryScores, aggregate } from "../src/relay-efficiency.js";

test("efficiency: credits searchers, counts integrated, ranks", () => {
  const s = scoutScores({ id: 1, data: { roles: { planner: "deepseek", searcher: "gemini", reviewer: "grok" }, gemini: { by: "gemini", web_search: true },
    review: { by: "grok", candidates: [{ verdict: "take", known: false }, { verdict: "drop", known: false }, { verdict: "take", known: true }] } } });
  assert.deepEqual(s.per.gemini, { proposed: 3, verified: 2, approved: 1, web_search: true });
  const d = discoveryScores({ id: 2, data: { roles: { planner: "grok", searchers: ["deepseek", "gemini"], reviewer: "gemini" },
    finds: [{ by: "deepseek", web_search: true, text: "SOURCE | a | https://a.org/x.json\nBLIND | b | c" }, { by: "gemini", web_search: true, text: "SOURCE | z | https://z.org/y" }],
    checks: [{ from: "deepseek", url: "https://a.org/x.json", verdict: "data" }, { from: "gemini", url: "https://z.org/y", verdict: "dead" }],
    report: { by: "gemini", bridges: [{ data_url: "https://a.org/x.json" }] } } });
  assert.equal(d.per.deepseek.approved, 1); assert.equal(d.per.deepseek.proposed, 2); assert.equal(d.per.gemini.verified, 0);
  const r = aggregate([s, d], [{ relay: "discovery", run_id: 2, model: "deepseek", count: 1 }]);
  assert.equal(r.models.deepseek.all.integrated, 1);
  assert.equal(r.ranking[0].model, "deepseek");
  assert.equal(r.models.grok.all.runs_as.planner, 1); assert.equal(r.models.grok.all.runs_as.reviewer, 1);
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { queryUrl, parseAtom, arxivId, quoteOk, arxivDaily, manualLinks, UA } from "../src/arxiv-blindspots.js";

const ABS1 = "We show that LLM agents repeat stale facts from cached search results. We propose a freshness check that compares the publication timestamp with the claim date and flags outdated answers.";
const ABS2 = "We study protein folding with a new transformer architecture.";
const ATOM = `<?xml version="1.0"?><feed xmlns="http://www.w3.org/2005/Atom">
<entry><id>http://arxiv.org/abs/2512.01234v2</id><published>2026-12-15T18:00:00Z</published><title>Stale  Facts &amp; Agents</title>
<summary>${ABS1}</summary><author><name>A. Author</name></author><category term="cs.AI"/></entry>
<entry><id>http://arxiv.org/abs/2512.09999v1</id><published>2026-12-15T17:00:00Z</published><title>Folding</title><summary>${ABS2}</summary><category term="cs.LG"/></entry>
</feed>`;

function fakeDB() {
  const seen = new Set(), runs = [];
  return { seen, runs, prepare(sql) { const st = { args: [], bind(...a) { st.args = a; return st; },
    async run() { if (/INSERT OR IGNORE INTO arxiv_seen/.test(sql)) for (let i = 0; i < st.args.length; i += 2) seen.add(st.args[i]); if (/INSERT INTO arxiv_runs/.test(sql)) runs.push({ id: runs.length + 1, ts: st.args[0], status: st.args[1], data: st.args[2] }); return { meta: {} }; },
    async all() { return { results: st.args.filter((id) => seen.has(id)).map((id) => ({ id })) }; },
    async first() { return runs.length ? runs[runs.length - 1] : null; } }; return st; } };
}
const judge = async (env, who, system, user) => {
  const u = JSON.parse(user);
  if (u.papers) return { who: "deepseek", tokens: 10, data: { items: [
    { id: "2512.01234", q1: { yes: true, quote: "LLM agents repeat stale facts from cached search results" }, q2: { yes: true, quote: "propose a freshness check that compares the publication timestamp" }, tool_keywords: ["llm freshness check"] },
    { id: "2512.09999", q1: { yes: true, quote: "this text is not in the abstract at all" }, q2: { yes: false, quote: "" } } ] } };
  return { who: "deepseek", tokens: 5, data: { items: [{ id: "2512.01234", analog: false, which: "", why: "no repo does this" }] } };
};

test("arxiv: query, user agent, id without version", () => {
  assert.equal(queryUrl({ ARXIV_KEYWORDS: "0" }), "https://export.arxiv.org/api/query?search_query=(cat:cs.MA+OR+cat:cs.AI+OR+cat:cs.IR+OR+cat:cs.CR)&sortBy=submittedDate&sortOrder=descending&start=0&max_results=50");
  assert.match(queryUrl({}), /\)\+AND\+\(abs:%22AI\+agent%22\+OR\+abs:%22LLM\+agent%22/);
  assert.match(queryUrl({ ARXIV_EXTRA: "1" }), /physics\.soc-ph.*eess\.SP/);
  assert.match(UA, /^OrbStudio/);
  assert.equal(arxivId("http://arxiv.org/abs/2512.01234v2"), "2512.01234");
  assert.equal(arxivId("http://arxiv.org/abs/cs/0101001v1"), "cs/0101001");
});
test("arxiv: atom parsing and quote check", () => {
  const p = parseAtom(ATOM);
  assert.equal(p.length, 2); assert.equal(p[0].title, "Stale Facts & Agents"); assert.equal(p[0].date, "2026-12-15");
  assert.ok(quoteOk("LLM agents repeat stale facts", ABS1));
  assert.ok(!quoteOk("agents", ABS1)); assert.ok(!quoteOk("agents hallucinate wildly under pressure", ABS1));
  assert.match(manualLinks(["a b"]).smithery, /smithery\.ai/);
});
test("arxiv: daily run scores conditions, rejects fake quotes, hides duplicates", async () => {
  const DB = fakeDB(), env = { DB, DEEPSEEK_API_KEY: "x" };
  const deps = { fetchText: async () => ATOM, callJSON: judge, gapMs: 0, findHits: async () => ({ hits: [{ where: "github", name: "x/y" }], ok: true, errors: [] }) };
  const r = await arxivDaily(env, 1e12, false, deps);
  assert.equal(r.status, "done"); assert.equal(r.new, 2);
  const [a, b] = r.items;
  assert.equal(a.id, "2512.01234"); assert.equal(a.passed, 3); assert.equal(a.url, "https://arxiv.org/abs/2512.01234"); assert.equal(a.date, "2026-12-15");
  assert.equal(b.passed, 0); assert.equal(b.q1.rejected, "quote not found in abstract"); assert.equal(b.q3.yes, null);
  assert.ok(!JSON.stringify(r.items).includes("protein folding with a new"), "abstracts are not stored in items (only in the 6-paper audit sample)");
  assert.ok(r.audit_sample.length === 2 && r.audit_sample.every((x) => x.abstract));
  assert.equal((await arxivDaily(env, 1e12 + 3600e3, false, deps)).status, "skipped");
  const again = await arxivDaily(env, 1e12 + 25 * 3600e3, false, deps);
  assert.equal(again.new, 0); assert.equal(again.items.length, 0);
});
test("arxiv: failed analog search leaves condition 3 unchecked", async () => {
  const env = { DB: fakeDB(), DEEPSEEK_API_KEY: "x" };
  const r = await arxivDaily(env, 1e12, false, { fetchText: async () => ATOM, callJSON: judge, gapMs: 0, findHits: async () => ({ hits: [], ok: false, errors: ["github: 403"] }) });
  assert.equal(r.items[0].passed, 2); assert.equal(r.items[0].q3.yes, null);
});
test("arxiv: off switch and daily cron hook", async () => {
  assert.equal((await arxivDaily({ ARXIV_BLINDSPOTS: "0" })).status, "off");
  assert.equal((await arxivDaily({})).status, "off");
  const src = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  const line = src.split("\n").find((l) => l.includes("arxivDaily(env).catch"));
  assert.ok(line && line.indexOf("//") > line.indexOf("arxivDaily"), "daily cron calls arxivDaily");
  assert.ok(!/crons = \[[^\]]*,[^\]]*,[^\]]*,/.test(readFileSync(new URL("../wrangler.toml", import.meta.url), "utf8")), "no new cron routine");
});
test("arxiv: odd answer shapes still match papers; unanswered papers are not marked seen", async () => {
  const { answerItems, normId, answerOf } = await import("../src/arxiv-blindspots.js");
  assert.equal(answerItems([{ id: 1 }]).length, 1); assert.equal(answerItems({ papers: [{}, {}] }).length, 2);
  assert.equal(normId("arXiv:2512.01234v3"), "2512.01234"); assert.equal(normId("https://arxiv.org/abs/2512.01234v1"), "2512.01234");
  assert.deepEqual(answerOf({ q1: "yes", q1_quote: "abc" }, "q1"), { yes: true, quote: "abc" });
  const DB = fakeDB(), env = { DB, DEEPSEEK_API_KEY: "x" };
  const odd = async () => ({ who: "gemini", fallback_from: "deepseek", fallback_reason: "deepseek: 400", tokens: 1, data: [{ arxiv_id: "arXiv:2512.01234v2", q1: "yes", q1_quote: "LLM agents repeat stale facts from cached search results", q2: { answer: "no" } }] });
  const r = await arxivDaily(env, 1e12, false, { fetchText: async () => ATOM, callJSON: odd, gapMs: 0 });
  assert.equal(r.matched, 1); assert.equal(r.items.length, 1); assert.equal(r.items[0].passed, 1);
  assert.equal(r.filter_fallback_reason, "deepseek: 400");
  assert.ok(DB.seen.has("2512.01234") && !DB.seen.has("2512.09999"));
});
test("arxiv: prompts ask for JSON (DeepSeek json mode needs the word)", async () => {
  const { filterPrompt, analogPrompt } = await import("../src/arxiv-blindspots.js");
  assert.match(filterPrompt([]).system, /JSON/); assert.match(analogPrompt([]).system, /JSON/);
});
test("arxiv: audit sample and trust verdict", async () => {
  const { auditSample, auditSummary, AUDIT_MIN } = await import("../src/arxiv-blindspots.js");
  const j = (id, y) => ({ paper: { id, title: id, abstract: "a" }, q1: { yes: y }, q2: { yes: false } });
  const s = auditSample([j("a", true), j("b", true), j("c", true), j("d", true), j("e", false), j("f", false)], () => 0.5);
  assert.equal(s.length, 5); assert.equal(s.filter((x) => x.q1).length, 3); assert.ok(s[0].abstract);
  assert.equal(auditSummary([]).verdict, "too_few_checks");
  const ok = Array.from({ length: AUDIT_MIN }, () => ({ q1_model: 1, q1_check: 1, q2_model: 0, q2_check: 0 }));
  assert.equal(auditSummary(ok).verdict, "trusted");
  const bad = ok.map((r, i) => (i < 5 ? { ...r, q1_model: 0, q1_check: 1 } : r));
  const b = auditSummary(bad); assert.equal(b.verdict, "not_trusted"); assert.equal(b.missed_relevant, 5);
});

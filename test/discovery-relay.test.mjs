import test from "node:test";
import assert from "node:assert/strict";
import { parseLines, classify, hostOf, intervalMs, step1Prompt, modeFor, step2Prompt, siteSummary, discoveryRun } from "../src/discovery-relay.js";
import { SEED_HOSTS } from "../src/discovery-seed.js";

test("discovery: parses model lines", () => {
  const t = "Intro text\n- SOURCE | Foo API | https://api.foo.org/v1/data.json | JSON | none | energy | grid data\nBLIND | Africa grids | no coverage\n**AGENT** | Freshness agent | sensors | warns agents\nSOURCE | Bad | homepage only | x";
  const r = parseLines(t, "gemini");
  assert.equal(r.sources.length, 1); assert.equal(r.sources[0].url, "https://api.foo.org/v1/data.json");
  assert.equal(r.blind.length, 1); assert.equal(r.agents.length, 1);
});

test("discovery: endpoint verdicts", () => {
  assert.equal(classify(200, "application/json", "{}"), "data");
  assert.equal(classify(200, "text/html", "<!doctype html>"), "html_page");
  assert.equal(classify(200, "", "<?xml version"), "data");
  assert.equal(classify(403, "", ""), "auth_wall");
  assert.equal(classify(404, "", ""), "dead");
  assert.equal(hostOf("https://www.Example.org/x"), "example.org");
  assert.equal(intervalMs({}), 3 * 3600e3);
  assert.equal(intervalMs({ DISCOVERY_INTERVAL_HOURS: "6" }), 6 * 3600e3);
});

test("discovery: seed and prompts", () => {
  assert.ok(SEED_HOSTS.length > 50);
  const p = step2Prompt(siteSummary(["geo: Гео"]), [{ type: "source", query: "q1", why: "w" }], ["a.org"], "gemini");
  assert.match(p.system, /SEARCH FIRST/); assert.match(p.user, /a\.org/); assert.match(p.user, /SOURCE \|/);
});

test("discovery: off without keys", async () => {
  assert.equal((await discoveryRun({ DISCOVERY_RELAY: "0" })).status, "off");
  assert.equal((await discoveryRun({})).status, "off");
});

import { rolesFor, searchersFor, pick } from "../src/relay-models.js";
test("carousel: roles rotate every run and skip models without a key", () => {
  const a = rolesFor(1), b = rolesFor(2), c = rolesFor(3);
  assert.notEqual(a.planner, b.planner); assert.notEqual(b.planner, c.planner);
  assert.equal(new Set([a.planner, a.searcher, a.reviewer]).size, 3);
  for (let i = 0; i < 12; i++) assert.notEqual(rolesFor(i).searcher, "deepseek");
  assert.deepEqual(searchersFor(1), ["gemini", "grok"]); // общая функция; эстафета открытий с 14.12.2026 использует фиксированные роли
  assert.equal(pick({ GEMINI_API_KEY: "x" }, "grok"), "deepseek" === "x" ? null : "gemini");
  assert.equal(pick({}, "grok"), null);
});

import { responsesText } from "../src/relay-models.js";
test("grok responses: text from output items", () => {
  assert.equal(responsesText({ output: [{ type: "web_search_call" }, { type: "message", content: [{ type: "output_text", text: "SOURCE | a" }] }] }), "SOURCE | a");
  assert.equal(responsesText({ output_text: "x" }), "x");
});

import { callJSON } from "../src/relay-models.js";
test("carousel: a failing model hands its role to the next one", async () => {
  const real = globalThis.fetch;
  globalThis.fetch = async (u) => {
    if (String(u).includes("generativelanguage")) return new Response(JSON.stringify({ error: { message: "User location is not supported" } }), { status: 400 });
    return new Response(JSON.stringify({ choices: [{ message: { content: "{\"ok\":1}" } }], model: "m", usage: { total_tokens: 5 } }), { status: 200 });
  };
  try {
    const r = await callJSON({ GEMINI_API_KEY: "g", XAI_API_KEY: "x", DEEPSEEK_API_KEY: "d" }, "gemini", "s", "u", 100);
    assert.equal(r.data.ok, 1); assert.equal(r.fallback_from, "gemini"); assert.notEqual(r.who, "gemini");
    assert.match(r.fallback_reason, /gemini: .*User location is not supported/); // причина замены сохраняется (15.12.2026)
  } finally { globalThis.fetch = real; }
});

test("discovery: уже сообщённые идеи уходят в промпты планировщика и поисковика (13.12.2026)", () => {
  const s = siteSummary(["geo: Гео"]);
  assert.match(step1Prompt(s, ["a.org"], "deepseek", ["municipal budget crisis"]).user, /municipal budget crisis/);
  assert.match(step2Prompt(s, [{ type: "source", query: "q", why: "w" }], ["a.org"], "gemini", ["baltic cable sabotage"]).user, /baltic cable sabotage/);
});

test("discovery: режим узкий каждый третий прогон, окно для фантазии всегда (13.12.2026)", () => {
  assert.equal(modeFor(18), "focused"); assert.equal(modeFor(16), "free");
  const s = siteSummary(["geo: Гео"]);
  const f = step1Prompt(s, [], "deepseek", [], "focused").user, fr = step1Prompt(s, [], "deepseek", [], "free").user;
  assert.match(f, /CKAN/); assert.doesNotMatch(fr, /CKAN/);
  assert.match(f, /wild cards/); assert.match(fr, /wild cards/);
});

import { grokQueries } from "../src/relay-models.js";
test("grok: запросы веб-поиска достаются из web_search_call (15.12.2026)", () => {
  const q = grokQueries([{ type: "web_search_call", action: { type: "search", query: "Weber law 1834" } }, { action: { queries: ["a", "Weber law 1834", "b"] } }, { query: "c" }, {}]);
  assert.deepEqual(q, ["Weber law 1834", "a", "b", "c"]);
  assert.deepEqual(grokQueries(undefined), []);
});

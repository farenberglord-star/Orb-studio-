import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { schonReport } from "../src/schon.js";
import { trustPassport } from "../src/trust-passport.js";
import { queryShape } from "../src/query-shape.js";

const now = Date.parse("2026-12-23T12:00:00Z");
const row = (fired, fired_l, life = 2, extra = {}) => ({ radar: "geo", headline: "Test headline about something", fired, fired_l, conf: "low", conf_l: "low", first_ts: now - 864e5, last_ts: now - 864e5 + life * 3600e3, ...extra });

test("schon: ageing (stale) is not a revision", () => {
  const rows = [...Array(60)].map(() => row("few_voices", "stale,few_voices"));
  const r = schonReport(rows, now);
  assert.equal(r.revised, 0); assert.equal(r.aged_share, 1); assert.equal(r.verdict, "first_look_holds");
});
test("schon: dropped few_voices is a revision toward more trust", () => {
  const rows = [...Array(40)].map(() => row("few_voices", "few_voices")).concat([...Array(20)].map(() => row("few_voices", "stale", 3, { conf_l: "medium" })));
  const r = schonReport(rows, now);
  assert.equal(r.revised, 20); assert.equal(r.revised_toward_more_trust, 20); assert.equal(r.verdict, "often_revised");
  assert.deepEqual(r.lines_dropped_later[0], { line: "few_voices", n: 20 }); assert.equal(r.confidence_changed_with_revision, 20);
});
test("schon: stories seen once are left out, too few → collecting", () => {
  const r = schonReport([...Array(80)].map(() => row("", "few_voices", 0.1)), now);
  assert.equal(r.verdict, "collecting");
});

const codd = (bad = 0, fc = 0) => ({ summary: { sources: 20, ok: 20 - bad, error: bad, timeout: 0, stale: 0, format_changed: fc } });
const okAll = { codd: codd(), baird: { verdict: "traced", traced: 25, total: 25, failures: 0 }, kleinrock: { verdict: "load_comfortable", skipped_share_of_requests: 0.02 }, lyberg: { verdict: "covered", nonresponse: { feeds: 50, silent: 0 }, coverage: { regions_not_seen: [] } }, hamilton: { status: "full", components: [] } };
test("trust passport: all fine is green", () => {
  const r = trustPassport(okAll, now); assert.equal(r.status, "green"); assert.equal(r.worst, null);
});
test("trust passport: unread check is yellow, never green", () => {
  const r = trustPassport({ ...okAll, baird: null }, now); assert.equal(r.status, "yellow"); assert.equal(r.checks.numbers.unread, true); assert.equal(r.worst, "numbers");
});
test("trust passport: many silent sources or broken number chain is red; blind spots never red", () => {
  assert.equal(trustPassport({ ...okAll, codd: codd(6) }, now).status, "red");
  assert.equal(trustPassport({ ...okAll, codd: codd(2) }, now).status, "yellow");
  assert.equal(trustPassport({ ...okAll, baird: { verdict: "broken_chain", failures: 1 } }, now).status, "red");
  assert.equal(trustPassport({ ...okAll, lyberg: { verdict: "large_gaps", nonresponse: {}, coverage: { regions_not_seen: ["Africa"] } }, hamilton: { status: "down", components: [{ id: "dj", state: "down" }] } }, now).status, "yellow");
});
test("trust passport: Schön is information only", () => {
  const r = trustPassport({ ...okAll, schon: { revised_share: 0.5, aged_share: 0.2, verdict: "often_revised" } }, now);
  assert.equal(r.status, "green"); assert.equal(r.first_look.revised_share, 0.5);
});
test("trust passport: answer stays small", () => {
  const s = JSON.stringify(trustPassport({ ...okAll, codd: codd(2, 1) }, now)); assert.ok(s.length < 2500, "length " + s.length);
});

const known = { radars: new Set(["crypto", "geo"]), zones: new Set(["stale_data"]) };
test("query shape: whitelisted values kept, free text and unknown keys hidden", () => {
  assert.equal(queryShape([["radar", "crypto"], ["lang", "ru"]], known), "lang=ru&radar=crypto");
  assert.equal(queryShape([["q", "my secret search"], ["hours", "30"], ["foo", "x"], ["bar", "y"]], known), "hours=72&other=*&q=*");
  assert.equal(queryShape([["radar", "evil<script>"]], known), "radar=*");
  assert.equal(queryShape([], known), null);
});

test("trust passport and schon wired", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8"), l = readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), a = readFileSync(new URL("../public/.well-known/agent.json", import.meta.url), "utf8");
  for (const [tool, path] of [["get_trust_passport", "trust-passport"], ["get_schon", "schon"]]) {
    for (const re of [`name: "${tool}"`, `tool: "${tool}"`, `name === "${tool}"`, `p === "/api/v1/${path}"`, `${tool} (`]) assert.ok(w.includes(re), tool + ": " + re);
    assert.ok(l.includes(`(${tool})`), "llms.txt " + tool); assert.ok(a.includes(`/api/v1/${path}"`), "agent.json " + path);
  }
  assert.ok(w.includes("bairdCrossLog(env, ctx)"), "daily Baird log");
});

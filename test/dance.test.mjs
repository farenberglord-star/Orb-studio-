import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { passportToScore, selectState, STATES } from "../public/dance/score.js";

const R = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const ST = ["confirmed", "exaggerated", "no_data", "source_found", "old_as_new"];

// Test fixtures only: invented passports in the shape of the /api/v1/passport answer. They are not shipped on the site.
const P = {
  confirmed: { status: "ok", url: "https://news.test/a", source: { name: "news.test" }, final: { verdict: "mostly_confirmed", counts: { checkable: 5, confirmed: 5, exaggerated: 0, contradicted: 0, unverified: 0 } }, freshness: { old_as_new: false }, original_source: null },
  exaggerated: { status: "ok", url: "https://news.test/b", final: { verdict: "partly_exaggerated", counts: { checkable: 4, confirmed: 1, exaggerated: 2, contradicted: 0, unverified: 1 } }, freshness: { old_as_new: false }, original_source: null },
  no_data: { status: "ok", url: "https://news.test/c", final: { verdict: "nothing_to_check", counts: { checkable: 0 } }, freshness: { old_as_new: false } },
  source_found: { status: "ok", url: "https://news.test/d", final: { verdict: "mostly_confirmed", counts: { checkable: 3, confirmed: 3, exaggerated: 0, contradicted: 0, unverified: 0 } }, freshness: { old_as_new: false }, original_source: { name: "origin.test", url: "https://origin.test/x" } },
  old_as_new: { status: "ok", url: "https://news.test/e", final: { verdict: "mostly_confirmed", counts: { checkable: 3, confirmed: 3, exaggerated: 0, contradicted: 0, unverified: 0 } }, freshness: { old_as_new: true, earlier_date: "2024-05-01", note: "same deal" }, original_source: null }
};

test("dance: passport fields pick one of five states in the stated order", () => {
  assert.deepEqual(STATES, ST);
  for (const s of ST) assert.equal(selectState(P[s]).state, s, s);
  assert.equal(selectState({ status: "not_checked" }).state, "no_data");
  assert.equal(selectState(null).state, "no_data");
  // order: no_data > old_as_new > exaggerated > source_found > confirmed
  assert.equal(selectState({ ...P.old_as_new, original_source: { url: "https://o.test" }, final: P.exaggerated.final }).state, "old_as_new");
  assert.equal(selectState({ ...P.exaggerated, original_source: { url: "https://o.test" } }).state, "exaggerated");
});

test("dance: every score parameter names its passport field, a rule and a source; no news is invented", () => {
  for (const s of ST) {
    const sc = passportToScore(P[s]);
    assert.equal(sc.state, s); assert.equal(sc.reference, false);
    assert.ok(!("preview" in sc) && !("example_data" in sc));
    for (const group of [sc.effort, sc.playback]) for (const v of Object.values(group)) { assert.ok(v.passport_field, s); assert.ok(v.rule); assert.ok(v.source && v.source.link); assert.ok(v.value >= -1 && v.value <= 1.5 + 1e-9 || typeof v.value === "number"); }
    assert.ok(Array.isArray(sc.keyframes) && sc.keyframes.length >= 2);
    assert.ok(sc.label.ru && sc.label.de && sc.label.en);
  }
  assert.equal(passportToScore(P.old_as_new).echo.on, true);
  assert.equal(passportToScore(P.confirmed).echo.on, false);
  assert.ok(passportToScore(P.source_found).gesture_target);
  assert.ok(passportToScore(P.no_data).playback.amplitude.value < 0.1, "no data: almost still");
});

test("dance: reference score files are honest: five states, a reference flag, no example.org, no invented news", () => {
  const idx = JSON.parse(R("public/api/v1/dance/score/index.json"));
  assert.equal(idx.reference, true); assert.deepEqual(idx.states, ST);
  for (const s of ST) {
    const f = JSON.parse(R(`public/api/v1/dance/score/${s}.json`));
    assert.equal(f.state, s); assert.equal(f.reference, true); assert.equal(f.news_source, null);
    assert.ok(!("preview" in f) && !("example_data" in f));
    assert.deepEqual(Object.keys(idx.scores[s]).sort(), Object.keys(f).sort());
    assert.ok(!/example\.org|EXAMPLE|\.workers\.dev/i.test(JSON.stringify(f)), s);
  }
});

test("dance pages: three languages, canonical, hreflang, indexable, partner banners, share on X, in sitemap, no preview or example text", () => {
  for (const [f, lang, path] of [["public/tools/dance.html", "ru", "/tools/dance"], ["public/de/tools/dance.html", "de", "/de/tools/dance"], ["public/en/tools/dance.html", "en", "/en/tools/dance"]]) {
    const h = R(f);
    assert.match(h, new RegExp(`<html lang="${lang}"`));
    assert.match(h, new RegExp(`rel="canonical" href="https://orbstudio\\.org${path}"`));
    for (const l of ["ru", "de", "en", "x-default"]) assert.match(h, new RegExp(`hreflang="${l}"`));
    assert.ok(!/noindex/i.test(h), f + " must be indexable");
    assert.match(h, /<title>[^<]{20,}<\/title>/); assert.match(h, /name="description" content="[^"]{80,}"/);
    assert.match(h, /\/go\/kraken\?from=dance/); assert.match(h, /\/go\/starlink\?from=dance/);
    assert.match(h, /id="xshare"/); assert.match(h, /id="visits"/); assert.match(h, /id="chUrl"/); assert.match(h, /\/dance\/app\.js/);
    assert.ok(!/preview|превью|vorschau|jsdelivr|abacus|workers\.dev|example\.org/i.test(h), f);
    assert.ok(!/уникальн|einzigartig|unique/i.test(h), f + ": never call it unique");
  }
  const sm = R("public/sitemap.xml");
  for (const u of ["/tools/dance", "/de/tools/dance", "/en/tools/dance"]) assert.ok(sm.includes(`<loc>https://orbstudio.org${u}</loc>`));
});

test("dance app: own counter, real passport by link, no demo passports, no third-party CDN, music only on a button", () => {
  const a = R("public/dance/app.js");
  assert.match(a, /\/api\/v1\/hit/); assert.match(a, /\/api\/v1\/passport\?url=/);
  assert.ok(!/abacus|demo\/passports|example\.org|jsdelivr/i.test(a));
  assert.ok(!/autoplay/i.test(a));
  assert.ok(existsSync(new URL("../public/dance/cold-meridian-loop.mp3", import.meta.url)));
  assert.ok(existsSync(new URL("../public/dance/vendor/three/LICENSE", import.meta.url)));
  assert.match(R("public/dance/vendor/three/LICENSE"), /MIT License/);
  assert.ok(!/jsdelivr|cdnjs/.test(R("public/tools/dance.html")), "three.js is served from the site itself");
});

test("dance: worker route, MCP tool, announcements and share text are wired", () => {
  const w = R("src/worker.js");
  assert.match(w, /p === "\/api\/v1\/dance\/score"/); assert.match(w, /async function danceScore/);
  assert.match(w, /name: "get_dance_score"/); assert.match(w, /tool: "get_dance_score"/); assert.match(w, /name === "get_dance_score"/);
  assert.match(w, /"tools\/dance"/); assert.match(w, /"tools", "fuel", "court", "dance"/);
  assert.match(R("public/llms.txt"), /get_dance_score/);
  assert.match(R("public/share-x.js"), /get_dance_score/);
  assert.match(R("public/.well-known/agent.json"), /dance_score/);
  for (const f of ["public/tools.html", "public/de/tools.html", "public/en/tools.html"]) assert.match(R(f), /get_dance_score/);
});

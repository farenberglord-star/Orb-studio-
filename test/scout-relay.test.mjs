import test from "node:test";
import assert from "node:assert/strict";
import { modeFor, TWIN_FAMILIES, weakZones, isKnown, step1Prompt, step2Prompt, step3Prompt, ZONE_TEXT, relayRun } from "../src/scout-relay.js";

test("scout relay: weak zones are real zones, known names are recognised", () => {
  const z = weakZones(4);
  assert.equal(z.length, 4);
  for (const r of z) assert.ok(ZONE_TEXT[r.zone]);
  assert.equal(isKnown("Ernst Abbe", "1840–1905"), true);
  assert.equal(isKnown("Ernst Abbe", "1901–1960"), false);
  assert.equal(isKnown("Nobody Zzyzx", "1900–1990"), false);
});

test("scout relay: prompts carry the rules and the queries", () => {
  assert.match(step1Prompt(weakZones(2)).user, /blind_spot/);
  const p2 = step2Prompt([{ zone: "stale_data", query: "data freshness index", why: "x" }]);
  assert.match(p2.user, /data freshness index/);
  assert.match(p2.user, /Abbe \(1840\)/);
  assert.match(step3Prompt({ text: "a | b", sources: [] }).user, /gemini_answer/);
});

test("scout relay: off without keys or with switch", async () => {
  assert.equal((await relayRun({ SCOUT_RELAY: "0" })).status, "off");
  assert.equal((await relayRun({})).status, "off");
});

test("scout relay: Cyrillic names still match the Latin known list", () => {
  assert.equal(isKnown("Гарольд Иннис", "1894–1952"), true);
  assert.equal(isKnown("Пол Лазарсфельд", "1901–1976"), true);
  assert.equal(isKnown("Уолтер Липпман", "1889–1974"), true);
  assert.equal(isKnown("Курт Левин", "1890–1947"), true);
  assert.equal(isKnown("Иван Неизвестный", "1901–1976"), false);
});

test("scout: планировщику и поисковику даны семьи-близнецы (13.12.2026)", () => {
  assert.match(step1Prompt(weakZones(2)).user, /Jaccard/);
  assert.match(step2Prompt([{ zone: "stale_data", query: "q", why: "x" }]).user, /Bhattacharyya/);
  assert.ok(TWIN_FAMILIES.length >= 4);
});

test("scout: режим узкий каждый третий прогон, окно для фантазии всегда (13.12.2026)", () => {
  assert.equal(modeFor(21), "focused"); assert.equal(modeFor(20), "free");
  const f = step1Prompt(weakZones(2), "deepseek", "focused").user, fr = step1Prompt(weakZones(2), "deepseek", "free").user;
  assert.match(f, /burstiness/); assert.doesNotMatch(fr, /burstiness/);
  assert.match(f, /wild cards/); assert.match(fr, /wild cards/);
  assert.match(step2Prompt([{ zone: "stale_data", query: "q" }]).user, /Свободное окно/);
});

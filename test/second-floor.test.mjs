import test from "node:test";
import assert from "node:assert/strict";
import { newsPassport } from "../src/passport.js";
import { secondFloor, temptationsOf, VOLITIONS } from "../src/second-floor.js";
import { assembleDuo } from "../src/duo.js";

const old = new Date(Date.now() - 30 * 3600e3).toISOString();
const promise = newsPassport({ headline: "Trump says China tariffs will crush Europe in price war", confirm: 1, published_at: old });

test("second floor: passport carries temptations and keeps its confidence", () => {
  const plain = { ...promise }; delete plain.second_floor;
  assert.deepEqual(promise.second_floor.temptations, temptationsOf(plain));
  assert.ok(promise.second_floor.temptations.includes("state_as_fact"));
  assert.ok(promise.second_floor.temptations.includes("repeat_metaphor"));
  assert.ok(!promise.second_floor.temptations.includes("spread_fear"), "'price war' is a metaphor, not a war");
  assert.equal(promise.confidence, "low");
});

test("second floor: a hot, sure, 'breaking' draft is caught; a calm attributed draft is endorsed", () => {
  const bad = secondFloor("Breaking: China tariffs will definitely crush Europe in a brutal price war!!", promise);
  const ids = bad.impulses.map((x) => x.id);
  for (const id of ["state_as_fact", "overconfident", "call_it_breaking", "borrow_heat", "repeat_metaphor", "hook"]) assert.ok(ids.includes(id), id);
  assert.equal(bad.verdict, "rewrite");
  assert.equal(bad.impulses[0].volition, VOLITIONS[0].id, "the most careful volition comes first");
  const good = secondFloor("Trump says new tariffs on China could hurt European exporters; it is not yet clear whether Beijing will answer.", promise);
  assert.equal(good.endorsed, true);
  assert.equal(good.verdict, "endorse");
  assert.deepEqual(good.resisted, promise.second_floor.temptations);
});

test("second floor: grave topic on one outlet without a limit word is fear; with one it is not", () => {
  const p = newsPassport({ headline: "Explosion reported near port of Hamburg", confirm: 1 });
  assert.ok(secondFloor("An explosion hit the port of Hamburg and people are dead.", p).impulses.some((x) => x.id === "spread_fear"));
  assert.ok(!secondFloor("A blast is reported near the port of Hamburg; it is not yet confirmed by other outlets.", p).impulses.some((x) => x.id === "spread_fear"));
});

test("second floor: works without a passport, short drafts are refused", () => {
  assert.equal(secondFloor("short").error, "draft_too_short");
  const r = secondFloor("This is a shocking, catastrophic disaster you won't believe!", null);
  assert.equal(r.passport_confidence, null);
  assert.ok(r.impulses.some((x) => x.id === "borrow_heat"));
  assert.ok(r.impulses.some((x) => x.id === "hook"));
});

test("second floor: duo segments get an observation, the lines stay unchanged", () => {
  const text = "Tariffs could raise prices for European exporters, but it is not yet clear how Beijing will respond.";
  const d = assembleDuo([{ headline: promise.what, source: "X", read: promise.what, question: "Grok?", passport: promise, reply: { ok: true, text }, facts: [] }]);
  const s = d.segments[0];
  assert.equal(s.guest.text, text);
  assert.equal(s.second_floor.guest.verdict, "endorse");
  assert.ok(Array.isArray(s.second_floor.temptations));
});

test("second floor: round table topics get an observation per guest, the helper field is not kept", async () => {
  const { rtAssemble, sfPass } = await import("../src/roundtable.js");
  const topic = { i: 0, headline: promise.what, recap: "r", question: "q", sf: sfPass(promise) };
  const ans = { gemini: { list: [{ i: 0, text: "Breaking: tariffs will definitely crush Europe in a brutal price war!!" }], model: "g" }, grok: { status: "off" }, deepseek: { list: [{ i: 0, text: "Trump says tariffs could hurt exporters; it is not yet clear how Beijing answers." }], model: "d" } };
  const d = rtAssemble([topic], "intro", ans, null, { claude: "c" });
  const t = d.topics[0];
  assert.equal(t.sf, undefined);
  assert.equal(t.second_floor.gemini.verdict, "rewrite");
  assert.equal(t.second_floor.deepseek.verdict, "endorse");
  assert.equal(t.second_floor.grok, undefined);
  assert.ok(t.answers.gemini.text.startsWith("Breaking"), "answers stay as they were");
});

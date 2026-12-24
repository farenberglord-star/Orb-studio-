import { test } from "node:test";
import assert from "node:assert/strict";
import { draftSetting } from "../src/draft-setting.js";

test("draft setting: on the move wants short text, few numbers, no list", () => {
  assert.equal(draftSetting("Bitcoin is down 4 % today.", { listener: "on_the_move" }).on_the_move.ok, true);
  const long = draftSetting("- point one 1\n- point two 2\n- point three 3 " + "word ".repeat(50), { listener: "on_the_move" }).on_the_move;
  assert.deepEqual(long.flags, ["too_long", "too_many_numbers", "list_or_bullets"]);
});

test("draft setting: ongoing relationship flags ultimatum words; nothing asked gives null", () => {
  assert.deepEqual(draftSetting("I demand that you fix this immediately or else.", { relationship: "ongoing" }).ongoing_relationship.harsh_words, ["demand that", "immediately", "or else"]);
  assert.equal(draftSetting("Could you please fix it by Friday?", { relationship: "ongoing" }).ongoing_relationship.ok, true);
  assert.equal(draftSetting("text", {}), null);
});

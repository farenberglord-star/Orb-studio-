import test from "node:test";
import assert from "node:assert/strict";
import { CHAIN, askPrompt, answerPrompt, digestPrompt, intervalMs, blindspotRun, OWNER_QUESTION } from "../src/blindspot-dialogue.js";

test("blindspot: chain is Grok→Gemini, Gemini→Grok, Gemini→DeepSeek", () => {
  assert.deepEqual(CHAIN, [["grok", "gemini"], ["gemini", "grok"], ["gemini", "deepseek"]]);
  assert.equal(intervalMs({}), 24 * 3600e3);
});
test("blindspot: prompts carry owner's question and rules", () => {
  assert.match(askPrompt("grok", "gemini").user, /слепые зоны/);
  assert.ok(OWNER_QUESTION.includes("слепые зоны по ИИ-агентам"));
  const a = JSON.parse(answerPrompt("gemini", "grok", "Q?", []).user);
  assert.ok(a.rules.some((r) => /военных и медицинских/.test(r)));
  assert.ok(JSON.parse(digestPrompt([{ from: "grok", to: "gemini", question: "q", blind_spots: [] }]).user).turns.length === 1);
});
test("blindspot: off without keys or when switched off", async () => {
  assert.equal((await blindspotRun({ BLINDSPOT_DIALOGUE: "0" })).status, "off");
  assert.equal((await blindspotRun({})).status, "off");
});

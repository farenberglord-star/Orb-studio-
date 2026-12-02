import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { readingChecks } from "../src/reading-checks.js";
test("reading checks: only fired sensors, per radar and global", () => {
  const r = readingChecks({ dwork: { radars_resting_on_one: [{ radar: "geo", outlet: "tass", shift: -12 }] }, pinsker: { shifted: [{ radar: "energy", words_up: [{ word: "volcano" }] }] },
    brandenburg: { last_day: [{ radar: "geo", others_ratio: 0.5, quietest: [{ radar: "web", ratio: 0.3 }] }] }, kleinrock: { verdict: "load_comfortable" }, viterbi: { last_change_is_flicker: true, regime_now_reading: "storm", regime_now_most_likely: "nervous" } });
  assert.equal(r.per_radar.geo[0].check, "rests_on_one_outlet"); assert.match(r.per_radar.energy[0].says, /volcano/);
  assert.equal(r.global.length, 1); assert.equal(r.per_radar.web[0].check, "possibly_masked"); assert.equal(r.per_radar.crypto[0].check, "regime_flicker");
  assert.deepEqual(readingChecks({}).global, []);
});
test("reading checks wired into main answers", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /read_first: rc\.global/); assert.match(w, /reading_checks: rcs/); assert.match(w, /reading_checks: rc \}/);
});

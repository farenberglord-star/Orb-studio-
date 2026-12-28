import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { startRegime, shadowRegime, shadowReport, SHADOW_FROM, SHADOW_TO } from "../src/shadow-passport.js";
const H = 3600e3, A = Date.parse(SHADOW_FROM), row = (news, grave, other = "calm", x = {}) => ({ ts: A, regime: "nervous", checks: [{ id: "volatility", level: other }, { id: "hacks_regulators", level: news }], grave, vol: 1, spikes: 0, ...x });

test("shadow differs only in the news check and never hides storm or an unread check", () => {
  assert.equal(shadowRegime(row("nervous", 0)), "calm"); assert.equal(shadowRegime(row("nervous", 1)), "nervous");
  assert.equal(shadowRegime(row("storm", 1)), "storm"); assert.equal(shadowRegime(row("nervous", null)), "nervous");
  assert.equal(shadowRegime(row("nervous", 0, "nervous")), "nervous"); assert.equal(shadowRegime(row("calm", 0, "storm")), "storm");
});
test("report pairs each reading with the next 24 hours and counts the regime before a spike", () => {
  const rows = Array.from({ length: 96 }, (_, i) => row("nervous", 0, "calm", { ts: A + i * H / 2, vol: i >= 48 ? 1.5 : 1, spikes: i === 60 || i === 61 ? 1 : 0 }));
  const r = shadowReport(rows, A + 48 * H);
  assert.equal(r.status, "collecting"); assert.equal(r.readings, 96); assert.equal(r.differ_pct, 100); assert.equal(r.shadow.calm.share_pct, 100); assert.equal(r.active.nervous.checked_24h_later, 48);
  assert.equal(r.shadow.calm.restless_next_24h_pct, 100); assert.equal(r.price_spikes.starts, 1); assert.equal(r.price_spikes.regime_before.shadow.calm, 1); assert.equal(r.price_spikes.regime_before.active.nervous, 1);
  assert.deepEqual(r.mean_allowed_size_pct, { active: 50, shadow: 100 });
  assert.equal(shadowReport([], Date.parse(SHADOW_TO) + 25 * H).status, "ready_for_review"); assert.equal(shadowReport([], A).readings, 0);
});
test("the passport in force does not know about the shadow", () => {
  assert.doesNotMatch(readFileSync(new URL("../src/crypto-passport.js", import.meta.url), "utf8"), /shadow/i);
  assert.match(readFileSync(new URL("../src/worker.js", import.meta.url), "utf8"), /"\/api\/v1\/crypto-passport\/shadow"/);
});

test("the starting rule is rebuilt from the stored factor, so a later change of the live rule does not spoil the comparison", () => {
  assert.equal(startRegime(row("calm", 0, "calm", { regime: "calm", hot: 90 })), "nervous"); assert.equal(startRegime(row("nervous", 1, "calm", { hot: 40 })), "calm");
  assert.equal(startRegime(row("storm", 1, "calm", { regime: "storm", hot: 95 })), "storm"); assert.equal(startRegime(row("nervous", null, "calm", { hot: null })), "nervous");
});

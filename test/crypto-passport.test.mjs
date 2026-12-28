import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { cryptoPassport, regimeHistory, hacksUsualOf, graveHeadlines } from "../src/crypto-passport.js";

const NOW = Date.parse("2026-11-24T13:00:00Z");
const base = () => ({
  radar: { lvl: 66, prev: 64, fac: [["Регуляторы", 40], ["Взломы", 30], ["Волатильность", 27]], feed: [["12:00", "Bitcoin steady", "coindesk.com", 50, "x", NOW - 3600e3]], verify: [4] },
  sensors: { volatility: { coins: { BTC: { volatility_24h_vs_30d: 1.0 }, ETH: { volatility_24h_vs_30d: 1.1 }, XRP: { volatility_24h_vs_30d: 0.9 } }, spikes_24h: [] },
    derivatives: { change_24h_pct: 1, open_interest_btc: 2300, funding_relative_pct: 0.0003 }, usdc: { peg_deviation_pct: -0.02 } },
  anomalies: { enabled: true, signals: [] }, noise: { typical_24h_change: 4, large_24h_change_p90: 8 }, radarHist: [], oiPast: { oi_btc: 2290, ts: NOW - 24 * 3600e3 }, now: NOW,
});
test("all checks calm → calm, full size, never a direction", () => {
  const p = cryptoPassport(base());
  assert.equal(p.regime, "calm"); assert.equal(p.new_trade_size_pct_of_plan, 100); assert.equal(p.checks.length, 6);
  assert.doesNotMatch(JSON.stringify(p.order) + p.rule, /\b(buy|sell|long|short)\b(?! signal)/i);
  assert.match(p.not_a_signal, /Not a buy or sell signal/);
});
test("the worst check decides; an unread check counts as nervous", () => {
  const a = base(); a.sensors.volatility.coins.ETH.volatility_24h_vs_30d = 1.67;
  assert.equal(cryptoPassport(a).regime, "nervous"); assert.deepEqual(cryptoPassport(a).drivers, ["volatility"]);
  const b = base(); delete b.sensors.usdc; const pb = cryptoPassport(b); assert.equal(pb.regime, "nervous"); assert.equal(pb.new_trade_size_pct_of_plan, 50);
  const c = base(); c.sensors.volatility.spikes_24h = [{ coin: "BTC", hour_end: new Date(NOW - 2 * 3600e3).toISOString(), z: 7 }];
  assert.equal(cryptoPassport(c).regime, "storm"); assert.equal(cryptoPassport(c).new_trade_size_pct_of_plan, 0);
  const d = base(); d.sensors.usdc.peg_deviation_pct = -0.8; assert.equal(cryptoPassport(d).regime, "storm");
});
test("radar storm only when a large move held for two hours (as the anomaly detector)", () => {
  const a = base(); a.radar.lvl = 76; a.radar.prev = 64;
  assert.equal(cryptoPassport(a).checks.find((x) => x.id === "radar").level, "nervous");
  a.radarHist = [{ ts: NOW - 25 * 3600e3, k: 64 }, ...[4, 3, 2, 1].map((h) => ({ ts: NOW - h * 18e5, k: 76 }))];
  assert.equal(cryptoPassport(a).checks.find((x) => x.id === "radar").level, "storm");
});
test("hacks factor > 80 is storm only with a confirmed grave headline in 6 h", () => {
  const a = base(); a.radar.fac = [["Взломы", 85], ["Регуляторы", 40]];
  assert.equal(cryptoPassport(a).checks.find((x) => x.id === "hacks_regulators").level, "calm"); // с 28.12.2026: один шум слов не даёт «нервно»
  a.radar.feed = [["12:00", "Exchange hacked, withdrawals suspended", "coindesk.com", 90, "x", NOW - 3600e3]]; a.radar.verify = [3];
  assert.equal(cryptoPassport(a).regime, "storm");
});
test("regime history and wiring", () => {
  const h = regimeHistory([{ ts: 1, regime: "calm" }, { ts: 2, regime: "calm" }, { ts: 3, regime: "nervous" }]);
  assert.equal(h.changes.length, 2); assert.equal(h.changes[0].regime, "nervous"); assert.equal(h.hours_by_regime_7d.calm, 1);
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /\/api\/v1\/crypto-passport/); assert.match(w, /get_crypto_passport/); assert.match(w, /cryptoPassportRecord/);
});
import { ruinTable, longestDownStreak } from "../src/crypto-passport.js";
import { newsPassport } from "../src/passport.js";
import { afterCorrectionReport, CORRECTION_RE } from "../src/harman.js";
test("ruin grows with the share at risk (Lundberg): 10 losses cost ~10x more at 5% than at 0.5%", () => {
  assert.equal(longestDownStreak([5, 4, 3, 4, 3, 2, 1, 0]), 4);
  const t = ruinTable({ BTC: 7, ETH: 9, XRP: null });
  const r05 = t.capital_left_pct.find((x) => x.risk_per_trade_pct === 0.5), r5 = t.capital_left_pct.find((x) => x.risk_per_trade_pct === 5);
  assert.equal(r05.after_10_losses, 95.1); assert.equal(r5.after_10_losses, 59.9); assert.ok("after_9_losses" in r5);
  assert.match(t.caveat, /Not a forecast/);
  assert.ok(cryptoPassport({ ...base(), streaks: { BTC: 7 } }).ruin.capital_left_pct.length === 4);
});
test("evidence chain names the weakest link and does not change confidence (Wigmore, Jerome Frank)", () => {
  const p = newsPassport({ headline: "Minister says new tax plan will cut prices", confirm: 1 });
  assert.equal(p.chain.weakest.link, "voices"); assert.equal(p.chain.links.length, 6);
  const q = newsPassport({ headline: "Earthquake of magnitude 6.1 hits central Italy", confirm: 5, published_at: new Date().toISOString() });
  assert.ok(!q.chain.weakest || q.chain.weakest.link !== "voices");
});
test("a correction does not erase (Lee Ross): story still seen 6 h after the correction counts as kept going", () => {
  const now = Date.parse("2026-11-24T12:00:00Z"), h = 3600e3;
  const st = { k: "a", headline: "Exchange reports massive hack of customer wallets overnight", first_ts: now - 40 * h, last_ts: now - 2 * h };
  const c = { k: "b", headline: "Exchange denies massive hack of customer wallets, says funds safe", first_ts: now - 30 * h, last_ts: now - 30 * h };
  assert.ok(CORRECTION_RE.test(c.headline));
  const r = afterCorrectionReport([st, c], [c], now);
  assert.equal(r.stories_with_correction, 1); assert.equal(r.kept_going_after, 1); assert.equal(r.verdict, "collecting");
});

test("minker: withdrawal lag is reported next to the correction count", () => {
  const now = Date.now(), h = 3600e3, st = { k: "a", headline: "Minister confirms Nordic pipeline repair completed", first_ts: now - 40 * h, last_ts: now - 10 * h, radar: "geo" };
  const c = { k: "b", headline: "Minister denies Nordic pipeline repair completed claim", first_ts: now - 30 * h, last_ts: now - 29 * h, radar: "geo" };
  const r = afterCorrectionReport([st, c], [c], now);
  if (r.stories_with_correction) assert.equal(r.minker.median_hours_until_withdrawn, 10);
  assert.equal(afterCorrectionReport([], [], now).minker.median_hours_until_withdrawn, null);
});

test("anomalies check counts only crypto-related signals; a falling radar or power swing is not a storm", () => {
  const a = base(); a.anomalies.signals = [
    { type: "value_power_swing", change_pct: -44 },
    { type: "value_radar_jump", radar: "crypto", from: 71, to: 59 },
    { type: "value_radar_jump", radar: "geo", from: 50, to: 70 },
    { type: "value_gas_withdrawal" }];
  assert.equal(cryptoPassport(a).checks.find((x) => x.id === "anomalies").level, "calm");
  const b = base(); b.anomalies.signals = [{ type: "value_radar_jump", radar: "crypto", from: 60, to: 72 }, { type: "value_crypto_spike", coin: "BTC" }];
  assert.equal(cryptoPassport(b).checks.find((x) => x.id === "anomalies").level, "storm");
  const c = base(); c.anomalies.signals = [{ type: "value_alarm_factor", radar: "crypto", factor: "Взломы" }, { type: "value_alarm_factor", radar: "web", factor: "x" }];
  assert.equal(cryptoPassport(c).checks.find((x) => x.id === "anomalies").level, "nervous");
});

test("a falling crypto radar is calm, even a large drop held for two hours", () => {
  const a = base(); a.radar.lvl = 59; a.radar.prev = 71;
  a.radarHist = [{ ts: NOW - 25 * 3600e3, k: 71 }, ...[4, 3, 2, 1].map((h) => ({ ts: NOW - h * 18e5, k: 59 }))];
  const r = cryptoPassport(a).checks.find((x) => x.id === "radar");
  assert.equal(r.level, "calm"); assert.equal(r.value.change_24h, -12); assert.equal(r.value.large_move_held_2h, false);
});
test("derivatives check uses real open interest change, not the price change (Grokbot report 23.12.2026)", () => {
  const a = base(); a.oiPast = null; a.sensors.derivatives = { change_24h_pct: 1, open_interest_btc: 2300, funding_relative_pct: 0.0003 };
  const c0 = cryptoPassport(a).checks.find((x) => x.id === "derivatives");
  assert.equal(c0.level, "nervous"); assert.equal(c0.value.open_interest_24h_ago_btc, null); assert.equal(c0.value.price_change_24h_pct, 1);
  a.oiPast = { oi_btc: 2000, ts: NOW - 24 * 3600e3 }; const c1 = cryptoPassport(a).checks.find((x) => x.id === "derivatives");
  assert.equal(c1.value.open_interest_change_24h_pct, 15); assert.equal(c1.level, "nervous");
  a.oiPast = { oi_btc: 2280, ts: NOW - 23 * 3600e3 }; const p = cryptoPassport(a);
  assert.equal(p.checks.find((x) => x.id === "derivatives").level, "calm"); assert.equal(p.oi_btc, 2300);
  a.oiPast = { oi_btc: 2280, ts: NOW - 30 * 3600e3 }; assert.equal(cryptoPassport(a).checks.find((x) => x.id === "derivatives").level, "nervous");
  a.sensors.derivatives.stale = true; assert.equal(cryptoPassport(a).oi_btc, null);
});

const HR = (a) => cryptoPassport(a).checks.find((x) => x.id === "hacks_regulators");
test("hacks: word noise is calm, a confirmed grave headline is not, an unread confirmation is not calm either (#39)", () => {
  const a = base(); a.radar.fac = [["Взломы", 100], ["Регуляторы", 46], ["Неплатёжеспособность", 20]];
  assert.equal(HR(a).level, "calm");
  a.radar.feed = [["10:20", "Lido moves $400 million in ether after contractor breach", "coindesk.com", 85, "x", NOW - 9 * 3600e3]]; a.radar.verify = [1];
  a.hacksUsual = { median: 98, days: 20 }; assert.equal(HR(a).level, "calm"); assert.equal(HR(a).value.not_checked, 1); // обычный уровень и так высокий
  a.hacksUsual = { median: 50, days: 20 }; assert.equal(HR(a).level, "nervous"); assert.equal(HR(a).value.above_usual, 50);
  a.graveVoices = [{ title: a.radar.feed[0][1], n: 1 }]; assert.equal(HR(a).level, "calm"); // проверено: одно издание
  a.graveVoices = [{ title: a.radar.feed[0][1], n: 6 }]; const h = HR(a); assert.equal(h.level, "nervous"); assert.equal(h.value.confirmed[0].outlets, 6);
  a.graveVoices = null; a.hacksUsual = null; assert.equal(HR(a).level, "nervous"); // обычный уровень неизвестен
});
test("hacks: wide confirmation alone never makes a storm; roundups and old stories are not events", () => {
  const a = base(); a.radar.fac = [["Взломы", 100]]; a.radar.feed = [["12:00", "Exchange hacked, withdrawals suspended", "coindesk.com", 90, "x", NOW - 3600e3]]; a.radar.verify = [1];
  a.graveVoices = [{ title: a.radar.feed[0][1], n: 9 }]; assert.equal(HR(a).level, "nervous");
  a.radar.feed = [["02:41", "Coinbase’s Christmas exploit, Bitcoin’s Santa rally: Hodler’s Digest", "cointelegraph.com", 85, "x", NOW - 3600e3], ["x", "Bridge drained", "a", 85, "x", NOW - 30 * 3600e3]];
  assert.deepEqual(graveHeadlines(a.radar, NOW), []);
});
test("usual level: median without the last day; the reference block changes nothing", () => {
  const rows = [...Array(20)].map((_, i) => ({ ts: NOW - (i + 1) * 864e5, v: i < 10 ? 100 : 40 })); rows.push({ ts: NOW - 3600e3, v: 0 });
  assert.deepEqual(hacksUsualOf(rows, NOW), { median: 70, days: 20, readings: 20 }); assert.equal(hacksUsualOf([], NOW), null); assert.equal(hacksUsualOf([{ ts: NOW - 2 * 864e5, v: null }], NOW), null);
  const p = cryptoPassport({ ...base(), reference: { macro: { status: "unavailable" } } }), q = cryptoPassport(base());
  assert.equal(p.regime, q.regime); assert.deepEqual(p.checks, q.checks); assert.ok(p.reference); assert.equal(q.reference, undefined);
});

test("derivatives: median of large venues; Kraken only when they are silent; one venue — the higher of the two (28.12.2026)", () => {
  const get = (o) => cryptoPassport({ ...base(), ...o }).checks.find((x) => x.id === "derivatives"), kr = { oi_btc: 1900, ts: NOW - 24 * 3600e3 }; // Kraken +21 %
  const m = (oi, venues, f = 0.01) => ({ oi_change_24h_pct: oi, oi_venues: venues, funding_8h_pct: f });
  assert.equal(get({ oiPast: kr }).level, "nervous"); assert.equal(get({ oiPast: kr }).value.basis, "kraken_futures_only");
  assert.equal(get({ oiPast: kr, market: m(1, { okx: 0, bybit: 2 }) }).level, "calm"); assert.equal(get({ oiPast: kr, market: m(1, { okx: 1 }) }).level, "nervous");
  assert.equal(get({ market: m(12, { okx: 12, bybit: 12 }, 0.03) }).level, "nervous"); assert.equal(get({ market: m(12, { okx: 12, bybit: 12 }, -0.05) }).level, "storm");
  assert.equal(get({ oiPast: null, market: m(1, { okx: 0, bybit: 2 }) }).level, "calm"); assert.equal(get({ oiPast: null }).level, "nervous");
});
test("USDT stands next to USDC: the worse decides, unread is nervous, an old copy without the field changes nothing", () => {
  const lv = (usdt) => { const b = base(); if (usdt !== undefined) b.sensors.usdc.usdt = usdt; return cryptoPassport(b).checks.find((x) => x.id === "stablecoin_peg").level; };
  assert.equal(lv(undefined), "calm"); assert.equal(lv({ peg_deviation_pct: -0.03 }), "calm"); assert.equal(lv({ peg_deviation_pct: -0.104 }), "calm"); assert.equal(lv({ peg_deviation_pct: -0.2 }), "calm"); assert.equal(lv({ peg_deviation_pct: -0.21 }), "nervous"); assert.equal(lv({ peg_deviation_pct: 0.9 }), "storm"); assert.equal(lv(null), "nervous");
});

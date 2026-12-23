import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { cleanScan, scanCheck, paperOutcome, paperReport } from "../src/crypto-risk-scan.js";
import { cryptoPassport } from "../src/crypto-passport.js";

const NOW = Date.parse("2026-12-22T18:00:00Z");
const base = () => ({
  radar: { lvl: 66, prev: 64, fac: [["Регуляторы", 40], ["Взломы", 30]], feed: [], verify: [] },
  sensors: { volatility: { coins: { BTC: { volatility_24h_vs_30d: 1.0 } }, spikes_24h: [] }, derivatives: { change_24h_pct: 1, open_interest_btc: 2300, funding_relative_pct: 0.0003 }, usdc: { peg_deviation_pct: -0.02 } },
  anomalies: { enabled: true, signals: [] }, noise: { typical_24h_change: 4, large_24h_change_p90: 8 }, radarHist: [], oiPast: { oi_btc: 2290, ts: NOW - 24 * 3600e3 }, now: NOW,
});

test("scan input is validated; paper forecast is kept apart", () => {
  assert.ok(cleanScan({ level: "panic", reason_ru: "x" }, NOW).error);
  assert.ok(cleanScan({ level: "calm" }, NOW).error);
  const r = cleanScan({ level: "nervous", reason_ru: "ФРС через 3 ч", until: "2026-12-22T22:00:00Z", events: [{ title: "Fed decision", when: "2026-12-22T19:00:00Z", source_url: "http://x" }], paper: { direction: "up", confidence: 1.7 } }, NOW);
  assert.equal(r.scan.level, "nervous"); assert.equal(r.scan.events[0].source_url, null); assert.equal(r.paper.confidence, 1); assert.equal(r.paper.asset, "BTC");
  assert.equal(cleanScan({ level: "calm", reason_ru: "x", until: "2026-12-22T10:00:00Z" }, NOW).scan.until, null);
});

test("event scan only restricts: absent until configured, unread or stale = nervous, holds until its end", () => {
  assert.equal(cryptoPassport(base()).checks.length, 6);
  const p0 = cryptoPassport({ ...base(), scanConfigured: true });
  assert.equal(p0.checks.length, 7); assert.equal(p0.regime, "nervous"); assert.deepEqual(p0.drivers, ["event_scan"]);
  const calm = { at: NOW - 3600e3, level: "calm", reason_ru: "ничего крупного" };
  assert.equal(cryptoPassport({ ...base(), scanConfigured: true, scan: calm }).regime, "calm");
  const storm = { at: NOW - 3600e3, level: "storm", reason_ru: "Kraken: серьёзный сбой", until: NOW + 3600e3, test: true };
  const ps = cryptoPassport({ ...base(), scanConfigured: true, scan: storm });
  assert.equal(ps.regime, "storm"); assert.equal(ps.new_trade_size_pct_of_plan, 0); assert.match(ps.checks[6].say_ru, /^ТЕСТ: /);
  assert.equal(scanCheck({ ...storm, until: NOW - 60e3 }, NOW).level, "calm");
  assert.equal(scanCheck({ ...calm, at: NOW - 15 * 3600e3 }, NOW).level, "nervous");
  // calm scan never lifts a nervous sensor check
  const b = base(); delete b.sensors.usdc; assert.equal(cryptoPassport({ ...b, scanConfigured: true, scan: calm }).regime, "nervous");
});

test("paper forecasts are scored against simple rivals and need 4 weeks and 40 checks", () => {
  assert.deepEqual(paperOutcome(100, 102), { change_pct: 2, actual: "up" });
  assert.equal(paperOutcome(100, 99.5).actual, "flat"); assert.equal(paperOutcome(0, 1), null);
  const rows = Array.from({ length: 10 }, (_, i) => ({ ts: NOW - i * 864e5, direction: "up", actual: i % 2 ? "up" : "down", price_at: 1 }));
  const r = paperReport(rows, NOW);
  assert.equal(r.checked, 10); assert.equal(r.hit_rate, 50); assert.match(r.verdict, /мало данных/); assert.match(r.not_a_signal, /never used for trading/);
});

test("wiring: endpoint, token, D1 tables, resolution in the passport tick", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  for (const x of ["/api/v1/crypto-risk-scan", "/api/v1/paper-signals", "CRYPTO_SCAN_TOKEN", "crypto_risk_scan", "paper_signals", "paperResolve(env)", "timingSafeEqual"]) assert.ok(w.includes(x), x);
});

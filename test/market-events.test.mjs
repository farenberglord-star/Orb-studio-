import { test } from "node:test";
import assert from "node:assert/strict";
import { marketEventCheck, parseKrakenStatus, RATE_DECISIONS } from "../src/market-events.js";
import { cryptoPassport } from "../src/crypto-passport.js";
const T = (s) => Date.parse(s), ok = (now, status = "online") => ({ status, at: now });

test("Kraken status: online calm, halted storm, unknown or unread nervous", () => {
  const now = T("2027-01-10T12:00:00Z");
  assert.equal(marketEventCheck(ok(now), now).level, "calm");
  assert.equal(marketEventCheck(ok(now, "post_only"), now).level, "nervous");
  for (const s of ["cancel_only", "maintenance"]) assert.equal(marketEventCheck(ok(now, s), now).level, "storm");
  assert.equal(marketEventCheck(ok(now, "strange"), now).level, "nervous");
  assert.equal(marketEventCheck(null, now).level, "nervous");
  assert.equal(marketEventCheck({ status: "online", at: now - 2 * 3600e3 }, now).level, "nervous");
  assert.equal(parseKrakenStatus({ error: [], result: { status: "online" } }), "online");
  assert.equal(parseKrakenStatus({ error: ["EService:Unavailable"] }), null); assert.equal(parseKrakenStatus(null), null);
});
test("rate decisions: nervous 12 h before to 2 h after; an exhausted calendar is not calm", () => {
  const at = (s) => marketEventCheck(ok(T(s)), T(s));
  assert.equal(at("2027-01-27T06:59:00Z").level, "calm"); assert.equal(at("2027-01-27T07:00:00Z").level, "nervous");
  assert.equal(at("2027-01-27T21:00:00Z").level, "nervous"); assert.equal(at("2027-01-27T21:01:00Z").level, "calm");
  assert.match(at("2027-01-27T10:00:00Z").say_ru, /ФРС.*20:00/); assert.match(at("2027-06-10T10:00:00Z").say_ru, /ЕЦБ.*14:15/);
  assert.equal(at("2028-01-10T12:00:00Z").level, "nervous");
});
test("decision times are 14:00 in Washington and 14:15 in Frankfurt all year", () => {
  for (const d of RATE_DECISIONS) assert.equal(new Date(d.at).toLocaleTimeString("en-GB", { timeZone: d.org === "Fed" ? "America/New_York" : "Europe/Berlin", hour: "2-digit", minute: "2-digit" }), d.org === "Fed" ? "14:00" : "14:15", d.at);
});
test("in the passport the check only restricts", () => {
  const now = T("2027-01-10T12:00:00Z"), b = { radar: { lvl: 66, prev: 64, fac: [["Взломы", 30]], feed: [], verify: [] }, sensors: { volatility: { coins: { BTC: { volatility_24h_vs_30d: 1 } }, spikes_24h: [] }, derivatives: { open_interest_btc: 2300, funding_relative_pct: 0.0003 }, usdc: { peg_deviation_pct: 0 } }, anomalies: { enabled: true, signals: [] }, oiPast: { oi_btc: 2290, ts: now - 24 * 3600e3 }, now };
  assert.equal(cryptoPassport(b).checks.length, 6);
  assert.equal(cryptoPassport({ ...b, krakenStatus: ok(now) }).regime, "calm");
  const s = cryptoPassport({ ...b, krakenStatus: ok(now, "maintenance") }); assert.equal(s.regime, "storm"); assert.equal(s.new_trade_size_pct_of_plan, 0); assert.deepEqual(s.drivers, ["exchange_and_rates"]);
  assert.equal(cryptoPassport({ ...b, radar: null, krakenStatus: ok(now) }).regime, "nervous");
});

test("US releases: 12 CPI and 12 jobs dates, Washington time in UTC, an ended list is not 'nothing planned'", async () => {
  const { US_RELEASES, releaseCalendar } = await import("../src/market-events.js");
  assert.equal(US_RELEASES.filter((x) => x.kind === "cpi").length, 12); assert.equal(US_RELEASES.filter((x) => x.kind === "jobs").length, 12);
  for (const x of US_RELEASES) assert.equal(new Date(x.at).toLocaleTimeString("en-GB", { timeZone: "America/New_York", hour: "2-digit", minute: "2-digit" }), "08:30");
  const r = releaseCalendar(Date.parse("2026-12-28T20:00:00Z")); assert.equal(r.next_jobs.at, "2027-01-08T13:30:00.000Z"); assert.equal(r.next_cpi.at, "2027-01-13T13:30:00.000Z"); assert.equal(r.within_12h, false);
  assert.equal(releaseCalendar(Date.parse("2027-01-08T10:00:00Z")).within_12h, true); assert.equal(releaseCalendar(Date.parse("2027-12-11T00:00:00Z")).status, "calendar_ended");
});

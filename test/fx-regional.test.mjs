import test from "node:test";
import assert from "node:assert/strict";
import { parseNbu, summarize, select, isoDate, nbuUrl, AGENT_RULE } from "../src/fx-regional.js";
// Форма ответа НБУ по проверке 29.12.2026 (числа близки к тем дням); последние записи — негодные
const R = (cc, rate, kind = "currency", date = "30.12.2026", special = null, r030 = 1) => ({ r030, txt: "назва " + cc, rate, cc, exchangedate: date, special, kind });
const DATA = [R("USD", 41.85, "currency", "30.12.2026", "N", 840), R("EUR", 43.62), R("PLN", 10.21), R("JPY", 0.27627), R("HUF", 0.131353), R("XAU", 108500.5, "metal"), R("XDR", 55.9, "sdr"),
  R("bad", 1), R("RON", "n/a"), { cc: "MDL", rate: 2.3 }, null, R("EUR", 99)];
const NOW = Date.parse("2026-12-29T15:00:00Z");
test("fx nbu: date to ISO, effective date ahead of today, rates per 1 unit", () => {
  assert.equal(isoDate("30.12.2026"), "2026-12-30"); assert.equal(isoDate("2026-12-30"), null);
  const d = summarize(parseNbu(DATA), null, NOW);
  assert.equal(d.ok, true); assert.equal(d.effective_date, "2026-12-30"); assert.equal(d.published_ahead, true);
  assert.equal(d.currencies.find((x) => x.cc === "JPY").rate_uah, 0.27627); assert.equal(d.currencies.find((x) => x.cc === "HUF").rate_uah, 0.131353);
  assert.equal(d.currencies.find((x) => x.cc === "EUR").rate_uah, 43.62); // первый EUR, дубль отброшен
  assert.equal(summarize(parseNbu(DATA), null, Date.parse("2026-12-30T10:00:00Z")).published_ahead, false);
});
test("fx nbu: empty list for a date without a rate is said, not zero", () => {
  const d = summarize(parseNbu([]), null, NOW); assert.equal(d.ok, false); assert.match(d.reason, /empty list/);
  assert.equal(parseNbu("not json").length, 0);
  assert.equal(nbuUrl("2026-12-30"), "https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?date=20261230&json");
});
test("fx nbu: special N does not break the parser, bad rows out", () => {
  const s = parseNbu(DATA);
  assert.deepEqual(s.map((x) => x.cc), ["EUR", "HUF", "JPY", "PLN", "USD", "XAU", "XDR"]);
  assert.equal(s.find((x) => x.cc === "USD").special, "N"); assert.equal(s.find((x) => x.cc === "EUR").special, null); assert.equal(s.find((x) => x.cc === "USD").code, 840);
});
test("fx nbu: currencies, metals (troy ounce) and SDR apart; change to previous day", () => {
  const prev = parseNbu([R("EUR", 43.0, "currency", "29.12.2026"), R("USD", 41.85, "currency", "29.12.2026")]);
  const d = summarize(parseNbu(DATA), prev, NOW);
  assert.equal(d.metals.length, 1); assert.equal(d.metals[0].cc, "XAU"); assert.match(d.metals[0].unit, /troy ounce/);
  assert.equal(d.sdr.length, 1); assert.equal(d.sdr[0].cc, "XDR"); assert.equal(d.currencies.length, 5);
  const eur = d.currencies.find((x) => x.cc === "EUR"); assert.equal(eur.prev_date, "2026-12-29"); assert.equal(eur.change_pct, 1.44);
  assert.equal(d.currencies.find((x) => x.cc === "PLN").change_pct, undefined);
});
test("fx nbu: currency filter, unknown currency is named", () => {
  const d = summarize(parseNbu(DATA), null, NOW);
  const e = select(d, "eur,xau"); assert.deepEqual([...e.currencies, ...e.metals].map((x) => x.cc), ["EUR", "XAU"]); assert.equal(e.note, undefined);
  const n = select(d, "RON"); assert.equal(n.rates_count, 0); assert.match(n.note, /No NBU rate for RON/); assert.match(n.note, /Known: EUR/);
  assert.equal(select(d, "all"), d);
  assert.match(AGENT_RULE, /effective_date/); assert.match(AGENT_RULE, /not the price at an exchange office/);
});
test("fx nbu: radio money topic takes the NBU line from the sensors page", async () => {
  const { sensorFacts, SENSOR_TOPICS } = await import("../src/radio.js"), { SENS_W } = await import("../src/sensors_i18n.js");
  assert.ok(SENSOR_TOPICS.money.includes("nbu"));
  for (const l of ["ru", "de", "en"]) { const W = SENS_W[l], line = `${W.nbu} ${W.nbuFor} 29: 48,029 ${W.uahPer("EUR")} (${W.dayCh} +0,20 %)`;
    assert.deepEqual(sensorFacts(`<ul><li>${line}</li></ul>`, W).money, [line]); assert.equal(typeof W.uahPer("USD"), "string"); }
});

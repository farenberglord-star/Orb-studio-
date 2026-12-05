import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { marketStress, parseFredCsv, parseEcbJson, parseStooqCsv, MARKET_SERIES, MARKET_LIVE } from "../src/markets.js";

const NOW = Date.parse("2026-12-05T18:00:00Z");
const days = (n) => Array.from({ length: n }, (_, i) => new Date(Date.parse("2026-12-04T00:00:00Z") - (n - 1 - i) * 864e5).toISOString().slice(0, 10));
const flat = (v, n = 25) => days(n).map((d) => [d, v]);
const calmSeries = () => ({ SP500: flat(6000), NASDAQCOM: flat(20000), VIXCLS: flat(15), BAMLH0A0HYM2: flat(3), BAMLHE00EHYIOAS: flat(3.2), DGS10: flat(4.5) });

test("FRED csv: dots and blanks are skipped, not zero", () => {
  assert.deepEqual(parseFredCsv("observation_date,SP500\n2026-12-03,6010.5\n2026-12-04,.\n2026-12-05,\n"), [["2026-12-03", 6010.5]]);
  assert.deepEqual(parseFredCsv(""), []);
});

test("ECB jsondata is read by date", () => {
  const j = { dataSets: [{ series: { "0:0": { observations: { 0: [5000], 1: [4900] } } } }], structure: { dimensions: { observation: [{ id: "TIME_PERIOD", values: [{ id: "2026-12-03" }, { id: "2026-12-04" }] }] } } };
  assert.deepEqual(parseEcbJson(j), [["2026-12-03", 5000], ["2026-12-04", 4900]]);
  assert.deepEqual(parseEcbJson({}), []);
});

test("all calm → calm; crypto storm alone → crypto_only", () => {
  const m = marketStress({ series: calmSeries(), crypto: "storm", now: NOW });
  assert.equal(m.regime, "calm"); assert.equal(m.status, "ok"); assert.equal(m.spillover, "crypto_only");
  assert.equal(m.checks.length, Object.keys(MARKET_SERIES).length + Object.keys(MARKET_LIVE).length); assert.deepEqual(m.unread, Object.keys(MARKET_LIVE));
  assert.doesNotMatch(JSON.stringify(m), /\b(buy now|sell now)\b/i);
});

test("a 3% stock fall is storm and, with crypto unsettled, the storm is spreading", () => {
  const s = calmSeries(); s.NASDAQCOM[s.NASDAQCOM.length - 1][1] = 19300; // −3.5 %
  const m = marketStress({ series: s, crypto: "nervous", now: NOW });
  assert.equal(m.regime, "storm"); assert.equal(m.stocks, "storm"); assert.equal(m.credit, "calm");
  assert.deepEqual(m.drivers, ["NASDAQCOM"]); assert.equal(m.spillover, "spreading");
});

test("drawdown, VIX, credit spread and a sharp yield move each count", () => {
  const a = calmSeries(); a.SP500 = a.SP500.map(([d], i) => [d, i < 15 ? 6000 : 5650]); // −5.8 % от максимума, день 0 %
  assert.equal(marketStress({ series: a, now: NOW }).regime, "nervous");
  const b = calmSeries(); b.VIXCLS[b.VIXCLS.length - 1][1] = 31; assert.equal(marketStress({ series: b, now: NOW }).regime, "storm");
  const c = calmSeries(); c.BAMLHE00EHYIOAS[c.BAMLHE00EHYIOAS.length - 1][1] = 3.7; const mc = marketStress({ series: c, now: NOW });
  assert.equal(mc.regime, "nervous"); assert.equal(mc.credit, "nervous"); assert.equal(mc.spillover, null);
  const d = calmSeries(); d.DGS10[d.DGS10.length - 1][1] = 3.95; assert.equal(marketStress({ series: d, now: NOW }).regime, "storm"); // −0.55 п. п. тоже резкий ход
  const e = calmSeries(); e.BAMLH0A0HYM2[e.BAMLH0A0HYM2.length - 1][1] = 2.5; assert.equal(marketStress({ series: e, now: NOW }).regime, "calm"); // сужение спреда не тревога
});

test("stale or missing series are unread, not calm; nothing read is no_signal", () => {
  const s = calmSeries(); delete s.NASDAQCOM; s.VIXCLS = s.VIXCLS.map(([d, v]) => [d.replace("2026-12", "2026-10"), v]);
  const m = marketStress({ series: s, crypto: "calm", now: NOW });
  assert.deepEqual(m.unread.filter((x) => !x.startsWith("^")).sort(), ["NASDAQCOM", "VIXCLS"]); assert.equal(m.regime, "calm");
  const none = marketStress({ series: {}, crypto: "storm", now: NOW });
  assert.equal(none.regime, null); assert.equal(none.status, "no_signal"); assert.equal(none.spillover, null);
});

test("worker wires the sensor: route, MCP tool, announcement, anomaly signal", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /p === "\/api\/v1\/markets"/);
  assert.match(w, /name: "get_market_stress"/);
  assert.match(w, /tool: "get_market_stress"/);
  assert.match(w, /New since 05\.12\.2026: get_market_stress/);
  assert.match(w, /type: "value_market_stress"/);
  assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), /get_market_stress/);
});

test("politics radar has the emergency-measures factor with translations", async () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /"Экстренные меры": \{ w: 80/);
  const { RADAR_FAC_I18N } = await import("../src/radar-i18n.js");
  assert.deepEqual(RADAR_FAC_I18N["Экстренные меры"], ["Notmaßnahmen", "Emergency measures"]);
});

test("Stooq quotes: columns by name, N/D skipped; intraday fall vs previous close counts the same day", () => {
  const csv = "Symbol,Date,Time,Open,High,Low,Close,Prev\n^DAX,2026-12-04,17:35:00,24000,24100,22900,23000,24050\n^NKX,N/D,N/D,N/D,N/D,N/D,N/D,N/D\n^SPX,2026-12-04,22:00:00,6000,6010,5900,5950,N/D\n";
  const q = parseStooqCsv(csv);
  assert.deepEqual(Object.keys(q).sort(), ["^dax", "^spx"]); assert.equal(q["^dax"].prev, 24050); assert.equal(q["^spx"].prev, null);
  const m = marketStress({ series: calmSeries(), live: q, crypto: "storm", now: NOW });
  const dax = m.checks.find((c) => c.id === "^dax"), spx = m.checks.find((c) => c.id === "^spx");
  assert.equal(dax.level, "storm"); assert.equal(dax.value.basis, "prev_close"); assert.equal(spx.value.basis, "open"); assert.equal(spx.level, "calm");
  assert.equal(m.regime, "storm"); assert.equal(m.stocks, "storm"); assert.equal(m.spillover, "spreading"); assert.ok(m.unread.includes("^nkx"));
  assert.deepEqual(parseStooqCsv(""), {}); assert.deepEqual(parseStooqCsv("garbage"), {});
});

test("drill fixes: USDC depeg signal, insolvency and market-crash factors, passport reads insolvency", async () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /type: "value_stablecoin_depeg"/);
  assert.match(w, /"Неплатёжеспособность": \{ w: 85/); assert.match(w, /"Обвал рынков": \{ w: 80/);
  const { RADAR_FAC_I18N } = await import("../src/radar-i18n.js");
  assert.ok(RADAR_FAC_I18N["Неплатёжеспособность"] && RADAR_FAC_I18N["Обвал рынков"]);
  const { cryptoPassport } = await import("../src/crypto-passport.js");
  const p = cryptoPassport({ radar: { lvl: 60, prev: 60, fac: [["Регуляторы", 20], ["Взломы", 20], ["Неплатёжеспособность", 70]], feed: [] }, sensors: {}, anomalies: { enabled: true, signals: [] }, now: NOW });
  const hr = p.checks.find((c) => c.id === "hacks_regulators"); assert.equal(hr.level, "nervous"); assert.equal(hr.value.insolvency, 70);
  const { describeSignal } = await import("../src/duo.js");
  assert.match(describeSignal({ type: "value_stablecoin_depeg", peg_deviation_pct: -0.6 }), /0\.6% away from the dollar/);
});

test("budget radar: '*zins' matches inside compound words, savings and deposits factor exists", async () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /if \(k\[0\] === "\*"\) return t\.includes\(k\.slice\(1\)\);/);
  assert.match(w, /"Ставки":   \{ w: 50, k: \["ezb","\*zins"/);
  assert.match(w, /"Вклады и сбережения": \{ w: 75/);
  const i0 = w.indexOf("const RADARS = ["), i1 = w.indexOf("\n];\n", i0);
  const R = new Function("gnews", "return " + w.slice(i0 + "const RADARS = ".length, i1 + 2))(() => "");
  const b = R.find((r) => r.id === "budget");
  for (const t of ["Kreditzinsen steigen deutlich", "Sparer fragen: Ist mein Geld sicher?", "Einlagensicherung: Was gilt für Tagesgeld?"]) assert.ok(b.filter.test(t), t);
  const m = (t, k) => (k[0] === "*" ? t.includes(k.slice(1)) : t.includes(k));
  assert.ok(b.factors["Ставки"].k.some((k) => m("kreditzinsen steigen", k)));
  assert.ok(b.factors["Вклады и сбережения"].k.some((k) => m("einlagensicherung für sparer", k)));
  const { RADAR_FAC_I18N } = await import("../src/radar-i18n.js");
  assert.deepEqual(RADAR_FAC_I18N["Вклады и сбережения"], ["Einlagen und Ersparnisse", "Deposits and savings"]);
});

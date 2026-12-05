import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { marketStress, parseFredCsv, parseEcbJson, MARKET_SERIES } from "../src/markets.js";

const NOW = Date.parse("2026-12-05T18:00:00Z");
const days = (n) => Array.from({ length: n }, (_, i) => new Date(Date.parse("2026-12-04T00:00:00Z") - (n - 1 - i) * 864e5).toISOString().slice(0, 10));
const flat = (v, n = 25) => days(n).map((d) => [d, v]);
const calmSeries = () => ({ SP500: flat(6000), NASDAQCOM: flat(20000), STOXX50E: flat(5000), VIXCLS: flat(15), BAMLH0A0HYM2: flat(3), BAMLHE00EHYIOAS: flat(3.2), DGS10: flat(4.5) });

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
  assert.equal(m.checks.length, Object.keys(MARKET_SERIES).length); assert.deepEqual(m.unread, []);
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
  const s = calmSeries(); delete s.STOXX50E; s.VIXCLS = s.VIXCLS.map(([d, v]) => [d.replace("2026-12", "2026-10"), v]);
  const m = marketStress({ series: s, crypto: "calm", now: NOW });
  assert.deepEqual(m.unread.sort(), ["STOXX50E", "VIXCLS"]); assert.equal(m.regime, "calm");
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

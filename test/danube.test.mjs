import test from "node:test";
import assert from "node:assert/strict";
import { parseAfdj, summarize, select, parseTime, AGENT_RULE } from "../src/danube.js";
// Форма таблицы AFDJ (Drupal XML) по проверке 27.12.2026: Черноводэ 5 см, Галац 132 см, изменение +13 / +9; последний item — негодный
const item = (name, km, cota, varr, temp, extra = "") => `<item key="0"><field_localitatea><![CDATA[${name}]]></field_localitatea><field_km>${km}</field_km><field_cota>${cota}</field_cota><field_variatia>${varr}</field_variatia><field_temperatura_masurata>${temp}</field_temperatura_masurata><field_field_data_actualiz_cote>2026-12-27 02:00 (+02:00)</field_field_data_actualiz_cote><field_data_actualizare_prognoze>2026-12-24 02:00 (+02:00)</field_data_actualizare_prognoze>${extra}</item>`;
const XML = `<?xml version="1.0"?><response>${item("Sulina", 0, 68, 2, 4, "<field_tendinta_24h><value>0</value></field_tendinta_24h>")}${item("Galati", 150, 132, 9, 4, "<field_tendinta_48h><value>117</value></field_tendinta_48h><field_tendinta_24h><value>112</value></field_tendinta_24h>")}${item("Cernavoda", 300, 5, 13, 4)}${item("Drobeta Turnu Severin", 931, "-12", "-3", 5)}${item("", 1, 1, 1, 1)}${item("Braila", 170, "n/a", 0, 4)}</response>`;
const NOW = Date.parse("2026-12-27T12:00:00Z");
test("danube: stations by river km, cm from gauge zero, signed change, bad rows out", () => {
  const s = parseAfdj(XML);
  assert.deepEqual(s.map((x) => x.id), ["sulina", "galati", "cernavoda", "drobeta_turnu_severin"]);
  const c = s.find((x) => x.id === "cernavoda"); assert.equal(c.level_cm, 5); assert.equal(c.change_24h_cm, 13); assert.equal(c.water_temp_c, 4); assert.equal(c.measured_at, "2026-12-27T00:00:00.000Z");
  assert.equal(s.find((x) => x.id === "drobeta_turnu_severin").level_cm, -12);
  assert.deepEqual(Object.keys(s.find((x) => x.id === "galati").forecast_cm), ["24h", "48h"]); assert.equal(s.find((x) => x.id === "galati").forecast_cm["24h"], 112); assert.equal(s.find((x) => x.id === "sulina").forecast_cm, null);
});
test("danube: summary counts rising and falling, age and staleness", () => {
  const d = summarize(parseAfdj(XML), NOW);
  assert.equal(d.ok, true); assert.equal(d.rising, 3); assert.equal(d.falling, 1); assert.equal(d.age_hours, 12); assert.equal(d.stale, false);
  assert.equal(summarize(parseAfdj(XML), NOW + 30 * 3600e3).stale, true);
  assert.equal(summarize(parseAfdj(""), NOW).ok, false);
});
test("danube: station filter by name with and without diacritics, unknown station is said", () => {
  const d = summarize(parseAfdj(XML), NOW);
  assert.equal(select(d, "Galați").stations[0].id, "galati"); assert.equal(select(d, "drobeta").stations.length, 1);
  const none = select(d, "Wien"); assert.equal(none.stations.length, 0); assert.match(none.note, /Known: sulina/);
});
test("danube: time formats and the rule names gauge zero", () => {
  assert.equal(parseTime("2026-12-27T02:00:00+02:00"), "2026-12-27T00:00:00.000Z"); assert.equal(parseTime("27.12.2026 02:00"), "2026-12-27T00:00:00.000Z"); assert.equal(parseTime("soon"), null);
  assert.match(AGENT_RULE, /zero of that gauge/);
});

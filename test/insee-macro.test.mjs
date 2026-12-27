import test from "node:test";
import assert from "node:assert/strict";
import { parseBdm, summarize, bdmUrl, SERIES } from "../src/insee-macro.js";

const xml = `<message:GenericData><message:DataSet>
<generic:Series><generic:SeriesKey/><Series IDBANK="011814632" FREQ="M">
<Obs TIME_PERIOD="2026-11" OBS_VALUE="2.8" OBS_QUAL="DEF"/><Obs TIME_PERIOD="2026-10" OBS_VALUE="3.4" OBS_QUAL="DEF"/></Series>
<Series IDBANK="011818543" FREQ="T"><Obs OBS_VALUE="8.2" TIME_PERIOD="2026-Q3" OBS_QUAL="P"/><Obs TIME_PERIOD="2026-Q2" OBS_VALUE="" /></Series>
</generic:Series></message:DataSet></message:GenericData>`;

test("insee: parses series and skips empty values", () => {
  const p = parseBdm(xml);
  assert.equal(p["011814632"][0].value, 2.8); assert.equal(p["011814632"].length, 2);
  assert.equal(p["011818543"].length, 1); // пустое значение — не ноль
});
test("insee: summary, missing series is no_signal, unreadable is not ok", () => {
  const r = summarize(xml, Date.parse("2026-12-16T08:00:00Z"));
  assert.equal(r.ok, true);
  const inf = r.series.find((s) => s.key === "inflation_yoy"); assert.equal(inf.latest.value, 2.8); assert.equal(inf.change, -0.6);
  assert.equal(r.series.find((s) => s.key === "unemployment_rate").provisional, true);
  assert.equal(r.series.find((s) => s.key === "gdp_level").status, "no_signal");
  assert.equal(summarize(null).ok, false); assert.equal(summarize("<html>login</html>").ok, false);
});
test("insee: url holds all series", () => { assert.equal(bdmUrl().split("+").length, SERIES.length); assert.match(bdmUrl(2), /lastNObservations=2$/); });
test("insee: newest period compares months and quarters by their end", () => {
  assert.equal(summarize(xml).newest_period, "2026-11"); // «2026-Q3» кончается в сентябре
});

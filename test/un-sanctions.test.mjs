import test from "node:test";
import assert from "node:assert/strict";
import { parse, summarize } from "../src/un-sanctions.js";

const XML = `<?xml version="1.0"?><CONSOLIDATED_LIST dateGenerated="2026-12-13T00:00:05.659Z"><INDIVIDUALS>
<INDIVIDUAL><DATAID>1</DATAID><FIRST_NAME>ERIC</FIRST_NAME><SECOND_NAME>BADEGE</SECOND_NAME><UN_LIST_TYPE>DRC</UN_LIST_TYPE><REFERENCE_NUMBER>CDi.001</REFERENCE_NUMBER><LISTED_ON>2012-12-31</LISTED_ON><LAST_DAY_UPDATED><VALUE>2016-03-01</VALUE><VALUE>2026-12-01</VALUE></LAST_DAY_UPDATED></INDIVIDUAL>
<INDIVIDUAL><FIRST_NAME>NEW</FIRST_NAME><SECOND_NAME>PERSON</SECOND_NAME><UN_LIST_TYPE>Al-Qaida</UN_LIST_TYPE><REFERENCE_NUMBER>QDi.999</REFERENCE_NUMBER><LISTED_ON>2026-12-05</LISTED_ON></INDIVIDUAL>
</INDIVIDUALS><ENTITIES><ENTITY><FIRST_NAME>SOME FRONT CO</FIRST_NAME><UN_LIST_TYPE>DPRK</UN_LIST_TYPE><REFERENCE_NUMBER>KPe.001</REFERENCE_NUMBER><LISTED_ON>2009-04-24</LISTED_ON></ENTITY></ENTITIES></CONSOLIDATED_LIST>`;

test("UN list: counts, regimes, recent additions and amendments from the official XML", () => {
  const s = summarize(parse(XML), Date.parse("2026-12-14T08:00:00Z"));
  assert.equal(s.ok, true); assert.equal(s.list_generated, "2026-12-13T00:00:05.659Z");
  assert.equal(s.total, 3); assert.equal(s.individuals, 2); assert.equal(s.entities, 1);
  assert.equal(s.added_30d, 1); assert.equal(s.amended_30d, 1);
  assert.equal(s.latest_additions[0].name, "NEW PERSON"); assert.equal(s.newest_amended_on, "2026-12-01");
  assert.deepEqual(s.by_regime.map((r) => r.list).sort(), ["Al-Qaida", "DPRK", "DRC"]);
});
test("UN list: empty or broken file is not data", () => {
  assert.equal(summarize(parse("")).ok, false);
  assert.equal(summarize(parse("<html>maintenance</html>")).ok, false);
});

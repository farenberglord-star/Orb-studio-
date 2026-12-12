import test from "node:test";
import assert from "node:assert/strict";
import { parseRis, parseCuria, summarize } from "../src/courts.js";
import { fromArcgis, arcgisWhere, summarize as cpSummarize } from "../src/chokepoints.js";

const NOW = Date.parse("2026-12-12T02:00:00Z");
const ris = { member: [
  { item: { decisionDate: "2026-12-03", courtName: "BGH", judicialBody: "9. Zivilsenat", documentType: "Urteil", fileNumbers: ["IX ZR 139/25"], titleLine: null, ecli: "ECLI:DE:BGH:2026:031226UIXZR139.25.0", encoding: [{ encodingFormat: "text/html", contentUrl: "/v1/rechtsprechung/KORE304192026.html" }] } },
  { item: { decisionDate: "2026-12-02", courtName: "BVerfG", judicialBody: "2. Senat", documentType: "Urteil", fileNumbers: ["2 BvE 15/25"], titleLine: "Erfolglose Organklage", encoding: [] , "@id": "/v1/rechtsprechung/KVRE467392601" } },
  { item: { decisionDate: "2026-11-25", courtName: "BGH", documentType: "Beschluss", fileNumbers: ["V ZB 43/26"] } },
  { item: { decisionDate: "bad" } }] };
const xml = `<rss><channel><item><link>https://curia.europa.eu/site/jcms/p1_1</link><description>&lt;div class='wiki feed'&gt; C-496/23 P Meta/Kommission &lt;br/&gt; Wettbewerb &lt;br/&gt; &lt;div class="wysiwyg"&gt;&lt;p&gt;Der Gerichtshof bestätigt die Beschlüsse&lt;/p&gt;&lt;/div&gt;</description><pubDate>Thu, 10 Dec 2026 09:44:28 +0100</pubDate></item>
<item><link>https://curia.europa.eu/site/jcms/p1_2</link><description>&lt;div&gt;&lt;p&gt;&lt;/p&gt;&lt;/div&gt;</description><pubDate>Thu, 19 Nov 2026 12:38:30 +0100</pubDate></item></channel></rss>`;

test("courts: German decisions and EU press releases, 14-day counts, empty items skipped", () => {
  const de = parseRis(ris); assert.equal(de.length, 3);
  assert.equal(de[0].url, "https://testphase.rechtsinformationen.bund.de/v1/rechtsprechung/KORE304192026.html");
  assert.equal(de[1].url, "https://testphase.rechtsinformationen.bund.de/v1/rechtsprechung/KVRE467392601");
  const eu = parseCuria(xml); assert.equal(eu.length, 1);
  assert.equal(eu[0].case, "C-496/23 P Meta/Kommission"); assert.equal(eu[0].area, "Wettbewerb"); assert.match(eu[0].summary, /bestätigt/);
  const s = summarize(de, eu, NOW); assert.equal(s.ok, true);
  assert.equal(s.germany_federal_courts.published_14d, 2); assert.deepEqual(s.germany_federal_courts.by_court_14d, { BGH: 1, BVerfG: 1 });
  assert.equal(s.germany_federal_courts.newest_decision_date, "2026-12-03"); assert.equal(s.eu_court_of_justice.press_releases_14d, 1);
  assert.equal(summarize(null, [], NOW).ok, false);
  assert.equal(summarize(de, null, NOW).eu_court_of_justice, null);
});

test("chokepoints: daily ArcGIS rows give the same summary shape as the HDX file", () => {
  assert.match(arcgisWhere(NOW), /date >= DATE '2026-11-26'/);
  const feats = [];
  for (let i = 0; i < 7; i++) { const d = new Date(Date.parse("2026-12-06") - i * 864e5).toISOString().slice(0, 10); feats.push({ attributes: { date: d, portname: "Strait of Hormuz", n_total: 20 + i, n_tanker: 10 } }); }
  for (let i = 0; i < 7; i++) { const d = new Date(Date.parse("2025-12-06") - i * 864e5).toISOString().slice(0, 10); feats.push({ attributes: { date: d, portname: "Strait of Hormuz", n_total: 40, n_tanker: 20 } }); }
  feats.push({ attributes: { date: "2026-12-06", portname: "", n_total: 5 } });
  const a = fromArcgis([{ features: feats.reverse() }]);
  assert.equal(a.newest, "2026-12-06"); assert.equal(a.by["Strait of Hormuz"][0].date, "2026-12-06");
  const s = cpSummarize(a.by, a.newest); assert.equal(s.ok, true);
  assert.equal(s.focus[0].key, "hormuz"); assert.equal(s.focus[0].ships_per_day_year_ago, 40); assert.equal(s.focus[0].change_vs_year_pct, -42.5);
});

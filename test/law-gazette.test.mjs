import test from "node:test";
import assert from "node:assert/strict";
import { parseBgbl, summarize, searchLaws } from "../src/law-gazette.js";
// настоящие записи ленты recht.bund.de от 25.12.2026 (метаданные)
const xml = `<rss><channel><item>
<title>Gesetz für einen planbaren, kosteneffizienten, netzverträglichen und marktorientierten Ausbau der erneuerbaren Energien im Stromsektor</title>
<link>https://www.recht.bund.de/eli/bund/bgbl-1/2026/426</link>
<pubDate>2026-12-23</pubDate>
<description/>
<meta:shortTitle/>
<meta:amtliche-abkuerzung/>
<meta:typ>Gesetz</meta:typ>
<meta:initiant>Bundesministerium für Wirtschaft und Energie</meta:initiant><meta:ausfertigung>2026-12-23</meta:ausfertigung>
<meta:fundstelle>BGBl. 2026 I Nr. 426 vom 23.12.2026</meta:fundstelle>
<meta:nummer>426</meta:nummer>
<meta:jahr>2026</meta:jahr>
<meta:bgbl>I</meta:bgbl>
<meta:hinweis></meta:hinweis>
<meta:fna>754-27; 752-6; 752-6-20; 752-10; 754-27-4; 754-27-10; 754-29; 754-32</meta:fna>
<meta:sachgebiet>Energieversorgung; Elektrizität und Gas</meta:sachgebiet>
<meta:gesta>E044</meta:gesta>
</item>
<item>
<title>Gesetz zur Vereinfachung und Fortentwicklung des Wohngeldgesetzes</title>
<link>https://www.recht.bund.de/eli/bund/bgbl-1/2026/423</link>
<pubDate>2026-12-23</pubDate>
<description/>
<meta:shortTitle/>
<meta:amtliche-abkuerzung/>
<meta:typ>Gesetz</meta:typ>
<meta:initiant>Bundesministerium für Wohnen, Stadtentwicklung und Bauwesen</meta:initiant><meta:ausfertigung>2026-12-23</meta:ausfertigung>
<meta:fundstelle>BGBl. 2026 I Nr. 423 vom 23.12.2026</meta:fundstelle>
<meta:nummer>423</meta:nummer>
<meta:jahr>2026</meta:jahr>
<meta:bgbl>I</meta:bgbl>
<meta:hinweis></meta:hinweis>
<meta:fna>8601-3; 8601-1-1</meta:fna>
<meta:sachgebiet>Ergänzende Vorschriften zum SGB</meta:sachgebiet>
<meta:gesta>P007</meta:gesta>
</item>
<item>
<title>Gesetz zur Änderung des Tierschutzgesetzes und des Tierhaltungskennzeichnungsgesetzes</title>
<link>https://www.recht.bund.de/eli/bund/bgbl-1/2026/422</link>
<pubDate>2026-12-23</pubDate>
<description/>
<meta:shortTitle/>
<meta:amtliche-abkuerzung/>
<meta:typ>Gesetz</meta:typ>
<meta:initiant>Bundesministerium für Landwirtschaft, Ernährung und Heimat</meta:initiant><meta:ausfertigung>2026-12-23</meta:ausfertigung>
<meta:fundstelle>BGBl. 2026 I Nr. 422 vom 23.12.2026</meta:fundstelle>
<meta:nummer>422</meta:nummer>
<meta:jahr>2026</meta:jahr>
<meta:bgbl>I</meta:bgbl>
<meta:hinweis></meta:hinweis>
<meta:fna>7833-3; 7824-10</meta:fna>
<meta:sachgebiet>Tierzucht und Tierhaltung; Tierschutz</meta:sachgebiet>
<meta:gesta>F013</meta:gesta>
</item>
<item>
<title>Erste Verordnung zur Änderung der Bilanzbuchhalter-Bachelor Professional in Bilanzbuchhaltung-Fortbildungsprüfungsverordnung</title>
<link>https://www.recht.bund.de/eli/bund/bgbl-1/2026/332</link>
<pubDate>2026-11-09</pubDate>
<description/>
<meta:shortTitle/>
<meta:amtliche-abkuerzung/>
<meta:typ>Verordnung</meta:typ>
<meta:initiant>Bundesministerium für Bildung, Familie, Senioren, Frauen und Jugend</meta:initiant><meta:ausfertigung>2026-11-09</meta:ausfertigung>
<meta:fundstelle>BGBl. 2026 I Nr. 332 vom 09.11.2026</meta:fundstelle>
<meta:nummer>332</meta:nummer>
<meta:jahr>2026</meta:jahr>
<meta:bgbl>I</meta:bgbl>
<meta:hinweis></meta:hinweis>
<meta:fna>806-22-6-71</meta:fna>
<meta:sachgebiet>Berufliche Bildung</meta:sachgebiet>
<meta:gesta/>
</item>
<item>
<title>Berichtigung der Anordnung zur Übertragung beamtenrechtlicher Befugnisse des Bundeministeriums für Wohnen, Stadtentwicklung und Bauwesen auf das Bundesamt für Bauwesen und Raumordnung</title>
<link>https://www.recht.bund.de/eli/bund/bgbl-1/2026/327</link>
<pubDate>2026-11-02</pubDate>
<description/>
<meta:shortTitle/>
<meta:amtliche-abkuerzung/>
<meta:typ>Sonstiges</meta:typ>
<meta:initiant>Bundesministerium für Wohnen, Stadtentwicklung und Bauwesen</meta:initiant><meta:ausfertigung>2026-11-02</meta:ausfertigung>
<meta:fundstelle>BGBl. 2026 I Nr. 327 vom 02.11.2026</meta:fundstelle>
<meta:nummer>327</meta:nummer>
<meta:jahr>2026</meta:jahr>
<meta:bgbl>I</meta:bgbl>
<meta:hinweis>Berichtigung von: BGBl. 2026 I Nr. 260, https://www.recht.bund.de/eli/bund/bgbl-1/2026/260</meta:hinweis>
<meta:fna>2030-14-259</meta:fna>
<meta:sachgebiet>Beamte</meta:sachgebiet>
<meta:gesta/>
</item>
<item><title>Fremd</title><link>https://evil.example/x</link><pubDate>2026-12-23</pubDate></item></channel></rss>`;
const all = parseBgbl(xml), NOW = Date.parse("2026-12-26T08:00:00Z");
test("gazette: official links only, newest number first, kinds and corrections", () => {
  assert.equal(all.length, 5); assert.equal(all[0].number, "BGBl. 2026 I Nr. 426"); assert.equal(all[0].kind, "law");
  assert.equal(all.find((x) => x.number.endsWith("332")).kind, "ordinance");
  assert.ok(all.some((x) => /^Berichtigung von/.test(x.correction || "")));
});
test("gazette: 30-day counts and empty feed is not zero", () => {
  const s = summarize(all, NOW); assert.equal(s.newest, "2026-12-23"); assert.equal(s.laws_30d, 3); assert.equal(s.ordinances_30d, 0);
  assert.equal(summarize([], NOW).ok, false); assert.equal(summarize(parseBgbl("<html>"), NOW).ok, false);
});
test("gazette: published, not in feed (never 'does not exist'), umlauts, short query", () => {
  assert.equal(searchLaws(all, "Wohngeld").result, "published"); assert.equal(searchLaws(all, "erneuerbare energien").count, 1);
  assert.equal(searchLaws([{ ...all[0], title: "Gesetz für Bäume" }], "baeume").count, 1);
  const no = searchLaws(all, "Vermögensteuer"); assert.equal(no.result, "not_in_feed"); assert.match(no.note, /not proof/);
  assert.equal(searchLaws(all, " a ").result, "query_too_short");
});

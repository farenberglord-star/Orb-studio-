import test from "node:test";
import assert from "node:assert/strict";
import { parseCellar, summarize, searchActs, lists, cellarQuery, countQuery, expectedCount, isComplete, mergeActs } from "../src/eu-decisions.js";
// настоящие записи Cellar от 27.12.2026 (метаданные); последние две строки — заведомо негодные
const R = [
  ["32026D2862", "2026-12-21", "DEC", "2026-12-22", "2026-12-21", "Council Decision (CFSP) 2026/2862 of 21 December 2026 amending Decision (CFSP) 2017/2074 concerning restrictive measures in view of the situation in Venezuela", "Beschluss (GASP) 2026/2862 des Rates vom 21. Dezember 2026 zur Änderung des Beschlusses (GASP) 2017/2074 über restriktive Maßnahmen angesichts der Lage in Venezuela"],
  ["32026R2859", "2026-12-18", "REG", "2026-12-26", "2026-12-23", "Regulation (EU) 2026/2859 of the European Parliament and of the Council of 18 December 2026 suspending the application of the rules on the appointment of an authorised representative for the extended producer responsibility for packaging and packaging waste under Regulation (EU) 2025/40 (Text with EEA relevance)", "Verordnung (EU) 2026/2859 des Europäischen Parlaments und des Rates vom 18. Dezember 2026 zur Aussetzung der Anwendung der Vorschriften über die Benennung eines Bevollmächtigten für die erweiterte Herstellerverantwortung für Verpackungen und Verpackungsabfälle im Rahmen der Verordnung (EU) 2025/40 (Text von Bedeutung für den EWR)"],
  ["32026R2841", "2026-12-18", "REG_IMPL", "2026-12-22", "2026-12-21", "Council Implementing Regulation (EU) 2026/2841 of 18 December 2026 implementing Regulation (EU) 2024/2642 concerning restrictive measures in view of Russia’s destabilising activities", "Durchführungsverordnung (EU) 2026/2841 des Rates vom 18. Dezember 2026 zur Durchführung der Verordnung (EU) 2024/2642 über restriktive Maßnahmen angesichts der destabilisierenden Aktivitäten Russlands"],
  ["32026D2848", "2026-12-17", "DEC", "2026-12-18", "2026-12-17", "Council Decision (CFSP) 2026/2848 of 17 December 2026 concerning restrictive measures in view of Russia’s actions destabilising the situation in Ukraine", "Beschluss (GASP) 2026/2848 des Rates vom 17. Dezember 2026 über restriktive Maßnahmen angesichts der Handlungen Russlands, die die Lage in der Ukraine destabilisieren"],
  ["32026C06699", "2026-12-18", "STAT", "", "2026-12-23", "Joint Statement of the European Parliament, the Council and the Commission", ""],
  ["32026R2839R(01)", "2026-12-22", "CORRIGENDUM", "", "2026-12-22", "Corrigendum", ""]];
const row = ([celex, date, type, eif, oj, en, de]) => Object.fromEntries(Object.entries({ celex, date, type: "http://publications.europa.eu/resource/authority/resource-type/" + type, eif, oj, en, de }).filter(([, v]) => v).map(([k, value]) => [k, { value }]));
const J = (rows) => ({ results: { bindings: rows.map(row) } }), all = parseCellar(J(R)), NOW = Date.parse("2026-12-27T08:00:00Z");
test("eu acts: only binding acts, newest first, statements and corrigenda out", () => {
  assert.equal(all.length, 4); assert.equal(all[0].celex, "32026R2859"); assert.equal(all[0].with_parliament, true); assert.equal(all[0].kind, "regulation");
  assert.equal(all.find((x) => x.celex === "32026R2841").implementing, true); assert.match(all[0].url, /^https:\/\/eur-lex\.europa\.eu\/.*CELEX:32026R2859$/);
});
test("eu acts: placeholder dates are 'no date', several dates keep the first and the rest", () => {
  const a = R[0], one = parseCellar(J([[...a.slice(0, 3), "1001-01-01", ...a.slice(4)]]))[0]; assert.equal(one.entry_into_force, null); assert.equal(lists([one], NOW).latest[0].force, "unknown");
  const two = parseCellar(J([[...a.slice(0, 3), "2027-01-01", ...a.slice(4)], [...a.slice(0, 3), "1001-01-01", ...a.slice(4)], a])); assert.equal(two.length, 1); assert.equal(two[0].entry_into_force, "2026-12-22"); assert.deepEqual(two[0].further_dates, ["2027-01-01"]);
});
test("eu acts: 'not yet in force' is counted at answer time", () => {
  assert.equal(lists(all, Date.parse("2026-12-25T12:00:00Z")).coming_into_force[0].celex, "32026R2859"); assert.equal(lists(all, NOW).coming_into_force.length, 0);
});
test("eu acts: 30-day counts, empty answer is not zero", () => {
  const s = summarize(all, NOW); assert.equal(s.acts_30d, 4); assert.equal(s.sanctions_30d, 3); assert.equal(s.newest, "2026-12-23");
  assert.equal(summarize([], NOW).ok, false); assert.equal(summarize(parseCellar({}), NOW).ok, false);
});
test("eu acts: search in English, German and by everyday word 'sanctions' / «санкции»", () => {
  assert.equal(searchActs(all, "packaging", NOW).count, 1); assert.equal(searchActs(all, "Verpackungen", NOW).count, 1);
  for (const q of ["sanctions", "Sanktionen", "санкции"]) assert.equal(searchActs(all, q, NOW).count, 3, q);
  for (const q of ["Russia sanctions", "Sanktionen Russland", "санкции против России"]) assert.equal(searchActs(all, q, NOW).count, 2, q);
  const no = searchActs(all, "chat control", NOW); assert.equal(no.result, "not_found"); assert.match(no.note, /not proof/);
  assert.equal(searchActs(all, " a ", NOW).result, "query_too_short"); assert.equal(searchActs(all, "самолёты", NOW).result, "language_not_supported");
});
test("eu acts: query asks for the window and both languages", () => { const q = cellarQuery("2026-07-01"); assert.match(q, /2026-07-01/); assert.match(q, /ENG/); assert.match(q, /DEU/); assert.doesNotMatch(q, /xsd:date/); });
test("eu acts: an incomplete answer never says 'not found'", () => {
  assert.equal(expectedCount({ results: { bindings: [{ n: { value: "431" } }] } }), 431); assert.equal(expectedCount(null), null); assert.match(countQuery("2026-07-01"), /COUNT/);
  assert.equal(isComplete(431, 431), true); assert.equal(isComplete(430, 431), false); assert.equal(isComplete(431, null), false);
  assert.equal(searchActs(all, "chat control", NOW, false).result, "no_signal"); assert.equal(searchActs(all, "packaging", NOW, false).result, "published");
});
test("eu acts: answers of lagging servers are merged, old acts leave the window", () => {
  const lag = all.filter((x) => x.published < "2026-12-21"), m = mergeActs([all, lag], "2026-06-30"); assert.equal(lag.length < all.length, true); assert.deepEqual(m.map((x) => x.celex), all.map((x) => x.celex));
  assert.equal(mergeActs([all], "2026-12-23").length, 1); assert.equal(mergeActs([null, []], "2026-01-01").length, 0);
});

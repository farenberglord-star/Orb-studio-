import test from "node:test";
import assert from "node:assert/strict";
import { presUrl, countUrl, summarize as fr } from "../src/fedreg.js";
import { url, points, country, summarize as rs } from "../src/ripe-routing.js";

const NOW = Date.parse("2026-12-10T12:00:00Z");

test("Federal Register: query asks for presidential documents of the last 14 days with fields", () => {
  const u = new URL(presUrl(NOW));
  assert.equal(u.searchParams.get("conditions[type][]"), "PRESDOCU");
  assert.equal(u.searchParams.get("conditions[publication_date][gte]"), "2026-11-26");
  assert.ok(u.searchParams.getAll("fields[]").includes("executive_order_number"));
  assert.equal(new URL(countUrl("RULE", NOW)).searchParams.get("conditions[publication_date][gte]"), "2026-12-03");
});

test("Federal Register: summary keeps titles and kinds, missing count is null not zero", () => {
  const pres = { count: 2, results: [
    { title: "Protecting  Something", type: "Presidential Document", presidential_document_type: "executive_order", executive_order_number: 14999, signing_date: "2026-12-05", publication_date: "2026-12-09", html_url: "https://www.federalregister.gov/d/2026-1" },
    { title: "National Day", presidential_document_type: "proclamation", publication_date: "2026-12-08", html_url: "https://www.federalregister.gov/d/2026-2" },
    { title: "", publication_date: "2026-12-08" },
  ] };
  const s = fr(pres, { RULE: { count: 57 }, PRORULE: null }, NOW);
  assert.equal(s.ok, true); assert.equal(s.presidential_documents, 2);
  assert.equal(s.latest[0].title, "Protecting Something"); assert.equal(s.latest[0].kind, "executive order"); assert.equal(s.latest[0].executive_order_number, 14999);
  assert.deepEqual(s.by_kind, { "executive order": 1, proclamation: 1 });
  assert.deepEqual(s.agency_rules_7d, { final_rules: 57, proposed_rules: null });
  assert.equal(fr(null).ok, false);
  assert.ok(!presUrl(NOW).includes("presidential_document_type")); // API отвечает на это поле 400
  assert.equal(fr({ results: [{ title: "T", subtype: "Executive Order", publication_date: "2026-12-09" }] }, {}, NOW).latest[0].kind, "executive order");
  const quiet = fr({ results: [] }, {}, NOW, { results: [{ publication_date: "2026-12-10" }] }); // указов нет, реестр выходит
  assert.equal(quiet.ok, true); assert.equal(quiet.register_latest, "2026-12-10");
});

const day = (d, v4, asns) => ({ timeline: [{ starttime: `2026-12-${d}T00:00:00`, endtime: `2026-12-${d}T23:59:59` }], v4_prefixes_ris: v4, asns_ris: asns, v6_prefixes_ris: 10 });

test("RIPEstat: url and points accept the array form, sorted by time", () => {
  const u = new URL(url("DE", NOW)); assert.equal(u.searchParams.get("resource"), "de"); assert.equal(u.searchParams.get("resolution"), "1d");
  const ps = points({ data: { stats: [day("05", 100, 10), day("03", 98, 10)] } });
  assert.equal(ps.length, 2); assert.ok(ps[0].t < ps[1].t); assert.equal(ps[1].v4, 100);
  assert.equal(points({ data: { stats: { v4_prefixes_ris: 5, asns_ris: 2 }, timeline: [{ starttime: "2026-12-09T00:00:00" }] } }).length, 1);
});

test("RIPEstat: a drop of 5 % or more below the week median is fewer_routes", () => {
  const week = ["02", "03", "04", "05", "06", "07", "08"].map((d) => day(d, 1000, 100));
  const usual = country("DE", "Germany", { data: { stats: [...week, day("09", 990, 100)] } });
  assert.equal(usual.status, "usual"); assert.equal(usual.v4_change_pct, -1);
  const drop = country("IR", "Iran", { data: { stats: [...week, day("09", 1000, 80)] } });
  assert.equal(drop.status, "fewer_routes"); assert.equal(drop.asns_change_pct, -20);
  assert.equal(country("RU", "Russia", null).status, "no_signal");
  assert.equal(country("UA", "Ukraine", { data: { stats: [day("08", 1, 1), day("09", 1, 1)] } }).status, "learning");
  const s = rs([usual, drop]); assert.equal(s.ok, true); assert.deepEqual(s.fewer_routes, ["IR"]);
  assert.equal(rs([country("RU", "Russia", null)]).ok, false);
});

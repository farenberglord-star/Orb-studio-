import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { mcnemarExact, mcnemarChi2, mcnemarReport } from "../src/mcnemar.js";

test("mcnemar: exact p and chi-square", () => {
  assert.equal(mcnemarExact(0, 0), null);
  assert.equal(mcnemarExact(3, 3), 1);
  assert.equal(mcnemarExact(8, 0), 0.0078); // 2 · 0.5^8
  assert.ok(mcnemarExact(7, 3) > 0.3);
  assert.equal(mcnemarChi2(8, 0), 8); assert.equal(mcnemarChi2(5, 5), 0);
});

test("mcnemar: collecting with few events; finds a one-way tilt between two outlets", () => {
  const t = Date.UTC(2026, 11, 10, 8);
  assert.equal(mcnemarReport([], t).verdict, "collecting");
  const topics = ["Hafen Hamburg Streik Container", "Bahn Tarif Verhandlung Lokführer", "Strompreis Börse Rekord Winter", "Bundestag Haushalt Abstimmung Schulden",
    "Gaspeicher Füllstand Frost Speicher", "Elbe Sturmflut Pegel Warnung", "Flughafen Frankfurt Ausfall Systeme", "Autobahn Brücke Sperrung Sanierung",
    "Inflation Eurozone Dezember Daten", "Kanzler Paris Gipfel Treffen", "Tesla Werk Grünheide Ausbau", "Lufthansa Piloten Warnstreik Flüge",
    "Rhein Niedrigwasser Schiffe Ladung", "Bitcoin Kurs Rekord Anleger", "Klinik Reform Länder Bund", "Polizei Razzia Clan Berlin", "Wahl Thüringen Koalition Gespräche"];
  const rows = []; topics.forEach((h, i) => {
    rows.push({ radar: "de", source: "a.de", headline: h, first_ts: t + i * 60e3 });
    rows.push({ radar: "de", source: "b.de", headline: h + " droht", first_ts: t + i * 60e3 + 30e3 });
  });
  const r = mcnemarReport(rows, t + 3600e3);
  assert.equal(r.sensor, "mcnemar"); assert.ok(r.events_with_2plus_outlets >= 15);
  assert.equal(r.verdict, "one_way_tilt");
  assert.equal(r.tilted_pairs[0].reports_as_happened, "a.de");
});

test("mcnemar: wired into worker, llms.txt and agent.json", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /name: "get_mcnemar"/); assert.match(w, /tool: "get_mcnemar"/); assert.match(w, /name === "get_mcnemar"/); assert.match(w, /p === "\/api\/v1\/mcnemar"/);
  assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), /get_mcnemar/);
  assert.match(readFileSync(new URL("../public/.well-known/agent.json", import.meta.url), "utf8"), /api\/v1\/mcnemar/);
});

test("mcnemar: an outlet tilted against all others is reported even when no single pair has 6 disagreements", () => {
  const t = Date.UTC(2026, 11, 10, 8), rows = [];
  const topics = ["Hafen Hamburg Streik Container", "Bahn Tarif Verhandlung Lokführer", "Strompreis Börse Rekord Winter", "Bundestag Haushalt Abstimmung Schulden",
    "Gaspeicher Füllstand Frost Speicher", "Elbe Sturmflut Pegel Warnung", "Flughafen Frankfurt Ausfall Systeme", "Autobahn Brücke Sperrung Sanierung",
    "Inflation Eurozone Dezember Daten", "Kanzler Paris Gipfel Treffen", "Tesla Werk Grünheide Ausbau", "Lufthansa Piloten Warnstreik Flüge",
    "Rhein Niedrigwasser Schiffe Ladung", "Bitcoin Kurs Rekord Anleger", "Klinik Reform Länder Bund", "Polizei Razzia Clan Berlin"];
  topics.forEach((h, i) => { rows.push({ radar: "de", source: "x.de", headline: h, first_ts: t + i * 60e3 });
    rows.push({ radar: "de", source: ["p.de", "q.de", "r.de", "s.de"][i % 4], headline: h + " droht", first_ts: t + i * 60e3 + 30e3 }); });
  const r = mcnemarReport(rows, t + 3600e3);
  assert.equal(r.pairs_tested, 0); assert.equal(r.verdict, "one_way_tilt");
  assert.equal(r.outlets_by_direction[0].outlet, "x.de"); assert.equal(r.outlets_by_direction[0].leans, "reports_as_happened");
});

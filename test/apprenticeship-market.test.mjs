import test from "node:test";
import assert from "node:assert/strict";
import { parseEckwerte, summarize } from "../src/apprenticeship-market.js";

const csv = "Ausbildungsmarkt - Eckwertetabelle\r\nRegion:; Deutschland\r\nGebietsstand:; Oktober 2026\r\nBerichtsmonat:; September 2026\r\nDatenstand:; Oktober 2026\r\n\r\n\r\nAusgewählte Merkmale;September 2026;September 2025;September 2024;Veränderung September 2026 zum Vorjahresmonat absolut;Veränderung September 2026 zum Vorjahresmonat in %;\r\nBewerber/-innen;447.130;444.340;431.550;2.790;1;\r\ndarunter unversorgt;45.590;39.870;31.150;5.720;14;\r\nGemeldete Berufsausbildungsstellen;469.330;501.340;519.400;-32.010;-6;\r\ndarunter betrieblich;452.970;484.030;502.320;-31.060;-6;\r\ndarunter unbesetzt;48.050;56.380;69.410;-8.330;-15;\r\n© Statistik der Bundesagentur für Arbeit\r\n";

test("apprenticeship: parses the BA table, German thousands", () => {
  const p = parseEckwerte(csv);
  assert.equal(p.month, "2026-09"); assert.equal(p.region, "Deutschland");
  assert.equal(p.applicants.now, 447130); assert.equal(p.places_unfilled.change_abs, -8330); assert.equal(p.places_reported.change_pct, -6);
});

test("apprenticeship: summary computes ratio, missing is null not zero", () => {
  const r = summarize(csv, Date.parse("2026-12-13T10:00:00Z"));
  assert.equal(r.ok, true); assert.equal(r.applicants_per_reported_place.now, 0.953);
  assert.equal(r.open_on_both_sides.unfilled_places, 48050);
  assert.equal(summarize("<html>", 0).ok, false);
  const x = summarize(csv.replace("469.330;501.340", "x;x"), 0);
  assert.equal(x.applicants_per_reported_place.now, null);
});

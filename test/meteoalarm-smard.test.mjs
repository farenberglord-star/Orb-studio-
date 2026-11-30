import test from "node:test";
import assert from "node:assert/strict";
import { parseMeteoalarm, levelOf, typeOf, METEOALARM_COUNTRIES } from "../src/meteoalarm.js";
import { parseSmard, yearOnYear } from "../src/smard.js";

const NOW = Date.parse("2026-11-30T12:00:00Z");
const alert = (id, onset, expires, level, type, areas = ["Crete"]) => ({ alert: { identifier: id, info: [
  { language: "el", event: "Ανεμος", severity: "Moderate", onset, expires, parameter: [{ valueName: "awareness_level", value: level }, { valueName: "awareness_type", value: type }], area: areas.map((a) => ({ areaDesc: a })) },
  { language: "en-GB", event: "Wind", severity: "Moderate", onset, expires, parameter: [{ valueName: "awareness_level", value: level }, { valueName: "awareness_type", value: type }], area: areas.map((a) => ({ areaDesc: a })) } ] } });
test("meteoalarm: only warnings in force count, each once, by level and type", () => {
  const j = { warnings: [alert("a", "2026-11-30T06:00:00Z", "2026-12-01T06:00:00Z", "2; yellow; Moderate", "1; Wind", ["Crete", "Rhodes"]),
    alert("b", "2026-11-30T09:00:00Z", "2026-12-01T00:00:00Z", "3; orange; Severe", "10; Rain"), alert("c", "2026-12-02T00:00:00Z", "2026-12-03T00:00:00Z", "2; yellow; Moderate", "1; Wind"),
    alert("d", "2026-11-28T00:00:00Z", "2026-11-29T00:00:00Z", "4; red; Extreme", "1; Wind"), alert("e", "2026-11-30T00:00:00Z", "2026-12-01T00:00:00Z", "1; green; Minor", "1; Wind")] };
  const r = parseMeteoalarm(j, "greece", NOW); assert.equal(r.ok, true); assert.equal(r.active_warnings, 2); assert.equal(r.by_level.yellow, 1); assert.equal(r.by_level.orange, 1); assert.equal(r.by_level.red, 0);
  assert.equal(r.highest_level, "orange"); assert.equal(r.by_type.wind, 1); assert.equal(r.by_type.rain, 1); assert.equal(r.areas_affected, 2);
  assert.equal(parseMeteoalarm({ warnings: [] }, "greece", NOW).highest_level, "none"); assert.equal(parseMeteoalarm({}, "greece", NOW).ok, false);
  assert.equal(levelOf({ severity: "Severe" }), "orange"); assert.equal(typeOf({ event: "Hail" }), "hail"); assert.ok(METEOALARM_COUNTRIES.includes("greece"));
});
test("smard: 12 complete months against the 12 before; partial month ignored; collecting with fewer than 24", () => {
  const months = []; for (let i = 0; i < 26; i++) months.push([Date.UTC(2024, 9 + i, 1), i < 14 ? 100 : 80]); // 2024-10 .. 2026-11
  const r = yearOnYear(parseSmard({ series: months }), NOW); assert.equal(r.verdict, "measured"); assert.equal(r.last_12_months.to, "2026-10"); assert.equal(r.last_12_months.from, "2025-11");
  assert.equal(r.previous_12_months.from, "2024-11"); assert.ok(r.diff_eur_mwh < 0 && r.change_percent < 0);
  assert.equal(yearOnYear(parseSmard({ series: months.slice(0, 10) }), NOW).verdict, "collecting"); assert.deepEqual(parseSmard({ series: [[1, null], [2, 5]] }), [{ t: 2, p: 5 }]);
});
test("meteoalarm and smard wired into worker, llms.txt, agent.json", async () => {
  const { readFileSync } = await import("node:fs"), w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /name: "get_meteoalarm"/); assert.match(w, /tool: "get_meteoalarm"/); assert.match(w, /name === "get_meteoalarm"/); assert.match(w, /p === "\/api\/v1\/meteoalarm"/); assert.match(w, /price_year_on_year/);
  assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), /get_meteoalarm/); assert.match(readFileSync(new URL("../public/.well-known/agent.json", import.meta.url), "utf8"), /api\/v1\/meteoalarm/);
});

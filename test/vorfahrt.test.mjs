import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { vorfahrtModel, vorfahrtHtml } from "../src/vorfahrt.js";
const now = Date.UTC(2026, 11, 8, 12);
test("vorfahrt: model and page", () => {
  const roads = { summary: { jams: 2, closures: 1, roadworks: 5, max_delay_min: 25, elbtunnel: [{ title: "A7 Elbtunnel" }] }, jams: [{ road: "A7", title: "A7 HH-Stellingen", direction: "Richtung Flensburg", delay_min: 25 }], closures: [{ road: "A1", title: "A1 Sperrung" }] };
  const insp = { status: "ok", mean_duration_min: 50, mean_seen_at_random_min: 110, ratio: 2.2, jams_finished: 80 };
  const dwd = { HH: { ok: true, by_state: [{ state: "HH", warnings: 1, max_level: 2, max_level_label: "markant" }], severe_level3_plus: [] }, NI: { status: "unavailable" } };
  const m = vorfahrtModel({ roads, insp, dwd, sun: { sunset: "16:00", civil_dusk_ends: "16:42" }, now });
  assert.equal(m.roads.jams, 2); assert.equal(m.buffer.seen_min, 110); assert.equal(m.warnings.HH.max_level, 2); assert.equal(m.warnings.NI.status, "unavailable");
  const h = vorfahrtHtml(m); assert.match(h, /Vor der Fahrt in Hamburg/); assert.match(h, /110 Minuten/); assert.match(h, /Elbtunnel/); assert.match(h, /FAQPage/);
  const empty = vorfahrtHtml(vorfahrtModel({ now })); assert.match(empty, /gerade nicht erreichbar/);
});
test("vorfahrt wired", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /\/de\/vor-der-fahrt-hamburg/); assert.match(w, /p === "\/api\/v1\/vor-der-fahrt"/);
  assert.match(readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8"), /vor-der-fahrt-hamburg/);
});

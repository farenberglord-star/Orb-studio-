import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseGpsAircraft, mergeAircraft, sampleOf, appendSample, gpsJamReport, GPSJAM_THRESHOLDS as T } from "../src/gps-jam.js";

const ac = (hex, nac_p, extra = {}) => ({ hex, lat: 56, lon: 20, alt_baro: 35000, nac_p, ...extra });
const NOW = Date.parse("2026-12-08T12:00:00Z");
const hist = (n, share, total = 40) => Array.from({ length: n }, (_, i) => ({ t: NOW - (n - i) * 36e5, n: total, bad: Math.round(total * share) }));

test("parser keeps only airborne aircraft inside the Baltic box that report NACp; no field is not zero", () => {
  const r = parseGpsAircraft({ ac: [ac("a1", 9), ac("a2", 5), ac("a3", undefined), ac("a4", 9, { alt_baro: "ground" }), ac("a5", 9, { alt_baro: 300 }), ac("a6", 9, { lat: 40 }), ac("a1", 9)] });
  assert.deepEqual(r.map((x) => x.hex), ["a1", "a2"]);
  assert.deepEqual(parseGpsAircraft(null), []);
});
test("overlapping circles count one aircraft once; sample counts degraded as NACp <= 7", () => {
  const m = mergeAircraft([[{ hex: "a", nacp: 9 }, { hex: "b", nacp: 7 }], [{ hex: "b", nacp: 7 }, { hex: "c", nacp: 8 }]]);
  assert.equal(m.length, 3); assert.deepEqual(sampleOf(m, NOW), { t: NOW, n: 3, bad: 1 });
});
test("history is appended at most once per 55 minutes, never with too few aircraft, and capped", () => {
  let h = appendSample([], { t: NOW, n: 30, bad: 3 }); assert.equal(h.length, 1);
  h = appendSample(h, { t: NOW + 10 * 60e3, n: 30, bad: 9 }); assert.equal(h.length, 1);
  h = appendSample(h, { t: NOW + 60 * 60e3, n: 5, bad: 5 }); assert.equal(h.length, 1);
  h = appendSample(h, { t: NOW + 60 * 60e3, n: 30, bad: 3 }); assert.equal(h.length, 2);
  assert.equal(appendSample(hist(T.window_samples, 0.1), { t: NOW + 1e9, n: 30, bad: 3 }).length, T.window_samples);
});
test("too few aircraft → no_signal (null level, not zero)", () => {
  const r = gpsJamReport({ sample: { t: NOW, n: 4, bad: 0 }, history: hist(400, 0.1), now: NOW });
  assert.equal(r.status, "no_signal"); assert.equal(r.level, null);
});
test("short history → collecting, no verdict even when the share is high", () => {
  const r = gpsJamReport({ sample: { t: NOW, n: 40, bad: 30 }, history: hist(100, 0.1), now: NOW });
  assert.equal(r.status, "collecting"); assert.equal(r.level, null); assert.equal(r.share_now_pct, 75);
});
test("verdicts against the own median: normal, raised, strong", () => {
  const h = hist(T.min_samples + T.skip_last + 10, 0.1);
  assert.equal(gpsJamReport({ sample: { t: NOW, n: 40, bad: 5 }, history: h, now: NOW }).level, "normal");
  const raised = gpsJamReport({ sample: { t: NOW, n: 40, bad: 10 }, history: h, now: NOW });
  assert.equal(raised.level, "raised"); assert.equal(raised.baseline_pct, 10);
  assert.equal(gpsJamReport({ sample: { t: NOW, n: 40, bad: 16 }, history: h, now: NOW }).level, "strong");
});
test("the last hours of the window do not feed the baseline (a long event must not hide itself)", () => {
  const h = hist(T.min_samples + 20, 0.1); for (let i = 0; i < 3; i++) h[h.length - 1 - i].bad = 36;
  assert.equal(gpsJamReport({ sample: { t: NOW, n: 40, bad: 36 }, history: h, now: NOW }).level, "strong");
});
test("wording: indicator only, no cause or forecast, agent rule present", () => {
  const r = gpsJamReport({ sample: { t: NOW, n: 40, bad: 4 }, history: hist(T.min_samples + 10, 0.1), now: NOW });
  assert.match(r.note, /not its cause, not a forecast/); assert.match(r.agent_rule, /second source/);
  assert.doesNotMatch(JSON.stringify(r), /\b(buy now|sell now|attack|war)\b/i);
});
test("wired: route, tool, announcement and key stay in the Worker and docs", () => {
  const w = readFileSync("src/worker.js", "utf8");
  for (const s of ['"/api/v1/gps-jam"', "get_gps_jam", "value_gps_jam", "gpsJamNow"]) assert.ok(w.includes(s), s);
  assert.ok(readFileSync("public/llms.txt", "utf8").includes("get_gps_jam"));
  assert.ok(readFileSync("public/.well-known/agent.json", "utf8").includes("/api/v1/gps-jam"));
  assert.ok(readFileSync("src/crystal_bridges.js", "utf8").includes("gps_trust"));
});

import { GPSJAM_REGIONS } from "../src/gps-jam.js";
test("regions: Baltic keeps its old keys and wording; new regions have their own history and box", () => {
  assert.equal(GPSJAM_REGIONS.baltic.hist, "gpsjam-hist-v1"); assert.equal(GPSJAM_REGIONS.baltic.cache, "gpsjam-v1");
  const keys = Object.values(GPSJAM_REGIONS).map((r) => r.hist); assert.equal(new Set(keys).size, keys.length);
  for (const r of Object.values(GPSJAM_REGIONS)) for (const c of r.circles) assert.ok(c.nm <= 250, "adsb.lol caps the radius at 250 nm");
  const b = gpsJamReport({ sample: { t: NOW, n: 40, bad: 5 }, history: hist(10, 0.1), now: NOW });
  assert.equal(b.sensor, "gps_jam_baltic"); assert.match(b.say_ru, /^Копим историю/);
  const bs = gpsJamReport({ sample: { t: NOW, n: 40, bad: 5 }, history: hist(10, 0.1), now: NOW, region: "black_sea" });
  assert.equal(bs.sensor, "gps_jam_black_sea"); assert.match(bs.say_ru, /^Чёрное море: Копим/); assert.match(bs.rule, /Black Sea/);
  const em = gpsJamReport({ sample: { t: NOW, n: 40, bad: 16 }, history: hist(T.min_samples + 10, 0.1), now: NOW, region: "east_med" });
  assert.equal(em.level, "strong"); assert.match(em.say_ru, /востоком Средиземного/);
});
test("parser uses the region box: a Black Sea aircraft is dropped by the Baltic box and kept by its own", () => {
  const j = { ac: [ac("bs1", 5, { lat: 43, lon: 34 })] };
  assert.equal(parseGpsAircraft(j).length, 0);
  assert.equal(parseGpsAircraft(j, GPSJAM_REGIONS.black_sea.box).length, 1);
});
test("extra regions start gently: dated, one hourly minute each, only after a full Baltic read, agents read cache only", () => {
  const w = readFileSync("src/worker.js", "utf8");
  assert.match(w, /black_sea: \{ from: "2026-12-17", minute: 24 \}/); assert.match(w, /east_med: \{ from: "2026-12-19", minute: 48 \}/);
  assert.ok(w.includes("b.circles_read !== GPSJAM_CIRCLES.length"), "extras wait for a full Baltic read");
  assert.ok(w.includes("async function gpsJamRead"), "agent requests read the last reading only");
});

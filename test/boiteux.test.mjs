import test from "node:test";
import assert from "node:assert/strict";
import { berlin, blockOf, fullDays, peakVsOffpeak, peakBlocks, boiteuxReport } from "../src/boiteux.js";

// сутки из 96 точек по 15 минут по Берлину; f(hour) -> цена
function dayPts(dayUtcMs, f) { const out = []; for (let q = 0; q < 96; q++) { const t = dayUtcMs + q * 900e3; out.push({ t, p: f(berlin(t).hour) }); } return out; }
// 2026-11-02 — понедельник; берём полночь по Берлину (зимнее время UTC+1) = 23:00 UTC предыдущего дня
const D0 = Date.UTC(2026, 10, 1, 23);

test("boiteux: Berlin hour, block of the day", () => {
  assert.equal(berlin(Date.UTC(2026, 10, 2, 7, 30)).hour, 8); assert.equal(berlin(Date.UTC(2026, 10, 2, 7, 30)).day, "2026-11-02");
  assert.equal(blockOf(0), "night"); assert.equal(blockOf(11), "morning"); assert.equal(blockOf(12), "afternoon"); assert.equal(blockOf(23), "evening");
});
test("boiteux: only full days are used, quarter hours become hours", () => {
  const pts = [...dayPts(D0, () => 50), ...dayPts(D0 + 864e5, () => 50).slice(0, 40)];
  const d = fullDays(pts); assert.equal(d.length, 1); assert.equal(d[0].hours.length, 24);
});
test("boiteux: peak price against off-peak on a weekday", () => {
  const d = fullDays(dayPts(D0, (h) => (h >= 8 && h < 20 ? 120 : 60)))[0];
  const r = peakVsOffpeak(d); assert.equal(r.peak_mean_eur_mwh, 120); assert.equal(r.offpeak_mean_eur_mwh, 60); assert.equal(r.ratio, 2); assert.equal(r.diff_eur_mwh, 60);
});
test("boiteux: no ratio when the off-peak price is not positive, difference stays; weekend has no peak", () => {
  const d = fullDays(dayPts(D0, (h) => (h >= 8 && h < 20 ? 40 : -10)))[0];
  const r = peakVsOffpeak(d); assert.equal(r.ratio, null); assert.equal(r.diff_eur_mwh, 50);
  const sat = fullDays(dayPts(D0 + 5 * 864e5, () => 50))[0]; assert.equal(sat.weekend, true); assert.equal(peakVsOffpeak(sat), null);
});
test("boiteux: Steiner shift: the day of the highest hour moves to another block", () => {
  const days = [], hi = [19, 19, 13, 3, 3, 19, 19];
  hi.forEach((h, i) => days.push(...dayPts(D0 + i * 864e5, (x) => (x === h ? 200 : 50))));
  const b = peakBlocks(fullDays(days)); assert.equal(b.days, 7); assert.equal(b.transitions, 6); assert.equal(b.days_block_changed, 3);
  assert.equal(b.most_common_block, "evening"); assert.equal(b.days_max_outside_peak_hours, 2);
});
test("boiteux: report measured with enough days, collecting with few, not_read for a missing zone", () => {
  const now = Date.UTC(2026, 10, 25, 12); let pts = [];
  for (let i = 0; i < 20; i++) pts.push(...dayPts(D0 - 10 * 864e5 + i * 864e5, (h) => (h >= 8 && h < 20 ? 110 : 55) + (i % 3)));
  const r = boiteuxReport({ "DE-LU": pts, FR: pts.slice(0, 96 * 3), NL: [] }, now);
  assert.equal(r.zones["DE-LU"].verdict, "measured"); assert.ok(r.zones["DE-LU"].peak_vs_offpeak.median_ratio_30d > 1.9);
  assert.equal(r.zones.FR.verdict, "collecting"); assert.equal(r.zones.NL.verdict, "not_read"); assert.equal(r.zones.AT.verdict, "not_read");
  assert.equal(r.verdict, "measured"); assert.equal(boiteuxReport({}, now).verdict, "collecting");
});
test("boiteux: wired into worker, llms.txt and agent.json", async () => {
  const { readFileSync } = await import("node:fs");
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /name: "get_boiteux"/); assert.match(w, /tool: "get_boiteux"/); assert.match(w, /name === "get_boiteux"/); assert.match(w, /p === "\/api\/v1\/boiteux"/);
  assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), /get_boiteux/);
  assert.match(readFileSync(new URL("../public/.well-known/agent.json", import.meta.url), "utf8"), /api\/v1\/boiteux/);
});

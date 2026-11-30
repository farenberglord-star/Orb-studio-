import test from "node:test";
import assert from "node:assert/strict";
import { gasVsPast, highWaterExcess, pickMeanHigh, vsOwn30Days, appendHist, NORM_MIN_SAMPLES } from "../src/context-norms.js";

test("gas: against the median of the same day in earlier years", () => {
  const r = gasVsPast("2026-11-29", 80, [{ year: 2021, full: 70 }, { year: 2022, full: 95 }, { year: 2023, full: 98 }, { year: 2024, full: 93 }, { year: 2025, full: 82 }]);
  assert.equal(r.verdict, "measured"); assert.equal(r.median_past_percent, 93); assert.equal(r.diff_pp_vs_median, -13); assert.equal(r.years_found, 5);
  assert.equal(gasVsPast("2026-11-29", 80, [{ year: 2025, full: 82 }]).verdict, "collecting"); assert.equal(gasVsPast("2026-11-29", NaN, []), null);
});
test("elbe: highest level of 13 hours against mean high water; no value without mean high water", () => {
  const r = highWaterExcess([{ t: "a", v: 640 }, { t: "b", v: 702 }, { t: "c", v: 660 }], 650);
  assert.equal(r.highest_in_last_13h_cm, 702); assert.equal(r.excess_cm, 52); assert.equal(r.at, "b");
  assert.equal(highWaterExcess([{ t: "a", v: 640 }], null), null); assert.equal(highWaterExcess([], 650), null);
  assert.equal(pickMeanHigh({ characteristicValues: [{ shortname: "MTnw", value: 100 }, { shortname: "MThw", value: 650 }] }), 650); assert.equal(pickMeanHigh({}), null);
});
test("radiation: own 30 days collect first, then compare; history keeps one value per hour", () => {
  const now = Date.UTC(2026, 10, 30, 12), H = 3600e3; let hist = [];
  for (let i = 1; i <= NORM_MIN_SAMPLES + 5; i++) hist.push([now - i * H - H, 0.08 + (i % 3) * 0.001]);
  assert.equal(vsOwn30Days(hist.slice(0, 10), 0.09, now).verdict, "collecting");
  const r = vsOwn30Days(hist, 0.1, now); assert.equal(r.verdict, "measured"); assert.ok(r.diff_usv_h > 0.01 && r.ratio > 1.1);
  const h2 = appendHist(appendHist([], 0.08, now), 0.09, now); assert.equal(h2.length, 1); assert.equal(h2[0][1], 0.09);
  assert.equal(vsOwn30Days(hist, NaN, now), null);
});
import { parseOdl24, stationVs30Days } from "../src/context-norms.js";
test("radiation: nearest station against the median of its own 30 daily means", () => {
  const now = Date.UTC(2026, 10, 30, 12), day = 864e5, feats = [];
  for (let i = 0; i < 40; i++) feats.push({ properties: { end_measure: new Date(now - i * day).toISOString(), value: 0.09 + (i % 2) * 0.01 } });
  const daily = parseOdl24({ features: feats }); assert.equal(daily.length, 40);
  const r = stationVs30Days(daily, 0.12, "Hamburg-Finkenwerder", now); assert.equal(r.verdict, "measured"); assert.ok(r.days >= 30 && r.diff_usv_h > 0.02);
  assert.equal(stationVs30Days(daily.slice(0, 5), 0.12, "x", now).verdict, "collecting"); assert.deepEqual(parseOdl24({}), []);
});

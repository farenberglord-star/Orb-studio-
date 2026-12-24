import { test } from "node:test";
import assert from "node:assert/strict";
import { floodCheck, distKm } from "../src/flood-rumour.js";

const st = (name, lat, lon, value, mhw, hsw = "unknown", trend = 0) => ({ longname: name, latitude: lat, longitude: lon, water: { longname: "ELBE" },
  timeseries: [{ shortname: "W", currentMeasurement: { value, timestamp: "2026-12-24T12:00:00+01:00", stateMnwMhw: mhw, stateNswHsw: hsw, trend } }] });

test("flood check: distance helper", () => { assert.ok(Math.abs(distKm(53.55, 9.97, 52.52, 13.4) - 255) < 10); });

test("flood check: high gauge nearby confirms, normal gauges do not", () => {
  const lhp = { ok: true, active_count: 2, highest_class: 3, highest_class_name: "Hochwasser", stand: "x", items: [{ name: "Elbe bei Dresden", class: 3, class_name: "Hochwasser", url: null }] };
  const hi = floodCheck([st("DRESDEN", 51.05, 13.74, 620, "high", "normal", 1), st("FAR", 53.5, 10, 300, "normal")], lhp, 51.05, 13.74, 25, "Dresden");
  assert.equal(hi.verdict, "high_water_measured"); assert.equal(hi.gauges_in_radius, 1); assert.equal(hi.official_warnings.naming_this_place.length, 1);
  assert.equal(floodCheck([st("DRESDEN", 51.05, 13.74, 200, "normal")], null, 51.05, 13.74).verdict, "no_high_water_measured");
});

test("flood check: tidal gauges without class and empty radius are not 'no flood'", () => {
  assert.equal(floodCheck([st("ST. PAULI", 53.545, 9.97, 745, "unknown")], null, 53.55, 9.97).verdict, "gauges_unclassified");
  assert.equal(floodCheck([st("FAR", 48.1, 11.5, 300, "normal")], null, 53.55, 9.97).verdict, "no_gauge_nearby");
});

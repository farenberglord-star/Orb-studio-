import { test } from "node:test";
import assert from "node:assert/strict";
import { citizenAirReport, compareOne } from "../src/citizen-air.js";

const now = Date.UTC(2026, 11, 24, 12, 0);
const ts = new Date(now - 5 * 60e3).toISOString().replace("T", " ").slice(0, 19);
const sensor = (id, p2, p1, indoor = 0, lat = 53.565) => ({ sensor: { id }, timestamp: ts, location: { latitude: String(lat), longitude: "9.968", indoor },
  sensordatavalues: [{ value_type: "P2", value: String(p2) }, { value_type: "P1", value: String(p1) }] });
const uba = { hourly_means: { PM25: { latest: { value: 20, hour_start: "2026-12-24 11:00:00" } }, PM10: { latest: { value: 30 } } } };

test("citizen air: tolerance rule", () => {
  assert.equal(compareOne(22, 20, 6).verdict, "agree");
  assert.equal(compareOne(40, 20, 6).verdict, "citizen_higher");
  assert.equal(compareOne(40, 20, 3).verdict, "no_signal");
});

test("citizen air: outdoor sensors in radius are compared, indoor and far ones dropped", () => {
  const list = [1, 2, 3, 4, 5].map((i) => sensor(i, 21 + i, 31)).concat([sensor(9, 500, 500, 1), sensor(10, 500, 500, 0, 54.5)]);
  const r = citizenAirReport(list, uba, now);
  assert.equal(r.citizen_sensors_in_radius, 5); assert.equal(r.pm25.citizen, 24); assert.equal(r.verdict, "agree");
  assert.equal(citizenAirReport([], uba, now).verdict, "no_signal");
});

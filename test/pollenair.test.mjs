import { test } from "node:test";
import assert from "node:assert/strict";
import { parsePollen, parseUbaSeries, uballUrl } from "../src/pollenair.js";
const feed = { last_update: "2026-11-30 11:00 Uhr", content: [
  { region_id: 10, region_name: "Schleswig-Holstein und Hamburg", partregion_id: 11, partregion_name: "Inseln und Marschen", Pollen: { Erle: { today: "0", tomorrow: "0-1", dayafter_to: "1" }, Hasel: { today: "1-2", tomorrow: "2", dayafter_to: "2-3" } } },
  { region_id: 120, region_name: "Bayern", partregion_id: 121, partregion_name: "Allgäu/Oberbayern/Bay. Wald", Pollen: { Erle: { today: "0", tomorrow: "0", dayafter_to: "0" } } } ] };
test("parsePollen: регион, уровни, самый высокий", () => {
  const a = parsePollen(feed, "Hamburg"); assert.equal(a.matched, true); assert.equal(a.areas.length, 1); assert.equal(a.areas[0].highest_today.type, "Hasel"); assert.equal(a.areas[0].highest_today.level, "low to moderate");
  assert.equal(a.areas[0].types[0].tomorrow, "0-1"); assert.equal(parsePollen(feed, "120").areas[0].region, "Bayern"); assert.equal(parsePollen(feed, "bayern").areas[0].highest_today, null);
  const none = parsePollen(feed, ""); assert.equal(none.matched, false); assert.equal(none.regions.length, 2); assert.equal(parsePollen({}, "x").ok, false);
});
test("parseUbaSeries: последнее, среднее, максимум; пустое", () => {
  const body = { data: { 802: { "2026-11-30 00:00:00": [5, 2, 31, "2026-11-30 01:00:00", "1"], "2026-11-30 01:00:00": [5, 2, 33, "2026-11-30 02:00:00", "1"], "2026-11-30 02:00:00": [5, 2, null, "2026-11-30 03:00:00", "1"] } } };
  const s = parseUbaSeries(body, 802); assert.equal(s.latest.value, 33); assert.equal(s.mean_24h, 32); assert.equal(s.max_24h.value, 33); assert.equal(s.hours_used, 2);
  assert.equal(parseUbaSeries({ data: { 802: { "x": [5, 2, null, "y", "1"] } } }, 802).empty, true); assert.equal(parseUbaSeries({}, 802).ok, false);
  assert.match(uballUrl(802, 5, "2026-11-30", "2026-12-01"), /station=802&component=5&scope=2/);
});

import { UBA_STATIONS, UBA_COMPONENTS as _C } from "../src/pollenair.js";
test("UBA stations: unique ids, types known, PM2.5 component is 9", () => {
  const ids = UBA_STATIONS.map((s) => s.id); assert.equal(new Set(ids).size, ids.length);
  for (const s of UBA_STATIONS) { assert.ok(["background", "traffic"].includes(s.type)); assert.match(s.code, /^DE[A-Z]{2}\d{3}$/); }
  assert.equal(_C.PM25, 9);
});

import { bartlettMemory } from "../src/pollenair.js";
test("Bartlett memory: noise forgets at lag 1, a slow wave does not, short or gappy input is refused", () => {
  let seed = 7; const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  const noise = Array.from({ length: 168 }, rnd); const a = bartlettMemory(noise);
  assert.ok(a.ok && a.memory_hours <= 3 && a.hours_used === 168);
  const slow = Array.from({ length: 168 }, (_, i) => 10 + 5 * Math.sin(i / 20)); const b = bartlettMemory(slow);
  assert.ok(b.ok && (b.memory_hours === null || b.memory_hours > 10));
  assert.equal(bartlettMemory(noise.slice(0, 30)).ok, false);
  const gap = noise.slice(); gap[100] = null; assert.equal(bartlettMemory(gap).hours_used, 100);
  assert.equal(bartlettMemory(Array(80).fill(5)).ok, false);
});

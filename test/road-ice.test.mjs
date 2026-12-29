import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs";
import { decodeRoadBufr, newestFiles, plausibleRoad, judgeStation, summarizeRoute, RI_STATIONS } from "../src/road-ice.js";
const fx = (n) => decodeRoadBufr(fs.readFileSync(new URL("./fixtures/" + n, import.meta.url))), NOW = Date.UTC(2026, 11, 29, 19, 50), at = "2026-12-29T19:45:00.000Z";
const st = { id: "X", road: "A1", name: "X", bridge: true }, j = (m) => judgeStation(st, { id: "X", at, road: [], condition: [], air: null, ...m }, NOW);
test("road BUFR: both DWD templates decode to the values eccodes gives", () => {
  const hj = fx("dwd-road-hj.bin"), b = hj.find((x) => x.id === "C503"); assert.equal(hj.length, 8);
  assert.deepEqual([b.road, b.air, b.dew, b.condition, b.at], [[6.4], 7.1, 4.1, [0], at]);
  const sp = fx("dwd-road-sp.bin"); assert.equal(sp.length, 33); assert.deepEqual(sp.find((x) => x.id === "F442").road, [6.4]);
  assert.throws(() => decodeRoadBufr(new Uint8Array(20))); assert.throws(() => decodeRoadBufr(fs.readFileSync(new URL("./fixtures/dwd-road-sp.bin", import.meta.url)).subarray(0, 900)));
});
test("newest file comes first", () => {
  const h = '<a href="../">x</a><a href="swis2-ISXD70_DWSP_291930-2612291930-BB---bin">a</a><a href="swis2-ISXD70_DWSP_291945-2612291945-BB---bin">b</a>';
  assert.match(newestFiles(h)[0], /1945-BB/); assert.deepEqual(newestFiles(""), []);
});
test("lying sensors are dropped, summer asphalt is not", () => {
  assert.equal(plausibleRoad(-75, 5), false); assert.equal(plausibleRoad(0, 7), false); assert.equal(plausibleRoad(0, 1), true); assert.equal(plausibleRoad(55, 30), true); assert.equal(plausibleRoad(-8, 6), false);
});
test("silence is no_data, never dry", () => {
  assert.equal(j({}).status, "no_data"); assert.equal(judgeStation(st, null, NOW).status, "no_data"); assert.equal(j({ road: [5], air: 6, at: "2026-12-29T17:00:00.000Z" }).status, "no_data");
  assert.equal(j({ condition: [0], air: 6 }).status, "condition_only");
});
test("ice code: kept in the cold even without a road temperature, dropped on a warm road", () => {
  assert.equal(j({ road: [-2], air: -1, condition: [5] }).condition, "ice"); assert.equal(j({ air: -3, condition: [6] }).condition, "glaze"); assert.equal(j({ condition: [5] }).condition, "ice");
  const w = j({ road: [6], air: 7, condition: [5, 2] }); assert.equal(w.condition, "wet"); assert.ok(w.note);
  assert.deepEqual([j({ road: [1, -0.5], air: 0, condition: [0, 2] }).road_c, j({ road: [1], air: 0, condition: [0, 2] }).condition], [-0.5, "wet"]);
});
test("route summary: real readings, silent bridges named, no all-clear", () => {
  const r = summarizeRoute({ SP: fx("dwd-road-sp.bin"), HJ: fx("dwd-road-hj.bin") }, NOW);
  assert.equal(r.ok, true); assert.equal(r.stations.length, RI_STATIONS.length); assert.ok(r.bridges_without_data.includes("Norderelbe")); assert.equal(r.ice_rule_checked_in_frost, false);
  assert.equal(summarizeRoute({}, NOW).ok, false);
  const c = summarizeRoute({ SH: [{ id: "A983", at, road: [-1], condition: [5], air: -1 }] }, NOW); assert.equal(c.verdict, "winter_surface_reported");
});

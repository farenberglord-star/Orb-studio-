import { test } from "node:test";
import assert from "node:assert/strict";
import { agencyShort, slimLaunch, countTle, buildTicker } from "../src/space-ticker.js";

test("space ticker: agencies, TLE count and build", () => {
  assert.equal(agencyShort("Space Exploration Technologies Corp."), "SpaceX");
  assert.equal(agencyShort("China Aerospace Science and Technology Corporation"), "CASC");
  assert.equal(agencyShort("Russian Federal Space Agency (ROSCOSMOS)"), "Roscosmos");
  assert.equal(countTle("STARLINK-1\n1 44713U 19074A\n2 44713 53\nSTARLINK-2\n1 44714U 19074B\n2 44714 53\n"), 2);
  assert.equal(countTle(""), null);
  const now = Date.parse("2026-12-14T12:00:00Z");
  const L = (n, h, net) => slimLaunch({ net, name: "X | " + n, launch_service_provider: { name: h }, rocket: { configuration: { name: "R" } } });
  const up = [L("A", "SpaceX", "2026-12-14T15:00:00Z"), L("B", "SpaceX", "2026-12-14T18:00:00Z"), L("C", "SpaceX", "2026-12-15T01:00:00Z"),
    L("D", "SpaceX", "2026-12-15T05:00:00Z"), L("E", "SpaceX", "2026-12-15T07:00:00Z"), L("F", "SpaceX", "2026-12-15T09:00:00Z"),
    L("G", "China Aerospace Science and Technology Corporation", "2026-12-16T09:00:00Z")];
  const t = buildTicker({ space: { kp: { ok: true, kp: 3.3, max_24h: 4, storm: false }, solar_wind: { ok: true, speed_kms: 412.6 }, solar_flares: { ok: true, count_24h: 1, strongest: "M1.2" } },
    up, past: [L("P", "Rocket Lab", "2026-12-13T10:00:00Z")], starlink: { count: 9000 }, people: { count: 10 }, now });
  assert.equal(t.status, "ok");
  const ks = t.items.map((i) => i.k);
  assert.deepEqual(ks.slice(0, 5), ["kp", "wind", "flares", "starlink", "people"]);
  assert.ok(t.items.some((i) => i.k === "launch" && i.agency === "CASC" && i.china), "non-US launch is kept in the line");
  assert.equal(t.items.find((i) => i.k === "wind").speed, 413);
  assert.equal(buildTicker({ now }).status, "no_data");
});

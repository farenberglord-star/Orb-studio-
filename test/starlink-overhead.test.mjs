import { test } from "node:test";
import assert from "node:assert/strict";
import { parseTle, pack, unpack, propagate, geodetic, lookAngles, overhead, HAMBURG } from "../src/starlink-overhead.js";

const TLE = `STARLINK-1007
1 44713U 19074A   24001.50000000  .00001103  00000+0  93000-4 0  9990
2 44713  53.0546 120.1234 0001400  85.1234 274.9876 15.06398000 12340
ISS
1 25544U 98067A   24001.50000000  .00016717  00000+0  30000-3 0  9993
2 25544  51.6416 247.4627 0006703 130.5360 325.0288 15.49815000 12345
`;

test("starlink overhead: TLE parse, propagation matches SGP4 reference", () => {
  const els = parseTle(TLE);
  assert.equal(els.length, 2);
  assert.equal(els[0].id, 44713); assert.equal(els[0].name, "STARLINK-1007");
  assert.equal(els[0].epoch, Date.parse("2024-01-01T12:00:00Z"));
  assert.deepEqual(unpack(pack(els)).map((e) => e.id), [44713, 25544]);
  // опорные значения SGP4 (satellite.js 5.0.0) через 6 ч после эпохи: широта −52,70°, высота ≈566 км (Starlink); 37,83° и ≈419 км (МКС)
  const g1 = geodetic(propagate(els[0], els[0].epoch + 6 * 3600e3)), g2 = geodetic(propagate(els[1], els[1].epoch + 6 * 3600e3));
  assert.ok(Math.abs(g1.lat + 52.70) < 0.3 && Math.abs(g1.alt - 566) < 15, JSON.stringify(g1));
  assert.ok(Math.abs(g2.lat - 37.83) < 0.3 && Math.abs(g2.alt - 419) < 15, JSON.stringify(g2));
  // точка прямо над Гамбургом на высоте 550 км — угол 90°
  const la = HAMBURG.lat * Math.PI / 180, lo = HAMBURG.lon * Math.PI / 180, R = 6378.137 + 550;
  assert.ok(lookAngles([R * Math.cos(la) * Math.cos(lo), R * Math.cos(la) * Math.sin(lo), R * Math.sin(la) * 0.9933], HAMBURG).el > 85);
});

test("starlink overhead: only satellites above 10°, shape for the banner, no data without fresh elements", () => {
  const els = parseTle(TLE);
  // ищем момент, когда Starlink-1007 над Гамбургом выше 10°
  let t = null;
  for (let m = 0; m < 3 * 1440 && t === null; m++) { const tt = els[0].epoch + m * 6e4; if (lookAngles(propagate(els[0], tt), HAMBURG).el > 20) t = tt; }
  assert.ok(t, "pass over Hamburg found");
  const o = overhead([els[0]], { now: t });
  assert.equal(o.status, "ok"); assert.equal(o.count, 1); assert.equal(o.step, 60);
  const s = o.sats[0];
  for (const k of ["id", "lat", "lon", "lat2", "lon2", "alt", "el", "az"]) assert.ok(Number.isFinite(s[k]), k);
  assert.ok(s.el >= 10 && s.alt > 400 && s.alt < 700);
  assert.ok(Math.hypot(s.lat2 - s.lat, s.lon2 - s.lon) > 1, "moves ~450 km per minute");
  assert.equal(overhead([els[0]], { now: t + 30 * 6e4 }).count >= 0, true);
  assert.equal(overhead([els[0]], { now: els[0].epoch + 30 * 864e5 }).status, "no_data");
  assert.equal(overhead([]).count, null);
});

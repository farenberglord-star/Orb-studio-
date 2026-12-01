import test from "node:test";
import assert from "node:assert/strict";
import { deflateRawSync } from "node:zlib";
import { parseSoilStations, nearestStation, unzipText, parseSoil, craikReport } from "../src/craik.js";

const crc = (b) => { let c, t = []; for (let n = 0; n < 256; n++) { c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } let r = 0xffffffff; for (const x of b) r = t[(r ^ x) & 255] ^ (r >>> 8); return (r ^ 0xffffffff) >>> 0; };
function zip(name, text, method = 8) {
  const raw = Buffer.from(text), data = method === 8 ? deflateRawSync(raw) : raw, nm = Buffer.from(name);
  const lh = Buffer.alloc(30); lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(20, 4); lh.writeUInt16LE(method, 8); lh.writeUInt32LE(crc(raw), 14); lh.writeUInt32LE(data.length, 18); lh.writeUInt32LE(raw.length, 22); lh.writeUInt16LE(nm.length, 26);
  const cd = Buffer.alloc(46); cd.writeUInt32LE(0x02014b50, 0); cd.writeUInt16LE(20, 4); cd.writeUInt16LE(20, 6); cd.writeUInt16LE(method, 10); cd.writeUInt32LE(crc(raw), 16); cd.writeUInt32LE(data.length, 20); cd.writeUInt32LE(raw.length, 24); cd.writeUInt16LE(nm.length, 28); cd.writeUInt32LE(0, 42);
  const body = Buffer.concat([lh, nm, data]), cdir = Buffer.concat([cd, nm]), eo = Buffer.alloc(22); eo.writeUInt32LE(0x06054b50, 0); eo.writeUInt16LE(1, 8); eo.writeUInt16LE(1, 10); eo.writeUInt32LE(cdir.length, 12); eo.writeUInt32LE(body.length, 16);
  return new Uint8Array(Buffer.concat([body, cdir, eo]));
}
const STATIONS = "Stations_id von_datum bis_datum Stationshoehe geoBreite geoLaenge Stationsname Bundesland\n----------- --------- --------- ------------- --------- --------- ----------------------------------------- ----------\n01975 19490101 20261129             11   53.6332    9.9881 Hamburg-Fuhlsbüttel                       Hamburg\n00044 19710301 20200101             44   52.9336    8.2370 Großenkneten                              Niedersachsen\n05640 19950101 20261129            107   51.9667   11.0000 Beispielstadt                             Sachsen-Anhalt\n";
const SOIL = "STATIONS_ID;MESS_DATUM;QN_2;V_TE002M;V_TE005M;V_TE010M;V_TE020M;V_TE050M;V_TE100M;eor\n" + Array.from({ length: 10 }, (_, i) => `1975;202611${String(20 + i).padStart(2, "0")};3;-999;${(5 - i * 0.3).toFixed(1)};${(6 - i * 0.2).toFixed(1)};6.0;6.5;7.0;eor`).join("\n").replace(/;eor/g, ";eor") + "\n";

test("station list: parse, nearest live station, ended station skipped", () => {
  const s = parseSoilStations(STATIONS); assert.equal(s.length, 3); assert.equal(s[0].id, "01975"); assert.equal(s[0].name, "Hamburg-Fuhlsbüttel");
  const n = nearestStation(s, { lat: 53.55, lon: 9.99 }, Date.UTC(2026, 10, 30)); assert.equal(n.id, "01975"); assert.ok(n.distance_km < 15);
  assert.notEqual(nearestStation(s, { lat: 52.93, lon: 8.24 }, Date.UTC(2026, 10, 30)).id, "00044"); // станция закрыта в 2020
});
test("zip: deflate and stored entries are read", async () => {
  assert.equal(await unzipText(zip("produkt_eb_tag_x_01975.txt", SOIL)), SOIL); assert.equal(await unzipText(zip("produkt_eb_tag_x_01975.txt", SOIL, 0)), SOIL);
  await assert.rejects(unzipText(new Uint8Array(40)));
});
test("report: measured values, no advice, missing and stale handled", async () => {
  const rows = parseSoil(await unzipText(zip("produkt_eb_tag_x.txt", SOIL))); assert.equal(rows.length, 10); assert.equal(rows[0].ts05, 5);
  const st = { ...parseSoilStations(STATIONS)[0], distance_km: 9.2 }, now = Date.UTC(2026, 10, 30, 12);
  const r = craikReport(st, rows, now); assert.equal(r.verdict, "measured"); assert.equal(r.latest.date, "2026-11-29"); assert.equal(r.latest.soil_5cm_c, 2.3);
  assert.equal(r.last_7_days.soil_5cm_change_vs_7_days_earlier_c, -2.1); assert.equal(r.station.near_enough, true); assert.equal(r.rule_of_thumb.today_inside_window, false);
  assert.match(r.limits, /never says when to plant/); assert.equal(craikReport(st, rows, now + 9 * 864e5).verdict, "stale");
  assert.equal(craikReport(null, [], now).verdict, "no_station"); assert.equal(craikReport(st, [{ date: "2026-11-29", ts05: null, ts10: null }], now).verdict, "not_read");
  assert.equal(craikReport(st, rows, Date.UTC(2027, 4, 12)).rule_of_thumb.today_inside_window, true);
});
test("soil file with -999 and unknown columns gives nulls, not zeros", () => {
  const t = "STATIONS_ID;MESS_DATUM;QN_2;V_TE005M;V_TE010M;eor\n1;20261129;3;-999;4.5;eor\n"; const r = parseSoil(t); assert.equal(r[0].ts05, null); assert.equal(r[0].ts10, 4.5); assert.deepEqual(parseSoil("A;B\n1;2"), []);
});

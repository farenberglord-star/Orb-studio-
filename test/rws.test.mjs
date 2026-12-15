import { test } from "node:test"; import assert from "node:assert/strict";
import { pickLocations, lastMeasurement, obsBody, RWS_OBS_URL } from "../src/rws.js";
import { readingsFrom, emptyState, ingest } from "../src/sensor-bridge.js";
test("rws: catalog picks Sint Pieter for discharge and Hoek van Holland for water level", () => {
  const cat = { AquoMetadataLijst: [{ AquoMetadata_MessageID: 1, Grootheid: { Code: "Q" }, Compartiment: { Code: "OW" } }, { AquoMetadata_MessageID: 2, Grootheid: { Code: "WATHTE" }, Compartiment: { Code: "OW" } }],
    LocatieLijst: [{ Locatie_MessageID: 10, Code: "sintpieter.noord", Naam: "Sint Pieter noord" }, { Locatie_MessageID: 11, Code: "eijsden", Naam: "Eijsden grens" }, { Locatie_MessageID: 12, Code: "hoekvanholland", Naam: "Hoek van Holland" }, { Locatie_MessageID: 13, Code: "hvh.bad", Naam: "Hoek van Holland Strand" }],
    AquoMetadataLocatieLijst: [{ AquoMetaData_MessageID: 1, Locatie_MessageID: 10 }, { AquoMetaData_MessageID: 2, Locatie_MessageID: 12 }, { AquoMetaData_MessageID: 2, Locatie_MessageID: 13 }] };
  const p = pickLocations(cat);
  assert.equal(p["maas-sint-pieter"].code, "sintpieter.noord"); assert.equal(p["sea-hoek-van-holland"].code, "hoekvanholland");
  assert.deepEqual(pickLocations({}), {});
});
test("rws: last real measurement, gaps (999999999) dropped; readings go into the bridge", () => {
  const r = lastMeasurement({ WaarnemingenLijst: [{ MetingenLijst: [{ Tijdstip: "2026-12-15T12:00:00.000+01:00", Meetwaarde: { Waarde_Numeriek: 120 } }, { Tijdstip: "2026-12-15T12:20:00.000+01:00", Meetwaarde: { Waarde_Numeriek: 999999999 } }, { Tijdstip: "2026-12-15T12:10:00.000+01:00", Meetwaarde: { Waarde_Numeriek: 131 } }] }] });
  assert.deepEqual(r, { value: 131, timestamp: "2026-12-15T11:10:00.000Z" });
  assert.equal(lastMeasurement(null), null);
  const b = obsBody("hoekvanholland", "WATHTE", Date.UTC(2026, 11, 15, 12)); assert.equal(b.Locatie.Code, "hoekvanholland"); assert.equal(b.AquoPlusWaarnemingMetadata.AquoMetadata.Grootheid.Code, "WATHTE"); assert.match(RWS_OBS_URL, /^https:\/\/ddapi20-waterwebservices\.rijkswaterstaat\.nl\//);
  const rd = readingsFrom({ rws: { "sea-hoek-van-holland": r, "maas-sint-pieter": { value: 1300, timestamp: "2026-12-15T11:00:00Z" }, unknown: r } });
  assert.deepEqual(rd.map((x) => x.sensor_id).sort(), ["maas-sint-pieter", "sea-hoek-van-holland"]);
  const st = emptyState(), T = Date.UTC(2026, 11, 15, 11); let e = null;
  for (let i = 0; i < 3; i++) e = ingest(st, { sensor_id: "maas-sint-pieter", value: 1300, timestamp: T + i * 600e3 }, T + i * 600e3) || e;
  assert.equal(e.event, "CRITICAL_TRANSITION"); assert.match(e.source, /Rijkswaterstaat/);
});

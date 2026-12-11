import test from "node:test";
import assert from "node:assert/strict";
import { parseTail, summarize } from "../src/icu.js";

const H = "datum,bundesland_id,bundesland_name,behandlungsgruppe,behandlungsgruppe_level_2,anzahl_meldebereiche,intensivbetten_belegt,intensivbetten_frei,intensivbetten_7_tage_notfallreserve,kapazitaeten_frei_invasive_beatmung_gesamt,betriebssituation_regulaerer_betrieb,betriebssituation_teilweise_eingeschraenkt,betriebssituation_eingeschraenkt,betriebssituation_keine_angabe,einschraenkung_beatmungsgeraet,einschraenkung_material,einschraenkung_personal,einschraenkung_raum";
const csv = [H,
  "2026-12-03,02,Hamburg,Erwachsene,ERWACHSENE,15,263,45,148,41,8,0,2,4,0,0,2,0",
  "2026-12-03,04,Bremen,Erwachsene,ERWACHSENE,10,100,10,50,5,8,1,1,0,0,0,1,0",
  "2026-12-10,02,Hamburg,Erwachsene,ERWACHSENE,15,253,40,162,32,8,1,1,4,0,0,2,0",
  "2026-12-10,04,Bremen,Erwachsene,ERWACHSENE,10,NA,10,50,5,8,1,1,0,0,0,1,0"].join("\n");

test("icu: latest day vs a week earlier, Hamburg highlighted, NA is null not zero", () => {
  const r = summarize(parseTail(csv), Date.parse("2026-12-11T10:00:00Z"));
  assert.equal(r.ok, true); assert.equal(r.data_day, "2026-12-10"); assert.equal(r.compared_with, "2026-12-03");
  assert.equal(r.hamburg.occupancy_pct, 86.3); assert.equal(r.hamburg.occupancy_change_pts, 0.9);
  const bremen = r.states.find((s) => s.name === "Bremen");
  assert.equal(bremen.beds_occupied, null); assert.equal(bremen.occupancy_pct, null);
  assert.equal(r.germany.beds_occupied, null); // одна земля не сообщила — сумма по Германии не выдумывается
  assert.equal(summarize([], Date.now()).ok, false);
});

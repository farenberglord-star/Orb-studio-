import { test } from "node:test";
import assert from "node:assert/strict";
import { inDE, parseFirms, clusters, summary, updateDaily, checkRumour } from "../src/firms.js";
const NOW = Date.parse("2026-12-10T20:00:00Z");
const CSV = "latitude,longitude,bright_ti4,scan,track,acq_date,acq_time,satellite,instrument,confidence,version,bright_ti5,frp,daynight\n" +
  "52.50,13.40,330,0.4,0.4,2026-12-10,1215,N,VIIRS,n,2.0NRT,290,12.5,D\n52.505,13.405,325,0.4,0.4,2026-12-10,1215,N20,VIIRS,h,2.0NRT,288,8.0,D\n" +
  "51.00,7.00,310,0.4,0.4,2026-12-10,0130,N,VIIRS,n,2.0NRT,280,3.0,N\n50.00,3.00,330,0.4,0.4,2026-12-10,1215,N,VIIRS,n,2.0NRT,290,20,D\n53.0,10.0,300,0.4,0.4,2026-12-10,1215,N,VIIRS,l,2.0NRT,280,2,D";
test("Germany polygon", () => { assert.ok(inDE(53.55, 9.99)); assert.ok(inDE(48.14, 11.58)); assert.ok(!inDE(52.37, 4.9)); assert.ok(!inDE(48.2, 16.37)); assert.ok(!inDE(50.0, 3.0)); });
test("parse drops low confidence; clusters merge close detections", () => {
  const p = parseFirms(CSV); assert.equal(p.length, 4);
  const c = clusters(p.filter((x) => inDE(x.lat, x.lon))); assert.equal(c.length, 2); assert.equal(c.find((x) => x.n === 2).frp, 12.5);
});
test("summary learns first, then compares with norm", () => {
  const p = parseFirms(CSV); let s = summary(p, {}, NOW); assert.equal(s.status, "learning"); assert.equal(s.hotspots_24h, 2); assert.equal(s.strong_24h, 1);
  const daily = Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`2026-11-${String(20 + i).padStart(2, "0")}`, 2]));
  assert.equal(summary(p, daily, NOW).status, "usual");
  const many = Array.from({ length: 12 }, (_, i) => ({ lat: 51 + i * 0.1, lon: 10, at: NOW - 36e5, frp: 5 }));
  assert.equal(summary(many, daily, NOW).status, "unusual_high");
  assert.equal(updateDaily({}, p, NOW)["2026-12-10"], 3);
});
test("rumour check", () => {
  const p = parseFirms(CSV);
  const yes = checkRumour(p, 52.51, 13.41, 5, 12, NOW); assert.equal(yes.verdict, "heat_seen"); assert.ok(yes.nearest.dist_km < 2);
  const no = checkRumour(p, 53.55, 9.99, 5, 12, NOW); assert.equal(no.verdict, "not_seen"); assert.ok(no.note_ru.includes("не значит"));
  assert.equal(checkRumour(p, 52.51, 13.41, 5, 2, NOW).verdict, "not_seen");   // старше окна
});

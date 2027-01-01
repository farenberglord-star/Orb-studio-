import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { internetCounts, internetLine } from "../src/internet.js";
import { SENS_W } from "../src/sensors_i18n.js";
import { sensorFacts, sensorSystem } from "../src/radio.js";
import { buildSegment } from "../src/podcast.js";

const EV = { data: [{}] }, WC = { result: [{}] }, O = [{ cc: "GE", country: "Georgia" }], B = [{ cc: "RU" }], name = (cc, fb) => fb || cc;
test("internet sensor: a silent or empty source is no data, never zero", () => {
  const ok = internetCounts(EV, WC, O, B); assert.equal(ok.outages_24h, 1); assert.equal(ok.confirmed_block_countries, 1); assert.equal(ok.no_data, undefined);
  for (const bad of [null, {}, { data: null }, { data: [] }, { error: "x" }]) { const r = internetCounts(bad, WC, [], B); assert.equal(r.outages_24h, null); assert.equal(r.outages, null); assert.equal(r.confirmed_block_countries, 1); assert.equal(r.no_data.length, 1); }
  assert.equal(internetCounts(EV, { result: [] }, O, []).confirmed_block_countries, null);
  assert.equal(internetCounts(EV, WC, [], B).outages_24h, 0, "data came, nothing matched: that is a real zero");
});
test("internet sensor: the line, the radio facts and the podcast say there is no data", () => {
  for (const [l, w] of [["ru", /нет данных/], ["de", /keine Daten/], ["en", /no data/]]) {
    const W = SENS_W[l], none = internetLine(W, internetCounts(null, WC, [], B), name), full = internetLine(W, internetCounts(EV, WC, O, B), name);
    assert.match(none, w); assert.doesNotMatch(none, /null|undefined|\b0\b/); assert.match(full, /1 .*Georgia/); assert.match(W.chipNet(null, 5), w); assert.match(W.chipNet(0, 5), /0/);
    assert.deepEqual(sensorFacts(`<li>${none}</li>`, W).world, [none], l); assert.deepEqual(sensorFacts(`<li>${full}</li>`, W).world, [full], l);
  }
  assert.match(sensorSystem("de"), /never turn it into zero/);
  assert.doesNotMatch(JSON.stringify(buildSegment("internet", { outages_24h: null, outages: null, confirmed_block_countries: 5 })), /null countries|: null|0 countries/);
  for (const p of ["", "de/", "en/"]) assert.match(readFileSync(new URL(`../public/${p}sensors.html`, import.meta.url), "utf8"), /nt\.outages_24h==null\?/);
});

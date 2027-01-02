import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { supplyClass, energyShadow, placeOf, SHADOW_RULE } from "../src/energy-war.js";
const NOW = Date.parse("2027-01-02T14:00:00Z"), at = (title, source = "x", weight = 15, hits = []) => ({ title, source, ts: NOW - 3600e3, weight, hits });
const kind = (t) => (supplyClass(t) || {}).kind || null;
const F = { "Газ": { w: 55 }, "Нефть": { w: 55 }, "ОПЕК+": { w: 60 }, "Маршруты": { w: 75 } };

test("real headlines: supply stopped", () => {
  for (const t of ["QatarEnergy halted port operations", "Dana Gas suspends gas production in Iraq", "IRGC orders tankers to move away from docks in Persian Gulf, Gulf of Oman", "Iran War Triggers Widespread Disruptions Across Gulf Energy Ports", "World’s Biggest LNG Hub Goes Quiet: QatarEnergy Suspends All Port Operations Amid 'Direct Threat’"]) { assert.equal(kind(t), "stop", t); assert.equal(supplyClass(t).maybe, false, t); }
});
test("real headlines: hit, not stopped", () => {
  for (const t of ["Qatari LNG Tanker Ablaze After Strike in Strait of Hormuz", "Houthis Claim Attacks on Two Saudi Oil Refineries", "+++ Iran-Krieg +++: Tanker in Straße von Hormus von Geschoss getroffen"]) assert.equal(kind(t), "hit", t);
});
test("real headlines: neither — prices, the planned EU ban, restarts, cyberattacks, security measures", () => {
  for (const t of ["Oil Prices Rise as Tanker Attacks Overshadow Glut Fears", "EU Ban on Russian LNG Comes Into Effect", "Qatar restarts all undamaged LNG production units as supply recovery advances", "Cyberattack Forces LG Energy Solution to Halt Battery Production Worldwide", "US suspends security measures for ships sailing through Hormuz — Bloomberg", "What are the Risks of an LNG Tanker Explosion?", "QatarEnergy Signs 10 Year LNG Supply Deal with India's GEL", "Medical drones aim to speed up healthcare in Uganda"]) assert.equal(kind(t), null, t);
});
test("one stopped place told three times counts once; more places weigh more; the shadow is never below the index", () => {
  const own = Array.from({ length: 12 }, (_, i) => at(`OPEC story number ${i}`, "oilprice.com", 60, ["ОПЕК+"])), q = ["QatarEnergy halted port operations", "Qatar’s LNG shipments halted again", "Qatar LNG terminal shut"].map((t) => at(t));
  const one = energyShadow({ own, extra: q, old: 62, factors: F, now: NOW }), two = energyShadow({ own, extra: [...q, at("Dana Gas suspends gas production in Iraq")], old: 62, factors: F, now: NOW });
  assert.equal(one.stops, 1); assert.deepEqual(one.places, ["qatar"]); assert.equal(two.stops, 2); assert.ok(two.shadow > one.shadow);
  assert.equal(energyShadow({ own: [at("Quiet gas day", "x", 55, ["Газ"])], old: 62, factors: F, now: NOW }).shadow, 62);
  assert.equal(energyShadow({ own, extra: [{ ...q[0], ts: NOW - 30 * 3600e3 }], old: 62, factors: F, now: NOW }).stops, 0);
  assert.equal(placeOf("Dana Gas suspends gas production in Iraq"), "iraq"); assert.match(SHADOW_RULE, /working assumptions/);
});
test("shadow only: written to D1, not served, not announced, index formula untouched", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /energyShadowWrite\(env, fc, data\)/); assert.doesNotMatch(w, /\/api\/v1\/energy-shadow/); assert.doesNotMatch(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), /energy_shadow|energy-war/);
  assert.match(w, /let lvl = Math\.round\(0\.6 \* avgTop \+ 0\.4 \* avgFac\);/);
});

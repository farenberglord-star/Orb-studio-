import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { hourlyLevels, holdSkill, horizonOf, horizonReport } from "../src/horizon.js";
const HR = 3600e3, NOW = Date.parse("2026-12-28T12:00:00Z");
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, gauss = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
const ar = (phi, n) => { let x = 0; const out = []; for (let i = 0; i < n + 200; i++) { x = phi * x + gauss(); if (i >= 200) out.push(x); } return out; };
const asMap = (a) => new Map(a.map((v, i) => [i, v]));

test("known memory is recovered: AR(1) crosses where the correlation falls to one half", () => {
  const h = horizonOf(asMap(ar(Math.pow(0.5, 1 / 10), 20000))); assert.ok(h >= 8 && h <= 12, String(h));
  assert.ok(horizonOf(asMap(ar(0, 5000))) <= 1); // чистый шум: показание не годится уже через час
});
test("skill is 1 for a perfect hold, unknown for a flat series, gaps are skipped", () => {
  assert.equal(holdSkill(new Map(Array.from({ length: 100 }, (_, i) => [i, 5])), 3), null);
  const m = asMap(ar(0.9, 400)); m.delete(50); m.delete(51); assert.ok(holdSkill(m, 1) > 0);
  assert.equal(hourlyLevels([{ ts: 10, g: 1 }, { ts: 20, g: 3 }, { ts: 30, g: null }], "g").get(0), 3);
});
test("report: collecting on short history, value with a range on a full month, flat is not a number", () => {
  const rows = (n, f) => Array.from({ length: n }, (_, i) => ({ ts: NOW - (n - i) * HR, ...f(i) })), a = ar(0.93, 720);
  const r = horizonReport(rows(720, (i) => ({ g: 60 + 5 * a[i], k: 50 })), NOW).radars;
  assert.equal(r.geo.status, "ok"); assert.ok(r.geo.valid_hours > 2 && r.geo.valid_hours < 40); assert.ok(r.geo.range_hours[0] <= r.geo.valid_hours && r.geo.range_hours[1] >= r.geo.valid_hours);
  assert.equal(r.crypto.status, "flat"); assert.equal(r.crypto.valid_hours, null); assert.equal(r.web.status, "collecting");
  assert.equal(horizonReport(rows(100, (i) => ({ g: i })), NOW).radars.geo.status, "collecting");
});
test("wiring: horizon is on both REST radar answers and both MCP tools", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.ok((w.match(/horizon: /g) || []).length >= 5); assert.match(w, /horizon_note: HORIZON_NOTE/);
});

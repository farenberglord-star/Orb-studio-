import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseUsgsEvents, mergeVersions, rinneReport } from "../src/rinne.js";

const now = Date.UTC(2026, 11, 22, 10), ev = (id, mag, ageH = 2) => ({ id, mag, time: now - ageH * 3600e3 });
test("first sight is stored, a changed magnitude counts one revision with its size", () => {
  const a = mergeVersions(new Map(), [ev("a", 4.5)], now); assert.equal(a.upserts[0].n_rev, 0);
  const st = new Map([["a", { first_mag: 4.5, last_mag: 4.5, n_rev: 0, max_shift: 0, ev_ts: now - 2 * 3600e3, removed: 0 }]]);
  const b = mergeVersions(st, [ev("a", 4.8)], now); assert.equal(b.upserts[0].n_rev, 1); assert.equal(b.upserts[0].max_shift, 0.3); assert.equal(b.upserts[0].first_mag, 4.5);
  assert.equal(mergeVersions(st, [ev("a", 4.5)], now).upserts.length, 0); // без изменений — без записи
});
test("a young event that vanished from the feed is removed; an old one just left the 24 h window", () => {
  const st = new Map([["y", { first_mag: 3, last_mag: 3, n_rev: 0, max_shift: 0, ev_ts: now - 3 * 3600e3, removed: 0 }], ["o", { first_mag: 3, last_mag: 3, n_rev: 0, max_shift: 0, ev_ts: now - 23 * 3600e3, removed: 0 }]]);
  assert.deepEqual(mergeVersions(st, [], now).removed_ids, ["y"]);
});
test("parse skips non-quakes and events without a magnitude", () => {
  const j = { features: [{ id: "x1", properties: { mag: 4.46, time: 1, type: "earthquake" } }, { id: "x2", properties: { mag: null, time: 1 } }, { id: "x3", properties: { mag: 2.6, time: 1, type: "quarry blast" } }] };
  assert.deepEqual(parseUsgsEvents(j), [{ id: "x1", mag: 4.46, time: 1 }]);
});
test("report: collecting below the minimum, verdict by revised share, no number from nothing", () => {
  assert.equal(rinneReport([]).verdict, "collecting"); assert.equal(rinneReport([]).revised_pct, null);
  const rows = [...Array(40)].map((_, i) => ({ first_mag: 3, last_mag: 3, n_rev: i < 10 ? 1 : 0, max_shift: i < 10 ? 0.4 : 0, removed: i === 0 ? 1 : 0 }));
  const r = rinneReport(rows); assert.equal(r.verdict, "often_revised"); assert.equal(r.revised_pct, 25); assert.equal(r.revised_by_0_3_or_more, 10); assert.equal(r.removed_after_publication, 1);
});
test("wiring", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /p === "\/api\/v1\/rinne"/); assert.match(w, /name: "get_rinne"/); assert.match(w, /tool: "get_rinne"/); assert.match(w, /usgsVersionsTick\(env\)/);
  assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), /get_rinne/); assert.match(readFileSync(new URL("../public/.well-known/agent.json", import.meta.url), "utf8"), /api\/v1\/rinne/);
});
test("sensor numbers block reads the existing store without inventing numbers", async () => {
  const { sensorNumbersBlock } = await import("../src/rinne.js");
  assert.equal(sensorNumbersBlock(null).readings_tracked, 0); assert.equal(sensorNumbersBlock(null).changed_pct, null);
  const v = {}; for (let i = 0; i < 40; i++) v["s" + (i % 5) + "|t" + i] = { first: 1, last: i < 4 ? 2 : 1, changes: i < 4 ? 1 : 0, first_seen: "2026-11-25T00:00:00Z" };
  const b = sensorNumbersBlock({ v }); assert.equal(b.readings_tracked, 40); assert.equal(b.changed_after_first_read, 4); assert.equal(b.verdict, "sometimes_revised"); assert.equal(b.examples.length, 4);
});

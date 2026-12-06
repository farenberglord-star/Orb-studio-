import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { alarmSnapshot, alarmFactorSignals, alarmHistoryAdd, ALARM_FACTORS } from "../src/alarm-factor.js";

const NOW = Date.parse("2026-12-08T12:00:00Z"), H = 3600e3;
const hist = (fn) => { let h = []; for (let t = NOW - 25 * H; t <= NOW; t += 0.5 * H) h = alarmHistoryAdd(h, { ts: t, f: { "budget|Вклады и сбережения": fn(t) } }); return h; };

test("a quiet group that lights up and holds half an hour fires once, with the factor named", () => {
  const s = alarmFactorSignals(hist((t) => (t >= NOW - 0.5 * H ? 55 : 20)), NOW);
  assert.equal(s.length, 1); assert.equal(s[0].type, "value_alarm_factor"); assert.equal(s[0].radar, "budget"); assert.equal(s[0].factor, "Вклады и сбережения"); assert.equal(s[0].before_max_24h, 20);
});
test("a flicker (only the last reading) or a group already loud during the day does not fire", () => {
  assert.equal(alarmFactorSignals(hist((t) => (t >= NOW ? 60 : 20)), NOW).length, 0);
  assert.equal(alarmFactorSignals(hist((t) => (t >= NOW - 0.5 * H || Math.abs(t - (NOW - 10 * H)) < 1 ? 60 : 20)), NOW).length, 0);
});
test("without a day of history it does not judge; stale history does not fire", () => {
  const short = hist((t) => (t >= NOW - 0.5 * H ? 60 : 20)).filter((h) => h.ts > NOW - 4 * H);
  assert.equal(alarmFactorSignals(short, NOW).length, 0);
  assert.equal(alarmFactorSignals(hist((t) => (t >= NOW - 0.5 * H ? 60 : 20)), NOW + 2 * H).length, 0);
});
test("snapshot reads only the crisis groups; history keeps one entry per half hour for 26 hours", () => {
  const s = alarmSnapshot([{ id: "budget", fac: [["Инфляция", 100], ["Вклады и сбережения", 33]] }, { id: "geo", fac: [["Военные", 90]] }], NOW);
  assert.deepEqual(s.f, { "budget|Вклады и сбережения": 33 });
  let h = []; h = alarmHistoryAdd(h, { ts: NOW - 30 * H, f: {} }); h = alarmHistoryAdd(h, { ts: NOW, f: { a: 1 } }); h = alarmHistoryAdd(h, { ts: NOW + 60e3, f: { a: 2 } });
  assert.equal(h.length, 1); assert.equal(h[0].f.a, 2);
});
test("every crisis group exists in the radar definitions; worker and announcements wired", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  for (const [radar, names] of Object.entries(ALARM_FACTORS)) for (const n of names) assert.ok(w.includes(`"${n}"`), radar + " " + n);
  assert.match(w, /alarmFactorSignals\(/); assert.match(w, /s\.factor \? ":" \+ s\.factor/);
});
test("an already loud group that grows by 30+ to 70+ and holds fires as much_louder; +20 does not", () => {
  const a = alarmFactorSignals(hist((t) => (t >= NOW - 0.5 * H ? 84 : 52)), NOW);
  assert.equal(a.length, 1); assert.equal(a[0].kind, "much_louder"); assert.equal(a[0].before_max_24h, 52);
  assert.equal(alarmFactorSignals(hist((t) => (t >= NOW - 0.5 * H ? 72 : 52)), NOW).length, 0);
  assert.equal(alarmFactorSignals(hist((t) => (t >= NOW - 0.5 * H ? 55 : 20)), NOW)[0].kind, "first_in_day");
});

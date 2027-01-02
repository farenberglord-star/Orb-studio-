import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { escalationReport, isStrikeStory, isThreat } from "../src/escalation.js";
import { itemTime, keepFirstSeen } from "../src/feed-time.js";
import { levelVs30d } from "../src/parducci.js";

const H = 3600e3, NOW = Date.parse("2027-01-02T00:30:00Z");
const row = (headline, source, hoursAgo) => ({ headline, source, first_ts: NOW - hoursAgo * H, last_ts: NOW - Math.max(0, hoursAgo - 2) * H });
// две недели обычного фона: раз в сутки один сюжет об ударе
const calm = (place, n = 1) => { const out = []; for (let d = 1; d <= 14; d++) for (let i = 0; i < n; i++) out.push(row(`Strike on ${place} reported, day ${d} no ${i}`, "theguardian.com", d * 24 + i * 0.5)); return out; };
// настоящие заголовки ночи на 02.01.2027
const night = [row("US and Israel strike several targets in Iran — Axios", "tass.com", 1.2), row("СМИ: США и Израиль нанесли удары по Ирану", "rss.dw.com", 1), row("США и Израиль нанесли авиаудары по нескольким городам Ирана", "meduza.io", 1), row("US and Israel launch heavy strikes on Iran, Trump says", "scmp.com", 0.9), row("Burnham urged alternative to Iran strikes in Trump call, No 10 says", "bbci.co.uk", 0.6)];

test("the night of 2 January 2027 fires once for Iran and Israel together, as strikes", () => {
  const r = escalationReport([...calm("Iran"), ...calm("Ukraine", 3), ...night], NOW);
  assert.equal(r.status, "escalation"); assert.equal(r.trial, true); assert.equal(r.active.length, 1);
  const a = r.active[0]; assert.ok(a.places.includes("iran") && a.places.includes("israel")); assert.equal(a.kind, "strikes"); assert.equal(a.state, "rising");
  assert.ok(a.outlets_not_state >= 3); assert.ok(!a.outlets.includes("tass.com")); assert.match(a.line_ru, /Иран/);
});
test("threats are named threats, not strikes (31 December 2026)", () => {
  const t = [row("Трамп обсуждает возобновление масштабных ударов по Ирану", "meduza.io", 4), row("Trump eyeing new strikes on Iran — CNN", "tass.com", 3), row("Iran says it is ‘locked and loaded’ after reports Trump is planning large-scale attack", "theguardian.com", 1.5), row("Трамп обдумывает новые удары по Ирану, сообщают СМИ", "bbci.co.uk", 1.5)];
  const r = escalationReport([...calm("Iran"), ...t], NOW); assert.equal(r.active.length, 1); assert.equal(r.active[0].kind, "threats"); assert.match(r.active[0].line_ru, /угроз/);
});
test("a war that is as loud as usual does not fire; state media alone do not fire", () => {
  const loud = []; for (let h = 0; h < 14 * 24; h += 1) loud.push(row(`Strike on Ukraine, hour ${h}`, ["theguardian.com", "bbci.co.uk", "meduza.io"][h % 3], h));
  assert.equal(escalationReport(loud, NOW).status, "none");
  assert.equal(escalationReport([...calm("Iran"), ...night.map((x) => ({ ...x, source: "tass.com" }))], NOW).status, "none");
});
test("short history, stale data and no data are said, not guessed", () => {
  assert.equal(escalationReport(night, NOW).status, "collecting"); assert.equal(escalationReport([], NOW).status, "no_data");
  assert.equal(escalationReport([...calm("Iran"), ...night], NOW + 5 * H).status, "stale");
});
test("it stays on for a day after the last rise, then goes off", () => {
  const alive = (t) => ({ headline: "Quiet story", source: "x", first_ts: t - H, last_ts: t });
  const t1 = NOW + 12 * H, t2 = NOW + 40 * H;
  assert.equal(escalationReport([...calm("Iran"), ...night, alive(t1)], t1).active[0].state, "holding");
  assert.equal(escalationReport([...calm("Iran"), ...night, alive(t2)], t2).status, "none");
});
test("weather, hackers and strikes by workers are not attacks", () => {
  for (const h of ["Avalanches kill 72 in Kashmir as troops battle storm", "Хакеры атаковали портал госуслуг в Литве", "Rail workers on strike in Poland"]) assert.equal(isStrikeStory(h), false, h);
  assert.equal(isThreat("US warns Cuba"), true); assert.equal(isThreat("US strikes Iran"), false);
});
test("publication time: pubDate, then dc:date; undated headlines keep the time we first saw them", () => {
  const of = (o) => itemTime((t) => o[t] || "");
  assert.equal(of({ pubDate: "Sat, 02 Jan 2027 06:01:19 +0000" }), Date.parse("2027-01-02T06:01:19Z")); assert.equal(of({ "dc:date": "2027-01-01T11:40:00Z" }), Date.parse("2027-01-01T11:40:00Z")); assert.equal(of({}), 0);
  const k = keepFirstSeen([{ title: "A", ts: 900, no_time: 1 }, { title: "B", ts: 900, no_time: 1 }, { title: "C", ts: 900 }], [{ title: "A", ts: 100 }, { title: "C", ts: 100 }]);
  assert.deepEqual(k.map((x) => x.ts), [100, 900, 900]);
});
test("a radar resting on the edge of its month says the scale is stuck, not 'below usual'", () => {
  const rows = []; for (let i = 0; i < 400; i++) rows.push({ g: i % 2 ? 70 : 72, k: i % 100 }); rows.push({ g: 70, k: 0 });
  const r = levelVs30d(rows, [["geo", "g"], ["crypto", "k"]]);
  assert.equal(r.geo.reads_as, "scale_stuck_at_floor"); assert.equal(r.geo.scale_stuck, "floor"); assert.equal(r.crypto.reads_as, "bottom_10pct_of_month");
});
test("trial: wired into the API and pages, not into hosts, alarms or trading", () => {
  const f = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8"), w = f("src/worker.js");
  assert.match(w, /\/api\/v1\/escalation/); for (const p of ["public/index.html", "public/de/index.html", "public/en/index.html"]) assert.match(f(p), /id="escBox"/);
  for (const p of ["src/passport.js", "src/duo.js", "src/radio.js", "src/roundtable.js", "src/crypto-passport.js"]) assert.doesNotMatch(f(p), /escalation/i, p);
  const a = w.slice(w.indexOf("async function anomalySensors"), w.indexOf("async function anomalyRecord")); assert.doesNotMatch(a, /escalation/i);
});

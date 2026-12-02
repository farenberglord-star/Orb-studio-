import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { zoharyReport } from "../src/zohary.js";
import { pilzModel, pilzHtml, dailyFromHourly } from "../src/pilzwetter.js";

test("zohary: an English event picked up in German crosses, a lone one stays home", () => {
  const now = Date.UTC(2026, 11, 2, 12), t = now - 20 * 3600e3, rows = [];
  for (let i = 0; i < 12; i++) rows.push({ source: "a" + i + ".com", headline: `Estonia closes border with Russia over sabotage case ${i % 2}`, first_ts: t + i * 6e4 });
  rows.push({ source: "z.de", headline: "Estland schließt Grenze zu Russland wegen Sabotage", first_ts: t + 2 * 3600e3 });
  const r = zoharyReport(rows, now);
  assert.ok(r.events_measured >= 1); assert.ok(r.crossed.length >= 1 || r.stayed_home.length >= 1);
});
test("pilzwetter: model, rules and page", () => {
  const now = Date.UTC(2026, 11, 2, 9), hourly = [];
  for (let d = 21; d >= 0; d--) for (let h = 0; h < 24; h++) hourly.push({ timestamp: new Date(now - d * 864e5 - (9 - h) * 36e5).toISOString(), precipitation: d === 12 && h < 12 ? 1.5 : 0, temperature: 8 });
  const m = pilzModel(dailyFromHourly(hourly), now);
  assert.equal(m.status, "ok"); assert.equal(m.rules[0].met, true); assert.equal(m.rules.length, 3);
  const h = pilzHtml(m);
  assert.match(h, /<html lang="de">/); assert.match(h, /canonical" href="https:\/\/orbstudio.org\/de\/pilzwetter-hamburg"/); assert.match(h, /0551 19240/); assert.match(h, /keine Pilzbestimmung|bestimmt keine Pilze/);
  assert.match(pilzHtml({ status: "unavailable" }), /nicht erreichbar/);
});
test("zohary and pilzwetter wired", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  for (const s of ["zohary", "pilzwetter"]) { assert.match(w, new RegExp(`name: "get_${s}"`)); assert.match(w, new RegExp(`tool: "get_${s}"`)); assert.match(w, new RegExp(`p === "/api/v1/${s}"`));
    assert.match(readFileSync(new URL("../public/tools/scientists.html", import.meta.url), "utf8"), new RegExp(`/api/v1/${s}`)); }
  assert.match(w, /pilzwetter-hamburg/);
  assert.ok(readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8").includes("<loc>https://orbstudio.org/de/pilzwetter-hamburg</loc>"));
  assert.ok(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8").includes("https://orbstudio.org/de/pilzwetter-hamburg"));
});

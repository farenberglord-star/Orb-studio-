import test from "node:test";
import assert from "node:assert/strict";
import { groupEvents, raceOf, hirshleiferReport } from "../src/hirshleifer.js";
const T = Date.UTC(2026, 10, 30, 10), MIN = 60e3;
const row = (source, headline, min) => ({ source, headline, first_ts: T + min * MIN });
const quake = "Strong earthquake strikes northern Chile coast tsunami warning issued";
test("hirshleifer: outlets covering one event are grouped, one earliest headline per outlet", () => {
  const ev = groupEvents([row("a.com", quake, 0), row("b.com", quake + " today", 5), row("a.com", quake, 30), row("c.com", "Central bank raises interest rate again inflation fears", 3)]);
  assert.equal(ev.length, 2); const q = ev.find((e) => e.outlets.size === 2); assert.ok(q); assert.equal(q.outlets.get("a.com"), T);
});
test("hirshleifer: share within 15 minutes and minutes to the last outlet", () => {
  const ev = groupEvents([row("a.com", quake, 0), row("b.com", quake, 10), row("c.com", quake, 14), row("d.com", quake, 120)])[0];
  const r = raceOf(ev); assert.equal(r.outlets, 4); assert.equal(r.within, 3); assert.equal(r.share, 0.75); assert.equal(r.minutes_to_last, 120);
});
test("hirshleifer: report collecting with few events, measured with enough", () => {
  const now = T + 6 * 3600e3, topics = ["flood warning river Elbe Hamburg water level rises", "parliament passes budget vote coalition government Berlin", "airline cancels flights strike pilots union Frankfurt", "bitcoin price drops exchange hack regulators Asia", "volcano eruption ash cloud Iceland flights disrupted", "railway signal failure delays trains Munich Stuttgart line"];
  assert.equal(hirshleiferReport([row("a.com", quake, 0)], now).verdict, "collecting");
  const rows = topics.flatMap((h, i) => ["a.com", "b.com", "c.com"].map((o, k) => row(o, h, i * 10 + k * 5)));
  const r = hirshleiferReport(rows, now); assert.equal(r.verdict, "measured"); assert.equal(r.events_measured, 6); assert.equal(r.median_share_within_15_min, 1);
});
test("hirshleifer: wired into worker, llms.txt and agent.json", async () => {
  const { readFileSync } = await import("node:fs");
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /name: "get_hirshleifer"/); assert.match(w, /tool: "get_hirshleifer"/); assert.match(w, /name === "get_hirshleifer"/); assert.match(w, /p === "\/api\/v1\/hirshleifer"/);
  assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), /get_hirshleifer/);
  assert.match(readFileSync(new URL("../public/.well-known/agent.json", import.meta.url), "utf8"), /api\/v1\/hirshleifer/);
});

import test from "node:test";
import assert from "node:assert/strict";
import { parseFlows, summarize, flowUrl, window24 } from "../src/entsoe.js";

const NOW = Date.parse("2026-12-12T03:20:00Z");
const doc = (startIso, res, qs) => `<?xml version="1.0"?><Publication_MarketDocument><TimeSeries><Period><timeInterval><start>${startIso}</start><end>x</end></timeInterval><resolution>${res}</resolution>${qs.map((q, i) => `<Point><position>${i + 1}</position><quantity>${q}</quantity></Point>`).join("")}</Period></TimeSeries></Publication_MarketDocument>`;
const ack = `<Acknowledgement_MarketDocument><Reason><code>999</code><text>No matching data found for Data item</text></Reason></Acknowledgement_MarketDocument>`;

test("entsoe: url carries window and domains, token only in the query", () => {
  const u = flowUrl("TOK", "A", "B", NOW); const w = window24(NOW);
  assert.match(u, /securityToken=TOK&documentType=A11&in_Domain=A&out_Domain=B&periodStart=202612110300&periodEnd=202612120300/);
  assert.equal(w.end - w.start, 24 * 3600e3);
});

test("entsoe: points from 15-min and hourly periods, acknowledgement means no data", () => {
  const p = parseFlows(doc("2026-12-12T01:00Z", "PT15M", [100, 200, 300, 400]));
  assert.equal(p.points.length, 4); assert.equal(p.points[1].t, Date.parse("2026-12-12T01:15Z"));
  const a = parseFlows(ack); assert.equal(a.empty, true); assert.match(a.reason, /No matching/);
});

test("entsoe: net import per border and total, missing border is no_signal not zero", () => {
  const flows = {
    FR: { imp: parseFlows(doc("2026-12-12T00:00Z", "PT60M", [1000, 2000, 3000])), exp: parseFlows(doc("2026-12-12T00:00Z", "PT60M", [0, 0, 500])) },
    PL: { imp: parseFlows(ack), exp: parseFlows(doc("2026-12-12T00:00Z", "PT60M", [800, 800, 800])) },
    NL: { imp: parseFlows(ack), exp: parseFlows(ack) },
  };
  const s = summarize(flows, NOW); assert.equal(s.ok, true);
  const fr = s.borders.find((b) => b.key === "FR"), pl = s.borders.find((b) => b.key === "PL"), nl = s.borders.find((b) => b.key === "NL");
  assert.equal(fr.import_mw_24h, 2000); assert.equal(fr.export_mw_24h, 167); assert.equal(fr.net_import_mw_24h, 1833); assert.equal(fr.latest_net_import_mw, 2500);
  assert.equal(pl.net_import_mw_24h, -800); assert.equal(nl.no_signal, true); assert.equal(nl.net_import_mw_24h, null);
  assert.equal(s.germany_net_import_mw_24h, 1033); assert.equal(s.direction, "net_import"); assert.equal(s.borders_with_data, 2);
  assert.equal(summarize({ NL: flows.NL }, NOW).ok, false);
});

// Кривая A03: пропущенные позиции — повтор прошлого значения, а не дыра
const a03 = (start, end, res, pts) => `<Publication_MarketDocument><TimeSeries><curveType>A03</curveType><Period><timeInterval><start>${start}</start><end>${end}</end></timeInterval><resolution>${res}</resolution>${pts.map(([p, q]) => `<Point><position>${p}</position><quantity>${q}</quantity></Point>`).join("")}</Period></TimeSeries></Publication_MarketDocument>`;
test("entsoe: A03 holds the value to the next position and to the end of the period", () => {
  const p = parseFlows(a03("2026-12-12T00:00Z", "2026-12-12T03:00Z", "PT15M", [[1, 0], [9, 400]]));
  assert.equal(p.points.length, 12); assert.equal(p.points[7].mw, 0); assert.equal(p.points[11].mw, 400);
  assert.equal(p.points[11].t, Date.parse("2026-12-12T02:45Z"));
  const flat = parseFlows(a03("2026-12-11T03:00Z", "2026-12-12T03:00Z", "PT60M", [[1, 0]])); assert.equal(flat.points.length, 24);
  const b = summarize({ NO2: { imp: flat, exp: parseFlows(ack) } }, NOW).borders[0];
  assert.equal(b.latest_at, "2026-12-12T02:00:00.000Z"); assert.equal(b.net_import_mw_24h, 0); // ровный ноль — свежий, а не «молчит с начала суток»
});
test("entsoe: a failed request is not a zero flow", () => {
  const f = (q) => parseFlows(a03("2026-12-11T03:00Z", "2026-12-12T03:00Z", "PT60M", [[1, q]]));
  const s = summarize({ AT: { imp: null, exp: f(1800) }, PL: { imp: f(100), exp: f(300) }, FR: { imp: null, exp: null } }, NOW);
  const at = s.borders.find((b) => b.key === "AT"), fr = s.borders.find((b) => b.key === "FR");
  assert.equal(at.net_import_mw_24h, null); assert.equal(at.latest_net_import_mw, null); assert.deepEqual(at.incomplete, ["import"]); assert.equal(at.export_mw_24h, 1800);
  assert.equal(fr.reason, "request_failed"); assert.equal(s.germany_net_import_mw_24h, -200); assert.equal(s.borders_in_total, 1); assert.equal(s.requests_failed, 3);
  const none = summarize({ AT: { imp: null, exp: f(1800) } }, NOW); assert.equal(none.germany_net_import_mw_24h, null); assert.equal(none.direction, null);
});
test("entsoe: legs are collected in turns, old ones expire, a failed one does not block the queue", async () => {
  const { dueLegs, legsToFlows, LEGS } = await import("../src/entsoe.js");
  assert.equal(LEGS.length, 22); assert.equal(dueLegs(null, NOW).length, 8);
  const st = { legs: { "FR:imp": { at: NOW - 60e3, p: [[NOW - 3600e3, 500]] }, "FR:exp": { at: NOW - 7 * 3600e3, p: [[NOW - 8 * 3600e3, 5]] } }, tried: { "NL:imp": NOW - 60e3 } };
  const due = dueLegs(st, NOW, 22).map((l) => l.id); assert.ok(!due.includes("FR:imp")); assert.ok(due.includes("FR:exp")); assert.equal(due[due.length - 1], "NL:imp");
  const f = legsToFlows(st, NOW); assert.equal(f.FR.imp.points[0].mw, 500); assert.equal(f.FR.exp, null); assert.equal(f.NL.imp, null);
  assert.deepEqual(summarize(f, NOW).borders.find((b) => b.key === "FR").incomplete, ["export"]);
});

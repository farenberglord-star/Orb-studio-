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

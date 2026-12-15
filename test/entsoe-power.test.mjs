import { test } from "node:test"; import assert from "node:assert/strict";
import { parseSeries, summarize, urls, crossCheck } from "../src/entsoe-power.js";
const NOW = Date.UTC(2026, 11, 15, 16, 30);
const period = (start, end, res, pts, vt) => `<Period><timeInterval><start>${start}</start><end>${end}</end></timeInterval><resolution>${res}</resolution>${pts.map(([p, v]) => `<Point><position>${p}</position><${vt}>${v}</${vt}></Point>`).join("")}</Period>`;
const price = `<Publication_MarketDocument><TimeSeries>${period("2026-12-14T23:00Z", "2026-12-15T23:00Z", "PT60M", Array.from({ length: 24 }, (_, i) => [i + 1, 100 + i]), "price.amount")}</TimeSeries></Publication_MarketDocument>`;
const load = `<GL_MarketDocument><TimeSeries><outBiddingZone_Domain.mRID codingScheme="A01">10Y1001A1001A82H</outBiddingZone_Domain.mRID>${period("2026-12-14T16:00Z", "2026-12-15T16:00Z", "PT15M", Array.from({ length: 96 }, (_, i) => [i + 1, 50000 + (i === 95 ? 10000 : 0)]), "quantity")}</TimeSeries></GL_MarketDocument>`;
const ts = (psr, v, out) => `<TimeSeries>${out ? `<outBiddingZone_Domain.mRID codingScheme="A01">10Y1001A1001A82H</outBiddingZone_Domain.mRID>` : `<inBiddingZone_Domain.mRID codingScheme="A01">10Y1001A1001A82H</inBiddingZone_Domain.mRID>`}<MktPSRType><psrType>${psr}</psrType></MktPSRType>${period("2026-12-14T16:00Z", "2026-12-15T16:00Z", "PT60M", [[1, v]], "quantity")}</TimeSeries>`;
const gen = `<GL_MarketDocument>${ts("B19", 30000)}${ts("B16", 10000)}${ts("B04", 10000)}${ts("B10", 5000, true)}</GL_MarketDocument>`;
test("entsoe power: parse price / load / generation, curve A03 filled, consumption rows skipped", () => {
  const p = parseSeries(price, "price.amount"), l = parseSeries(load, "quantity"), g = parseSeries(gen, "quantity");
  assert.equal(p.series[0].points.length, 24); assert.equal(g.series[0].points.length, 24);   // одна точка на сутки растянута на 24 часа
  const ec = Array.from({ length: 24 }, (_, i) => ({ t: Date.UTC(2026, 11, 14, 23) + i * 3600e3, v: 100 + i + 0.4 }));
  const s = summarize({ price: p, load: l, gen: g, ec }, NOW);
  assert.equal(s.ok, true); assert.equal(s.price.now_eur_mwh, 117); assert.equal(s.price.today.min_eur_mwh, 100); assert.equal(s.price.tomorrow_published, false);
  assert.equal(s.load.now_mw, 60000); assert.ok(s.load.now_vs_avg_pct > 0);
  assert.equal(s.generation.renewable_share_pct_24h, 80); assert.equal(s.generation.fossil_share_pct_24h, 20); assert.equal(s.generation.mix[0].type, "wind_onshore");
  assert.equal(s.price_crosscheck.status, "agree"); assert.ok(!("_check" in s.price));
  const bad = ec.map((x, i) => (i === 20 ? { ...x, v: x.v + 30 } : x));
  assert.equal(crossCheck(p.series[0].points, bad, NOW).status, "differ");
  const seq2 = price.replace("</Publication_MarketDocument>", `<TimeSeries><classificationSequence_AttributeInstanceComponent.position>2</classificationSequence_AttributeInstanceComponent.position>${period("2026-12-14T23:00Z", "2026-12-15T23:00Z", "PT60M", Array.from({ length: 24 }, (_, i) => [i + 1, 90 + i]), "price.amount")}</TimeSeries></Publication_MarketDocument>`).replace("<TimeSeries>", "<TimeSeries><classificationSequence_AttributeInstanceComponent.position>1</classificationSequence_AttributeInstanceComponent.position>");
  const s2 = summarize({ price: parseSeries(seq2, "price.amount"), ec: ec.map((x) => ({ ...x, v: x.v - 10.4 })) }, NOW);
  assert.equal(s2.price.sequence, 2); assert.equal(s2.price_crosscheck.status, "agree"); assert.match(s2.price_crosscheck.note, /#1 differs/);
  assert.equal(crossCheck(p.series[0].points, null, NOW).status, "no_signal");
});
test("entsoe power: 15-minute and 60-minute series are not mixed", () => {
  const two = `<Publication_MarketDocument><TimeSeries>${period("2026-12-14T23:00Z", "2026-12-15T23:00Z", "PT60M", Array.from({ length: 24 }, (_, i) => [i + 1, 500]), "price.amount")}</TimeSeries><TimeSeries>${period("2026-12-14T23:00Z", "2026-12-15T23:00Z", "PT15M", Array.from({ length: 96 }, (_, i) => [i + 1, 100]), "price.amount")}</TimeSeries></Publication_MarketDocument>`;
  const s = summarize({ price: parseSeries(two, "price.amount"), ec: [] }, NOW); assert.equal(s.price.today.max_eur_mwh, 100); assert.equal(s.price.today.points, 96);
});
test("entsoe power: acknowledgement = no data, never zero; token only in the url", () => {
  const ack = parseSeries("<Acknowledgement_MarketDocument><Reason><code>999</code><text>No matching data found</text></Reason></Acknowledgement_MarketDocument>", "quantity");
  assert.equal(ack.empty, true);
  const s = summarize({ price: ack, load: null, gen: ack, ec: [] }, NOW); assert.equal(s.ok, false);
  const u = urls("SECRET", NOW); assert.match(u.price, /documentType=A44/); assert.match(u.load, /documentType=A65/); assert.match(u.gen, /documentType=A75/); assert.match(u.price, /periodStart=202612142300/);
});

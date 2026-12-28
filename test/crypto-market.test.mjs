import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as CM from "../src/crypto-market.js";
import { isOwnClient } from "../src/own-clients.js";
import { parseCouncil, councilSummary, searchCouncil, tagsOf, councilForPassport } from "../src/eu-council.js";
import { parseSecPage, secCollect, isCryptoFiler } from "../src/sec-ipo.js";
const NOW = Date.parse("2026-12-28T12:00:00Z"), H = 3600e3, DAY = 864e5, day = (i) => new Date(NOW - i * DAY).toISOString().slice(0, 10);

test("own clients are excluded by the name the counter stores, others are not", () => {
  assert.ok(isOwnClient("Script · GeopolitikaWidget")); assert.ok(isOwnClient("Script · KrakenStorm")); assert.ok(!isOwnClient("Script · android")); assert.ok(!isOwnClient("GPTBot")); assert.ok(!isOwnClient(""));
  assert.match(readFileSync(new URL("../src/worker.js", import.meta.url), "utf8"), /ANOM_SCANNER\.test\(r\.name\) \|\| isOwnClient\(r\.name\)/);
});
// разметка ленты Совета от 28.12.2026
const it = (slug, title, desc, upd, cats) => `<item><guid isPermaLink="false">1</guid><link>https://www.consilium.europa.eu/en/press/press-releases/2026/12/${slug}/</link><title>${title}</title><description>${desc}</description><a10:updated>${upd}</a10:updated>${cats.map((c) => `<category>${c}</category>`).join("")}</item>`;
const FEED = `<rss xmlns:a10="http://www.w3.org/2005/Atom"><channel>${[
  it("23/x", "Statement on the alignment of certain countries concerning restrictive measures", "text", "2026-12-23T12:58:00+01:00", ["Sanctions"]),
  it("18/moldova", "Enlargement: EU and Moldova open negotiations on two remaining clusters", "green agenda", "2026-12-18T12:15:00+01:00", ["Energy", "EU enlargement"]),
  it("17/mica", "Council agrees position on crypto-assets reporting", "MiCA &amp; stablecoins", "2026-12-17T10:00:00+01:00", ["Banking"]),
].join("")}</channel></rss>`;
test("Council: tags, dates, search; the description is not kept; foreign links are dropped", () => {
  const a = parseCouncil(FEED); assert.equal(a.length, 3); assert.equal(a[0].date, "2026-12-23T11:58:00.000Z");
  assert.deepEqual(a.map((x) => x.tags), [["sanctions"], ["other"], ["crypto"]]); assert.ok(!JSON.stringify(a).includes("green agenda"));
  const s = councilSummary(a, NOW); assert.equal(s.items_7d, 1); assert.equal(searchCouncil(a, "crypto").count, 1); assert.equal(searchCouncil(a, "tariff").result, "not_in_feed"); assert.equal(searchCouncil(a, "x").result, "query_too_short");
  const p = councilForPassport({ ...s, status: "ok" }, NOW); assert.equal(p.sanctions_7d, 1); assert.equal(p.crypto_7d, 0); assert.equal(councilForPassport(null).status, "unavailable");
  assert.equal(parseCouncil(FEED.replaceAll("www.consilium.europa.eu", "evil.example")).length, 0); assert.equal(councilSummary([]).ok, false);
  assert.deepEqual(tagsOf("Council adopts gas storage rules"), ["energy"]);
});
const hit = (name, form, date, n) => ({ _source: { ciks: ["0002130959"], display_names: [`${name}  (CIK 0002130959)`], form, file_date: date, adsh: `0002130959-26-${String(n).padStart(6, "0")}` } });
test("SEC: amendments are not counted, pages are joined, crypto flag from the name, a cut list gives no baseline", async () => {
  const all = []; let n = 0; for (let i = 0; i < 120; i++) all.push(hit(i === 3 ? "Fidelity Hyperliquid Fund" : "Acme Corp", "S-1", day(i), ++n), hit("Acme Corp", "S-1/A", day(i), ++n));
  const get = async (u) => { const o = +(u.match(/from=(\d+)/) || [])[1] || 0; return { hits: { total: { value: all.length }, hits: all.slice(o, o + 100) } }; };
  const s = await secCollect(get, { now: NOW, pause: 0 });
  assert.equal(s.filings_7d, 7); assert.equal(s.usual_7d, 7); assert.equal(s.filings_30d, 30); assert.equal(s.ratio_30d, 1); assert.equal(s.mood, "usual"); assert.equal(s.crypto_filings_30d, 1); assert.match(s.latest[0].url, /^https:\/\/www\.sec\.gov\/Archives\/edgar\/data\/2130959\/\d{18}\/$/);
  const cut = await secCollect(async (u) => { if (u.includes("from=")) throw new Error("x"); return get(u); }, { now: NOW, pause: 0 }); assert.equal(cut.usual_7d, null); assert.equal(cut.mood, "unknown");
  assert.equal(parseSecPage({ message: "Internal server error" }), null); await assert.rejects(secCollect(async () => { throw new Error("down"); }, { now: NOW }));
  assert.ok(isCryptoFiler("Bitwise XRP ETF")); assert.ok(!isCryptoFiler("Holvek Technologies Corp"));
});
test("funding: periods are converted to 8 hours, an unknown period is not guessed, a dead venue is not zero", () => {
  const sn = { derivatives: { funding_relative_pct: 0.005, open_interest_btc: 2859, coins: { XRP: { funding_relative_pct: -0.01, open_interest: 9e6 }, ETH: { status: "not_read" } } } };
  assert.equal(CM.parseKrakenFut(sn, "BTC").funding_8h_pct, 0.04); assert.equal(CM.parseKrakenFut(sn, "ETH"), null); assert.equal(CM.parseKrakenFut({ derivatives: { ...sn.derivatives, stale: true } }, "BTC"), null);
  const okx = CM.parseOkx({ data: [{ fundingRate: "0.0002", fundingTime: String(NOW), nextFundingTime: String(NOW + 4 * H) }] }, { data: [...Array(30)].map((_, i) => [String(NOW - i * H), String(i === 24 ? 100 : 110), "1"]) });
  assert.equal(okx.funding_8h_pct, 0.04); assert.equal(okx.open_interest.change_24h_pct, 10);
  assert.equal(CM.parseBinance({ lastFundingRate: "0.0001" }, null, null, "BTCUSDT").funding_8h_pct, null); assert.equal(CM.parseBinance({ lastFundingRate: "0.0001" }, null, [], "BTCUSDT").funding_8h_pct, 0.01);
  assert.equal(CM.parseBinance({ code: 0, msg: "restricted" }, null, [], "BTCUSDT"), null); assert.equal(CM.parseBybit({ result: { list: [] } }, null), null);
  const r = CM.fundingReport({ BTC: { kraken_futures: CM.parseKrakenFut(sn, "BTC"), okx, bybit: null } }, NOW);
  assert.equal(r.coins.BTC.state, "longs_overheated"); assert.equal(r.coins.BTC.venues_read, 2); assert.equal(r.coins.ETH.state, "not_read"); assert.equal(CM.fundingReport({}, NOW).ok, false);
  assert.equal(CM.change24([[NOW, 5], [NOW - 5 * H, 4]]).change_24h_pct, null);
});
test("liquidations: sides, contract size, paging, a cut window is a lower bound and never enters the usual level", async () => {
  const rows = [...Array(250)].map((_, i) => ({ side: i % 2 ? "buy" : "sell", bkPx: "50000", sz: "2", ts: String(NOW - i * 6 * 60e3) }));
  const get = async (u) => u.includes("instruments") ? { data: [{ ctVal: "0.01", ctMult: "1" }] } : { code: "0", data: [{ details: rows.filter((x) => +x.ts < +((u.match(/after=(\d+)/) || [])[1] || Infinity)).slice(0, 100) }] };
  const b = await CM.liqCoin(get, "BTC", NOW); assert.equal(b.window_complete, true); assert.equal(b.orders, 241); assert.equal(b.longs_usd, 121 * 1000);
  const cut = await CM.liqCoin(async (u) => { if (u.includes("after=")) throw new Error("x"); return get(u); }, "BTC", NOW); assert.equal(cut.window_complete, false);
  assert.deepEqual(CM.liqHistoryAdd([], { BTC: cut }, NOW), []); const h = CM.liqHistoryAdd([], { BTC: b }, NOW); assert.equal(h.length, 1); assert.equal(CM.liqHistoryAdd(h, { BTC: b }, NOW + 60e3).length, 1);
  await assert.rejects(CM.liqCoin(async () => ({ code: "50011", data: [] }), "BTC", NOW));
  const hist = [...Array(12)].map((_, i) => ({ ts: NOW - DAY - i * 6 * H, t: { BTC: 1000 } })); assert.equal(CM.liqReport({ BTC: b }, hist, NOW).coins.BTC.spike, true); assert.equal(CM.liqReport({ BTC: b }, [], NOW).coins.BTC.spike, null); assert.equal(CM.liqReport({ BTC: null }, []).ok, false);
});
test("exchange flows: opposite signs read as unclear; stablecoin supply", () => {
  const d = [...Array(20)].map((_, i) => ({ time: day(20 - i) + "T00:00:00.000000000Z", FlowInExNtv: "100", FlowOutExNtv: "90", SplyExNtv: String(1000 + i * 10), "FlowInExNtv-status": "flash" }));
  const f = CM.btcFlow(CM.parseFlows({ data: d })); assert.equal(f.net_btc, 10); assert.equal(f.direction, "to_exchanges"); assert.equal(f.ratio, 1); assert.equal(f.preliminary, true);
  d[19].FlowOutExNtv = "300"; assert.equal(CM.btcFlow(CM.parseFlows({ data: d })).direction, "unclear");
  const s = CM.stableSupply([...Array(40)].map((_, i) => ({ date: String((NOW - (39 - i) * DAY) / 1000), totalCirculatingUSD: { peggedUSD: 100 + i } }))); assert.equal(s.supply, "growing"); assert.equal(s.change_30d_pct, 27.52);
  assert.equal(CM.flowsReport(null, null).ok, false); assert.equal(CM.flowsReport({ data: d }, null).stablecoins_supply.status, "not_read");
});
test("macro: DXY formula, Treasury dates, unfinished candle, correlation only on common days", () => {
  const fx = CM.parseEcbCsv("KEY,CURRENCY,TIME_PERIOD,OBS_VALUE\n" + [["USD", 1.0833], ["JPY", 163.06], ["GBP", 0.8551], ["CAD", 1.4672], ["SEK", 11.525], ["CHF", 0.9766]].map(([c, v]) => `k,${c},2024-03-28,${v}`).join("\n"));
  const x = CM.dxySeries(fx)[0][1]; assert.ok(Math.abs(x - 104.5) < 0.6, String(x)); // курсы около конца марта 2024, DXY был около 104,5
  assert.deepEqual(CM.parseTreasury('Date,"1 Mo","10 Yr"\n12/24/2026,4.1,4.32\n12/23/2026,4.1,4.30'), [["2026-12-23", 4.3], ["2026-12-24", 4.32]]);
  assert.equal(CM.parseKrakenDaily({ result: { XXBTZUSD: [[(NOW - DAY) / 1000, 1, 1, 1, "5"], [NOW / 1000, 1, 1, 1, "6"]], last: 1 } }, NOW).length, 1);
  const a = [...Array(40)].map((_, i) => [day(40 - i), 100 * Math.exp(Math.sin(i))]), b = a.map(([d, v]) => [d, v * 3]); assert.equal(CM.corr30(a, b).value, 1); assert.equal(CM.corr30(a, b.slice(0, 10)).value, null);
  const m = CM.macroReport({ nasdaq: b, btc: a }, NOW); assert.equal(m.dollar_index.status, "not_read"); assert.equal(m.btc_correlation_30d.nasdaq.reads_as, "moves together"); assert.equal(CM.macroReport({}).ok, false);
});
test("ETF table: brackets are minus, the total column, an unfinished row is skipped", () => {
  const r = (c) => `<tr>${c.map((x) => `<td><span>${x}</span></td>`).join("")}</tr>`, days = ["15", "16", "17", "18", "21", "22", "23"];
  const h = `<table><tr><th>Date</th><th>IBIT</th><th>Total</th></tr>${days.map((d, i) => r([d + " Dec 2026", "1.0", i % 2 ? "281.7" : "(1,250.8)"])).join("")}${r(["24 Dec 2026", "-", "-"])}${r(["Total", "5", "49,146"])}</table>`;
  const x = CM.parseFarside(h); assert.equal(x.length, 7); assert.deepEqual(x[0], ["2026-12-15", -1250.8]); assert.equal(CM.etfReport(x, NOW).day, "2026-12-23"); assert.equal(CM.etfReport(CM.parseFarside("<html>Just a moment</html>")).ok, false);
});
test("XRP and the passport reference: missing sources are marked, the reference never claims an effect", () => {
  const t = CM.parseTicker({ result: { XXRPZEUR: { c: ["0.71"], v: ["1", "1000"], p: ["0.7", "0.72"], l: ["0.6", "0.7"], h: ["0.7", "0.8"] } } }); assert.equal(t.volume_24h_quote, 720);
  const x = CM.xrpReport({ eur: t, news: [{ headline: "Ripple and SEC settle", source: "a", first_ts: NOW, n_max: 3 }, { headline: "Ripple effects of tariffs", first_ts: NOW }, { headline: "Bitcoin up", first_ts: NOW }] }, NOW);
  assert.equal(x.news.about_sec, 1); assert.equal(x.news.count, 1); assert.equal(x.network.status, "not_connected"); assert.equal(x.large_transfers.status, "not_connected"); assert.equal(CM.xrpReport({}).ok, false);
  const r = CM.referenceOf({ xrp: x }, NOW); assert.equal(r.xrp.news_7d, 1); assert.equal(r.macro.status, "unavailable"); assert.match(r.note, /none of these fields changes the regime/);
});

test("licences: Coin Metrics and Farside stay off without permission; stablecoin supply still works", () => {
  assert.equal(CM.licensed("coinmetrics"), false); assert.equal(CM.licensed("farside"), false); assert.equal(CM.licensed("nobody"), false);
  const a = [...Array(40)].map((_, i) => ({ date: String((NOW - (39 - i) * DAY) / 1000), totalCirculatingUSD: { peggedUSD: 100 + i } })), r = CM.flowsReport(null, a, NOW);
  assert.equal(r.ok, true); assert.equal(r.btc.status, "not_connected"); assert.equal(r.stablecoins_supply.supply, "growing"); assert.ok(!("exchange_flows" in CM.referenceOf({ flows: r }, NOW))); assert.ok(!("bitcoin_etf" in CM.referenceOf({}, NOW)));
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8"); assert.match(w, /licensed\("coinmetrics"\) \? cmJson\(CM\.flowsUrl/); assert.match(w, /licensed\("coinmetrics"\) \? cmJson\(CM\.XRP_CHAIN_URL/);
});
test("open interest in dollars is freed of the price move; large venues exclude Kraken; an old copy is not used", () => {
  assert.equal(CM.coinChange({ unit: "USD", change_24h_pct: -2.5 }, -5), 2.63); assert.equal(CM.coinChange({ unit: "USD", change_24h_pct: -2.5 }, null), null); assert.equal(CM.coinChange({ unit: "coins", change_24h_pct: 4 }, null), 4);
  const v = (c, unit, f) => ({ funding_8h_pct: f, open_interest: { change_24h_pct: c, unit } });
  const d = CM.fundingReport({ BTC: { kraken_futures: v(21, "coins", 0.09), bybit: v(2, "coins", 0.01), okx: v(0, "USD", 0.02) } }, NOW, { BTC: 0 }), b = CM.bigVenues(d, "BTC", NOW);
  assert.equal(b.oi_change_24h_pct, 1); assert.equal(b.funding_8h_pct, 0.015); assert.deepEqual(Object.keys(b.oi_venues), ["bybit", "okx"]); assert.equal(CM.bigVenues(d, "BTC", NOW + 4 * H), null); assert.equal(CM.bigVenues(null), null);
});
test("order book: cost of an order, a book that ends early is a lower bound and never free", () => {
  const j = { result: { XXRPZEUR: { asks: [["2.01", "100", 1], ["2.02", "10000", 1]], bids: [["1.99", "100", 1], ["1.98", "1000", 1]] } } }, r = CM.depthReport(j, NOW);
  assert.equal(r.mid_eur, 2); assert.equal(r.spread_pct, 1); const c = r.market_order_cost_pct; assert.equal(c[0].order_eur, 500); assert.ok(c[0].buy > 0.5 && c[0].buy < 1); assert.equal(c[3].sell, null); assert.equal(r.within_1_pct.buy_side.complete, true); assert.equal(r.within_0_5_pct.buy_side.eur, 199);
  assert.equal(CM.depthReport({ error: ["x"] }).ok, false); assert.equal(CM.depthReport({ result: { a: { asks: [["1", "1"]], bids: [["2", "1"]] } } }).ok, false);
});

test("liquidations: one failed page in the middle is asked again and does not cut the day", async () => {
  const rows = [...Array(250)].map((_, i) => ({ side: "sell", bkPx: "50000", sz: "2", ts: String(NOW - i * 6 * 60e3) })); let fails = 1;
  const get = async (u) => { if (u.includes("/instruments")) return { data: [{ ctVal: "0.01", ctMult: "1" }] }; const a = +(u.match(/after=(\d+)/) || [])[1] || Infinity; if (a !== Infinity && fails-- > 0) throw new Error("429"); return { code: "0", data: [{ details: rows.filter((x) => +x.ts < a).slice(0, 100) }] }; };
  assert.equal((await CM.liqCoin(get, "BTC", NOW, 0)).window_complete, true);
});

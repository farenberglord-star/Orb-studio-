// Датчики рынка криптовалют для паспорта (задача #39, 28.12.2026): ставка финансирования, ликвидации, притоки на биржи и стейблкоины, макро, биткоин-ETF, XRP.
// Только открытые источники без ключей. В режим паспорта входят только ОИ и фандинг BTC крупных бирж (проверка «деривативы»), остальное — справка; датчики и направления сделки не дают.
// Непрочитанное — null / not_read, а не ноль. Пороги — рабочие допущения.
export const COINS = ["BTC", "ETH", "XRP"];
const H = 3600e3, DAY = 864e5;
const num = (v) => (v == null || v === "" || !Number.isFinite(+v) ? null : +v);
const rd = (v, k = 2) => (v == null || !Number.isFinite(+v) ? null : +(+v).toFixed(k));
export const median = (a) => { const s = a.filter((x) => Number.isFinite(x)).sort((x, y) => x - y), n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : null; };
const iso = (t) => (Number.isFinite(+t) && +t > 0 ? new Date(+t).toISOString() : null);
export const NOT_A_SIGNAL = "Background reading, not a buy or sell signal and not a forecast; of all sections only BTC open interest and funding of the large venues enter the passport (its derivatives check). Not financial advice.";

// ---------- 0. Условия источников (проверены 28.12.2026, решение владельца в задаче #39, пункт 7) ----------
// На сайте есть реферальные баннеры и платные товары, поэтому источник «только для некоммерческого использования» или без разрешения не спрашиваем совсем.
// Пришло письменное разрешение — поставить ok: true, ничего больше менять не нужно.
export const LICENCE = {
  coinmetrics: { ok: false, why: "Coin Metrics Community data is licensed CC BY-NC 4.0 (non-commercial). This site carries referral banners, so the data is not used without the provider's permission.", url: "https://gitbook-docs.coinmetrics.io/cm-api-spec" },
  farside: { ok: false, why: "Farside Investors publishes the table with all rights reserved and no reuse licence. The data is not used without the provider's permission.", url: "https://farside.co.uk/btc/" },
};
export const licensed = (id) => !!(LICENCE[id] && LICENCE[id].ok);
const held = (id) => ({ status: "not_connected", reason: LICENCE[id].why });

// ---------- 1. Ставка финансирования и открытый интерес ----------
// Периоды у бирж разные (Kraken Futures — 1 час, остальные обычно 8 часов, но бывает 4 или 1), поэтому сравниваем ставку, приведённую к 8 часам.
export const FUNDING_HOT = 0.03; // % за 8 часов; обычный уровень бирж около 0,01 %
export const FUNDING_URLS = {
  binance_rate: (c) => `https://fapi.binance.com/fapi/v1/premiumIndex?symbol=${c}USDT`,
  binance_oi: (c) => `https://fapi.binance.com/futures/data/openInterestHist?symbol=${c}USDT&period=1h&limit=26`,
  binance_info: () => "https://fapi.binance.com/fapi/v1/fundingInfo",
  bybit: (c) => `https://api.bybit.com/v5/market/tickers?category=linear&symbol=${c}USDT`,
  bybit_oi: (c) => `https://api.bybit.com/v5/market/open-interest?category=linear&symbol=${c}USDT&intervalTime=1h&limit=26`,
  okx_rate: (c) => `https://www.okx.com/api/v5/public/funding-rate?instId=${c}-USDT-SWAP`,
  okx_oi: (c) => `https://www.okx.com/api/v5/rubik/stat/contracts/open-interest-volume?ccy=${c}&period=1H`,
};
const per8 = (ratePct, hours) => (ratePct == null || !(hours > 0) ? null : rd((ratePct * 8) / hours, 5));
// ряд [[ts, value]]: последнее значение и ближайшее к «24 часа назад» (22–26 ч); нет такого — изменение null
export function change24(rows) {
  const r = (rows || []).filter((x) => Number.isFinite(x[0]) && x[1] > 0).sort((a, b) => a[0] - b[0]); if (!r.length) return null;
  const last = r[r.length - 1], past = r.filter((x) => last[0] - x[0] >= 22 * H && last[0] - x[0] <= 26 * H).sort((a, b) => Math.abs(last[0] - a[0] - DAY) - Math.abs(last[0] - b[0] - DAY))[0];
  return { value: last[1], at: iso(last[0]), change_24h_pct: past ? rd((last[1] / past[1] - 1) * 100) : null };
}
export function parseBinance(rate, oi, info, sym) {
  const p = rate && num(rate.lastFundingRate) != null ? num(rate.lastFundingRate) * 100 : null, i = Array.isArray(info) ? info.find((x) => x.symbol === sym) : null;
  const hrs = info ? num(i && i.fundingIntervalHours) || 8 : null; // список содержит только пары с особым периодом, остальные — 8 ч; не прочитан — период неизвестен
  const o = Array.isArray(oi) ? change24(oi.map((x) => [+x.timestamp, +x.sumOpenInterest])) : null; // в монетах: изменение цены не примешивается
  return p == null && !o ? null : { funding_pct: rd(p, 5), period_hours: hrs, funding_8h_pct: per8(p, hrs), open_interest: o && { ...o, unit: "coins" } };
}
export function parseBybit(t, oi) {
  const x = t && t.result && t.result.list && t.result.list[0], p = x && num(x.fundingRate) != null ? num(x.fundingRate) * 100 : null, hrs = x ? num(x.fundingIntervalHour) : null;
  const l = oi && oi.result && Array.isArray(oi.result.list) ? change24(oi.result.list.map((r) => [+r.timestamp, +r.openInterest])) : null;
  return p == null && !l ? null : { funding_pct: rd(p, 5), period_hours: hrs, funding_8h_pct: per8(p, hrs), open_interest: l && { ...l, unit: "coins" } };
}
export function parseOkx(r, oi) {
  const x = r && Array.isArray(r.data) && r.data[0], p = x && num(x.fundingRate) != null ? num(x.fundingRate) * 100 : null, dh = x ? (num(x.nextFundingTime) - num(x.fundingTime)) / H : null;
  const hrs = dh > 0 && dh <= 24 ? Math.round(dh) : null, o = oi && Array.isArray(oi.data) ? change24(oi.data.map((a) => [+a[0], +a[1]])) : null; // здесь ОИ в долларах: движение цены входит
  return p == null && !o ? null : { funding_pct: rd(p, 5), period_hours: hrs, funding_8h_pct: per8(p, hrs), open_interest: o && { ...o, unit: "USD" } };
}
export function parseKrakenFut(sensors, coin) { // уже прочитанный датчик derivatives: второй раз Kraken Futures не спрашиваем
  const d = sensors && sensors.derivatives; if (!d || d.stale) return null;
  const c = coin === "BTC" ? { p: num(d.funding_relative_pct), oi: num(d.open_interest_btc) } : (() => { const a = d.coins && d.coins[coin]; return a && a.status !== "not_read" ? { p: num(a.funding_relative_pct), oi: num(a.open_interest) } : null; })();
  return !c || (c.p == null && c.oi == null) ? null : { funding_pct: rd(c.p, 5), period_hours: 1, funding_8h_pct: per8(c.p, 1), open_interest: c.oi ? { value: c.oi, at: coin === "BTC" ? d.at || null : (d.coins[coin] || {}).at || null, change_24h_pct: null, unit: "coins" } : null, ...(d.via ? { via: d.via } : {}) };
}
// ОИ в долларах содержит движение цены: пересчитываем в монеты; цена за сутки неизвестна — биржа в медиану ОИ не идёт
export function coinChange(oi, price24) {
  if (!oi || oi.change_24h_pct == null) return null; if (oi.unit !== "USD") return oi.change_24h_pct;
  return num(price24) == null || +price24 <= -100 ? null : rd(((1 + oi.change_24h_pct / 100) / (1 + +price24 / 100) - 1) * 100);
}
export function fundingReport(per, now = Date.now(), price24 = {}) {
  const coins = {}; let read = 0;
  for (const c of COINS) {
    const v = Object.fromEntries(Object.entries((per && per[c]) || {}).filter(([, x]) => x)), f = Object.values(v).map((x) => x.funding_8h_pct).filter((x) => x != null), m = median(f); read += f.length;
    for (const x of Object.values(v)) if (x.open_interest) x.open_interest = { ...x.open_interest, coin_change_24h_pct: coinChange(x.open_interest, price24[c]) };
    const oi = Object.values(v).map((x) => x.open_interest && x.open_interest.coin_change_24h_pct).filter((x) => x != null);
    coins[c] = { funding_8h_median_pct: rd(m, 5), venues_read: f.length,
      state: m == null ? "not_read" : m >= FUNDING_HOT ? "longs_overheated" : m <= -FUNDING_HOT ? "shorts_overheated" : "usual", who_pays: m == null ? null : m > 0 ? "longs pay shorts" : m < 0 ? "shorts pay longs" : "nobody",
      open_interest_24h_median_pct: rd(median(oi)), open_interest_venues: oi.length, venues: v };
  }
  if (!read) return { ok: false, reason: "no funding source answered" };
  return { ok: true, at: iso(now), coins, rule: `Funding converted to 8 hours, median of the venues that answered. Overheated: ${FUNDING_HOT} % or more per 8 h either way (working assumption; about 0.01 % is usual).`,
    note: "Open interest is in coins on Binance and Bybit, in USD on OKX, where the price move of the day is taken out (coin_change_24h_pct). Venues are never added up: only the median 24 h change is given." };
}

// Для проверки «деривативы» в паспорте: медиана крупных бирж без Kraken Futures (он мал и остаётся запасным). Копия старше 3 часов не годится.
export const BIG = ["binance", "bybit", "okx"];
export function bigVenues(d, coin = "BTC", now = Date.now()) {
  const x = d && d.ok && d.coins && d.coins[coin]; if (!x || !x.venues || !(now - Date.parse(d.at) <= 3 * H)) return null;
  const take = (f) => { const a = BIG.filter((id) => x.venues[id]).map((id) => [id, f(x.venues[id])]).filter(([, v]) => v != null); return { median: rd(median(a.map((y) => y[1])), 5), venues: Object.fromEntries(a) }; };
  const oi = take((v) => (v.open_interest ? v.open_interest.coin_change_24h_pct : null)), f = take((v) => v.funding_8h_pct);
  return { at: d.at, oi_change_24h_pct: rd(oi.median), oi_venues: oi.venues, funding_8h_pct: f.median, funding_venues: f.venues };
}

// ---------- 2. Ликвидации за 24 ч (OKX: единственная биржа, где список открыт обычным запросом) ----------
export const LIQ_PAGES = { BTC: 60, ETH: 60, XRP: 20 }; // на превью 28.12.2026: 800 записей BTC — это 11,5 ч, 600 ETH — 8,4 ч; обычно хватает первых 20–25 страниц
export const liqUrl = (c, after) => `https://www.okx.com/api/v5/public/liquidation-orders?instType=SWAP&uly=${c}-USDT&state=filled&limit=100${after ? `&after=${after}` : ""}`;
export const instUrl = (c) => `https://www.okx.com/api/v5/public/instruments?instType=SWAP&instId=${c}-USDT-SWAP`;
export const parseCtVal = (j) => { const x = j && Array.isArray(j.data) && j.data[0], v = x && num(x.ctVal); return v > 0 ? v * (num(x.ctMult) || 1) : null; };
export function parseLiq(j) {
  if (!j || !Array.isArray(j.data) || (j.code != null && String(j.code) !== "0")) return null;
  // side sell закрывает лонг, side buy — шорт (верно и для режима net, где posSide пуст)
  return j.data.flatMap((g) => (g.details || []).map((x) => ({ ts: +x.ts, side: x.side === "sell" ? "long" : x.side === "buy" ? "short" : null, px: +x.bkPx, sz: +x.sz }))).filter((x) => x.side && x.ts > 0 && x.px > 0 && x.sz > 0);
}
export async function liqCoin(getJson, c, now = Date.now(), pause = 1200) {
  const ct = parseCtVal(await getJson(instUrl(c))); if (!ct) throw new Error(c + ": contract size not read");
  const from = now - DAY, seen = new Set(), rows = []; let after = null, full = false;
  for (let p = 0; p < (LIQ_PAGES[c] || 3); p++) {
    let l = null; for (let t = 0; t < 3 && !l; t++) { if (t) await new Promise((r) => setTimeout(r, pause * t)); try { l = parseLiq(await getJson(liqUrl(c, after))); } catch (e) { if (!p && t === 2) throw e; } } // один отказ посреди списка не обрывает сутки (28.12.2026: BTC остановился на 15-й странице)
    if (!l) { if (!p) throw new Error(c + ": no list"); break; }
    if (!l.length) { full = true; break; }
    for (const x of l) { const k = [x.ts, x.side, x.px, x.sz].join("|"); if (!seen.has(k)) { seen.add(k); rows.push(x); } }
    const min = Math.min(...l.map((x) => x.ts)); if (min <= from) { full = true; break; } if (after != null && min >= after) break; after = min;
  }
  const w = rows.filter((x) => x.ts >= from && x.ts <= now + 60e3), sum = (s) => Math.round(w.filter((x) => x.side === s).reduce((a, x) => a + x.px * x.sz * ct, 0));
  return { longs_usd: sum("long"), shorts_usd: sum("short"), total_usd: sum("long") + sum("short"), orders: w.length, window_complete: full, read_back_to: full ? iso(from) : iso(Math.min(...rows.map((x) => x.ts))) };
}
export const LIQ_MIN_HISTORY = 12, LIQ_SPIKE = 3;
export function liqHistoryAdd(hist, coins, now = Date.now()) { // одна запись на 6 часов, 30 дней; неполные окна в норму не идут
  const slot = (t) => Math.floor(t / (6 * H)), row = { ts: now, t: Object.fromEntries(Object.entries(coins).filter(([, x]) => x && x.window_complete).map(([c, x]) => [c, x.total_usd])) };
  const keep = (hist || []).filter((h) => now - h.ts < 30 * DAY); if (!Object.keys(row.t).length || keep.some((h) => slot(h.ts) === slot(now))) return keep;
  return [...keep, row];
}
export function liqReport(coins, hist, now = Date.now()) {
  if (!Object.values(coins).some(Boolean)) return { ok: false, reason: "OKX liquidation list did not answer" };
  const out = {};
  for (const c of COINS) { const x = coins[c]; if (!x) { out[c] = { status: "not_read" }; continue; }
    const past = (hist || []).filter((h) => now - h.ts >= DAY && h.t && Number.isFinite(h.t[c])).map((h) => h.t[c]), u = past.length >= LIQ_MIN_HISTORY ? median(past) : null, r = u ? rd(x.total_usd / u) : null;
    out[c] = { ...x, usual_24h_usd: u == null ? null : Math.round(u), ratio: r, spike: r == null ? null : r >= LIQ_SPIKE, mostly: x.total_usd === 0 ? null : x.longs_usd >= 2 * x.shorts_usd ? "longs" : x.shorts_usd >= 2 * x.longs_usd ? "shorts" : "both" }; }
  return { ok: true, at: iso(now), venue: "OKX USDT perpetuals only", coins: out,
    rule: `Spike: ${LIQ_SPIKE} times the median of earlier 24 h totals or more; judged after ${LIQ_MIN_HISTORY} stored readings (about 4 days), before that null.`,
    note: "One exchange: the whole market is several times larger. window_complete=false means the list was cut and the sum is a lower bound. Priced at the bankruptcy price." };
}

// ---------- 3. Притоки BTC на биржи (Coin Metrics Community) и объём стейблкоинов (DefiLlama) ----------
export const flowsUrl = (now = Date.now()) => `https://community-api.coinmetrics.io/v4/timeseries/asset-metrics?assets=btc&metrics=FlowInExNtv,FlowOutExNtv,SplyExNtv&frequency=1d&start_time=${new Date(now - 33 * DAY).toISOString().slice(0, 10)}&page_size=100`;
export const STABLES_URL = "https://stablecoins.llama.fi/stablecoincharts/all";
export function parseFlows(j) {
  return ((j && j.data) || []).map((x) => ({ day: String(x.time || "").slice(0, 10), in: num(x.FlowInExNtv), out: num(x.FlowOutExNtv), held: num(x.SplyExNtv), prelim: x["FlowInExNtv-status"] === "flash" }))
    .filter((x) => /^\d{4}-\d\d-\d\d$/.test(x.day) && x.in != null && x.out != null).sort((a, b) => (a.day < b.day ? -1 : 1));
}
export function btcFlow(rows) {
  if (!rows || rows.length < 2) return null;
  const n = rows.map((x) => x.in - x.out), last = rows[rows.length - 1], net = n[n.length - 1], prev = rows[rows.length - 2], dh = last.held != null && prev.held != null ? last.held - prev.held : null;
  const past = n.slice(0, -1).map(Math.abs), u = past.length >= 14 ? median(past) : null, agree = dh == null ? null : Math.sign(dh) === Math.sign(net);
  return { day: last.day, inflow_btc: rd(last.in, 0), outflow_btc: rd(last.out, 0), net_btc: rd(net, 0), usual_abs_net_btc: rd(u, 0), ratio: u ? rd(Math.abs(net) / u) : null, held_on_exchanges_btc: rd(last.held, 0), held_change_btc: rd(dh, 0),
    direction: agree === false ? "unclear" : net > 0 ? "to_exchanges" : net < 0 ? "from_exchanges" : "flat", preliminary: last.prelim,
    ...(agree === false ? { unclear_why: "the net flow and the change of the exchange balance point in opposite directions" } : {}) };
}
export function stableSupply(a) {
  if (!Array.isArray(a) || a.length < 31) return null;
  const val = (x) => (x && x.totalCirculatingUSD ? Object.values(x.totalCirculatingUSD).reduce((s, n) => s + (+n || 0), 0) : null), now = val(a[a.length - 1]), ch = (k) => { const b = val(a[a.length - 1 - k]); return b > 0 && now ? rd((now / b - 1) * 100) : null; };
  if (!now) return null; const c30 = ch(30);
  return { total_usd: Math.round(now), change_7d_pct: ch(7), change_30d_pct: c30, day: iso(+a[a.length - 1].date * 1000)?.slice(0, 10) || null, supply: c30 == null ? null : c30 >= 0.5 ? "growing" : c30 <= -0.5 ? "shrinking" : "flat" };
}
export function flowsReport(cm, llama, now = Date.now()) {
  const btc = btcFlow(parseFlows(cm)), st = stableSupply(llama); if (!btc && !st) return { ok: false, reason: "the stablecoin source did not answer" };
  return { ok: true, at: iso(now), btc: btc || (licensed("coinmetrics") ? { status: "not_read" } : held("coinmetrics")), stablecoins_supply: st || { status: "not_read" },
    stablecoins_to_exchanges: { status: "not_connected", reason: "No free keyless source gives stablecoin exchange flows." },
    note: !btc ? "Stablecoin supply only. A growing supply is money that can buy crypto, not money that has bought it." : "Exchange wallets are found by the source's own clustering; a day's first value is preliminary and is revised. A move between wallets of one exchange can look like a flow." };
}

// ---------- 4. Макро: индекс доллара по формуле DXY из курсов ЕЦБ, 10 лет США, Nasdaq, связь BTC с ними ----------
export const ECB_FX_URL = (now = Date.now()) => `https://data-api.ecb.europa.eu/service/data/EXR/D.USD+JPY+GBP+CAD+SEK+CHF.EUR.SP00.A?startPeriod=${new Date(now - 90 * DAY).toISOString().slice(0, 10)}&detail=dataonly&format=csvdata`;
export const TREASURY_URL = (y) => `https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/${y}/all?type=daily_treasury_yield_curve&field_tdr_date_value=${y}&page&_format=csv`;
export function parseEcbCsv(t) {
  const l = String(t || "").trim().split(/\r?\n/), h = l[0].split(","), c = h.indexOf("CURRENCY"), d = h.indexOf("TIME_PERIOD"), v = h.indexOf("OBS_VALUE"), out = {}; if (c < 0 || d < 0 || v < 0) return {};
  for (const r of l.slice(1)) { const x = r.split(","); if (/^\d{4}-\d\d-\d\d$/.test(x[d]) && +x[v] > 0) (out[x[d]] = out[x[d]] || {})[x[c]] = +x[v]; } return out;
}
export function dxySeries(fx) { // формула ICE; курсы ЕЦБ — к евро, поэтому пары к доллару получаем делением
  return Object.entries(fx || {}).filter(([, r]) => ["USD", "JPY", "GBP", "CAD", "SEK", "CHF"].every((k) => r[k] > 0)).map(([d, r]) => [d, 50.14348112 * r.USD ** -0.576 * (r.JPY / r.USD) ** 0.136 * (r.USD / r.GBP) ** -0.119 * (r.CAD / r.USD) ** 0.091 * (r.SEK / r.USD) ** 0.042 * (r.CHF / r.USD) ** 0.036]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
}
export function parseTreasury(t) {
  const l = String(t || "").trim().split(/\r?\n/).map((r) => r.split(",").map((x) => x.replace(/"/g, "").trim())), i = (l[0] || []).findIndex((x) => /^10 yr$/i.test(x)); if (i < 0) return [];
  return l.slice(1).map((r) => { const m = r[0].match(/^(\d\d)\/(\d\d)\/(\d{4})$/); return m && +r[i] > 0 ? [`${m[3]}-${m[1]}-${m[2]}`, +r[i]] : null; }).filter(Boolean).sort((a, b) => (a[0] < b[0] ? -1 : 1));
}
export function parseKrakenDaily(j, now = Date.now()) { // незакрытую сегодняшнюю свечу не берём
  const k = Object.keys((j && j.result) || {}).find((x) => x !== "last"), today = iso(now).slice(0, 10);
  return k ? j.result[k].map((r) => [iso(+r[0] * 1000).slice(0, 10), +r[4]]).filter((x) => x[1] > 0 && x[0] < today) : [];
}
// связь изменений за общие торговые дни: берём только даты, которые есть в обоих рядах
export function corr30(a, b, { diffB = false, n = 30 } = {}) {
  const mb = new Map(b || []), days = (a || []).filter((x) => mb.has(x[0])), x = [], y = [];
  for (let i = 1; i < days.length; i++) { x.push(Math.log(days[i][1] / days[i - 1][1])); const p = mb.get(days[i - 1][0]), q = mb.get(days[i][0]); y.push(diffB ? q - p : Math.log(q / p)); }
  const X = x.slice(-n), Y = y.slice(-n), k = X.length; if (k < 20) return { value: null, days: k };
  const mx = X.reduce((s, v) => s + v, 0) / k, my = Y.reduce((s, v) => s + v, 0) / k; let xy = 0, xx = 0, yy = 0; for (let i = 0; i < k; i++) { xy += (X[i] - mx) * (Y[i] - my); xx += (X[i] - mx) ** 2; yy += (Y[i] - my) ** 2; }
  return xx > 0 && yy > 0 ? { value: rd(xy / Math.sqrt(xx * yy)), days: k } : { value: null, days: k };
}
const strength = (v) => (v == null ? "unknown" : Math.abs(v) < 0.36 ? "no clear link" : v > 0 ? "moves together" : "moves opposite"); // 0,36 — порог 5 % при 30 парах
export function macroReport({ dxy = [], us10y = [], us10y_source = null, nasdaq = [], btc = [] }, now = Date.now()) {
  const one = (s, diff) => { if (!s.length) return { status: "not_read" }; const l = s[s.length - 1], p = s[Math.max(0, s.length - 6)], age = Math.floor((now - Date.parse(l[0])) / DAY); return { value: rd(l[1]), day: l[0], ...(diff ? { change_5d_pp: rd(l[1] - p[1]) } : { change_5d_pct: rd((l[1] / p[1] - 1) * 100) }), ...(age > 7 ? { status: "old" } : {}) }; };
  if (!dxy.length && !us10y.length && !nasdaq.length) return { ok: false, reason: "no macro source answered" };
  const cr = (s, d) => { const c = corr30(btc, s, { diffB: d }); return { ...c, reads_as: strength(c.value) }; };
  return { ok: true, at: iso(now), dollar_index: { ...one(dxy), basis: "DXY formula on ECB daily reference rates; not the ICE quote" }, us_10y_yield_pct: { ...one(us10y, true), source: us10y_source }, nasdaq_composite: one(nasdaq),
    btc_correlation_30d: { dollar_index: cr(dxy), us_10y_yield: cr(us10y, true), nasdaq: cr(nasdaq) },
    note: "Correlation of daily changes over the last 30 common trading days. BTC closes at 00:00 UTC, the others earlier in the day, so the link is understated. Correlation is not a cause and changes often." };
}

// ---------- 5. Спотовые биткоин-ETF США: дневной нетто-поток (таблица Farside Investors) ----------
export const ETF_URL = "https://farside.co.uk/bitcoin-etf-flow-all-data/";
const MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
export function parseFarside(html) {
  const rows = []; let last = -1;
  for (const tr of String(html || "").match(/<tr[\s>][\s\S]*?<\/tr>/gi) || []) {
    const c = [...tr.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((m) => m[1].replace(/<[^>]*>/g, "").replace(/&nbsp;|\s+/g, " ").trim()), i = c.findIndex((x) => /^total$/i.test(x)); if (i > 0) last = i;
    const d = (c[0] || "").match(/^(\d{1,2}) ([A-Za-z]{3})[a-z]* (\d{4})$/); if (!d || !MON[d[2].toLowerCase()] || c.length < 3) continue;
    const s = c[last > 0 && last < c.length ? last : c.length - 1], v = /^\(?[\d,]+(\.\d+)?\)?$/.test(s) ? +s.replace(/[(),]/g, "") * (s.startsWith("(") ? -1 : 1) : null;
    rows.push([`${d[3]}-${String(MON[d[2].toLowerCase()]).padStart(2, "0")}-${d[1].padStart(2, "0")}`, v]);
  }
  return rows.filter((x) => x[1] != null).sort((a, b) => (a[0] < b[0] ? -1 : 1));
}
export function etfReport(rows, now = Date.now()) {
  if (!rows || rows.length < 5) return { ok: false, reason: "ETF flow table not readable" };
  const l = rows[rows.length - 1], past = rows.slice(-31, -1).map((x) => Math.abs(x[1])), u = median(past), sum = (n) => rd(rows.slice(-n).reduce((s, x) => s + x[1], 0), 1); let run = 0; for (let i = rows.length - 1; i >= 0 && Math.sign(rows[i][1]) === Math.sign(l[1]) && l[1] !== 0; i--) run++;
  return { ok: true, at: iso(now), day: l[0], net_flow_usd_m: l[1], usual_abs_flow_usd_m: rd(u, 1), ratio: u ? rd(Math.abs(l[1]) / u) : null, sum_5d_usd_m: sum(5), sum_20d_usd_m: sum(20), days_in_a_row_same_side: run, last_10: rows.slice(-10).map(([day, v]) => ({ day, net_usd_m: v })),
    note: "Net creations minus redemptions of all US spot bitcoin ETFs, millions of US dollars; US trading days only. A recent day can still be incomplete until every issuer has reported." };
}

// ---------- 6. XRP ----------
export const XRP_CHAIN_URL = (now = Date.now()) => `https://community-api.coinmetrics.io/v4/timeseries/asset-metrics?assets=xrp&metrics=TxTfrCnt,AdrActCnt&frequency=1d&start_time=${new Date(now - 33 * DAY).toISOString().slice(0, 10)}&page_size=100`;
export function parseTicker(j) { const k = Object.keys((j && j.result) || {})[0], v = k && j.result[k]; if (!v || !(+v.c[0] > 0)) return null; return { last: +v.c[0], volume_24h_xrp: Math.round(+v.v[1]), volume_24h_quote: Math.round(+v.v[1] * +v.p[1]), low_24h: +v.l[1], high_24h: +v.h[1] }; }
export const XRP_NEWS = /\b(xrp|ripple(?! effects?\b)|rlusd|xrpl)\b/i; // «ripple effect» — не компания
export function xrpReport({ eur, usd, sensors, funding, news, chain }, now = Date.now()) {
  const vol = sensors && sensors.volatility && sensors.volatility.coins && sensors.volatility.coins.XRP, f = funding && funding.coins && funding.coins.XRP;
  if (!eur && !usd && !f) return { ok: false, reason: "Kraken and the funding sources did not answer" };
  const rows = ((chain && chain.data) || []).map((x) => ({ day: String(x.time).slice(0, 10), n: num(x.TxTfrCnt), a: num(x.AdrActCnt) })).filter((x) => x.n > 0).sort((a, b) => (a.day < b.day ? -1 : 1)), c = rows[rows.length - 1], u = rows.length >= 15 ? median(rows.slice(0, -1).map((x) => x.n)) : null;
  const seen = new Set(), nw = (news || []).filter((x) => XRP_NEWS.test(x.headline || "") && !seen.has(x.headline) && seen.add(x.headline)).map((x) => ({ headline: String(x.headline).slice(0, 220), source: x.source || null, first_seen: iso(x.first_ts), sources_confirming: num(x.n_max), about_sec: /\bsec\b|securities and exchange/i.test(x.headline) }));
  return { ok: true, at: iso(now), price: { eur: eur || { status: "not_read" }, usd: usd || { status: "not_read" }, change_24h_pct: vol ? vol.move_24h_pct ?? null : null, volatility_vs_30d: vol ? vol.volatility_24h_vs_30d ?? null : null, volume_vs_week_median: vol ? vol.volume_vs_week_median ?? null : null },
    derivatives: f ? { funding_8h_median_pct: f.funding_8h_median_pct, state: f.state, venues_read: f.venues_read, open_interest_24h_median_pct: f.open_interest_24h_median_pct, open_interest_venues: f.open_interest_venues } : { status: "not_read" },
    news: { window_days: 7, count: nw.length, about_sec: nw.filter((x) => x.about_sec).length, headlines: nw.slice(0, 8), note: "From Orb Studio's crypto radar feeds; no headline is not proof that nothing happened." },
    network: c ? { day: c.day, transfers: c.n, usual_transfers: rd(u, 0), ratio: u ? rd(c.n / u) : null, active_addresses: c.a } : licensed("coinmetrics") ? { status: "not_read" } : held("coinmetrics"),
    large_transfers: { status: "not_connected", reason: "No free keyless source lists large XRP transfers over 24 h; scanning the ledger needs more than 20,000 ledger reads a day." } };
}

// ---------- 7. Стакан XRP/EUR на Kraken: сколько стоит сделка данного размера ----------
export const XRP_BOOK_URL = "https://api.kraken.com/0/public/Depth?pair=XRPEUR&count=500";
export const ORDER_EUR = [500, 1000, 5000, 10000];
export function depthReport(j, now = Date.now()) {
  const k = Object.keys((j && j.result) || {})[0], b = k && j.result[k], side = (a, up) => ((a || []).map((x) => [+x[0], +x[1]]).filter((x) => x[0] > 0 && x[1] > 0).sort((p, q) => (up ? p[0] - q[0] : q[0] - p[0])));
  const asks = side(b && b.asks, true), bids = side(b && b.bids, false); if (!asks.length || !bids.length || asks[0][0] <= bids[0][0]) return { ok: false, reason: "order book not readable" };
  const mid = (asks[0][0] + bids[0][0]) / 2;
  const within = (l, p) => { const far = Math.abs(l[l.length - 1][0] / mid - 1) * 100; return { eur: Math.round(l.filter((x) => Math.abs(x[0] / mid - 1) * 100 <= p + 1e-9).reduce((s, x) => s + x[0] * x[1], 0)), complete: far >= p }; };
  // цена рыночного ордера: идём по уровням, пока не наберётся сумма; не хватило уровней — null, а не «бесплатно»
  const cost = (l, eur) => { let left = eur, got = 0; for (const [p, v] of l) { const t = Math.min(left, p * v); got += t / p; left -= t; if (left <= 1e-9) return rd(Math.abs(eur / got / mid - 1) * 100, 3); } return null; };
  return { ok: true, at: iso(now), pair: "XRP/EUR", mid_eur: rd(mid, 5), spread_pct: rd(((asks[0][0] - bids[0][0]) / mid) * 100, 3),
    within_0_5_pct: { buy_side: within(bids, 0.5), sell_side: within(asks, 0.5) }, within_1_pct: { buy_side: within(bids, 1), sell_side: within(asks, 1) },
    market_order_cost_pct: ORDER_EUR.map((e) => ({ order_eur: e, buy: cost(asks, e), sell: cost(bids, e) })),
    note: "Distance from the mid price paid by a market order of this size, exchange fee not included. A snapshot: orders can be withdrawn at any second. complete=false means the list of 500 levels ended earlier and the sum is a lower bound; null means the listed orders do not fill the size." };
}

// Короткая справка в паспорт: только из сохранённых копий, без новых запросов
export function referenceOf(s, now = Date.now()) {
  const st = (d) => (d && d.ok ? { status: "read", at: d.at, age_h: rd((now - Date.parse(d.at)) / H, 1) } : { status: "unavailable" }), g = (d, f) => (d && d.ok ? { ...st(d), ...f(d) } : st(d));
  return { note: "For reading only: none of these fields changes the regime, the size or the order type, and none gives a direction. BTC open interest and funding are judged separately, in the derivatives check.",
    funding: g(s.funding, (d) => ({ url: "https://orbstudio.org/api/v1/crypto-funding", coins: Object.fromEntries(COINS.map((c) => [c, { funding_8h_pct: d.coins[c].funding_8h_median_pct, state: d.coins[c].state, open_interest_24h_pct: d.coins[c].open_interest_24h_median_pct, venues: d.coins[c].venues_read }])) })),
    liquidations: g(s.liq, (d) => ({ url: "https://orbstudio.org/api/v1/crypto-liquidations", venue: d.venue, coins: Object.fromEntries(COINS.map((c) => [c, d.coins[c].status ? { status: "not_read" } : { longs_usd: d.coins[c].longs_usd, shorts_usd: d.coins[c].shorts_usd, window_complete: d.coins[c].window_complete, ratio: d.coins[c].ratio, spike: d.coins[c].spike }])) })),
    stablecoin_supply: g(s.flows, (d) => ({ url: "https://orbstudio.org/api/v1/crypto-flows", change_7d_pct: d.stablecoins_supply.change_7d_pct ?? null, change_30d_pct: d.stablecoins_supply.change_30d_pct ?? null, supply: d.stablecoins_supply.supply ?? null })),
    ...(licensed("coinmetrics") ? { exchange_flows: g(s.flows, (d) => ({ btc_day: d.btc.day ?? null, btc_net: d.btc.net_btc ?? null, btc_direction: d.btc.direction ?? null, btc_ratio: d.btc.ratio ?? null })) } : {}),
    macro: g(s.macro, (d) => ({ url: "https://orbstudio.org/api/v1/crypto-macro", dollar_index: d.dollar_index.value ?? null, us_10y_pct: d.us_10y_yield_pct.value ?? null, nasdaq: d.nasdaq_composite.value ?? null, btc_correlation_30d: { dollar: d.btc_correlation_30d.dollar_index.value, us_10y: d.btc_correlation_30d.us_10y_yield.value, nasdaq: d.btc_correlation_30d.nasdaq.value } })),
    ...(!licensed("farside") ? {} : { bitcoin_etf: g(s.etf, (d) => ({ url: "https://orbstudio.org/api/v1/crypto-etf", day: d.day, net_flow_usd_m: d.net_flow_usd_m, sum_5d_usd_m: d.sum_5d_usd_m })) }),
    xrp_depth: g(s.book, (d) => ({ url: "https://orbstudio.org/api/v1/xrp-depth", spread_pct: d.spread_pct, market_order_cost_pct: d.market_order_cost_pct })),
    xrp: g(s.xrp, (d) => ({ url: "https://orbstudio.org/api/v1/xrp", change_24h_pct: d.price.change_24h_pct, funding_state: d.derivatives.state ?? null, news_7d: d.news.count, sec_news_7d: d.news.about_sec })) };
}

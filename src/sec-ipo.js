// SEC EDGAR: новые регистрации S-1 / F-1 за 7 и 30 дней против обычного уровня; отдельно крипто-компании. Находка n8n (#24), задача #38.
// Источник — поиск EDGAR (efts.sec.gov), ответы по 100 записей. SEC просит User-Agent с контактом и не больше 10 запросов в секунду: идём по одному с паузой, раз в 12 часов.
// S-1 подают не только для IPO (допэмиссии, перепродажа акций, фонды), поэтому это «заявки», а не «IPO». Поправки S-1/A и F-1/A не считаем.
export const SEC_URL = "https://efts.sec.gov/LATEST/search-index";
export const SEC_ATTR = "U.S. SEC, EDGAR full-text search (forms S-1 and F-1). Company names, forms, dates and links only.";
export const SEC_DAYS = 120, SEC_MAX_PAGES = 30;
const DAY = 864e5, ymd = (t) => new Date(t).toISOString().slice(0, 10);
const COIN = /\b(crypto\w*|bitcoin|btc|ethereum|ether|solana|xrp|ripple|stablecoins?|digital assets?|blockchain|defi|token\w*|hyperliquid|dogecoin|litecoin|avalanche|cardano|chainlink|near fund|coinbase|kraken|payward|circle internet|tether|gemini space|bitgo|consensys|ledger|bitmine|bitfufu|bitdeer|hashrate|web3|coin)\b/i;
export const isCryptoFiler = (name) => COIN.test(String(name || ""));
export const secPageUrl = (from, to, offset) => `${SEC_URL}?forms=S-1%2CF-1&dateRange=custom&startdt=${from}&enddt=${to}${offset ? `&from=${offset}` : ""}`;
export function parseSecPage(j) {
  const h = j && j.hits; if (!h || !Array.isArray(h.hits)) return null;
  const total = h.total && Number.isFinite(+h.total.value) ? +h.total.value : null;
  return { total, raw: h.hits.length, items: h.hits.map((x) => {
    const s = x._source || {}, cik = String((s.ciks || [])[0] || "").replace(/^0+/, ""), adsh = String(s.adsh || "");
    if (!/^(S-1|F-1)$/.test(s.form) || !/^\d{4}-\d\d-\d\d$/.test(s.file_date) || !/^\d{10}-\d\d-\d{6}$/.test(adsh) || !/^\d+$/.test(cik)) return null;
    const name = String((s.display_names || [])[0] || "").replace(/\s*\(CIK \d+\)\s*$/, "").replace(/\s+/g, " ").trim().slice(0, 120);
    return { date: s.file_date, form: s.form, company: name, crypto: isCryptoFiler(name), id: adsh, url: `https://www.sec.gov/Archives/edgar/data/${cik}/${adsh.replace(/-/g, "")}/` };
  }).filter(Boolean) };
}
const median = (a) => { const s = [...a].sort((x, y) => x - y), n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : null; };
// обычный уровень недели — медиана предыдущих полных недель; месяца — среднесуточный темп до последних 30 дней × 30
export function secSummary(items, { now = Date.now(), days = SEC_DAYS, complete = true } = {}) {
  const uniq = [...new Map((items || []).map((x) => [x.id, x])).values()].sort((a, b) => (a.date < b.date ? 1 : -1));
  if (!uniq.length) return { ok: false, reason: "no S-1 or F-1 filings read" };
  const end = Date.parse(ymd(now) + "T00:00:00Z") + DAY, age = (x) => Math.floor((end - 1 - Date.parse(x.date + "T00:00:00Z")) / DAY), cnt = (a, b) => uniq.filter((x) => age(x) >= a && age(x) < b).length;
  const n7 = cnt(0, 7), n30 = cnt(0, 30), weeks = []; for (let k = 1; (k + 1) * 7 <= days; k++) weeks.push(cnt(k * 7, (k + 1) * 7));
  const usual7 = complete ? median(weeks) : null, usual30 = complete && days >= 90 ? Math.round((cnt(30, days) / (days - 30)) * 300) / 10 : null, r = (n, u) => (u ? Math.round((n / u) * 100) / 100 : null);
  const cr = uniq.filter((x) => x.crypto && age(x) < 30);
  return { ok: true, newest: uniq[0].date, filings_7d: n7, usual_7d: usual7, ratio_7d: r(n7, usual7), filings_30d: n30, usual_30d: usual30, ratio_30d: r(n30, usual30),
    mood: r(n30, usual30) == null ? "unknown" : r(n30, usual30) >= 1.3 ? "busier_than_usual" : r(n30, usual30) <= 0.7 ? "quieter_than_usual" : "usual",
    baseline: complete ? `${days} days; week = median of ${weeks.length} earlier weeks, month = daily pace before the last 30 days` : "not computed: the filing list could not be read in full",
    crypto_flag: cr.length > 0, crypto_filings_30d: cr.length, crypto_filings: cr.slice(0, 15), latest: uniq.slice(0, 10) };
}
export async function secCollect(getJson, { now = Date.now(), pause = 300 } = {}) {
  const from = ymd(now - (SEC_DAYS - 1) * DAY), to = ymd(now), items = []; let total = null, read = 0;
  for (let p = 0; p < SEC_MAX_PAGES; p++) {
    if (p) await new Promise((r) => setTimeout(r, pause));
    let pg = null; for (let t = 0; t < 3 && !pg; t++) { if (t) await new Promise((r) => setTimeout(r, pause * 4)); try { pg = parseSecPage(await getJson(secPageUrl(from, to, p * 100))); } catch (e) { if (!p && t === 2) throw e; } } // поиск EDGAR иногда отвечает 500
    if (!pg) break;
    total = pg.total; read += pg.raw; items.push(...pg.items); if (!pg.raw || (total != null && read >= total)) break;
  }
  return { ...secSummary(items, { now, complete: total != null && read >= total }), records_read: read, records_total: total };
}

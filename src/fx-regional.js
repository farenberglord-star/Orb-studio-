// Официальные курсы Нацбанка Украины (НБУ) к гривне: открытый JSON без ключа, каждый банковский день.
// Находка партии Grok Bot 29.12.2026, задание владельца 29.12.2026. Курса гривны у ЕЦБ нет.
// BNR (курс лея) не подключён: robots.txt curs.bnr.ro закрывает весь сайт (Disallow: /) — правило сайта как со status.kraken.com.
// Только справочные данные: не курс обменника, не прогноз и не торговый сигнал.
export const NBU_JSON = "https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json";
export const NBU_PAGE = "https://bank.gov.ua/en/markets/exchangerates";
export const ATTRIBUTION = "National Bank of Ukraine, official exchange rates (https://bank.gov.ua/en/markets/exchangerates). Converted by Orb Studio; not endorsed by the NBU.";
export const nbuUrl = (date) => date ? `https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?date=${String(date).replace(/-/g, "")}&json` : NBU_JSON;
const KIND = { currency: "currency", metal: "metal", sdr: "sdr" };
const METALS = new Set(["XAU", "XAG", "XPT", "XPD"]);
// «30.12.2026» → «2026-12-30»
export function isoDate(s) { const m = String(s || "").match(/^(\d{2})\.(\d{2})\.(\d{4})$/); return m ? `${m[3]}-${m[2]}-${m[1]}` : null; }
export function parseNbu(data) {
  const out = [], seen = new Set();
  for (const x of Array.isArray(data) ? data : []) {
    if (!x || typeof x !== "object") continue;
    const cc = String(x.cc || "").trim(), rate = Number(x.rate), effective_date = isoDate(x.exchangedate);
    if (!/^[A-Z]{3}$/.test(cc) || seen.has(cc) || !Number.isFinite(rate) || rate <= 0 || !effective_date) continue;
    seen.add(cc);
    const kind = KIND[String(x.kind || "").toLowerCase()] || (METALS.has(cc) ? "metal" : cc === "XDR" ? "sdr" : "currency");
    out.push({ cc, code: Number(x.r030) || null, name_uk: String(x.txt || "").trim() || null, kind, rate_uah: rate,
      unit: kind === "metal" ? "UAH per 1 troy ounce" : "UAH per 1 " + cc, effective_date, special: x.special == null ? null : String(x.special) });
  }
  return out.sort((a, b) => a.cc.localeCompare(b.cc));
}
const prevIdx = (prev) => Object.fromEntries((prev || []).map((x) => [x.cc, x]));
export function summarize(rows, prev = null, now = Date.now()) {
  if (!rows || rows.length < 5) return { ok: false, reason: rows && rows.length === 0 ? "the NBU returned no rates for this date (empty list)" : "fewer than 5 rates in the NBU answer" };
  const dates = [...new Set(rows.map((x) => x.effective_date))].sort(), effective_date = dates[dates.length - 1];
  const p = prevIdx(prev), pd = prev && prev.length ? prev[0].effective_date : null;
  const withChange = rows.map((x) => { const o = p[x.cc]; return o && pd && pd < x.effective_date ? { ...x, prev_rate_uah: o.rate_uah, prev_date: pd, change_pct: Math.round((x.rate_uah / o.rate_uah - 1) * 1e4) / 100 } : x; });
  const today = new Date(now).toISOString().slice(0, 10);
  return { ok: true, effective_date, published_ahead: effective_date > today, rates_count: rows.length,
    currencies: withChange.filter((x) => x.kind === "currency"), metals: withChange.filter((x) => x.kind === "metal"), sdr: withChange.filter((x) => x.kind === "sdr") };
}
export function select(d, currency) {
  if (!d || d.ok === false || !currency || currency === "all") return d;
  const want = String(currency).toUpperCase().split(/[,\s]+/).filter((c) => /^[A-Z]{3}$/.test(c)).slice(0, 10);
  const all = [...(d.currencies || []), ...(d.metals || []), ...(d.sdr || [])], hit = all.filter((x) => want.includes(x.cc));
  const missing = want.filter((c) => !hit.some((x) => x.cc === c));
  const res = { ...d, currencies: hit.filter((x) => x.kind === "currency"), metals: hit.filter((x) => x.kind === "metal"), sdr: hit.filter((x) => x.kind === "sdr"), rates_count: hit.length };
  if (missing.length || !want.length) res.note = `No NBU rate for ${missing.length ? missing.join(", ") : String(currency).slice(0, 20)}. Known: ${all.map((x) => x.cc).join(", ")}.`;
  return res;
}
export const AGENT_RULE = "rate_uah is the official NBU rate in hryvnias for 1 unit of the currency (already per 1 unit, also for JPY and HUF); for gold and other metals per 1 troy ounce. The NBU sets the rate in advance: effective_date is the banking day the rate applies to and is often tomorrow (published_ahead = true), so say 'the official rate for <effective_date>', not 'today's rate' unless the dates match. This is the National Bank's official rate, not the price at an exchange office or bank, which differs. Weekends and holidays have no new rate. Reference data only: not a forecast and not a trading signal. The ECB publishes no hryvnia rate.";

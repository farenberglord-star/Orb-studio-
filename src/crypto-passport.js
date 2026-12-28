// Паспорт крипторынка — одна запись, по которой криптофинансист решает не «куда пойдёт цена», а «сколько и как торговать сейчас».
// Сводит датчики Orb Studio в режим рынка (спокойно / нервно / шторм) по правилу метода «побеждает более осторожное»:
// режим = худший из признаков; признак, который не удалось прочитать, считается «нервно».
// Пороги волатильности и радара — из правил самих датчиков (шум радара, всплеск z ≥ 4, скачок, державшийся 2 ч);
// пороги факторов, деривативов и стейблкоинов — рабочие допущения, их проверяют по журналу сделок.
// Это не сигнал купить или продать: паспорт меняет только размер новой сделки и тип ордера.
import { scanCheck } from "./crypto-risk-scan.js";
import { marketEventCheck } from "./market-events.js";
export const REGIMES = ["calm", "nervous", "storm"];
const RANK = { calm: 0, nervous: 1, storm: 2 };
export const SIZE_PCT = { calm: 100, nervous: 50, storm: 0 };
export const RISK_PCT = { calm: 1, nervous: 0.5, storm: 0 };
const ORDER = {
  calm: { ru: "лимитный ордер; стоп сразу после входа", en: "limit order; stop right after entry" },
  nervous: { ru: "только лимитный ордер; стоп обязателен; половина плана", en: "limit orders only; stop required; half of the plan" },
  storm: { ru: "новых сделок нет; проверить стопы у открытых позиций", en: "no new trades; check the stops of open positions" },
};
const RU = { calm: "спокойно", nervous: "нервно", storm: "шторм" };
const GRAVE = /\b(hack|hacked|exploit|drained|stolen|ban|bans|banned|delist|insolven|bankrupt|halt|halts|halted|frozen|freeze|suspend|suspends|suspended|collapse|depeg|breach|lawsuit|charged|sues|sued)\w*/i;
const worst = (a) => a.reduce((w, x) => (RANK[x] > RANK[w] ? x : w), "calm");
const r2 = (x) => (x == null || !Number.isFinite(+x) ? null : Math.round(+x * 100) / 100);

// Какие сигналы детектора аномалий касаются крипторынка (правило владельца от 23.12.2026)
export function cryptoRelevant(x) {
  const t = String((x && x.type) || "");
  if (t === "value_crypto_spike" || t === "value_stablecoin_depeg" || t === "value_market_stress") return true;
  if (t === "value_radar_jump") return x.radar === "crypto" && Number(x.to) > Number(x.from);
  if (t === "value_alarm_factor") return x.radar === "crypto";
  return false;
}

// Обзоры и подборки («итоги недели», «главные истории года») пересказывают старые взломы — это не новое событие
const ROUNDUP = /\b(digest|roundup|recap|week in review|year in review|biggest stories|top stories|newsletter|explained|what to know)\b/i;
export const HACKS_RISE = 20; // пунктов выше обычного уровня; рабочее допущение
export function graveHeadlines(radar, now = Date.now()) { // тяжёлые заголовки за 24 ч, которым нужно подтверждение
  const feed = (radar && radar.feed) || [], ver = (radar && radar.verify) || [];
  return feed.map((f, i) => ({ title: f[1], source: f[2], n: ver[i] ?? null, pub: f[5] || null })).filter((x) => GRAVE.test(x.title) && !ROUNDUP.test(x.title) && (!x.pub || now - +x.pub <= 24 * 3600e3));
}
// обычный уровень: медиана худшего из трёх факторов по записям паспорта за 7–30 дней, без последних суток
export function hacksUsualOf(rows, now = Date.now()) {
  const r = (rows || []).filter((x) => x && Number.isFinite(+x.ts) && x.v != null && Number.isFinite(+x.v) && now - x.ts >= 24 * 3600e3 && now - x.ts <= 30 * 864e5); if (!r.length) return null;
  const v = r.map((x) => +x.v).sort((a, b) => a - b), n = v.length, days = Math.round((now - Math.min(...r.map((x) => +x.ts))) / 864e5);
  return { median: n % 2 ? v[(n - 1) / 2] : (v[n / 2 - 1] + v[n / 2]) / 2, days, readings: n };
}

export function cryptoPassport({ radar, sensors, anomalies, noise, radarHist, streaks, scan, scanConfigured = false, oiPast = null, krakenStatus, hacksUsual = null, graveVoices = null, reference = null, now = Date.now() } = {}) {
  const checks = [], add = (id, level, value, ru, en) => checks.push({ id, level, value, say_ru: ru, say_en: en });
  const s = sensors || {};
  // 1. волатильность BTC/ETH/XRP за 24 ч против 30 дней и всплески за 6 ч
  const vc = (s.volatility && s.volatility.coins) || {}, vols = ["BTC", "ETH", "XRP"].map((c) => vc[c] && +vc[c].volatility_24h_vs_30d).filter(Number.isFinite);
  const spikes6 = ((s.volatility && s.volatility.spikes_24h) || []).filter((x) => ["BTC", "ETH", "XRP"].includes(x.coin) && now - Date.parse(x.hour_end) <= 6 * 3600e3);
  if (!vols.length) add("volatility", "nervous", null, "волатильность не прочитана — считаем «нервно»", "volatility not read — counted as nervous");
  else { const m = Math.max(...vols), lv = spikes6.length || m > 2 ? "storm" : m >= 1.3 ? "nervous" : "calm";
    add("volatility", lv, { max_24h_vs_30d: r2(m), spikes_last_6h: spikes6.length }, `волатильность ${r2(m)}× обычной${spikes6.length ? `, всплесков за 6 ч: ${spikes6.length}` : ""}`, `volatility ${r2(m)}× usual${spikes6.length ? `, spikes in 6 h: ${spikes6.length}` : ""}`); }
  // 2. крипто-радар: сдвиг за 24 ч против своего обычного хода
  const typ = noise && Number.isFinite(+noise.typical_24h_change) ? +noise.typical_24h_change : 4, big = noise && Number.isFinite(+noise.large_24h_change_p90) ? +noise.large_24h_change_p90 : 8;
  if (!radar || radar.lvl == null) add("radar", "nervous", null, "крипто-радар не прочитан — считаем «нервно»", "crypto radar not read — counted as nervous");
  else {
    // С 23.12.2026 («да» владельца): в счёт идёт только рост тревоги; падение радара — «спокойно»
    const ch = radar.prev != null ? radar.lvl - radar.prev : 0, a = Math.max(0, ch);
    // «шторм» по радару — только если крупный сдвиг держится все последние 2 часа (4 получасовые записи), как у детектора аномалий
    const h = (radarHist || []).filter((x) => x && x.k != null), past = h.filter((x) => +x.ts <= now - 24 * 3600e3).pop(), last4 = h.slice(-4);
    const held = past && last4.length === 4 && last4.every((x) => +x.k - +past.k > big);
    const lv = a <= typ ? "calm" : held ? "storm" : "nervous";
    add("radar", lv, { level: radar.lvl, change_24h: ch, typical_24h_change: typ, large_24h_change: big, large_move_held_2h: !!held },
      `крипто-радар ${radar.lvl} (${ch >= 0 ? "+" : ""}${ch} за 24 ч; обычный ход ±${typ})`, `crypto radar ${radar.lvl} (${ch >= 0 ? "+" : ""}${ch} in 24 h; usual move ±${typ})`);
  }
  // 3. факторы «Взломы» и «Регуляторы» против своего обычного уровня + подтверждённая тяжёлая новость
  // С 28.12.2026 (задача #39): фактор считается по словам в заголовках и днями стоит на 100, поэтому сам по себе «нервно» не даёт.
  // «Нервно» — подтверждённая (3+ издания, наши ленты или поиск Bing) тяжёлая новость за 24 ч; «шторм», как раньше, — подтверждённая нашими лентами за 6 ч при факторе > 80.
  // «Неплатёжеспособность» ≥ 60 — «нервно» по-прежнему (учения 05.12.2026): её слова узкие и на 100 сами не залипают.
  // Подтверждение не прочиталось, а фактор на HACKS_RISE выше обычного (или обычный ещё неизвестен и фактор ≥ 60) — «нервно»: незнание не спокойствие.
  const fac = Object.fromEntries(((radar && radar.fac) || []).map((x) => [String(x[0]), +x[1]])), hot = Math.max(fac["Взломы"] || 0, fac["Регуляторы"] || 0, fac["Неплатёжеспособность"] || 0); // + заморозка вывода, банкротства (учения 05.12.2026)
  const feed = (radar && radar.feed) || [], ver = (radar && radar.verify) || [];
  const heavy = graveHeadlines(radar, now).map((x) => { const w = (graveVoices || []).find((v) => v.title === x.title); return { ...x, wide: w && Number.isFinite(w.n) ? w.n : null, checked: !!w && Number.isFinite(w.n) }; });
  const grave = heavy.filter((x) => Math.max(x.n || 0, x.wide || 0) >= 3), graveNow = heavy.filter((x) => x.n >= 3 && (!x.pub || now - +x.pub <= 6 * 3600e3)), unchecked = heavy.filter((x) => !x.checked && !(x.n >= 3));
  const usual = hacksUsual && Number.isFinite(+hacksUsual.median) && +hacksUsual.days >= 7 ? +hacksUsual.median : null, rise = usual == null ? null : Math.round(hot - usual), high = hot >= 60 && (rise == null || rise >= HACKS_RISE);
  if (!radar || !radar.fac) add("hacks_regulators", "nervous", null, "факторы радара не прочитаны — считаем «нервно»", "radar factors not read — counted as nervous");
  else { const lv = hot > 80 && graveNow.length ? "storm" : grave.length || (high && unchecked.length) || (fac["Неплатёжеспособность"] || 0) >= 60 ? "nervous" : "calm", us = usual == null ? "?" : Math.round(usual);
    add("hacks_regulators", lv, { hacks: fac["Взломы"] ?? null, regulators: fac["Регуляторы"] ?? null, insolvency: fac["Неплатёжеспособность"] ?? null, usual_level: usual, usual_from_days: hacksUsual ? hacksUsual.days ?? null : null, above_usual: rise,
      confirmed_grave_headlines: grave.length, confirmed: grave.slice(0, 3).map((x) => ({ headline: x.title, source: x.source, outlets: Math.max(x.n || 0, x.wide || 0) })), not_checked: unchecked.length },
      `взломы ${fac["Взломы"] ?? "?"}, регуляторы ${fac["Регуляторы"] ?? "?"} (обычно ${us}); подтверждённых тяжёлых новостей за сутки: ${grave.length}${unchecked.length ? `, не проверено: ${unchecked.length}` : ""}`,
      `hacks ${fac["Взломы"] ?? "?"}, regulators ${fac["Регуляторы"] ?? "?"} (usually ${us}); confirmed grave headlines in 24 h: ${grave.length}${unchecked.length ? `, not checked: ${unchecked.length}` : ""}`); }
  // 4. деривативы Kraken Futures BTC: рост открытого интереса и сильный фандинг
  // С 23.12.2026 (отчёт Grokbot, «да» владельца): change_24h_pct у Kraken — изменение ЦЕНЫ, а не открытого интереса.
  // Настоящее изменение ОИ = сейчас против записи паспорта ~24 ч назад (oiPast из D1 crypto_passport, 22–26 ч); нет истории — «нервно».
  const d = (s.derivatives && !s.derivatives.stale ? s.derivatives : {}), oiNow = Number.isFinite(+d.open_interest_btc) && +d.open_interest_btc > 0 ? +d.open_interest_btc : null;
  const fu = Number.isFinite(+d.funding_relative_pct) ? +d.funding_relative_pct : null, price24 = Number.isFinite(+d.change_24h_pct) ? r2(+d.change_24h_pct) : null;
  const pastOk = oiPast && Number.isFinite(+oiPast.oi_btc) && +oiPast.oi_btc > 0 && Number.isFinite(+oiPast.ts) && now - +oiPast.ts >= 22 * 3600e3 && now - +oiPast.ts <= 26 * 3600e3;
  const oi = oiNow != null && pastOk ? ((oiNow - +oiPast.oi_btc) / +oiPast.oi_btc) * 100 : null;
  if (oiNow == null) add("derivatives", "nervous", null, "деривативы не прочитаны — считаем «нервно»", "derivatives not read — counted as nervous");
  else if (oi == null) add("derivatives", "nervous", { open_interest_btc: oiNow, open_interest_24h_ago_btc: null, funding_relative_pct: fu, price_change_24h_pct: price24 },
    "открытый интерес BTC прочитан, но записи за сутки назад нет — считаем «нервно»", "BTC open interest read, but no reading from 24 h ago — counted as nervous");
  else { const lv = oi > 10 && fu != null && Math.abs(fu) >= 0.01 ? "storm" : oi >= 5 ? "nervous" : "calm";
    add("derivatives", lv, { open_interest_change_24h_pct: r2(oi), open_interest_btc: oiNow, open_interest_24h_ago_btc: +oiPast.oi_btc, funding_relative_pct: fu, price_change_24h_pct: price24 },
      `открытый интерес BTC ${oi >= 0 ? "+" : ""}${r2(oi)} % за 24 ч`, `BTC open interest ${oi >= 0 ? "+" : ""}${r2(oi)}% in 24 h`); }
  // 5. привязка USDC
  const u = s.usdc || {}, dev = Number.isFinite(+u.peg_deviation_pct) ? Math.abs(+u.peg_deviation_pct) : null;
  if (dev == null) add("stablecoin_peg", "nervous", null, "привязка USDC не прочитана — считаем «нервно»", "USDC peg not read — counted as nervous");
  else { const lv = dev > 0.5 ? "storm" : dev > 0.1 ? "nervous" : "calm"; add("stablecoin_peg", lv, { usdc_peg_deviation_pct: r2(u.peg_deviation_pct) }, `USDC отклонение от доллара ${r2(u.peg_deviation_pct)} %`, `USDC peg deviation ${r2(u.peg_deviation_pct)}%`); }
  // 6. детектор аномалий: резкие сдвиги показаний датчиков
  // С 23.12.2026 («да» владельца): только сигналы, касающиеся крипты; падение тревоги радара, энергия, газ и т. п. не в счёт
  const sig = ((anomalies && anomalies.signals) || []).filter(cryptoRelevant);
  if (!anomalies || anomalies.enabled === false) add("anomalies", "nervous", null, "детектор аномалий не прочитан — считаем «нервно»", "anomaly detector not read — counted as nervous");
  else { const lv = sig.length >= 2 ? "storm" : sig.length === 1 ? "nervous" : "calm"; add("anomalies", lv, { value_signals: sig.length, types: sig.map((x) => x.type) }, sig.length ? `резких сдвигов датчиков: ${sig.length}` : "резких сдвигов датчиков нет", sig.length ? `sharp sensor shifts: ${sig.length}` : "no sharp sensor shifts"); }

  // 7. биржа и ставки без ИИ (с 27.12.2026, «да» владельца): статус Kraken и решения ФРС / ЕЦБ; только ограничивает. undefined — вызов без этой проверки (тесты, учения)
  if (krakenStatus !== undefined) checks.push(marketEventCheck(krakenStatus, now));
  // 8. сканер событий из n8n (с 22.12.2026): сбои Kraken, центробанки, макрособытия, крупные взломы; только ограничивает
  const sc = scanCheck(scan, now, scanConfigured); if (sc) checks.push(sc);

  const regime = worst(checks.map((c) => c.level)), drivers = checks.filter((c) => c.level === regime && regime !== "calm").map((c) => c.id);
  const top = feed.slice(0, 3).map((f, i) => ({ headline: f[1], source: f[2], sources_confirming: ver[i] ?? null }));
  return {
    sensor: "crypto_passport", generated_at: new Date(now).toISOString(), valid_minutes: 30,
    regime, regime_ru: RU[regime], drivers, oi_btc: oiNow,
    new_trade_size_pct_of_plan: SIZE_PCT[regime], max_risk_per_trade_pct_of_capital: RISK_PCT[regime], order: ORDER[regime],
    checks, ...(reference ? { reference } : {}), top_crypto_headlines: top, ruin: ruinTable(streaks || {}),
    rule: "Regime = the worst of the checks (six sensor checks, the exchange status with the rate-decision calendar, plus the event scan from n8n if it is configured); an unread check counts as nervous (the more cautious rule wins). The passport changes only the size of a new trade and the order type, never the direction.",
    not_a_signal: "Not a buy or sell signal and not a forecast. Whether the crypto radar leads prices is not yet measurable (see /api/v1/cohen, /api/v1/trackrecord). Not financial advice.",
    thresholds: { volatility: "calm < 1.3× the 30-day level, nervous 1.3–2×, storm > 2× or a spike (z ≥ 4) in the last 6 h", radar: `only a rise counts (a falling radar is calm): calm within the usual 24-h rise, nervous above it, storm only if a large rise (> p90) held for the last 2 hours`, hacks_regulators: `the word factor alone never makes it nervous: nervous when a grave headline of the last 24 h is confirmed by 3+ outlets, or when its confirmation could not be read while the factor is ${HACKS_RISE}+ points above its usual level (median of 7–30 days), or when the insolvency factor is 60+; storm when the factor is > 80 and 3+ outlets in our own feeds confirm it within 6 h`, derivatives: "BTC open interest now against the passport record 22–26 h ago (not the price change): calm < +5%/24 h, nervous +5–10%, storm > +10% with |funding| ≥ 0.01; no reading from a day ago counts as nervous", stablecoin_peg: "calm ≤ 0.1%, nervous 0.1–0.5%, storm > 0.5%", anomalies: "only crypto-related value_* signals count (crypto spike, stablecoin depeg, market stress, crypto radar rising, crypto radar alarm factor): calm none, nervous one, storm two or more", exchange_and_rates: "Kraken SystemStatus: online calm, post_only nervous, cancel_only or maintenance storm, not read for an hour nervous; a Fed or ECB rate decision is nervous from 12 h before to 2 h after; it can only lower the size", event_scan: "level set twice a day by the n8n risk scanner by fixed rules (Kraken status incident, central bank decision or major macro release within 12 h, confirmed large hack); it holds until its own end time; a scan older than 14 h counts as nervous; it can only lower the size, never raise it", assumption: "Factor, derivatives and stablecoin thresholds are working assumptions, to be reviewed against the trade journal after four weeks." },
    sources: { radar: "https://orbstudio.org/api/v1/radar/crypto", sensors: "https://orbstudio.org/api/v1/sensors", anomalies: "https://orbstudio.org/api/v1/anomalies", noise: "https://orbstudio.org/api/v1/trackrecord" },
  };
}
// когда режим последний раз менялся — по сохранённой истории паспортов
export function regimeHistory(rows) {
  const list = (rows || []).filter((r) => r && REGIMES.includes(r.regime)).sort((a, b) => a.ts - b.ts), changes = [];
  for (const r of list) if (!changes.length || changes[changes.length - 1].regime !== r.regime) changes.push({ at: new Date(+r.ts).toISOString(), regime: r.regime });
  const hours = { calm: 0, nervous: 0, storm: 0 }; for (const r of list) hours[r.regime] += 0.5;
  return { since: list.length ? new Date(+list[0].ts).toISOString() : null, changes: changes.slice(-20).reverse(), last_change: changes.length ? changes[changes.length - 1].at : null, hours_by_regime_7d: hours };
}

// «Разорение растёт с долей под риском» — мостик Библиотеки кристаллов: Филип Лундберг (коллективная теория риска, 1903:
// вероятность разорения падает экспоненциально с ростом резерва относительно риска) + Харальд Крамер + Карл Борх.
// Не прогноз и не сигнал: сколько капитала останется после серии убыточных сделок подряд при разной доле риска,
// и самая длинная серия падающих дней подряд у BTC / ETH / XRP на Kraken — как напоминание, что серии бывают длинными.
export const RUIN_RISKS = [0.5, 1, 2, 5], RUIN_STREAKS = [5, 10, 20];
export function longestDownStreak(closes) {
  let best = 0, cur = 0; const c = (closes || []).map(Number).filter(Number.isFinite);
  for (let i = 1; i < c.length; i++) { if (c[i] < c[i - 1]) { cur++; if (cur > best) best = cur; } else cur = 0; }
  return c.length > 1 ? best : null;
}
export function ruinTable(streaks = {}, risks = RUIN_RISKS, lens = RUIN_STREAKS) {
  const left = (r, k) => Math.round(1000 * Math.pow(1 - r / 100, k)) / 10;
  const longest = Math.max(0, ...Object.values(streaks).filter(Number.isFinite));
  const ks = [...new Set([...lens, ...(longest ? [longest] : [])])].sort((a, b) => a - b);
  return {
    capital_left_pct: risks.map((r) => ({ risk_per_trade_pct: r, ...Object.fromEntries(ks.map((k) => [`after_${k}_losses`, left(r, k)])) })),
    longest_down_day_streaks: streaks,
    rule: "Ruin depends on the share of capital at risk: the same losing streak costs ten times more at 5% per trade than at 0.5%. Losing streaks as long as the longest run of falling days do happen.",
    caveat: "A falling day is not a losing trade; the streaks show that long runs occur, not how a strategy will do. Not a forecast, not advice.",
    bridge: "Crystal Library bridge 'ruin grows with the share at risk': Filip Lundberg (1903) + Harald Cramér + Karl Borch.",
  };
}

// Датчик «Биржи»: дошёл ли шторм до фондовых рынков и кредита (шаг 3 цепочки «крипта → фонды → банки → люди»).
// Разрешение владельца на новый датчик — 05.12.2026.
// Данные — дневные закрытия FRED (S&P 500, Nasdaq, VIX, доходность 10-летних США, спред высокодоходных облигаций США и еврозоны).
// Обновляются раз в торговый день, часть рядов — с опозданием на день. Европейские акции напрямую не видны: у ЕЦБ Euro Stoxx 50 только помесячно,
// а открытого дневного ряда DAX не нашли (05.12.2026); Европу представляет спред евро-облигаций high-yield.
// Учения 05.12.2026: FRED даёт закрытие на 1–2 дня позже, поэтому добавлены котировки с задержкой ~15 минут (Stooq, CSV без ключа):
// DAX, Nikkei 225, S&P 500 и Nasdaq 100 — ход против вчерашнего закрытия (если Stooq не отдал его — против открытия дня, basis "open").
// Режим = худший из прочитанных признаков («побеждает более осторожное»). Непрочитанный ряд — не ноль и не «спокойно»:
// признак получает level "unread" и в режим не входит; если не прочитан ни один ряд — режим null (no_signal, правило Кодда).
// Пороги — рабочие допущения (пересмотр ≈ 05.01.2027). Это не прогноз и не сигнал купить или продать.
export const MARKET_SERIES = {
  SP500: { src: "fred", name: "S&P 500", kind: "stock" },
  NASDAQCOM: { src: "fred", name: "Nasdaq Composite", kind: "stock" },
  VIXCLS: { src: "fred", name: "VIX", kind: "vix" },
  BAMLH0A0HYM2: { src: "fred", name: "US high-yield spread", kind: "credit" },
  BAMLHE00EHYIOAS: { src: "fred", name: "Euro high-yield spread", kind: "credit" },
  DGS10: { src: "fred", name: "US 10-year yield", kind: "yield" },
};
export const MARKET_LIVE = {
  "^dax": { name: "DAX", region: "Germany" },
  "^nkx": { name: "Nikkei 225", region: "Japan" },
  "^spx": { name: "S&P 500 (intraday)", region: "US" },
  "^ndx": { name: "Nasdaq 100 (intraday)", region: "US" },
};
export const MARKET_THRESHOLDS = {
  stock_day_pct: { nervous: -1.5, storm: -3 }, // падение за день
  stock_drawdown_pct: { nervous: -5, storm: -10 }, // от максимума последних 20 торговых дней
  vix: { nervous: 20, storm: 30 },
  credit_change_5d_pp: { nervous: 0.4, storm: 1.0 }, // рост спреда за 5 торговых дней
  yield_change_5d_pp: { nervous: 0.25, storm: 0.5 }, // резкий ход в любую сторону
  stale_days: 5, // закрытие старше — ряд считаем непрочитанным (выходные и праздники помещаются)
  review: "2027-01-05",
};
const RANK = { calm: 0, nervous: 1, storm: 2 };
const RU = { calm: "спокойно", nervous: "нервно", storm: "шторм" };
const r2 = (x) => (x == null || !Number.isFinite(+x) ? null : Math.round(+x * 100) / 100);

// FRED fredgraph.csv: «observation_date,ID» и строки «YYYY-MM-DD,число» («.» или пусто — нет данных)
export function parseFredCsv(text) {
  return String(text || "").trim().split(/\r?\n/).slice(1).map((l) => l.split(","))
    .filter((x) => /^\d{4}-\d\d-\d\d$/.test(x[0]) && x[1] && x[1] !== "." && Number.isFinite(+x[1])).map(([d, v]) => [d, +v]);
}
// Stooq quote CSV с заголовком (Symbol,Date,Time,Open,High,Low,Close,Prev…): столбцы ищем по названию; «N/D» — нет данных
export function parseStooqCsv(text) {
  const lines = String(text || "").trim().split(/\r?\n/); if (lines.length < 2) return {};
  const head = lines[0].split(",").map((h) => h.trim().toLowerCase()), col = (n) => head.findIndex((h) => h === n || h.startsWith(n));
  const iS = col("symbol"), iD = col("date"), iT = col("time"), iO = col("open"), iC = col("close"), iP = col("prev"), out = {};
  if (iS < 0 || iC < 0) return {};
  for (const l of lines.slice(1)) {
    const x = l.split(","), sym = String(x[iS] || "").trim().toLowerCase(), num = (i) => (i >= 0 && Number.isFinite(+x[i]) && +x[i] > 0 ? +x[i] : null);
    const d = iD >= 0 ? String(x[iD] || "").trim() : "";
    if (!sym || num(iC) == null || !/^\d{4}-\d\d-\d\d$/.test(d)) continue;
    out[sym] = { date: d, time: iT >= 0 ? String(x[iT] || "").trim() : null, open: num(iO), close: num(iC), prev: num(iP) };
  }
  return out;
}
// ЕЦБ jsondata: наблюдения одной серии по датам
export function parseEcbJson(j) {
  try {
    const s = Object.values(j.dataSets[0].series)[0].observations, tp = j.structure.dimensions.observation.find((v) => v.id === "TIME_PERIOD").values;
    return Object.keys(s).map((i) => [tp[+i].id, +s[i][0]]).filter((x) => /^\d{4}-\d\d-\d\d$/.test(x[0]) && Number.isFinite(x[1])).sort((a, b) => (a[0] < b[0] ? -1 : 1));
  } catch { return []; }
}

function fresh(rows, now) {
  if (!rows || rows.length < 2) return false;
  return now - Date.parse(rows[rows.length - 1][0] + "T23:59:59Z") <= MARKET_THRESHOLDS.stale_days * 864e5;
}
function stockCheck(id, rows) {
  const T = MARKET_THRESHOLDS, last = rows[rows.length - 1], prev = rows[rows.length - 2], win = rows.slice(-20);
  const day = (last[1] / prev[1] - 1) * 100, hi = Math.max(...win.map((x) => x[1])), dd = (last[1] / hi - 1) * 100;
  const level = day <= T.stock_day_pct.storm || dd <= T.stock_drawdown_pct.storm ? "storm" : day <= T.stock_day_pct.nervous || dd <= T.stock_drawdown_pct.nervous ? "nervous" : "calm";
  const n = MARKET_SERIES[id].name;
  return { level, value: { close: r2(last[1]), date: last[0], day_pct: r2(day), from_20d_high_pct: r2(dd) },
    say_ru: `${n}: ${day >= 0 ? "+" : ""}${r2(day)} % за день, ${r2(dd)} % от максимума 20 дней`, say_en: `${n}: ${day >= 0 ? "+" : ""}${r2(day)}% on the day, ${r2(dd)}% from the 20-day high` };
}
function vixCheck(rows) {
  const T = MARKET_THRESHOLDS.vix, last = rows[rows.length - 1];
  const level = last[1] >= T.storm ? "storm" : last[1] >= T.nervous ? "nervous" : "calm";
  return { level, value: { level: r2(last[1]), date: last[0] }, say_ru: `индекс страха VIX ${r2(last[1])} (спокойно ниже ${T.nervous})`, say_en: `VIX fear index ${r2(last[1])} (calm below ${T.nervous})` };
}
function changeCheck(id, rows, T, twoSided) {
  const last = rows[rows.length - 1], base = rows[Math.max(0, rows.length - 6)], ch = last[1] - base[1], m = twoSided ? Math.abs(ch) : ch;
  const level = m >= T.storm ? "storm" : m >= T.nervous ? "nervous" : "calm", n = MARKET_SERIES[id].name;
  return { level, value: { level_pct: r2(last[1]), date: last[0], change_5d_pp: r2(ch) },
    say_ru: `${n} ${r2(last[1])} % (${ch >= 0 ? "+" : ""}${r2(ch)} п. п. за 5 торговых дней)`, say_en: `${n} ${r2(last[1])}% (${ch >= 0 ? "+" : ""}${r2(ch)} pp in 5 trading days)` };
}

function liveCheck(sym, q, now) {
  const def = MARKET_LIVE[sym];
  if (!q || !q.close || !q.date || now - Date.parse(q.date + "T23:59:59Z") > 4 * 864e5 || !(q.prev || q.open))
    return { id: sym, name: def.name, kind: "stock_live", level: "unread", value: null, say_ru: `${def.name}: нет свежей котировки — в режим не входит`, say_en: `${def.name}: no fresh quote — not counted` };
  const T = MARKET_THRESHOLDS.stock_day_pct, basis = q.prev ? "prev_close" : "open", mv = (q.close / (q.prev || q.open) - 1) * 100;
  const level = mv <= T.storm ? "storm" : mv <= T.nervous ? "nervous" : "calm";
  return { id: sym, name: def.name, kind: "stock_live", level, value: { price: r2(q.close), date: q.date, time: q.time, move_pct: r2(mv), basis, delayed: "about 15 min" },
    say_ru: `${def.name}: ${mv >= 0 ? "+" : ""}${r2(mv)} % ${basis === "prev_close" ? "к вчерашнему закрытию" : "от открытия дня"} (${q.date} ${q.time || ""})`.trim(),
    say_en: `${def.name}: ${mv >= 0 ? "+" : ""}${r2(mv)}% ${basis === "prev_close" ? "vs the previous close" : "from today's open"} (${q.date} ${q.time || ""})`.trim() };
}
// series: { ID: [[date, value], ...] } по возрастанию дат; live: котировки Stooq; crypto: режим паспорта крипторынка (calm/nervous/storm) или null
export function marketStress({ series = {}, live = {}, crypto = null, now = Date.now() } = {}) {
  const checks = [];
  for (const [id, def] of Object.entries(MARKET_SERIES)) {
    const rows = series[id];
    if (!fresh(rows, now)) { checks.push({ id, name: def.name, kind: def.kind, level: "unread", value: null, say_ru: `${def.name}: нет свежих данных — в режим не входит`, say_en: `${def.name}: no fresh data — not counted` }); continue; }
    const c = def.kind === "stock" ? stockCheck(id, rows) : def.kind === "vix" ? vixCheck(rows)
      : def.kind === "credit" ? changeCheck(id, rows, MARKET_THRESHOLDS.credit_change_5d_pp, false) : changeCheck(id, rows, MARKET_THRESHOLDS.yield_change_5d_pp, true);
    checks.push({ id, name: def.name, kind: def.kind, ...c });
  }
  for (const sym of Object.keys(MARKET_LIVE)) checks.push(liveCheck(sym, live && live[sym], now));
  const read = checks.filter((c) => c.level !== "unread");
  const regime = read.length ? read.reduce((w, c) => (RANK[c.level] > RANK[w] ? c.level : w), "calm") : null;
  const worstOf = (kinds) => { const r = read.filter((c) => kinds.includes(c.kind)); return r.length ? r.reduce((w, c) => (RANK[c.level] > RANK[w] ? c.level : w), "calm") : null; };
  const stocks = worstOf(["stock", "stock_live", "vix"]), credit = worstOf(["credit", "yield"]);
  // перекинулся ли шторм из крипты: крипта неспокойна и одновременно неспокойны акции или кредит
  const cryptoHot = crypto === "nervous" || crypto === "storm", marketsHot = regime === "nervous" || regime === "storm";
  const spillover = regime == null || crypto == null ? null : cryptoHot && marketsHot ? "spreading" : cryptoHot ? "crypto_only" : marketsHot ? "markets_only" : "none";
  const SP = { spreading: ["шторм вышел за пределы крипты: неспокойны и крипта, и биржи или кредит", "the storm has left crypto: both crypto and stocks or credit are unsettled"],
    crypto_only: ["шторм пока только в крипте: биржи и кредит спокойны", "the storm is still inside crypto: stocks and credit are calm"],
    markets_only: ["неспокойно на биржах или в кредите, крипта спокойна", "stocks or credit are unsettled while crypto is calm"], none: ["спокойно и в крипте, и на биржах", "calm in crypto and on the markets"] };
  const dates = read.map((c) => c.value && c.value.date).filter(Boolean).sort();
  return {
    sensor: "market_stress", generated_at: new Date(now).toISOString(), status: regime == null ? "no_signal" : "ok",
    regime, regime_ru: regime ? RU[regime] : null, stocks, credit, crypto_regime: crypto, spillover,
    spillover_ru: spillover ? SP[spillover][0] : null, spillover_en: spillover ? SP[spillover][1] : null,
    drivers: read.filter((c) => regime && c.level === regime && regime !== "calm").map((c) => c.id),
    checks, latest_close: dates.length ? dates[dates.length - 1] : null, unread: checks.filter((c) => c.level === "unread").map((c) => c.id),
    rule: "Regime = the worst of the checks that could be read (the more cautious wins). Stocks: day fall >= 1.5% nervous, >= 3% storm, or 5% / 10% below the 20-day high. VIX >= 20 nervous, >= 30 storm. High-yield spreads (US, euro area): rise >= 0.4 / 1.0 percentage points in 5 trading days. US 10-year yield: move >= 0.25 / 0.5 pp in 5 trading days either way. A series older than 5 days is unread and not counted; nothing read = no_signal. Intraday quotes (Stooq, delayed about 15 min): DAX, Nikkei 225, S&P 500, Nasdaq 100 against the previous close, same day thresholds. Thresholds are working assumptions, review " + MARKET_THRESHOLDS.review + ".",
    sources: { fred: "https://fred.stlouisfed.org (S&P 500, Nasdaq Composite, VIXCLS, DGS10, ICE BofA high-yield OAS)", stooq: "https://stooq.com (DAX, Nikkei 225, S&P 500, Nasdaq 100; delayed quotes)" },
    note: "Daily closes (FRED, 1-2 days late) plus delayed intraday quotes (Stooq); weekends show Friday. Not a forecast, not a buy or sell signal.",
  };
}

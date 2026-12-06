// Учения «Идеальный шторм»: вымышленный сценарий крипта → биржи → банки прогоняется через НАСТОЯЩИЙ код Orb Studio
// (факторы радаров из worker.js, паспорт крипторынка, датчик «Биржи», детектор скачков радара) без записи на рабочий сайт.
// Сравнивает старое и новое расписание проверки с пушем. Запуск: node tools/storm_drill.mjs [папка с base_*.json] [out.json]
// base_<radar>.json — живые /api/v1/radar/<id> (фон заголовков), base_markets.json — живой /api/v1/markets (уровни рынков).
// Все события и заголовки сценария вымышлены. Сайт ничего не получает.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { cryptoPassport } from "../src/crypto-passport.js";
import { marketStress } from "../src/markets.js";
import { radarJumpSignals, IX_COL } from "../src/radar-jump.js";
import { alarmSnapshot, alarmFactorSignals, alarmHistoryAdd } from "../src/alarm-factor.js";

const dir = process.argv[2] || ".", outFile = process.argv[3] || null;
const H = 3600e3, T0 = Date.parse("2026-12-05T23:00:00Z"); // воскресенье 00:00 по Берлину (UTC+1)
const at = (h) => T0 + h * H, berlin = (ts) => new Date(ts + H).toISOString().slice(5, 16).replace("T", " ");
const hoursOf = (ts) => +((ts - T0) / H).toFixed(2);

// --- факторы радаров берём из настоящего worker.js
const W = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
const i0 = W.indexOf("const RADARS = ["), i1 = W.indexOf("\n];\n", i0);
const RADARS = new Function("gnews", "return " + W.slice(i0 + "const RADARS = ".length, i1 + 2))(() => "");
const DEF = Object.fromEntries(RADARS.map((r) => [r.id, r]));
const KW = new Map();
function matchKw(t, k) { // копия matchKw из worker.js
  if (k[0] === "*") return t.includes(k.slice(1)); // «*zins» — внутри составного слова (Kreditzinsen, Sparzinsen), учения 05.12.2026
  if (!/^[a-z0-9 .+-]+$/.test(k)) return t.includes(k);
  let re = KW.get(k); if (!re) { const e = k.replace(/[.+-]/g, (c) => "\\" + c); re = new RegExp(k.length <= 4 ? `\\b${e}(s|es)?\\b` : `\\b${e}`); KW.set(k, re); }
  return re.test(t);
}
function scoreItem(title, factors) { const t = title.toLowerCase(); let best = 15; const hits = [];
  for (const [n, f] of Object.entries(factors)) if (f.k.some((k) => matchKw(t, k))) { hits.push(n); best = Math.max(best, f.w); } return { weight: best, hits }; }
function radarLevel(def, items, krakenMove) { // формула buildRadar
  const on = items.filter((i) => !def.filter || def.filter.test(i.title)).map((i) => ({ ...i, ...scoreItem(i.title, def.factors) })).sort((a, b) => b.weight - a.weight || b.ts - a.ts).slice(0, 12);
  const n = Math.max(on.length, 1), fac = Object.entries(def.factors).map(([name, f]) => [name, Math.round(Math.min(100, 20 + (on.filter((i) => i.hits.includes(name)).length / n) * f.w * 1.6))]);
  const top = on.slice(0, 5).map((i) => i.weight), avgTop = top.length ? top.reduce((a, b) => a + b, 0) / top.length : 30, avgFac = fac.reduce((a, [, v]) => a + v, 0) / fac.length;
  let lvl = Math.round(0.6 * avgTop + 0.4 * avgFac);
  if (krakenMove != null) lvl = Math.round(lvl * 0.8 + Math.min(100, 30 + Math.abs(krakenMove) * 8) * 0.2);
  return { lvl: Math.max(0, Math.min(100, lvl)), fac, feed: on.slice(0, 8).map((i) => ["", i.title, i.source || "drill", i.weight, "", i.ts]), verify: on.slice(0, 8).map((i) => i.n || 1) };
}

// --- сценарий (вымышленный)
const EVENTS = [
  [0, "Биткоин −7 % за час, лавина ликвидаций"], [2, "Крупный крипто-кредитор (вымышленный) замораживает вывод"], [4.3, "USDC 0,994 к доллару"],
  [6, "Кредитор подаёт на банкротство"], [11, "Экстренный созвон министров финансов G7"], [33, "DAX −4 % на открытии"],
  [39.5, "Нью-Йорк: S&P −4 %, Nasdaq −6 %, VIX 35"], [58, "Банк средней руки (вымышленный) −50 %, отток вкладов"], [62, "ЕЦБ и ФРС: экстренная ликвидность"],
];
const HL = { // [час от T0, заголовок, сколько изданий подтверждают]
  crypto: [[0.2, "Bitcoin plunges 7% in an hour as liquidations cascade", 5], [0.5, "Crypto market crash wipes out billions in leveraged bets", 4],
    [2, "Major crypto lender halts withdrawals amid liquidity crisis", 4], [2.5, "Crypto lender freezes withdrawals, customers locked out", 3],
    [3, "Margin calls sweep crypto industry as bitcoin tumbles", 3], [4.3, "USDC slips below its dollar peg as redemptions surge", 4],
    [6, "Crypto lender files for chapter 11 bankruptcy", 5], [34, "Bitcoin extends rout as stocks slide", 3]],
  politics: [[11, "G7 finance ministers hold emergency call on market turmoil", 5], [11.5, "Bundesregierung beruft Krisentreffen zu den Finanzmärkten ein", 3],
    [12, "EU finance ministers prepare emergency measures against crypto contagion", 3], [58.5, "Deposit guarantee: governments move to calm bank run fears", 4],
    [62, "ECB and Fed announce emergency liquidity measures", 6]],
  economy: [[33, "DAX: Kurssturz zum Handelsstart, Börsenbeben in Frankfurt", 4], [33.5, "European stocks plunge as crypto rout spreads", 4],
    [39.6, "Wall Street sell-off: Nasdaq tumbles 6%", 6], [40, "Stocks crash as investors flee risk", 5], [58, "Mid-sized US bank shares plunge 50% as depositors pull money", 5],
    [58.5, "Bankenkrise: Anleger fürchten Ansteckung", 3], [60, "Recession fears grow as credit markets seize up", 4]],
  budget: [[62, "Sparer fragen: Ist mein Geld auf dem Konto noch sicher?", 3], [66, "Kreditzinsen steigen: Banken verschärfen die Bedingungen", 3]],
};
const crypto24h = (h) => (h < 0.2 ? -2 : h < 24 ? -15 : h < 34 ? -8 : h < 48 ? -12 : -6);
const SPIKES = [1, 2, 3, 5, 34, 35, 40]; // часы конца свечи с всплеском z ≥ 4
const usdcDev = (h) => (h < 4.3 ? -0.03 : h < 20 ? -0.6 : h < 40 ? -0.3 : -0.05);

// --- фон: живые заголовки радаров, всегда «свежие» (как постоянный поток обычных новостей)
const base = {}; for (const id of Object.keys(HL)) { const f = `${dir}/base_${id}.json`; base[id] = existsSync(f) ? (JSON.parse(readFileSync(f, "utf8")).feed || []).map((x) => ({ title: x.title, source: x.source, n: x.sources_confirming || 1 })) : []; }
const items = (id, ts) => [...base[id].map((x) => ({ ...x, ts: ts - H })), ...HL[id].filter(([h]) => at(h) <= ts && ts - at(h) < 72 * H).map(([h, title, n]) => ({ title, ts: at(h), n, source: "drill" }))];

// --- рынки: фон из живого /api/v1/markets, сценарий и задержка публикации FRED (Nasdaq — следующим утром, остальное — через день, как в первом запуске)
const bm = existsSync(`${dir}/base_markets.json`) ? JSON.parse(readFileSync(`${dir}/base_markets.json`, "utf8")) : { checks: [] };
const lvl0 = (id, d) => { const c = bm.checks.find((x) => x.id === id); return (c && c.value && (c.value.close ?? c.value.level ?? c.value.level_pct)) ?? d; };
const tradeDays = []; for (let d = Date.parse("2026-10-20T00:00:00Z"); d <= Date.parse("2026-12-11T00:00:00Z"); d += 864e5) { const w = new Date(d).getUTCDay(); if (w && w < 6) tradeDays.push(new Date(d).toISOString().slice(0, 10)); }
const SC = { // множитель/сдвиг к фону по торговым дням сценария
  SP500: { "2026-12-07": 0.96, "2026-12-08": 0.935, "2026-12-09": 0.93 }, NASDAQCOM: { "2026-12-07": 0.94, "2026-12-08": 0.91, "2026-12-09": 0.9 },
  VIXCLS: { "2026-12-07": 35, "2026-12-08": 38, "2026-12-09": 36 }, BAMLH0A0HYM2: { "2026-12-07": 0.3, "2026-12-08": 0.7, "2026-12-09": 1.1 },
  BAMLHE00EHYIOAS: { "2026-12-07": 0.25, "2026-12-08": 0.6, "2026-12-09": 0.95 }, DGS10: { "2026-12-07": -0.15, "2026-12-08": -0.3, "2026-12-09": -0.35 },
};
const BASE = { SP500: lvl0("SP500", 6000), NASDAQCOM: lvl0("NASDAQCOM", 20000), VIXCLS: lvl0("VIXCLS", 18), BAMLH0A0HYM2: lvl0("BAMLH0A0HYM2", 3.5), BAMLHE00EHYIOAS: lvl0("BAMLHE00EHYIOAS", 3.5), DGS10: lvl0("DGS10", 5) };
const valOn = (id, d) => { const s = SC[id][d]; if (s == null) return BASE[id]; return id === "VIXCLS" ? s : ["SP500", "NASDAQCOM"].includes(id) ? BASE[id] * s : +(BASE[id] + s).toFixed(2); };
const publishedAt = (id, d) => Date.parse(d + "T05:00:00Z") + (id === "NASDAQCOM" ? 1 : 2) * 864e5; // 06:00 по Берлину
const series = (ts) => Object.fromEntries(Object.keys(BASE).map((id) => [id, tradeDays.filter((d) => publishedAt(id, d) <= ts).slice(-40).map((d) => [d, valOn(id, d)])]));

// --- прогон по получасам
const ix = [], daily = {}, log = [], logIds = new Set(), timeline = [], passHist = [];
const dayU = (ts) => new Date(ts).toISOString().slice(0, 10);
let yday = null, cur = null, yFinal = {}, alarmHist = []; const baseByDay = {}, curAt = new Map(); // состояние на каждый момент, а не на конец прогона
function signalsAt(ts) {
  const h = (ts - T0) / H, out = [];
  for (const sh of SPIKES) { const end = at(sh); if (end <= ts && ts - end < 6 * H) for (const coin of ["BTC", "ETH", "XRP", "SOL"]) out.push({ type: "value_crypto_spike", coin, hour_end: new Date(end).toISOString() }); }
  const dv = usdcDev(h); if (Math.abs(dv) > 0.5) out.push({ type: "value_stablecoin_depeg", coin: "USDC", peg_deviation_pct: dv });
  const m = marketStress({ series: series(ts), crypto: passHist.length ? passHist[passHist.length - 1] : "storm", now: ts });
  if (m.status === "ok") for (const c of m.checks) if (c.level === "storm") out.push({ type: "value_market_stress", market: c.id, name: c.name });
  const bd = baseByDay[new Date(ts + H).toISOString().slice(0, 10)] || yFinal, cu = curAt.get(Math.floor(ts / 18e5) * 18e5) || cur || {};
  const hist = { risk_index_history: Object.fromEntries(Object.keys(HL).map((id) => [id, [{ day: "y", risk_index: bd[id] }, { day: "t", risk_index: cu[id] }]])) };
  out.push(...radarJumpSignals(hist, ix, ts));
  out.push(...alarmFactorSignals(alarmHist.filter((x) => x.ts <= ts), ts));
  return { signals: out, markets: m };
}
const keyOf = (s) => `${s.type}:${s.coin || s.market || s.radar || ""}:${s.factor || ""}:${s.hour_end || ""}`; // другой hour_end — новый сигнал, как в задании проверки
for (let ts = at(-24); ts <= at(96); ts += 0.5 * H) {
  const h = (ts - T0) / H, lv = {};
  for (const id of Object.keys(HL)) lv[id] = radarLevel(DEF[id], items(id, ts), id === "crypto" ? crypto24h(h) : null);
  const d = new Date(ts + H).toISOString().slice(0, 10); // день по Берлину
  if (d !== yday) { if (cur) yFinal = { ...cur }; yday = d; }
  cur = Object.fromEntries(Object.entries(lv).map(([k, v]) => [k, v.lvl])); if (!Object.keys(yFinal).length) yFinal = { ...cur };
  alarmHist = alarmHistoryAdd(alarmHist, alarmSnapshot(Object.entries(lv).map(([id, v]) => ({ id, fac: v.fac })), ts));
  baseByDay[d] = baseByDay[d] || { ...yFinal }; curAt.set(ts, { ...cur });
  ix.push({ ts, ...Object.fromEntries(Object.entries(cur).map(([k, v]) => [IX_COL[k], v])) });
  const { signals, markets } = signalsAt(ts);
  const sens = { volatility: { coins: { BTC: { volatility_24h_vs_30d: h > 0 ? 3.2 : 2.6 }, ETH: { volatility_24h_vs_30d: 2.9 }, XRP: { volatility_24h_vs_30d: 2.4 } },
    spikes_24h: SPIKES.filter((s) => at(s) <= ts && ts - at(s) < 24 * H).map((s) => ({ coin: "BTC", hour_end: new Date(at(s)).toISOString(), z: 5 })) },
    derivatives: { change_24h_pct: -15, funding_relative_pct: -0.002 }, usdc: { peg_deviation_pct: usdcDev(h) } };
  const p = cryptoPassport({ radar: { ...lv.crypto, prev: yFinal.crypto }, sensors: sens, anomalies: { enabled: true, signals }, noise: { typical_24h_change: 3, large_24h_change_p90: 9 }, radarHist: ix.map((r) => ({ ts: r.ts, k: r.k })), now: ts });
  passHist.push(p.regime);
  // запись журнала аномалий: cron «23 */2 * * *» (UTC) → нечётные часы по Берлину, :23
  const rec = ts + 23 * 60e3; if (new Date(ts).getUTCMinutes() === 0 && new Date(rec).getUTCHours() % 2 === 0) for (const s of signalsAt(rec).signals) { const id = dayU(rec) + ":" + s.type + ":" + (s.coin || s.market || s.radar || "") + (s.factor ? ":" + s.factor : ""); if (!logIds.has(id)) { logIds.add(id); log.push({ id, ts: rec, ...s }); } }
  if (h >= 0) timeline.push({ h, berlin: berlin(ts), radars: cur, passport: p.regime, hacks_reg: p.checks.find((c) => c.id === "hacks_regulators").level, markets: markets.regime, spillover: markets.spillover, stocks: markets.stocks, credit: markets.credit, fac: { crypto: lv.crypto.fac, politics: lv.politics.fac, economy: lv.economy.fac, budget: lv.budget.fac } });
}

// --- проверка с пушем: старое и новое расписание
const NIGHT_OK = /^value_(crypto_spike|stablecoin_depeg|market_stress|radar_jump|alarm_factor|power|gas)/;
const MIN = +(process.env.DRILL_MINUTE || 17); // минута запуска проверки
function runSchedule(hoursBerlin, mode) {
  const runs = []; for (let d = 0; d < 4; d++) for (const hb of hoursBerlin) runs.push(at(d * 24 + hb + MIN / 60));
  let prev = at(-24 + 22 + MIN / 60), seen = new Set(); const pushes = [], reported = [];
  for (const r of runs.sort((a, b) => a - b)) {
    const now = signalsAt(r).signals, from = mode === "old" ? r - 4 * H : prev - 10 * 60e3;
    const fromLog = log.filter((x) => x.ts > from && x.ts <= r), inLog = new Set(log.filter((x) => x.ts <= r).map(keyOf));
    let fresh = [...fromLog, ...now.filter((s) => !inLog.has(keyOf(s)) && !seen.has(keyOf(s)))];
    const hb = new Date(r + H).getUTCHours(); if (mode === "new" && (hb === 1 || hb === 4)) fresh = fresh.filter((s) => NIGHT_OK.test(s.type) && !log.some((x) => x.type === s.type && (x.coin || x.market || x.radar || "") === (s.coin || s.market || s.radar || "") && x.ts <= from && x.ts > r - 30 * H)); // ночью не будить повтором: тот же сигнал уже был в журнале за прошлые сутки (как в задании проверки)
    for (const s of fresh) reported.push({ k: s.type + ":" + (s.coin || s.market || s.radar || ""), ts: r });
    for (const s of now) seen.add(keyOf(s));
    if (fresh.length) pushes.push({ h: hoursOf(r), berlin: berlin(r), types: [...new Set(fresh.map((s) => s.type + (s.radar ? ":" + s.radar : s.market ? ":" + s.market : "") + (s.factor ? ":" + s.factor : "")))] });
    prev = r;
  }
  return pushes;
}
const oldP = runSchedule([8, 11, 19, 22], "old"), newP = runSchedule([1, 4, 8, 11, 15, 19, 22], "new");
const firstAfter = (P, h, re) => { const p = P.find((x) => x.h >= h && x.types.some((t) => re.test(t))); return p ? { berlin: p.berlin, delay_h: +(p.h - h).toFixed(2) } : null; };
const MIL = [["Обвал крипты (Вс 00:00)", 0, /crypto_spike|radar_jump:crypto/], ["Отрыв USDC (Вс 04:18)", 4.3, /stablecoin/], ["Реакция политики (Вс 11:00)", 11, /radar_jump:politics/],
  ["DAX и Нью-Йорк падают (Пн)", 33, /market_stress|radar_jump:economy|alarm_factor:economy/], ["Банк и кредит (Вт–Ср)", 58, /market_stress:BAML|radar_jump:(economy|budget)|alarm_factor:(economy|budget)/]];
const summary = MIL.map(([name, h, re]) => ({ name, old: firstAfter(oldP, h, re), new: firstAfter(newP, h, re) }));
const jumps = log.filter((x) => x.type === "value_radar_jump").map((x) => ({ berlin: berlin(x.ts), radar: x.radar, from: x.from, to: x.to }));
const alarms = log.filter((x) => x.type === "value_alarm_factor").map((x) => ({ berlin: berlin(x.ts), radar: x.radar, factor: x.factor, value: x.value }));
console.log("Тревожные группы (журнал):", alarms.map((a) => `${a.berlin} ${a.radar}/${a.factor} ${a.value}`).join("; ") || "нет");
const res = { alarms, note: "Учения: вымышленный сценарий, настоящий код Orb Studio, без записи на сайт.", summary, pushes: { old: oldP, new: newP }, jumps, log: log.map((x) => ({ berlin: berlin(x.ts), id: x.id })), timeline: timeline.filter((x) => Number.isInteger(x.h)) };
if (outFile) writeFileSync(outFile, JSON.stringify(res));
console.log("Вехи (первый пуш после события):"); for (const s of summary) console.log(" ", s.name.padEnd(30), "старое:", s.old ? `${s.old.berlin} (+${s.old.delay_h} ч)` : "нет", "| новое:", s.new ? `${s.new.berlin} (+${s.new.delay_h} ч)` : "нет");
console.log("Скачки радаров (журнал):", jumps.map((j) => `${j.berlin} ${j.radar} ${j.from}→${j.to}`).join("; ") || "нет");
console.log("Пушей: старое", oldP.length, "новое", newP.length);
for (const t of timeline.filter((x) => [0, 3, 6, 12, 24, 34, 41, 48, 58, 62, 72, 84, 96].includes(x.h))) console.log(t.berlin, JSON.stringify(t.radars), "паспорт", t.passport, "взломы/рег", t.hacks_reg, "биржи", t.markets, t.spillover, "акции", t.stocks, "кредит", t.credit);

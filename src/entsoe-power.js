// Энергетический радар ENTSO-E (задача #21, «да» и «выкладывай» владельца 15.12.2026).
// Зона DE-LU: цены на сутки вперёд (A44), фактическая нагрузка (A65/A16), фактическая выработка по видам (A75/A16).
// Главное, чего нет у других наших датчиков: сверка цены ENTSO-E с ценой Energy-Charts (Fraunhofer) — две независимые публикации одного числа.
// Токен — только секрет воркера ENTSOE_TOKEN; в ответ, логи и код не попадает. Только арифметика по опубликованным значениям, не прогноз.
export const API = "https://web-api.tp.entsoe.eu/api";
export const DE_LU = "10Y1001A1001A82H";
export const ATTRIBUTION = "ENTSO-E Transparency Platform (https://transparency.entsoe.eu): day-ahead prices (art. 12.1.D), actual total load (art. 6.1.A), actual generation per type (art. 16.1.B&C), Regulation (EU) 543/2013. Orb Studio computed means, shares and the comparison; nothing else was changed.";
export const PSR = { B01: "biomass", B02: "lignite", B03: "coal_gas", B04: "gas", B05: "hard_coal", B06: "oil", B07: "oil_shale", B08: "peat", B09: "geothermal", B10: "hydro_pumped", B11: "hydro_run_of_river", B12: "hydro_reservoir", B13: "marine", B14: "nuclear", B15: "other_renewable", B16: "solar", B17: "waste", B18: "wind_offshore", B19: "wind_onshore", B20: "other", B25: "storage" };
export const RENEWABLE = new Set(["B01", "B09", "B11", "B12", "B13", "B15", "B16", "B18", "B19"]); // гидроаккумуляция и хранилища — не источник, а сдвиг
export const FOSSIL = new Set(["B02", "B03", "B04", "B05", "B06", "B07", "B08"]);
const HOUR = 3600e3;
const stamp = (t) => new Date(t).toISOString().replace(/[-:T]/g, "").slice(0, 12); // yyyyMMddHHmm UTC
export function url(token, params) { return API + "?securityToken=" + encodeURIComponent(token) + "&" + new URLSearchParams(params); }
// Берлинские сутки: полночь сегодня и через 2 суток (цены на сегодня и завтра)
export function priceWindow(now = Date.now()) {
  const u = Date.parse(berlinDay(now) + "T00:00:00Z"), h = +new Date(u).toLocaleString("en-GB", { timeZone: "Europe/Berlin", hour: "2-digit", hour12: false }) % 24;
  const midnight = u - h * HOUR;
  return { start: midnight, end: midnight + 48 * HOUR };
}
export function lastDay(now = Date.now()) { const end = Math.floor(now / HOUR) * HOUR; return { start: end - 24 * HOUR, end }; }
export function urls(token, now = Date.now()) {
  const pw = priceWindow(now), ld = lastDay(now);
  return {
    price: url(token, { documentType: "A44", in_Domain: DE_LU, out_Domain: DE_LU, periodStart: stamp(pw.start), periodEnd: stamp(pw.end) }),
    load: url(token, { documentType: "A65", processType: "A16", outBiddingZone_Domain: DE_LU, periodStart: stamp(ld.start), periodEnd: stamp(ld.end) }),
    gen: url(token, { documentType: "A75", processType: "A16", in_Domain: DE_LU, periodStart: stamp(ld.start), periodEnd: stamp(ld.end) }),
  };
}
const tag = (s, n) => { const m = String(s).match(new RegExp(`<${n}>([^<]*)</${n}>`)); return m ? m[1].trim() : null; };
const RES_MIN = { PT15M: 15, PT30M: 30, PT60M: 60, PT1H: 60 };
// Общий разбор XML ENTSO-E: [{ psr, inZone, outZone, points: [{ t, v, step }] }]. Acknowledgement («нет данных») → { empty, reason }.
// Повторяющиеся точки ENTSO-E может пропускать (curve A03): значение держится до следующей позиции — заполняем до конца периода.
export function parseSeries(xml, valueTag) {
  const s = String(xml || "");
  if (/Acknowledgement_MarketDocument/.test(s)) return { series: [], empty: true, reason: (tag(s, "text") || "no data").slice(0, 120) };
  const series = [];
  for (const ts of s.match(/<TimeSeries>[\s\S]*?<\/TimeSeries>/g) || []) {
    const psr = (ts.match(/<psrType>([^<]+)<\/psrType>/) || [])[1] || null, seq = +((ts.match(/<classificationSequence_AttributeInstanceComponent\.position>(\d+)</) || [])[1] || 1);
    const inZone = (ts.match(/<inBiddingZone_Domain\.mRID[^>]*>([^<]+)</) || [])[1] || null, outZone = (ts.match(/<outBiddingZone_Domain\.mRID[^>]*>([^<]+)</) || [])[1] || null;
    const points = [];
    for (const p of ts.match(/<Period>[\s\S]*?<\/Period>/g) || []) {
      const start = Date.parse(tag(p, "start") || ""), end = Date.parse(tag(p, "end") || ""), step = RES_MIN[tag(p, "resolution")] || null;
      if (!Number.isFinite(start) || !step) continue;
      const raw = [];
      for (const pt of p.match(/<Point>[\s\S]*?<\/Point>/g) || []) { const pos = +tag(pt, "position"), v = +tag(pt, valueTag); if (Number.isFinite(pos) && pos >= 1 && Number.isFinite(v)) raw.push({ pos, v }); }
      raw.sort((a, b) => a.pos - b.pos);
      const nMax = Number.isFinite(end) ? Math.round((end - start) / (step * 60e3)) : (raw.length ? raw[raw.length - 1].pos : 0);
      for (let i = 0; i < raw.length; i++) { const last = i + 1 < raw.length ? raw[i + 1].pos - 1 : Math.max(raw[i].pos, nMax); for (let pos = raw[i].pos; pos <= last; pos++) points.push({ t: start + (pos - 1) * step * 60e3, v: raw[i].v, step }); }
    }
    series.push({ psr, seq, inZone, outZone, points });
  }
  return { series, empty: !series.some((x) => x.points.length) };
}
const r1 = (x) => Math.round(x * 10) / 10;
const avg = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : null);
const berlinDay = (t) => new Date(t).toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" });
// Цены → по дням Берлина: средняя, мин, макс; плюс текущая цена
// Для DE-LU ENTSO-E публикует два ряда цен на одни сутки (classificationSequence 1 и 2 — два аукциона). Ряды не смешиваем:
// считаем каждый отдельно; на экран идёт тот, что совпадает со второй публикацией (Energy-Charts/SMARD), а расхождение второго ряда называем.
function seqPoints(parsed) {
  const all = ((parsed && parsed.series) || []).flatMap((x) => x.points.map((p) => ({ ...p, seq: x.seq || 1 })));
  const step = all.length ? Math.min(...all.map((p) => p.step)) : null, bySeq = new Map();
  for (const p of all) { if (p.step !== step) continue; const m = bySeq.get(p.seq) || new Map(); if (!m.has(p.t)) m.set(p.t, p); bySeq.set(p.seq, m); }
  return { step, bySeq: new Map([...bySeq].sort((a, b) => a[0] - b[0]).map(([k, m]) => [k, [...m.values()].sort((a, b) => a.t - b.t)])) };
}
function statsOf(pts, now) {
  if (!pts || !pts.length) return null;
  const today = berlinDay(now), tomorrow = berlinDay(now + 24 * HOUR);
  const day = (d) => { const a = pts.filter((p) => berlinDay(p.t) === d).map((p) => p.v); return a.length ? { avg_eur_mwh: r1(avg(a)), min_eur_mwh: Math.min(...a), max_eur_mwh: Math.max(...a), points: a.length } : null; };
  const cur = pts.filter((p) => p.t <= now).pop() || null;
  return { now_eur_mwh: cur ? cur.v : null, now_at: cur ? new Date(cur.t).toISOString() : null, today: day(today), tomorrow: day(tomorrow), tomorrow_published: !!day(tomorrow) };
}
export function priceStats(parsed, now = Date.now(), ecPts = null) {
  const { step, bySeq } = seqPoints(parsed);
  if (!bySeq.size) return null;
  const checks = [...bySeq].map(([seq, pts]) => ({ seq, pts, check: crossCheck(pts, ecPts, now) }));
  const score = (c) => (c.check.status === "no_signal" ? Infinity : c.check.mean_abs_diff_eur_mwh);
  const main = checks.slice().sort((a, b) => score(a) - score(b) || a.seq - b.seq)[0];
  const others = checks.filter((c) => c !== main).map((c) => ({ sequence: c.seq, today_avg_eur_mwh: (statsOf(c.pts, now).today || {}).avg_eur_mwh ?? null, vs_second_source: c.check.status === "no_signal" ? null : { mean_abs_diff_eur_mwh: c.check.mean_abs_diff_eur_mwh, max_abs_diff_eur_mwh: c.check.max_abs_diff_eur_mwh } }));
  return { ...statsOf(main.pts, now), resolution_min: step, sequence: main.seq, other_sequences: others, _check: main.check };
}
// Нагрузка: сейчас (последний замер) и средняя за 24 часа
export function loadStats(parsed) {
  const pts = []; for (const s of (parsed && parsed.series) || []) pts.push(...s.points);
  pts.sort((a, b) => a.t - b.t);
  if (!pts.length) return null;
  const last = pts[pts.length - 1], mean = avg(pts.map((p) => p.v));
  return { now_mw: Math.round(last.v), now_at: new Date(last.t).toISOString(), avg_24h_mw: Math.round(mean), now_vs_avg_pct: Math.round((last.v / mean - 1) * 100) };
}
// Выработка: доли по видам за 24 часа (энергия = мощность × шаг), доля ВИЭ, последний час. Ряды потребления (outBiddingZone) не считаем.
export function genStats(parsed) {
  const byType = {}; let lastT = 0;
  for (const s of (parsed && parsed.series) || []) {
    if (!s.psr || (s.outZone && !s.inZone)) continue;
    for (const p of s.points) { byType[s.psr] = (byType[s.psr] || 0) + p.v * p.step / 60; if (p.t > lastT) lastT = p.t; }
  }
  const total = Object.values(byType).reduce((a, b) => a + b, 0);
  if (!total) return null;
  const share = (set) => Math.round(Object.entries(byType).filter(([k]) => set.has(k)).reduce((a, [, v]) => a + v, 0) / total * 100);
  const mix = Object.entries(byType).map(([k, v]) => ({ type: PSR[k] || k, psr: k, share_pct: r1(v / total * 100), energy_gwh_24h: r1(v / 1000) })).sort((a, b) => b.share_pct - a.share_pct);
  return { renewable_share_pct_24h: share(RENEWABLE), fossil_share_pct_24h: share(FOSSIL), total_gwh_24h: r1(total / 1000), mix, latest_at: lastT ? new Date(lastT).toISOString() : null };
}
// Сверка двух публикаций цены: по общим отметкам времени (ENTSO-E часто по 15 мин, Energy-Charts тоже). Сравниваем часовые средние.
export function crossCheck(entsoePts, ecPts, now = Date.now()) {
  const hour = (arr) => { const m = new Map(); for (const p of arr || []) { const h = Math.floor(p.t / HOUR) * HOUR; const x = m.get(h) || [0, 0]; x[0] += p.v; x[1]++; m.set(h, x); } return new Map([...m].map(([h, [s, n]]) => [h, s / n])); };
  const a = hour(entsoePts), b = hour(ecPts), today = berlinDay(now), common = [...a.keys()].filter((h) => b.has(h) && berlinDay(h) >= today);
  if (!common.length) return { status: "no_signal", note: "No common hours between the two publications yet; nothing is compared." };
  const diffs = common.map((h) => Math.abs(a.get(h) - b.get(h))), maxD = Math.max(...diffs), worst = common[diffs.indexOf(maxD)];
  // диагностика: при каком сдвиге (−60…+60 мин, шаг 15) ряды совпадают лучше всего — ненулевой сдвиг значит ошибку времени, а не расхождение цен
  const bm = new Map((ecPts || []).map((p) => [p.t, p.v])); let best = null;
  for (let sh = -60; sh <= 60; sh += 15) { const d = (entsoePts || []).filter((p) => bm.has(p.t + sh * 60e3)).map((p) => Math.abs(p.v - bm.get(p.t + sh * 60e3))); if (d.length >= 8) { const m = avg(d); if (!best || m < best.m) best = { sh, m, n: d.length }; } }
  const agree = maxD <= 1;   // 1 €/МВт·ч = 0,1 ct/кВт·ч: округления и шаг 15 минут; больше — расхождение
  return { status: agree ? "agree" : "differ", hours_compared: common.length, max_abs_diff_eur_mwh: r1(maxD), worst_hour: new Date(worst).toISOString(), worst_hour_entsoe_eur_mwh: r1(a.get(worst)), worst_hour_second_eur_mwh: r1(b.get(worst)), mean_abs_diff_eur_mwh: r1(avg(diffs)), best_shift_min: best ? best.sh : null, best_shift_mean_diff: best ? r1(best.m) : null, quarter_points_matched: best ? best.n : 0,
    rule: "Two independent publications of the same day-ahead auction. 'agree' = every common hour within 1 EUR/MWh. If they differ, quote the price with both sources and do not build a conclusion on one number." };
}
export function summarize({ price, load, gen, ec }, now = Date.now()) {
  const p = price ? priceStats(price, now, ec) : null, l = load ? loadStats(load) : null, g = gen ? genStats(gen) : null;
  if (!p && !l && !g) return { ok: false, reason: "ENTSO-E returned no price, load or generation data" };
  const check = p ? p._check : { status: "no_signal", note: "ENTSO-E price not available; nothing is compared." };
  if (p) delete p._check;
  if (p && p.other_sequences.length && check.status !== "no_signal") check.note = "ENTSO-E publishes " + (p.other_sequences.length + 1) + " day-ahead price series for DE-LU (classificationSequence); the one shown matches the second source best. Other series: " + p.other_sequences.map((o) => "#" + o.sequence + (o.vs_second_source ? " differs by " + o.vs_second_source.mean_abs_diff_eur_mwh + " EUR/MWh on average" : "")).join("; ") + ".";
  return { ok: true, zone: "DE-LU", unit_price: "EUR/MWh", price: p || { no_signal: true }, load: l || { no_signal: true }, generation: g || { no_signal: true }, price_crosscheck: check,
    note: "Wholesale day-ahead price without grid fees and taxes — not the household tariff (10 EUR/MWh = 1 ct/kWh). Load and generation are actual values published with a delay of about an hour. Not a forecast." };
}

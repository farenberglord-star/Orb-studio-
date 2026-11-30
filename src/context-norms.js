// «Число против собственной нормы» для трёх готовых рядов (запрос людей к ИИ-чатам, 30.11.2026): газ против той же даты прошлых лет,
// высокая вода Эльбы против среднего высокого уровня, гамма-фон против своих 30 дней. Только сравнение измерений, без прогноза и порогов.
const median = (a) => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length ? (s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2) : null; };
const r1 = (v) => Math.round(v * 10) / 10, r2 = (v) => Math.round(v * 100) / 100;
// past: [{ year, full }] — заполнение хранилищ в тот же день и месяц прошлых лет (AGSI+).
export function gasVsPast(gasDay, full, past) {
  const rows = (past || []).filter((p) => p && Number.isFinite(p.year) && Number.isFinite(p.full));
  if (!gasDay || !Number.isFinite(full)) return null;
  if (rows.length < 3) return { verdict: "collecting", gas_day: gasDay, years_found: rows.length };
  const med = median(rows.map((p) => p.full));
  return { verdict: "measured", gas_day: gasDay, full_percent: r2(full), same_day_past_years: rows.map((p) => ({ year: p.year, full_percent: r2(p.full) })).sort((a, b) => a.year - b.year),
    median_past_percent: r2(med), diff_pp_vs_median: r1(full - med), years_found: rows.length,
    note: "Fill level today against the median of the same calendar day in earlier years, as published by AGSI+. Computed by Orb Studio; not a forecast and not a statement about security of supply." };
}
// points: [{ t, v }] за последние ~13 часов (один прилив-отлив), mhw: средний высокий уровень (см) со станции WSV.
export function highWaterExcess(points, mhw) {
  const pts = (points || []).filter((p) => p && Number.isFinite(p.v));
  if (!pts.length || !Number.isFinite(mhw)) return null;
  const hi = pts.reduce((a, p) => (p.v > a.v ? p : a));
  return { highest_in_last_13h_cm: hi.v, at: hi.t, mean_high_water_cm: mhw, excess_cm: r1(hi.v - mhw),
    note: "Highest published level of the last 13 hours against the station's mean high water (both in cm, same gauge zero). A measurement, not a surge forecast or a flood warning." };
}
export function pickMeanHigh(timeseries) { // из characteristicValues ряда W: средний высокий уровень (MHW; на приливных постах MThw)
  const cv = ((timeseries && timeseries.characteristicValues) || []).find((x) => /^(MThw|MHW)$/i.test(String(x && x.shortname || "")));
  return cv && Number.isFinite(+cv.value) ? +cv.value : null;
}
// hist: [[t, v]] — часовые медианы по сети за 30 суток, накапливаются сами; now — текущая медиана.
export const NORM_MIN_SAMPLES = 48; // двое суток часовых значений — рабочее допущение
export function vsOwn30Days(hist, now, tNow = Date.now()) {
  const h = (hist || []).filter(([t, v]) => Number.isFinite(t) && Number.isFinite(v) && t > tNow - 30 * 864e5 && t < tNow - 3600e3);
  if (!Number.isFinite(now)) return null;
  if (h.length < NORM_MIN_SAMPLES) return { verdict: "collecting", samples: h.length, needed: NORM_MIN_SAMPLES };
  const med = median(h.map(([, v]) => v));
  return { verdict: "measured", samples: h.length, median_30d_usv_h: Math.round(med * 1e4) / 1e4, now_usv_h: now, diff_usv_h: Math.round((now - med) * 1e4) / 1e4, ratio: med > 0 ? r2(now / med) : null,
    note: "National hourly median now against Orb Studio's own stored hourly medians of the last 30 days. A comparison of measurements; no threshold, no alarm." };
}
export function appendHist(hist, now, tNow = Date.now()) {
  const hour = Math.floor(tNow / 3600e3) * 3600e3, out = (hist || []).filter(([t]) => t > tNow - 31 * 864e5 && t !== hour);
  if (Number.isFinite(now)) out.push([hour, now]); return out;
}
// Станция против собственных суточных значений за 30 суток (слой BfS odlinfo_timeseries_odl_24h): работает сразу, без накопления.
export const STATION_MIN_DAYS = 20;
export function parseOdl24(json) { // GeoJSON FeatureCollection → [{ t, v }]
  return ((json && json.features) || []).map((f) => f && f.properties || {}).map((p) => ({ t: Date.parse(p.end_measure || p.endMeasure || p.start_measure || p.startMeasure || ""), v: Number(p.value) }))
    .filter((x) => Number.isFinite(x.t) && Number.isFinite(x.v) && x.v >= 0);
}
export function stationVs30Days(daily, nowVal, station, tNow = Date.now()) {
  const d = (daily || []).filter((x) => x.t > tNow - 30 * 864e5 && x.t <= tNow + 864e5);
  if (!Number.isFinite(nowVal)) return null;
  if (d.length < STATION_MIN_DAYS) return { verdict: "collecting", basis: "station_daily", station, days: d.length, needed: STATION_MIN_DAYS };
  const med = median(d.map((x) => x.v)), lo = Math.min(...d.map((x) => x.v)), hi = Math.max(...d.map((x) => x.v)), q = (v) => Math.round(v * 1e4) / 1e4;
  return { verdict: "measured", basis: "station_daily", station, days: d.length, median_30d_usv_h: q(med), min_30d_usv_h: q(lo), max_30d_usv_h: q(hi), now_usv_h: nowVal, diff_usv_h: q(nowVal - med), ratio: med > 0 ? r2(nowVal / med) : null,
    note: "The nearest station's latest hourly value against the median of its own daily means of the last 30 days (BfS ODL). A comparison of measurements; no threshold, no alarm." };
}

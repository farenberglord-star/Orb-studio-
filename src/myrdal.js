// Датчик «Мюрдаль» — в честь Гуннара Мюрдаля (1898–1987): «кумулятивная причинность» — сдвиг может питать сам себя (спираль),
// а может возвращаться (отскок). Мостик «Спираль или отскок» (Мюрдаль + Калдор + Хёрст + Мандельброт).
// Вопрос: если радар за час пошёл вверх, следующий час он чаще идёт дальше (спираль) или назад (отскок)? Автокорреляция часовых приращений.
import { hourlyDiffs } from "./granger.js";
export const MYRDAL = {
  name: "Gunnar Myrdal", years: "1898–1987",
  idea: "Cumulative causation: a shift can feed itself in a spiral instead of fading back to where it began.",
  wiki: { en: "https://en.wikipedia.org/wiki/Gunnar_Myrdal", ru: "https://en.wikipedia.org/wiki/Gunnar_Myrdal" },
  note: "Named in his honour (bridge with Nicholas Kaldor, Harold Edwin Hurst and Benoît Mandelbrot). Orb Studio is not connected with them or their institutions.",
};
export const MYRDAL_SERIES = [["consensus", "c"], ["geo", "g"], ["crypto", "k"], ["budget", "b"], ["politics", "p"], ["economy", "e"], ["energy", "n"], ["justice", "j"], ["web", "w"]];
export const MYRDAL_MIN_N = 150, MYRDAL_LAGS = [1, 2, 4];
const r3 = (x) => (x == null || !Number.isFinite(x) ? null : Math.round(x * 1000) / 1000);
export function autocorr(d, k) {
  const hs = [...d.keys()].sort((a, b) => a - b), m = hs.reduce((s, h) => s + d.get(h), 0) / (hs.length || 1); let num = 0, den = 0, n = 0;
  for (const h of hs) { den += (d.get(h) - m) ** 2; if (d.has(h + k)) { num += (d.get(h) - m) * (d.get(h + k) - m); n++; } }
  return den > 0 && n >= 3 ? { r: num / den, n } : null;
}
// Уровни радаров — целые числа: ошибка округления сама даёт отрицательную корреляцию соседних приращений, −(1/12)/дисперсия приращения.
// Поэтому «отскок» засчитывается только сверх этого порога.
export function myrdalSeries(d) {
  if (d.size < MYRDAL_MIN_N) return { hours: d.size, pattern: "collecting" };
  const v = [...d.values()], m = v.reduce((s, x) => s + x, 0) / v.length, varD = v.reduce((s, x) => s + (x - m) ** 2, 0) / v.length;
  const floor = varD > 0 ? -(1 / 12) / varD : null, lags = MYRDAL_LAGS.map((k) => { const a = autocorr(d, k); return { lag_h: k, r: a ? r3(a.r) : null }; });
  const a1 = autocorr(d, 1); if (!a1 || floor == null) return { hours: d.size, pattern: "collecting" };
  const noise = 2 / Math.sqrt(a1.n), beyond = a1.r - floor, up = a1.r > noise, down = beyond < -noise;
  return { hours: d.size, step_spread_points: r3(Math.sqrt(varD)), autocorr: lags, lag1_noise_level: r3(noise), lag1_rounding_floor: r3(floor), lag1_beyond_rounding: r3(beyond), pattern: up ? "spiral" : down ? "bounce" : "random_steps" };
}
export function myrdalReport(rows, now = Date.now(), since = null) {
  const series = MYRDAL_SERIES.map(([id, col]) => ({ id, ...myrdalSeries(hourlyDiffs(rows, col)) })), ready = series.filter((s) => s.pattern !== "collecting");
  const sp = ready.filter((s) => s.pattern === "spiral"), bo = ready.filter((s) => s.pattern === "bounce");
  return {
    sensor: "myrdal", verdict: !ready.length ? "collecting" : sp.length && !bo.length ? "spirals" : bo.length && !sp.length ? "bounces" : sp.length && bo.length ? "mixed" : "random_steps",
    radars: series, spiral: sp.map((s) => s.id), bounce: bo.map((s) => s.id),
    question: "After a radar moves up in one hour, does it tend to keep going the next hour (spiral) or come back (bounce)?",
    method: `Hourly change of each radar level (last reading of the hour minus the previous hour), last 30 days. Autocorrelation of these changes at lags of 1, 2 and 4 hours; noise level 2/√n. Radar levels are whole numbers, and rounding alone pushes the lag-1 value negative by about −(1/12)/variance of the change (lag1_rounding_floor); a bounce counts only beyond that floor. At least ${MYRDAL_MIN_N} hours are needed.`,
    rule: "spiral: a shift in this radar tends to continue; do not call the first hour of a move the whole move. bounce: a first jump is often partly given back; wait one more reading before quoting it as the new level. random_steps: the last hour tells nothing about the next.",
    caveat: "A weak statistic on one month; radar levels are rounded, and feed failures or a changed headline set can make a step that looks like a bounce. This is about the radars, not about markets or people.",
    bridge: "Crystal Library bridge 'spiral or bounce': Myrdal (cumulative causation) + Kaldor (the same, applied to growth) + Hurst and Mandelbrot (long memory — not yet) + Dornbusch (overshoot — not yet).",
    history_since: since ? new Date(+since).toISOString() : null, honour: MYRDAL,
    similar: "Autocorrelation and variance-ratio tests are standard in time-series work; this sensor applies a simple version to the site's own radar levels, with a correction for rounding, for agents.",
    generated_at: new Date(now).toISOString(),
  };
}

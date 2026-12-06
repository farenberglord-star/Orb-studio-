// Перекрёстная проверка газа (06.12.2026, «да» владельца): уровень и расход хранилищ дают операторы (AGSI+), а сколько газа
// сжигают электростанции — независимый ряд SMARD (Bundesnetzagentur, фильтр 4071, почасово, Германия). Если станции жгут газа
// заметно больше обычного, а хранилища «спокойны», стоит смотреть внимательнее. Это рабочее допущение, пересмотр ~22.12.
export const GASGEN_INDEX = "https://www.smard.de/app/chart_data/4071/DE/index_hour.json";
export const gasGenFile = (ts) => `https://www.smard.de/app/chart_data/4071/DE/4071_DE_hour_${ts}.json`;
export const GAS_BURN_RATIO = 1.3;   // выработка на газе за последние 24 ч против обычной
const median = (a) => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
// series: [{t, p}] часы, MW. Последние 24 полных часа против медианы суточных средних за 28 суток до них.
export function gasBurn(series, now = Date.now()) {
  const pts = (Array.isArray(series) ? series : []).filter((x) => x && Number.isFinite(x.t) && Number.isFinite(x.p) && x.t + 36e5 <= now).sort((a, b) => a.t - b.t);
  if (pts.length < 24 * 20) return { verdict: "collecting", hours: pts.length };
  const end = pts[pts.length - 1].t + 36e5, DAY = 864e5;
  if (now - end > 6 * 36e5) return { verdict: "stale", window_end: new Date(end).toISOString() }; // ряд обрывается давно: старое окно не выдаём за сегодняшнее
  const day = (i) => pts.filter((x) => x.t >= end - (i + 1) * DAY && x.t < end - i * DAY);
  const cur = day(0); if (cur.length < 18) return { verdict: "collecting", hours: cur.length };
  const mean = (a) => a.reduce((s, x) => s + x.p, 0) / a.length;
  const base = []; for (let i = 1; i <= 28; i++) { const d = day(i); if (d.length >= 18) base.push(mean(d)); }
  if (base.length < 14) return { verdict: "collecting", base_days: base.length };
  const u = median(base), c = mean(cur), r = u > 0 ? c / u : null;
  return { verdict: "measured", window_end: new Date(end).toISOString(), last_24h_mw: Math.round(c), usual_mw: Math.round(u), ratio: r == null ? null : Math.round(r * 100) / 100, base_days: base.length,
    high: r != null && r >= GAS_BURN_RATIO };
}

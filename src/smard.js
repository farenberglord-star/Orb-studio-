// Цена электричества на сутки вперёд (DE-LU), среднемесячная, SMARD (Bundesnetzagentur, открытые данные): последние 12 полных месяцев против предыдущих 12.
export const SMARD_INDEX = "https://www.smard.de/app/chart_data/4169/DE-LU/index_month.json";
export const smardFile = (ts) => `https://www.smard.de/app/chart_data/4169/DE-LU/4169_DE-LU_month_${ts}.json`;
export function parseSmard(j) { return ((j && j.series) || []).filter((x) => Array.isArray(x) && Number.isFinite(x[0]) && Number.isFinite(x[1])).map(([t, p]) => ({ t, p })); }
export function yearOnYear(months, now = Date.now()) {
  const full = [...new Map((months || []).map((m) => [m.t, m])).values()].sort((a, b) => a.t - b.t).filter((m) => { const d = new Date(m.t); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1) <= now; });
  if (full.length < 24) return { verdict: "collecting", complete_months: full.length, needed: 24 };
  const last = full.slice(-12), prev = full.slice(-24, -12), mean = (a) => a.reduce((s, m) => s + m.p, 0) / a.length, r2 = (v) => Math.round(v * 100) / 100;
  const a = mean(last), b = mean(prev), iso = (m) => new Date(m.t).toISOString().slice(0, 7);
  return { verdict: "measured", zone: "DE-LU", unit: "EUR/MWh", last_12_months: { from: iso(last[0]), to: iso(last[11]), mean_eur_mwh: r2(a) }, previous_12_months: { from: iso(prev[0]), to: iso(prev[11]), mean_eur_mwh: r2(b) },
    diff_eur_mwh: r2(a - b), change_percent: b > 0 ? r2(((a - b) / b) * 100) : null,
    note: "Mean of the monthly average day-ahead wholesale prices (SMARD, Bundesnetzagentur), last 12 complete months against the 12 before. A wholesale price is not a household tariff and says nothing about the next bill. Source: Bundesnetzagentur | SMARD.de (CC BY 4.0; the licence for wholesale prices is under review)." };
}

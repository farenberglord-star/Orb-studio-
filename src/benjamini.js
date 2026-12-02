// Датчик «Беньямини» — в честь Йоава Беньямини (род. 1949, жив) и Йосефа Хохберга: доля ложных открытий (FDR, 1995).
// Когда проверок много, часть «тревог» срабатывает по случайности. Вместо «сработало ли хоть что-то» держим под контролем
// долю ложных среди сработавших. Мостик «Много проверок разом: часть выглядит сигналом по случайности»
// (Шпётволль + Швейдер + Шухарт + Коэн + Бонферрони + Шидак + Беньямини).
// Проверки: для каждого радара и окна (2 ч, 6 ч, 24 ч) — насколько среднее окна необычно против 30 дней (z → p, двусторонний).
export const BENJAMINI = {
  name: "Yoav Benjamini", years: "1949– (living)",
  idea: "False discovery rate (with Yosef Hochberg, 1995): among many checks, control the share of alarms that are false, not the chance of any false alarm.",
  wiki: { en: "https://en.wikipedia.org/wiki/Yoav_Benjamini" },
  note: "Named in his honour. Orb Studio is not connected with Yoav Benjamini or Tel Aviv University.",
};
export const BH_Q = 0.1, RAW_ALPHA = 0.05, BH_WINDOWS = [[2, "2h"], [6, "6h"], [24, "24h"]];
const r3 = (x) => Math.round(x * 1000) / 1000;
// нормальная функция распределения (Абрамовиц–Стиган 7.1.26)
export function normCdf(z) { const t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2), y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-(z * z) / 2); return z >= 0 ? (1 + y) / 2 : (1 - y) / 2; }
export function bhSelect(ps, q = BH_Q) { // → индексы, прошедшие Беньямини–Хохберга
  const m = ps.length, order = ps.map((p, i) => [p, i]).sort((a, b) => a[0] - b[0]); let k = 0;
  order.forEach(([p], j) => { if (p <= ((j + 1) / m) * q) k = j + 1; });
  return new Set(order.slice(0, k).map(([, i]) => i));
}
// rows: ix_hist [{ ts, g, … }] за 30 дней; series: [[id, col]]
export function benjaminiReport(rows, series, now = Date.now()) {
  const tests = [];
  for (const [id, col] of series) {
    const v = (rows || []).filter((r) => r && typeof r[col] === "number" && +r.ts <= now);
    for (const [h, label] of BH_WINDOWS) {
      const cut = now - h * 3600e3, win = v.filter((r) => +r.ts > cut).map((r) => r[col]), hist = v.filter((r) => +r.ts <= cut).map((r) => r[col]);
      if (win.length < Math.max(2, h) || hist.length < 96) continue;
      const m = hist.reduce((a, b) => a + b, 0) / hist.length, sd = Math.sqrt(hist.reduce((a, b) => a + (b - m) ** 2, 0) / (hist.length - 1));
      if (!(sd > 0)) continue;
      const wm = win.reduce((a, b) => a + b, 0) / win.length, z = (wm - m) / sd, p = 2 * (1 - normCdf(Math.abs(z)));
      tests.push({ radar: id, window: label, window_mean: Math.round(wm * 10) / 10, mean_30d: Math.round(m * 10) / 10, z: r3(z), p: r3(p) });
    }
  }
  const m = tests.length;
  if (m < 5) return { sensor: "benjamini", honour: BENJAMINI, generated_at: new Date(now).toISOString(), verdict: "collecting", checks: m };
  const sel = bhSelect(tests.map((t) => t.p)), raw = tests.filter((t) => t.p < RAW_ALPHA);
  tests.forEach((t, i) => { t.raw_alarm = t.p < RAW_ALPHA; t.survives_fdr = sel.has(i); });
  const kept = tests.filter((t) => t.survives_fdr);
  return {
    sensor: "benjamini", honour: BENJAMINI, generated_at: new Date(now).toISOString(),
    verdict: !raw.length ? "no_alarms" : kept.length ? "some_alarms_survive_fdr" : "alarms_explained_by_chance",
    question: "Many radar checks run at once: how many alarms would chance alone give, and which alarms survive the false discovery rate?",
    checks: m, raw_alarms: raw.length, expected_false_alarms_by_chance: r3(m * RAW_ALPHA), survive_fdr: kept.length, expected_false_among_survivors: r3(kept.length * BH_Q),
    survivors: kept.sort((a, b) => a.p - b.p), raw_alarm_list: raw.sort((a, b) => a.p - b.p).slice(0, 12),
    rule: `For each radar and window (2 h, 6 h, 24 h) the window mean is compared with the earlier 30 days: z = (window mean − 30-day mean) / 30-day sd, two-sided p. A raw alarm is p < ${RAW_ALPHA}; with m checks, chance alone gives about m × ${RAW_ALPHA}. Benjamini–Hochberg at q = ${BH_Q} keeps alarms so that on average at most ${BH_Q * 100}% of the kept ones are false.`,
    how_to_use: "Report only alarms that survive the FDR as unusual; when raw alarms are about as many as chance alone gives, say that no radar stands out beyond chance. Windows of one radar overlap, so its three checks are not independent; the count is a guide, not an exact rate.",
    limits: "Radar indices only. z uses the spread of the past 30 days and ignores trends; an unusual level is not a cause or a forecast.",
    disclaimer: "Indicator, not advice.",
  };
}

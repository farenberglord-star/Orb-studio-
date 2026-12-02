// Датчик «Уинзор» — в честь Чарльза П. Уинзора (1895–1951): крайние значения подтягивают к процентилю, а не выбрасывают,
// чтобы один выброс не управлял средним; вместе с оценкой Тейла–Сена (П. К. Сен, 1968: наклон — медиана наклонов пар точек).
// Мостик «Один выброс или настоящий тренд» (Уинзор + Сен + Тейл + Тьюки). Данные — ix_hist (индекс радара раз в 30 минут).
export const WINSOR = {
  name: "Charles P. Winsor", years: "1895–1951",
  idea: "Winsorizing: pull extreme values in to a chosen percentile instead of discarding them, so one spike cannot run the average; with the Theil-Sen slope (P. K. Sen, 1968), the median of pairwise slopes.",
  wiki: { en: "https://en.wikipedia.org/wiki/Charles_Winsor" },
  also: [{ name: "Pranab K. Sen", years: "1937–2023", wiki: "https://en.wikipedia.org/wiki/Pranab_K._Sen" }],
  note: "Named in his honour. Orb Studio is not connected with the families of Charles P. Winsor or Pranab K. Sen.",
};
export const WIN_HOURS = 24, WIN_MIN = 24, WIN_P = 0.05, WIN_MEAN_GAP = 3, WIN_SLOPE_GAP = 5; // пункты; наклон — пункты за сутки
const r1 = (x) => Math.round(x * 10) / 10;
const median = (a) => { const s = [...a].sort((x, y) => x - y), n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : null; };
const quant = (s, q) => s[Math.min(s.length - 1, Math.max(0, Math.round(q * (s.length - 1))))];

export function winsorMean(vals, p = WIN_P) {
  const s = [...vals].sort((a, b) => a - b), lo = quant(s, p), hi = quant(s, 1 - p);
  return vals.reduce((a, v) => a + Math.min(hi, Math.max(lo, v)), 0) / vals.length;
}
export function olsSlope(pts) { // pts [[x, y]]
  const n = pts.length, mx = pts.reduce((a, p) => a + p[0], 0) / n, my = pts.reduce((a, p) => a + p[1], 0) / n;
  let sxy = 0, sxx = 0; for (const [x, y] of pts) { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; }
  return sxx ? sxy / sxx : 0;
}
export function theilSen(pts) {
  const sl = []; for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) if (pts[j][0] !== pts[i][0]) sl.push((pts[j][1] - pts[i][1]) / (pts[j][0] - pts[i][0]));
  return median(sl) ?? 0;
}

// rows: ix_hist [{ ts, g, k, … }]; series: [[id, col]]
export function winsorReport(rows, series, now = Date.now()) {
  const from = now - WIN_HOURS * 3600e3, radars = {}, flagged = [];
  for (const [id, col] of series) {
    const v = (rows || []).filter((r) => r && typeof r[col] === "number" && +r.ts > from && +r.ts <= now);
    if (v.length < WIN_MIN) { radars[id] = { verdict: "collecting", readings: v.length }; continue; }
    const vals = v.map((r) => r[col]), mean = vals.reduce((a, x) => a + x, 0) / vals.length, wm = winsorMean(vals);
    const pts = v.map((r) => [(+r.ts - from) / 864e5, r[col]]), ols = olsSlope(pts), ts = theilSen(pts);
    const meanGap = mean - wm, slopeGap = ols - ts;
    const spike = Math.abs(meanGap) >= WIN_MEAN_GAP || Math.abs(slopeGap) >= WIN_SLOPE_GAP || (Math.abs(ols) >= WIN_SLOPE_GAP && Math.sign(ols) !== Math.sign(ts));
    radars[id] = { verdict: spike ? "spike_driven" : "steady", readings: v.length, mean: r1(mean), winsorized_mean: r1(wm), mean_gap: r1(meanGap),
      slope_per_day: r1(ols), theil_sen_slope_per_day: r1(ts), slope_gap: r1(slopeGap), max: Math.max(...vals), min: Math.min(...vals) };
    if (spike) flagged.push({ radar: id, mean_gap: r1(meanGap), slope_per_day: r1(ols), theil_sen_slope_per_day: r1(ts) });
  }
  const any = Object.values(radars).some((r) => r.verdict !== "collecting");
  return {
    sensor: "winsor", honour: WINSOR, generated_at: new Date(now).toISOString(), window_hours: WIN_HOURS,
    verdict: !any ? "collecting" : flagged.length ? "some_radars_spike_driven" : "all_steady",
    question: "Is the last day of a radar a real trend, or are one or two spikes moving its average and its trend line?",
    spike_driven: flagged, radars,
    rule: `Last ${WIN_HOURS} h of half-hour records (ix_hist). mean_gap = plain mean minus the 90% winsorized mean (values below the 5th and above the 95th percentile pulled in). slope = least-squares trend in points per day; theil_sen = median of the slopes between all pairs of records. spike_driven when |mean_gap| >= ${WIN_MEAN_GAP}, or |slope - theil_sen| >= ${WIN_SLOPE_GAP} points/day, or the two trends point in opposite directions.`,
    how_to_use: "spike_driven: a few records are doing the moving; quote the winsorized mean and the Theil-Sen trend, and do not call it a trend yet. steady: the plain mean and trend speak for the whole day.",
    limits: "Radar indices only; one day of records. A spike can be real news; this tells how much of the average rests on it, not whether it is true.",
    disclaimer: "Indicator, not advice.",
  };
}

// Датчик «Дагум» — в честь Эстель Би Дагум (1935–2026), автора метода X-11-ARIMA (сезонная корректировка рядов); мостик
// «убрать ритм» с Джорджем Тяо (1933–2026, анализ рядов и вмешательств): сначала убери обычный ритм суток и недели, потом спрашивай,
// двинулся ли ряд на самом деле. Здесь — простая аддитивная версия, без ARIMA: поправка на время суток и на день недели.
export const DAGUM = {
  name: "Estelle Bee Dagum", years: "1935–2026",
  idea: "Seasonal adjustment (X-11-ARIMA): before calling a rise news, remove the usual rhythm of the clock and the calendar from the series.",
  wiki: { en: "https://en.wikipedia.org/wiki/Estelle_Bee_Dagum", ru: "https://en.wikipedia.org/wiki/Estelle_Bee_Dagum" },
  note: "Named in her honour (with George C. Tiao, 1933-2026, time-series and intervention analysis). Orb Studio is not connected with them or their universities.",
};
export const DAGUM_SERIES = [["consensus", "c"], ["geo", "g"], ["crypto", "k"], ["budget", "b"], ["politics", "p"], ["economy", "e"], ["energy", "n"], ["justice", "j"], ["web", "w"]];
export const DAGUM_MIN_DAYS = 14, DAGUM_MIN_STEPS = 40, DAGUM_STRONG = 0.3, DAGUM_MILD = 0.1, DAGUM_Z = 2;
const STEP = 18e5, DAY = 864e5, SLOTS = 48;
const mean = (a) => a.reduce((s, x) => s + x, 0) / (a.length || 1);
const median = (a) => { const b = [...a].sort((x, y) => x - y), m = b.length >> 1; return b.length ? (b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2) : null; };
const r1 = (x) => (x == null || !Number.isFinite(x) ? null : Math.round(x * 10) / 10);
const r2 = (x) => (x == null || !Number.isFinite(x) ? null : Math.round(x * 100) / 100);
const slotOf = (ts) => Math.floor((((ts % DAY) + DAY) % DAY) / STEP), dowOf = (ts) => (Math.floor(ts / DAY) + 4) % 7; // 1.1.1970 — четверг

export function dagumSeries(rows, col, now = Date.now()) {
  const pts = (rows || []).filter((r) => r && Number.isFinite(+r.ts) && r[col] != null && Number.isFinite(+r[col])).map((r) => [+r.ts, +r[col]]).sort((a, b) => a[0] - b[0]);
  const byDay = new Map(); for (const [t, v] of pts) { const d = Math.floor(t / DAY); (byDay.get(d) || byDay.set(d, []).get(d)).push([t, v]); }
  const days = [...byDay.entries()].filter(([, a]) => a.length >= DAGUM_MIN_STEPS);
  if (days.length < DAGUM_MIN_DAYS) return { days_read: days.length, pattern: "collecting" };
  // ритм суток: среднее отклонение от среднего за те же сутки по каждой получасовой позиции; ритм недели: среднее суточных средних по дню недели
  const dayMean = new Map(days.map(([d, a]) => [d, mean(a.map((x) => x[1]))]));
  const slotSum = Array(SLOTS).fill(0), slotN = Array(SLOTS).fill(0);
  for (const [d, a] of days) for (const [t, v] of a) { const s = slotOf(t); slotSum[s] += v - dayMean.get(d); slotN[s]++; }
  const slotEff = slotSum.map((x, i) => (slotN[i] ? x / slotN[i] : 0)), grand = mean([...dayMean.values()]);
  const dowVals = Array.from({ length: 7 }, () => []); for (const [d, m] of dayMean) dowVals[dowOf(d * DAY)].push(m);
  const dowEff = dowVals.map((a) => (a.length >= 2 ? mean(a) - grand : 0));
  const eff = (t) => slotEff[slotOf(t)] + dowEff[dowOf(t)];
  const all = days.flatMap(([, a]) => a), vals = all.map((x) => x[1]), mv = mean(vals), varV = mean(vals.map((v) => (v - mv) ** 2));
  const fitted = all.map((x) => eff(x[0])), mf = mean(fitted), varF = mean(fitted.map((f) => (f - mf) ** 2));
  const share = varV > 0 ? Math.min(1, varF / varV) : null;
  const adj = all.map(([t, v]) => v - eff(t)), mAdj = median(adj), sdAdj = Math.sqrt(mean(adj.map((a) => (a - mean(adj)) ** 2)));
  const last = pts[pts.length - 1], fresh = last && now - last[0] <= 3 * 3600e3;
  const rawVs = last ? last[1] - median(vals) : null, adjVs = last ? last[1] - eff(last[0]) - mAdj : null, z = last && sdAdj > 0 ? adjVs / sdAdj : null;
  const peak = slotEff.indexOf(Math.max(...slotEff)), low = slotEff.indexOf(Math.min(...slotEff));
  const hh = (s) => String(Math.floor(s / 2)).padStart(2, "0") + ":" + (s % 2 ? "30" : "00");
  return {
    days_read: days.length, rhythm_share: r2(share), daily_swing_points: r1(Math.max(...slotEff) - Math.min(...slotEff)), weekday_swing_points: r1(Math.max(...dowEff) - Math.min(...dowEff)),
    usually_highest_utc: hh(peak), usually_lowest_utc: hh(low),
    now: fresh && last ? { level: last[1], raw_vs_usual: r1(rawVs), adjusted_vs_usual: r1(adjVs), z: r1(z), unusual_after_adjustment: z != null && Math.abs(z) >= DAGUM_Z, rhythm_explains_raw: Math.abs(rawVs) >= 5 && Math.abs(adjVs) < 0.5 * Math.abs(rawVs) } : null,
    pattern: share == null ? "collecting" : share >= DAGUM_STRONG ? "rhythm_dominates" : share >= DAGUM_MILD ? "mild_rhythm" : "no_rhythm",
  };
}
export function dagumReport(rows, now = Date.now(), since = null) {
  const series = DAGUM_SERIES.map(([id, col]) => ({ id, ...dagumSeries(rows, col, now) })), ready = series.filter((s) => s.pattern !== "collecting");
  const strong = ready.filter((s) => s.pattern === "rhythm_dominates");
  return {
    sensor: "dagum", verdict: !ready.length ? "collecting" : strong.length >= Math.ceil(ready.length / 2) ? "mostly_rhythm" : strong.length ? "some_rhythm" : "little_rhythm",
    index: series.find((s) => s.id === "consensus"), radars: series.filter((s) => s.id !== "consensus").sort((a, b) => (b.rhythm_share ?? -1) - (a.rhythm_share ?? -1)),
    question: "How much of a radar's movement is just the usual time of day and day of the week, and is it unusual once that is removed?",
    method: `Half-hour levels of the consensus index and the eight radars (last 30 days, UTC). Rhythm of the day = the average gap of each half-hour slot from the mean of the same day; rhythm of the week = the average daily level per weekday. rhythm_share = share of the variance explained by these two. Adjusted level = level minus both. now.z compares the adjusted level with its 30-day spread (unusual from ${DAGUM_Z}). A series needs ${DAGUM_MIN_DAYS} days with at least ${DAGUM_MIN_STEPS} readings each. rhythm_dominates from ${DAGUM_STRONG * 100} %.`,
    rule: "Before calling a rise or fall of a radar news, compare it with the usual level for this time of day and this weekday (adjusted_vs_usual), not with the average of the month. If rhythm_explains_raw is true, the move is the clock, not the world.",
    caveat: "A plain additive adjustment, not X-11-ARIMA: it assumes the rhythm is the same every week and uses UTC. About four weeks of history, so the weekday effect rests on four values each. A real event on the same weekday can leak into the rhythm.",
    bridge: "Crystal Library bridge 'remove the rhythm first': Dagum (seasonal adjustment) + Tiao (separate an event from the ongoing trend) + Shiskin (the seasonal-adjustment pioneer whose award Dagum won first).",
    thresholds: { min_days: DAGUM_MIN_DAYS, min_readings_per_day: DAGUM_MIN_STEPS, rhythm_dominates: DAGUM_STRONG, mild: DAGUM_MILD, unusual_z: DAGUM_Z, note: "Working assumptions." },
    history_since: since ? new Date(+since).toISOString() : null, honour: DAGUM,
    similar: "Seasonal adjustment is standard in official statistics (X-13ARIMA-SEATS, Census Bureau; Eurostat); this sensor applies a plain version to the half-hour levels of this site's radars, for agents.",
    generated_at: new Date(now).toISOString(),
  };
}

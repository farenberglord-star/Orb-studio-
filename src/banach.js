// Датчик «Банах» — в честь Стефана Банаха (1892–1945): принцип сжимающих отображений — если каждый шаг уменьшает расстояние, итерации сходятся.
// Мостик «Затухает ли толчок» (Банах + Дюзенберри + Хикс): после резкого сдвига радара следующие шаги становятся меньше и уровень оседает,
// или сдвиг остаётся, или возвращается назад? Считаем на получасовых уровнях радаров.
export const BANACH = {
  name: "Stefan Banach", years: "1892–1945",
  idea: "The contraction principle (1922): if every step shrinks the distance, repeating the step settles on one point.",
  wiki: { en: "https://en.wikipedia.org/wiki/Stefan_Banach", ru: "https://en.wikipedia.org/wiki/Stefan_Banach" },
  note: "Named in his honour (bridge with James Duesenberry and John Hicks). Orb Studio is not connected with them or their universities.",
};
export const BANACH_SERIES = [["consensus", "c"], ["geo", "g"], ["crypto", "k"], ["budget", "b"], ["politics", "p"], ["economy", "e"], ["energy", "n"], ["justice", "j"], ["web", "w"]];
export const BANACH_SHOCK = 10, BANACH_MIN_SHOCKS = 8, BANACH_FEED_WIDE = 4, BANACH_HORIZONS = [2, 8, 24]; // получасовых шагов: 1 ч, 4 ч, 12 ч
const STEP = 18e5, r2 = (x) => (x == null || !Number.isFinite(x) ? null : Math.round(x * 100) / 100);
const median = (a) => { const b = a.filter((x) => Number.isFinite(x)).sort((x, y) => x - y), m = b.length >> 1; return b.length ? (b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2) : null; };
const slots = (rows, col) => { const m = new Map(); for (const r of rows || []) if (r && r[col] != null && Number.isFinite(+r[col]) && Number.isFinite(+r.ts)) m.set(Math.round(+r.ts / STEP), +r[col]); return m; };
// шаг считается «по всей ленте», если сдвинулись сразу BANACH_FEED_WIDE и больше радаров (сбой источников, 25.11) — такой не берём
function feedWide(rows) {
  const cols = BANACH_SERIES.filter(([id]) => id !== "consensus").map(([, c]) => slots(rows, c)), hits = new Map();
  for (const m of cols) for (const [s, v] of m) if (m.has(s - 1) && Math.abs(v - m.get(s - 1)) >= BANACH_SHOCK) hits.set(s, (hits.get(s) || 0) + 1);
  return new Set([...hits].filter(([, n]) => n >= BANACH_FEED_WIDE).map(([s]) => s));
}
export function banachSeries(rows, col, skip = new Set()) {
  const m = slots(rows, col), shocks = []; let lastBig = -1e9;
  for (const s of [...m.keys()].sort((a, b) => a - b)) {
    const v = m.get(s); if (!m.has(s - 1)) continue;
    const d = v - m.get(s - 1); if (Math.abs(d) < BANACH_SHOCK) continue;
    const cluster = s - lastBig <= BANACH_HORIZONS[1]; lastBig = s; // шаг вслед за другим толчком в пределах 4 ч (в том числе откат) — не новый толчок
    if (skip.has(s) || cluster) continue;
    const rem = BANACH_HORIZONS.map((k) => (m.has(s + k) ? (m.get(s + k) - m.get(s - 1)) / d : null)), nxt = m.has(s + 1) ? Math.abs(m.get(s + 1) - v) / Math.abs(d) : null;
    shocks.push({ rem, nxt });
  }
  if (shocks.length < BANACH_MIN_SHOCKS) return { shocks: shocks.length, pattern: "collecting" };
  const med = (i) => median(shocks.map((x) => x.rem[i])), r4 = med(1), nxt = median(shocks.map((x) => x.nxt));
  return {
    shocks: shocks.length, median_next_step_ratio: r2(nxt), still_there_after_1h: r2(med(0)), still_there_after_4h: r2(r4), still_there_after_12h: r2(med(2)),
    pattern: r4 == null ? "collecting" : r4 >= 0.7 ? "stays" : r4 <= 0.3 ? "reverts" : "partly_given_back",
  };
}
export function banachReport(rows, now = Date.now(), since = null) {
  const skip = feedWide(rows), series = BANACH_SERIES.map(([id, col]) => ({ id, ...banachSeries(rows, col, skip) })), ready = series.filter((s) => s.pattern !== "collecting");
  const count = (p) => ready.filter((s) => s.pattern === p).map((s) => s.id);
  return {
    sensor: "banach", verdict: !ready.length ? "collecting" : count("reverts").length >= ready.length / 2 ? "shocks_revert" : count("stays").length >= ready.length / 2 ? "shocks_stay" : "mixed",
    radars: series, revert: count("reverts"), stay: count("stays"), partly: count("partly_given_back"), feed_wide_steps_skipped: skip.size,
    question: `After a radar moves ${BANACH_SHOCK} points or more in one half hour, does the new level stay, settle partly, or go back?`,
    method: `Half-hour levels of the consensus index and the eight radars, last 30 days. A shock = a step of ${BANACH_SHOCK} points or more that is not within 4 hours after another such step (so the step back is not counted as a new shock); steps where ${BANACH_FEED_WIDE} or more radars jump at once are skipped as feed-wide events. For each shock: still_there_after_Nh = (level N hours later − level before the shock) / size of the shock; 1 = fully stayed, 0 = fully given back, negative = overshoot the other way. Medians over all shocks of the series; median_next_step_ratio = size of the next half-hour step / size of the shock. At least ${BANACH_MIN_SHOCKS} shocks are needed. Pattern from the 4-hour value: stays from 0.7, reverts to 0.3.`,
    rule: "stays: a 10-point shift in this radar is usually the new level, quote it. partly_given_back: expect about half of it to remain after a few hours. reverts: a 10-point jump is mostly noise or a one-off headline; wait a few hours before treating it as news.",
    caveat: "Few shocks per radar in one month (some radars have only a handful). A single bad feed reading looks like a shock that reverts, and only the multi-radar filter removes the biggest of these. Not a forecast: what shocks did in the last 30 days.",
    bridge: "Crystal Library bridge 'does the shock die away': Banach (a contraction settles) + Duesenberry (fall versus rise — not yet) + Hicks (reaction-time gap — not yet).",
    thresholds: { shock_points: BANACH_SHOCK, min_shocks: BANACH_MIN_SHOCKS, feed_wide_radars: BANACH_FEED_WIDE, note: "Working assumptions." },
    history_since: since ? new Date(+since).toISOString() : null, honour: BANACH,
    similar: "Event-study and impulse-response ideas are standard in econometrics; this sensor applies a simple version to the site's own radar levels, for agents.",
    generated_at: new Date(now).toISOString(),
  };
}

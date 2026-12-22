// Датчик «Парфит» — в честь Дерека Парфита (1942–2017): в «Reasons and Persons» (1984) он описал «ошибки моральной математики»:
// много действий, каждое из которых по отдельности ничего заметного не меняет, вместе дают большой результат.
// Мостик библиотеки кристаллов «мелкие шаги, большая сумма»: Парфит + Хёрст (долгая память ряда) + Том (малые причины, большие следствия).
// Вопрос: какая часть суточного сдвига радара набралась мелкими получасовыми шагами, каждый из которых меньше порога «скачка»?
// «Скачок радара» ловит сдвиг ≥ 10 пунктов; но сдвиг тех же 10 пунктов можно набрать по 2–3 пункта за шаг, и «ярких» шагов не будет.
// Не путать с «Парето»: тот спрашивает, сколько движения дали 20 % самых крупных шагов; этот — чем набран суточный итог.
export const PARFIT = {
  name: "Derek Parfit", years: "1942–2017",
  idea: "In 'Reasons and Persons' (1984) he described the mistake of 'moral mathematics': many acts that each make no noticeable difference can together make a large one.",
  wiki: { en: "https://en.wikipedia.org/wiki/Derek_Parfit", ru: "https://en.wikipedia.org/wiki/Derek_Parfit" },
  note: "Named in his honour. Orb Studio is not connected with any institution bearing his name.",
};
export const PARFIT_SERIES = [["consensus", "c"], ["geo", "g"], ["crypto", "k"], ["budget", "b"], ["politics", "p"], ["economy", "e"], ["energy", "n"], ["justice", "j"], ["web", "w"]];
export const PARFIT_LIMITS = { jump: 10, min_steps_day: 40, min_moving_days: 5, mostly: 0.5, mixed: 0.25 }; // рабочие допущения: порог скачка — как в radar-jump.js
const STEP = 18e5, GAP = 1.6 * STEP, DAY = 864e5;
const r2 = (x) => (x == null ? null : Math.round(x * 100) / 100);

// одна серия: по каждым суткам UTC — итог и самый крупный шаг
export function parfitSeries(rows, col) {
  const pts = (rows || []).filter((r) => r && Number.isFinite(+r.ts) && r[col] != null && Number.isFinite(+r[col])).map((r) => [+r.ts, +r[col]]).sort((a, b) => a[0] - b[0]);
  const days = new Map();
  for (let i = 1; i < pts.length; i++) {
    if (pts[i][0] - pts[i - 1][0] > GAP) continue; // разрыв в данных: шаг не считаем
    const day = Math.floor(pts[i][0] / DAY), d = days.get(day) || { first: pts[i - 1][1], last: pts[i][1], steps: [] };
    d.last = pts[i][1]; d.steps.push(pts[i][1] - pts[i - 1][1]); days.set(day, d);
  }
  let readDays = 0, moving = 0, small = 0, netAll = 0, netFromSmall = 0, biggestNet = 0;
  for (const d of days.values()) {
    if (d.steps.length < PARFIT_LIMITS.min_steps_day) continue;
    readDays++;
    const net = d.last - d.first;
    if (Math.abs(net) < PARFIT_LIMITS.jump) continue;
    moving++; netAll += Math.abs(net); biggestNet = Math.max(biggestNet, Math.abs(net));
    const dir = Math.sign(net), big = d.steps.some((x) => Math.abs(x) >= PARFIT_LIMITS.jump);
    if (!big) small++;
    netFromSmall += Math.max(0, dir * d.steps.filter((x) => Math.abs(x) < PARFIT_LIMITS.jump).reduce((s, x) => s + x, 0));
  }
  const enough = moving >= PARFIT_LIMITS.min_moving_days, shareDays = moving ? small / moving : null, shareNet = netAll ? Math.min(1, netFromSmall / netAll) : null;
  return {
    days_read: readDays, moving_days: moving, small_step_days: small,
    small_step_days_share: r2(shareDays), net_from_small_steps_share: r2(shareNet), biggest_day_move: r2(biggestNet),
    pattern: !enough ? "collecting" : shareNet >= PARFIT_LIMITS.mostly ? "adds_up" : shareNet >= PARFIT_LIMITS.mixed ? "mixed" : "jumps",
  };
}
export function parfitReport(rows, now = Date.now(), since = null) {
  const series = PARFIT_SERIES.map(([id, col]) => ({ id, ...parfitSeries(rows, col) }));
  const ready = series.filter((s) => s.pattern !== "collecting"), adds = ready.filter((s) => s.pattern === "adds_up");
  return {
    sensor: "parfit", verdict: !ready.length ? "collecting" : adds.length >= Math.ceil(ready.length / 2) ? "mostly_adds_up" : adds.length ? "some_adds_up" : "mostly_jumps",
    index: series.find((s) => s.id === "consensus"), radars: series.filter((s) => s.id !== "consensus").sort((a, b) => (b.net_from_small_steps_share ?? -1) - (a.net_from_small_steps_share ?? -1)),
    question: "When a radar moved by 10 points or more over a day, was that made of small half-hour steps (each under 10), or of at least one big step?",
    method: `Half-hour levels of the consensus index and the eight radars (last 30 days). For each UTC day with at least ${PARFIT_LIMITS.min_steps_day} steps (gaps over ~48 minutes skipped): net move = last reading minus first. A day counts as a moving day if the net move is at least ${PARFIT_LIMITS.jump} points. A moving day is a small-step day if no single half-hour step reached ${PARFIT_LIMITS.jump} points. Also: the share of the total net move that the steps under ${PARFIT_LIMITS.jump} points contributed in the direction of the day. A radar needs ${PARFIT_LIMITS.min_moving_days} moving days to be judged.`,
    thresholds: { ...PARFIT_LIMITS, note: "Working assumptions; the jump threshold is the one of the radar-jump sensor." },
    rule: "When a radar moves mostly by small steps, 'no jump in the last half hour' does not mean 'nothing moved': compare the level with a day or a week ago, not only with the last reading.",
    caveat: "Radar levels are whole numbers and flicker when the set of headlines changes; a drift of 10 points in a day can also be a flicker that did not return. This is about this site's radars, not about markets or people.",
    bridge: "Crystal Library bridge 'small steps, large sum': Parfit (many harmless steps, a large total) + Hurst (long memory of a series) + Thom (small causes, large effects).",
    history_since: since ? new Date(+since).toISOString() : null,
    honour: PARFIT, similar: "Cumulative-drift and CUSUM style checks are standard in quality control; this sensor applies a plain version to the half-hour radar levels of this site.",
    generated_at: new Date(now).toISOString(),
  };
}

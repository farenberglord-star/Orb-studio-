// Датчик «Мишотт» — в честь Альбера Мишотта (1881–1965), «La perception de la causalité» (1946): если одно движение кончается,
// а другое сразу начинается, люди видят причину, хотя есть только последовательность; вместе с моделью ковариации Г. Келли (1967):
// причину называют, только если следствие меняется вместе с ней чаще, чем без неё. Мостик «Заголовок прямо перед скачком — ещё не причина».
// Данные: ix_hist (индекс радара раз в 30 минут) и radar_life (когда заголовок впервые появился на радаре).
export const MICHOTTE = {
  name: "Albert Michotte", years: "1881–1965",
  idea: "La perception de la causalité (1946): when one movement stops and another starts right after, people see a cause; timing alone makes the impression.",
  wiki: { en: "https://en.wikipedia.org/wiki/Albert_Michotte" },
  also: [{ name: "Harold H. Kelley", years: "1921–2003", wiki: "https://en.wikipedia.org/wiki/Harold_Kelley" }],
  note: "Named in his honour. Orb Studio is not connected with the families of Albert Michotte or Harold Kelley.",
};
export const MICH_JUMP = 10, MICH_WIN = 30 * 60e3, MICH_GAP = 45 * 60e3, MICH_MIN_JUMPS = 5, MICH_MIN_STEPS = 96;
const r2 = (x) => Math.round(x * 100) / 100;

// rows: ix_hist по возрастанию; life: [{ radar, first_ts }]; series: [[id, col]]
export function michotteReport(rows, life, series, now = Date.now()) {
  const byRadar = {};
  for (const l of life || []) if (l && l.radar) (byRadar[l.radar] ||= []).push(+l.first_ts);
  for (const k in byRadar) byRadar[k].sort((a, b) => a - b);
  const countIn = (arr, a, b) => { let n = 0; for (const t of arr || []) if (t > a && t <= b) n++; return n; };
  const radars = {}, all = { jumps: 0, jw: 0, jn: 0, steps: 0, sw: 0, sn: 0 };
  for (const [id, col] of series) {
    if (id === "consensus") continue;
    const v = (rows || []).filter((r) => r && typeof r[col] === "number" && +r.ts <= now), hs = byRadar[id] || [];
    let jumps = 0, jw = 0, jn = 0, steps = 0, sw = 0, sn = 0;
    for (let i = 1; i < v.length; i++) {
      const t = +v[i].ts; if (t - +v[i - 1].ts > MICH_GAP) continue;
      const n = countIn(hs, t - MICH_WIN, t), d = Math.abs(v[i][col] - v[i - 1][col]);
      if (d >= MICH_JUMP) { jumps++; jn += n; if (n) jw++; } else { steps++; sn += n; if (n) sw++; }
    }
    Object.assign(all, { jumps: all.jumps + jumps, jw: all.jw + jw, jn: all.jn + jn, steps: all.steps + steps, sw: all.sw + sw, sn: all.sn + sn });
    if (jumps < MICH_MIN_JUMPS || steps < MICH_MIN_STEPS) { radars[id] = { verdict: "collecting", jumps, steps }; continue; }
    const pj = jw / jumps, ps = sw / steps, mj = jn / jumps, ms = sn / steps, lift = ms ? mj / ms : null;
    radars[id] = { verdict: lift != null && lift >= 1.5 ? "headlines_cluster_before_jumps" : "headlines_as_usual_before_jumps", jumps, steps,
      share_jumps_with_headline: r2(pj), share_ordinary_with_headline: r2(ps), headlines_before_jump: r2(mj), headlines_before_ordinary: r2(ms), lift: lift == null ? null : r2(lift) };
  }
  const ok = all.jumps >= MICH_MIN_JUMPS && all.steps >= MICH_MIN_STEPS;
  const lift = ok && all.sn ? r2((all.jn / all.jumps) / (all.sn / all.steps)) : null;
  return {
    sensor: "michotte", honour: MICHOTTE, generated_at: new Date(now).toISOString(), window_days: 30,
    verdict: !ok ? "collecting" : lift != null && lift >= 1.5 ? "headlines_cluster_before_jumps" : "headlines_as_usual_before_jumps",
    question: "When a radar jumps, was there a new headline just before it more often than in ordinary half-hours, or does a headline always stand just before something?",
    all_radars: ok ? { jumps: all.jumps, ordinary_steps: all.steps, share_jumps_with_headline: r2(all.jw / all.jumps), share_ordinary_with_headline: r2(all.sw / all.steps), lift } : null,
    radars,
    rule: `30 days of half-hour records (ix_hist). A jump is a move of ${MICH_JUMP}+ points between two consecutive records. For every jump and every ordinary step we count the new headlines on that radar (radar_life first_ts) in the 30 minutes before. lift = headlines before jumps / headlines before ordinary steps. lift >= 1.5: new headlines do cluster before jumps; below: a headline just before a jump is what any half-hour looks like.`,
    how_to_use: "headlines_as_usual_before_jumps: do not name the headline just before a jump as its cause; there is one before most half-hours. headlines_cluster_before_jumps: a link is plausible, still check that the headline and the move share a topic (Kelley: the effect must follow the cause again and again).",
    limits: "Counts new headlines, not their weight or topic. A jump can also come from headlines leaving the radar. Association in time, never proof of cause.",
    disclaimer: "Indicator, not advice.",
  };
}

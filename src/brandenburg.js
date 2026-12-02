// Датчик «Бранденбург» — в честь Карлхайнца Бранденбурга (1954–) и Манфреда Шрёдера (1926–2009): маскировка слуха,
// на которой стоят MP3 и перцептивное кодирование речи: рядом с громким звуком тихие не слышны. Здесь громкий звук —
// скачок одного радара на 10+ пунктов, тихие — новые истории на остальных радарах в следующие 6 часов. Меньше обычного —
// громкая история заглушает соседние. Не говорит, какая история важнее.
export const BRANDENBURG = {
  name: "Karlheinz Brandenburg and Manfred R. Schroeder", years: "1954– · 1926–2009",
  idea: "Auditory masking (Schroeder, Atal and Hall 1979; MP3): sounds near a louder sound are not heard.",
  wiki: { en: "https://en.wikipedia.org/wiki/Karlheinz_Brandenburg" },
  also: [{ name: "Manfred R. Schroeder", years: "1926–2009", wiki: "https://en.wikipedia.org/wiki/Manfred_R._Schroeder" }],
  note: "Named in their honour. Orb Studio is not connected with Karlheinz Brandenburg, Fraunhofer or the Schroeder family.",
};
export const BR_JUMP = 10, BR_HOLD = 3, BR_WINDOW_H = 6, BR_MASKED = 0.7, BR_DAYS = 30;
const COLS = { geo: "g", crypto: "k", budget: "b", politics: "p", economy: "e", energy: "n", justice: "j", web: "w" };
const H = 3600e3, r2 = (x) => (x == null || !isFinite(x) ? null : Math.round(x * 100) / 100);
const median = (a) => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
// Скачки вверх: уровень на 10+ выше медианы 4 предыдущих показаний и держится ещё 3 показания (≈ 2 часа)
export function findJumps(ix) {
  const out = [];
  for (const [radar, col] of Object.entries(COLS)) {
    const s = (ix || []).filter((r) => r && r[col] != null).map((r) => ({ ts: +r.ts, v: +r[col] })).sort((a, b) => a.ts - b.ts);
    let last = -Infinity;
    for (let i = 4; i + BR_HOLD < s.length; i++) {
      const base = median(s.slice(i - 4, i).map((x) => x.v));
      if (s[i].v - base >= BR_JUMP && s.slice(i + 1, i + 1 + BR_HOLD).every((x) => x.v - base >= BR_JUMP) && s[i].ts - last > BR_WINDOW_H * H) { out.push({ radar, ts: s[i].ts, from: base, to: s[i].v }); last = s[i].ts; }
    }
  }
  return out.sort((a, b) => a.ts - b.ts);
}
// ix: строки ix_hist за 30 дней; stories: [{ radar, first_ts }] из radar_life за 30 дней
export function brandenburgReport(ix, stories, now = Date.now()) {
  const base = { sensor: "brandenburg", honour: BRANDENBURG, generated_at: new Date(now).toISOString() };
  const since = now - BR_DAYS * 864e5, st = (stories || []).filter((x) => x && COLS[x.radar] && +x.first_ts > since && +x.first_ts <= now);
  const by = new Map(Object.keys(COLS).map((r) => [r, st.filter((x) => x.radar === r).map((x) => +x.first_ts).sort((a, b) => a - b)]));
  const span = Math.max(1, (now - Math.max(since, Math.min(...st.map((x) => +x.first_ts), now))) / (BR_WINDOW_H * H));
  const usual = new Map([...by].map(([r, a]) => [r, a.length / span]));
  const jumps = findJumps(ix).filter((j) => j.ts > since && j.ts + BR_WINDOW_H * H <= now);
  if (!jumps.length || st.length < 200) return { ...base, verdict: "collecting", jumps: jumps.length, stories: st.length };
  const rows = jumps.map((j) => {
    const others = Object.keys(COLS).filter((r) => r !== j.radar && usual.get(r) >= 1).map((r) => ({ radar: r, ratio: by.get(r).filter((t) => t > j.ts && t <= j.ts + BR_WINDOW_H * H).length / usual.get(r) }));
    return { radar: j.radar, at: new Date(j.ts).toISOString(), from: j.from, to: j.to, others_ratio: r2(median(others.map((o) => o.ratio))), quietest: others.sort((a, b) => a.ratio - b.ratio).slice(0, 2).map((o) => ({ radar: o.radar, ratio: r2(o.ratio) })) };
  }).filter((x) => x.others_ratio != null);
  const med = median(rows.map((x) => x.others_ratio)), lastDay = rows.filter((x) => Date.parse(x.at) > now - 864e5 - BR_WINDOW_H * H);
  const masked = rows.filter((x) => x.others_ratio < BR_MASKED);
  return { ...base, question: "After one radar jumps, do the other radars carry fewer new stories than usual for the next 6 hours?",
    verdict: med == null ? "collecting" : med < BR_MASKED ? "loud_stories_mask_others" : lastDay.some((x) => x.others_ratio < BR_MASKED) ? "recent_jump_masked_others" : "no_masking_seen",
    jumps_30d: rows.length, median_others_ratio: r2(med), masked_jumps: masked.length, last_day: lastDay, recent_jumps: rows.slice(-8).reverse(),
    rule: `Jump = a radar level ${BR_JUMP}+ points above the median of its 4 previous half-hour readings, held for ${BR_HOLD} more readings (about 2 h); one jump per radar per ${BR_WINDOW_H} h. For each jump: new stories on every other radar in the next ${BR_WINDOW_H} h divided by that radar's usual ${BR_WINDOW_H}-h count over ${BR_DAYS} days; others_ratio = median over radars. Below ${BR_MASKED} = masked.`,
    how_to_use: "After a loud jump with a low others_ratio, say that other topics may be under-covered right now, and look at the quietest radars before calling them calm.",
    limits: "Counts new stories entering our radars' top headlines, not the world's news; a quiet night after a jump also lowers the ratio. Association in time, never cause.",
    disclaimer: "Indicator, not advice." };
}

// Датчик «Витерби» — в честь Эндрю Витерби (1935–): алгоритм Витерби (1967) находит самую вероятную цепочку скрытых
// состояний за шумными наблюдениями. Здесь наблюдения — режим паспорта крипторынка каждые 30 минут (calm/nervous/storm),
// скрытое — «настоящий» режим, который меняется редко. Переключения, которые путь убирает, — мигание. Не направление сделки.
export const VITERBI = {
  name: "Andrew Viterbi", years: "1935–", living: true,
  idea: "Viterbi algorithm (1967): the most likely sequence of hidden states behind noisy observations.",
  wiki: { en: "https://en.wikipedia.org/wiki/Andrew_Viterbi" },
  note: "Named in his honour. Orb Studio is not connected with Andrew Viterbi, USC or Qualcomm.",
};
export const VT_STATES = ["calm", "nervous", "storm"], VT_SWITCH = 0.05, VT_MISREAD = 0.15;
// obs: массив индексов состояний; возвращает самый вероятный путь
export function viterbiPath(obs, K = 3, pSwitch = VT_SWITCH, pMis = VT_MISREAD) {
  if (!obs.length) return [];
  const lt = (i, j) => Math.log(i === j ? 1 - pSwitch : pSwitch / (K - 1)), le = (s, o) => Math.log(s === o ? 1 - pMis : pMis / (K - 1));
  let v = Array.from({ length: K }, (_, s) => Math.log(1 / K) + le(s, obs[0])); const back = [];
  for (let t = 1; t < obs.length; t++) { const nv = [], bk = [];
    for (let s = 0; s < K; s++) { let best = -Infinity, arg = 0; for (let p = 0; p < K; p++) { const x = v[p] + lt(p, s); if (x > best) { best = x; arg = p; } } nv.push(best + le(s, obs[t])); bk.push(arg); }
    v = nv; back.push(bk); }
  let s = v.indexOf(Math.max(...v)); const path = [s]; for (let t = back.length - 1; t >= 0; t--) { s = back[t][s]; path.push(s); } return path.reverse();
}
const switches = (a) => a.reduce((n, x, i) => n + (i && x !== a[i - 1] ? 1 : 0), 0);
// rows: [{ ts, regime }] из crypto_passport за 7 дней
export function viterbiReport(rows, now = Date.now()) {
  const use = (rows || []).filter((r) => r && VT_STATES.includes(r.regime) && +r.ts <= now).sort((a, b) => a.ts - b.ts);
  const base = { sensor: "viterbi", honour: VITERBI, generated_at: new Date(now).toISOString() };
  if (use.length < 12) return { ...base, verdict: "collecting", readings: use.length };
  const obs = use.map((r) => VT_STATES.indexOf(r.regime)), path = viterbiPath(obs);
  const days = []; for (let d = 6; d >= 0; d--) { const a = now - (d + 1) * 864e5, b = now - d * 864e5, idx = use.map((r, i) => (r.ts > a && r.ts <= b ? i : -1)).filter((i) => i >= 0);
    if (idx.length > 1) { const raw = switches(idx.map((i) => obs[i])), sm = switches(idx.map((i) => path[i])); days.push({ day: new Date(b).toISOString().slice(0, 10), readings: idx.length, raw_switches: raw, path_switches: sm, flicker: Math.max(0, raw - sm) }); } }
  const last = days[days.length - 1] || { raw_switches: 0, path_switches: 0, flicker: 0 };
  const rawAll = switches(obs), smAll = switches(path), nowRaw = VT_STATES[obs[obs.length - 1]], nowPath = VT_STATES[path[path.length - 1]];
  return { ...base, question: "Is the crypto passport regime really changing, or only flickering between readings?",
    verdict: last.raw_switches >= 4 && last.flicker * 2 >= last.raw_switches ? "regime_flickers" : "regime_steady_or_real_changes",
    regime_now_reading: nowRaw, regime_now_most_likely: nowPath, last_change_is_flicker: nowRaw !== nowPath,
    week: { readings: use.length, raw_switches: rawAll, path_switches: smAll, flicker: Math.max(0, rawAll - smAll) }, days,
    rule: `States calm/nervous/storm every 30 min from the stored crypto passport. Viterbi path with switch probability ${VT_SWITCH} per half-hour and a ${VT_MISREAD} chance that one reading is off. flicker = raw switches the most likely path drops. regime_flickers when the last day has 4+ raw switches and at least half of them are flicker.`,
    how_to_use: "When the reading and the most likely regime differ, the last switch may be a flicker: say so before telling anyone the regime changed. The passport itself still decides the trade size.",
    limits: "The switch and misreading probabilities are working assumptions (review ~22.12 with the passport thresholds). Never a trade direction; not financial advice.",
    disclaimer: "Indicator, not financial advice." };
}

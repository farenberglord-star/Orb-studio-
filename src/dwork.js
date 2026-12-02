// Датчик «Дворк» — в честь Синтии Дворк (1958–): дифференциальная приватность (2006, с Макшерри, Ниссимом и Смитом):
// ответ должен мало меняться от того, есть ли в данных одна запись. Здесь «запись» — одно издание: убираем его заголовки
// и пересчитываем индекс радара той же формулой. Большой сдвиг — индекс держится на одном издании. Не говорит, кто прав.
export const DWORK = {
  name: "Cynthia Dwork", years: "1958–", living: true,
  idea: "Differential privacy (2006): an answer should change little whether any one record is in the data or not.",
  wiki: { en: "https://en.wikipedia.org/wiki/Cynthia_Dwork" },
  note: "Named in her honour. Orb Studio is not connected with Cynthia Dwork, Harvard or Microsoft Research.",
};
export const DW_RESTS = 10; // пунктов индекса 0–100 — тот же порог, что у «скачка радара»
const key = (s) => String(s || "").toLowerCase().replace(/^(www\.|the\s+)/, "").replace(/\.(com|de|ru|org|net|co\.uk)$/, "").replace(/[^a-zа-яё0-9]+/gi, "").slice(0, 24);
// Ядро формулы радара: среднее топ-5 весов (0.6) + вклад факторов (0.4)
export function levelCore(items, factors) {
  const n = Math.max(items.length, 1), fs = Object.entries(factors || {});
  const fac = fs.map(([name, f]) => Math.round(Math.min(100, 20 + (items.filter((i) => (i.hits || []).includes(name)).length / n) * f.w * 1.6)));
  const top = items.slice(0, 5).map((i) => i.weight), avgTop = top.length ? top.reduce((a, b) => a + b, 0) / top.length : 30;
  const avgFac = fac.length ? fac.reduce((a, b) => a + b, 0) / fac.length : 0;
  return Math.round(0.6 * avgTop + 0.4 * avgFac);
}
// scored: все заголовки радара по теме (отсортированы); pick: как радар выбирает 12; mix: рыночная примесь и обрезка 0–100
export function leaveOneOut(scored, factors, pick = (a) => a.slice(0, 12), mix = (l) => Math.max(0, Math.min(100, l))) {
  const base = mix(levelCore(pick(scored), factors));
  const inTop = new Set(pick(scored).map((i) => key(i.source)).filter(Boolean));
  const shifts = [...inTop].map((s) => { const rest = scored.filter((i) => key(i.source) !== s);
    return { outlet: s, shift: rest.length ? mix(levelCore(pick(rest), factors)) - base : null }; }).filter((x) => x.shift != null)
    .sort((a, b) => Math.abs(b.shift) - Math.abs(a.shift));
  return { base, outlets: inTop.size, max_abs_shift: shifts.length ? Math.abs(shifts[0].shift) : 0, top: shifts.slice(0, 3) };
}
// radars: из allRadars — у каждого поле dwork (считается при сборке радара)
export function dworkReport(radars, now = Date.now()) {
  const rows = (radars || []).filter((r) => r && r.dwork).map((r) => ({ radar: r.id, level: r.lvl, outlets_in_top12: r.dwork.outlets, max_abs_shift: r.dwork.max_abs_shift,
    rests_on: r.dwork.max_abs_shift >= DW_RESTS && r.dwork.top[0] ? r.dwork.top[0].outlet : null, biggest_shifts: r.dwork.top }));
  const base = { sensor: "dwork", honour: DWORK, generated_at: new Date(now).toISOString() };
  if (!rows.length) return { ...base, verdict: "collecting", note: "Leave-one-out data appears after the next radar rebuild (every 5 minutes)." };
  const rests = rows.filter((x) => x.rests_on);
  return { ...base, question: "Does a radar index rest on one outlet: how many points does it move when each outlet is left out in turn?",
    verdict: rests.length ? "some_radars_rest_on_one_outlet" : "no_radar_rests_on_one_outlet",
    radars_resting_on_one: rests.map((x) => ({ radar: x.radar, outlet: x.rests_on, shift: x.biggest_shifts[0].shift })), radars: rows,
    rule: `For each radar, the headlines of one outlet are removed and the 0-100 index is recomputed with the same formula (same 12-headline pick, top-5 weights, factor shares, market mix). An outlet whose removal moves the index by ${DW_RESTS}+ points carries the index.`,
    how_to_use: "When a radar rests on one outlet, say so before quoting its level, and look at that outlet's headlines: one loud source is not a broad mood.",
    limits: "Recomputed from the radar's current headline pool (72 h); outlets are matched by a normalised source name. Shows dependence, never whether the outlet is right.",
    disclaimer: "Indicator, not advice." };
}

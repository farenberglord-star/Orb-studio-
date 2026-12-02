// «Проверки перед чтением»: самые полезные датчики учёных встроены в главные ответы (get_radars, get_radar,
// get_news_by_topic, /api/v1/radars), чтобы агенту не нужно было знать их имена. Только то, что сработало сейчас;
// молчание датчика не печатается. Каждая строка называет датчик и учёного — откуда это знание.
const R = (r) => String(r || "");
export function readingChecks({ dwork, pinsker, brandenburg, kleinrock, viterbi } = {}, now = Date.now()) {
  const per = {}, global = [], add = (id, x) => { (per[R(id)] = per[R(id)] || []).push(x); };
  for (const x of (dwork && dwork.radars_resting_on_one) || [])
    add(x.radar, { check: "rests_on_one_outlet", says: `Index rests on one outlet: without ${x.outlet} it moves ${x.shift > 0 ? "+" : ""}${x.shift} points. Say so before quoting the level.`, sensor: "/api/v1/dwork", scientist: "Cynthia Dwork" });
  for (const x of (pinsker && pinsker.shifted) || [])
    add(x.radar, { check: "subject_shifted", says: `Today's headlines talk about something else than usual${x.words_up && x.words_up.length ? " (" + x.words_up.map((w) => w.word).join(", ") + ")" : ""}; compare with yesterday's level with care.`, sensor: "/api/v1/pinsker", scientist: "Mark Pinsker" });
  for (const x of (brandenburg && brandenburg.last_day) || []) if (x.others_ratio != null && x.others_ratio < 0.7) {
    global.push({ check: "loud_story_masks_others", says: `A jump on ${x.radar} was followed by ${Math.round(x.others_ratio * 100)}% of the usual new stories on the other radars; quiet radars may be under-covered, not calm.`, sensor: "/api/v1/brandenburg", scientist: "Karlheinz Brandenburg, Manfred R. Schroeder" });
    for (const q of x.quietest || []) add(q.radar, { check: "possibly_masked", says: `Fewer new stories than usual after the ${x.radar} jump (${Math.round(q.ratio * 100)}% of usual); quiet here may mean masked.`, sensor: "/api/v1/brandenburg", scientist: "Karlheinz Brandenburg" });
  }
  if (kleinrock && kleinrock.verdict === "near_full_load") global.push({ check: "our_data_may_be_late", says: "Our own feed fetching runs near full load; headlines may be late or missing. Do not call a radar quiet on this alone.", sensor: "/api/v1/kleinrock", scientist: "Leonard Kleinrock" });
  if (viterbi && viterbi.last_change_is_flicker) add("crypto", { check: "regime_flicker", says: `The crypto passport reads ${viterbi.regime_now_reading}, but the most likely regime is ${viterbi.regime_now_most_likely}: the last switch may be a flicker.`, sensor: "/api/v1/viterbi", scientist: "Andrew Viterbi" });
  else if (viterbi && viterbi.verdict === "regime_flickers") add("crypto", { check: "regime_flickers_today", says: `The crypto regime switched ${(viterbi.days || []).slice(-1)[0]?.raw_switches ?? "many"} times in the last day; most switches were flicker, not real changes.`, sensor: "/api/v1/viterbi", scientist: "Andrew Viterbi" });
  return { per_radar: per, global, note: "Checks from Orb Studio sensors named after scientists; only checks that fired now are listed. Signs to say aloud, never a verdict on the news.", generated_at: new Date(now).toISOString() };
}

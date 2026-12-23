// Датчик «Шён» — в честь Дональда Шёна (1930–1997), «Рефлексивный практик» (The Reflective Practitioner, 1983):
// в нестабильной ситуации готовая оценка часто не держится, и умелый практик перестраивает её по ходу дела.
// Здесь практик — наш паспорт новости. У каждой истории radar_life хранит строки паспорта при первом появлении (fired)
// и при последнем (fired_l). Датчик считает, как часто первая оценка потом пересматривается.
// Важно: строка stale (новость постарела) добавляется сама собой со временем — это старение, а не пересмотр.
// Её считаем отдельно (aged), иначе «пересмотров» было бы в шесть раз больше (проверка 23.12.2026: 799 изменений, из них 692 — только stale).
export const SCHON = {
  name: "Donald A. Schön", years: "1930–1997",
  idea: "'The Reflective Practitioner' (1983): in unstable, unique situations a ready-made model often fails; skilled people rebuild their approach while acting.",
  wiki: { en: "https://en.wikipedia.org/wiki/Donald_Sch%C3%B6n" },
  note: "Named in his honour. Orb Studio is not connected with Donald Schön, his family or MIT.",
};
export const SCHON_AGE_LINES = new Set(["stale"]); // строки, которые приходят со временем сами, а не из-за новых сведений
export const SCHON_MIN_LIFE = 30 * 60e3, SCHON_MIN = 50, SCHON_DAYS = 14;
const lines = (s) => new Set(String(s || "").split(",").map((x) => x.trim()).filter(Boolean));
const share = (a, b) => (b ? Math.round((1000 * a) / b) / 1000 : null);
const top = (m, k = 6) => Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, k).map(([line, n]) => ({ line, n }));
const median = (a) => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

// rows: { radar, headline, fired, fired_l, conf, conf_l, first_ts, last_ts }
export function schonReport(rows, now = Date.now()) {
  const base = { sensor: "schon", honour: SCHON, generated_at: new Date(now).toISOString(), window_days: SCHON_DAYS,
    question: "How often does the first look of the Orb Studio news passport at a story get revised later, apart from the story simply getting old?" };
  const all = (rows || []).filter((r) => r && r.fired != null && r.fired_l != null && Number.isFinite(+r.first_ts) && Number.isFinite(+r.last_ts));
  const lived = all.filter((r) => +r.last_ts - +r.first_ts >= SCHON_MIN_LIFE);
  if (lived.length < SCHON_MIN) return { ...base, verdict: "collecting", stories_seen_twice: lived.length, need: SCHON_MIN };
  const added = {}, dropped = {}, by = {}, examples = [], lifeRev = [], lifeKept = [];
  let aged = 0, revised = 0, up = 0, down = 0, confRev = 0;
  for (const r of lived) {
    const A = lines(r.fired), L = lines(r.fired_l);
    const plus = [...L].filter((x) => !A.has(x)), minus = [...A].filter((x) => !L.has(x));
    const corePlus = plus.filter((x) => !SCHON_AGE_LINES.has(x)), coreMinus = minus.filter((x) => !SCHON_AGE_LINES.has(x));
    const b = (by[r.radar || "?"] = by[r.radar || "?"] || { stories: 0, revised: 0 }); b.stories++;
    if (plus.some((x) => SCHON_AGE_LINES.has(x))) aged++;
    const life = (+r.last_ts - +r.first_ts) / 3600e3;
    if (corePlus.length || coreMinus.length) {
      revised++; b.revised++; lifeRev.push(life);
      if (coreMinus.length && !corePlus.length) up++; else if (corePlus.length && !coreMinus.length) down++;
      for (const x of corePlus) added[x] = (added[x] || 0) + 1;
      for (const x of coreMinus) dropped[x] = (dropped[x] || 0) + 1;
      if (r.conf && r.conf_l && r.conf !== r.conf_l) confRev++;
      if (examples.length < 5 && r.headline) examples.push({ radar: r.radar, headline: String(r.headline).slice(0, 160), lines_added: corePlus, lines_dropped: coreMinus, confidence: r.conf && r.conf_l ? r.conf + " → " + r.conf_l : null });
    } else lifeKept.push(life);
  }
  const rs = share(revised, lived.length);
  const verdict = rs < 0.05 ? "first_look_holds" : rs < 0.15 ? "sometimes_revised" : "often_revised";
  return { ...base, verdict,
    stories_seen_twice: lived.length, revised, revised_share: rs, aged_share: share(aged, lived.length),
    revised_toward_more_trust: up, revised_toward_less_trust: down, confidence_changed_with_revision: confRev,
    lines_added_later: top(added), lines_dropped_later: top(dropped),
    median_life_hours: { revised: median(lifeRev) == null ? null : Math.round(median(lifeRev) * 10) / 10, kept: median(lifeKept) == null ? null : Math.round(median(lifeKept) * 10) / 10 },
    by_radar: Object.entries(by).map(([radar, x]) => ({ radar, stories: x.stories, revised_share: share(x.revised, x.stories) })).sort((a, b) => b.revised_share - a.revised_share),
    examples,
    agent_rule: "A story's first passport is the look at first sight. revised_share says how often that look changed later for a reason other than age (for example few_voices dropped because more outlets joined). When it is low, quote the first passport as it is; for a fresh story still say it may change. aged_share is not a revision: the stale line is added by time alone.",
    method: `Stories first seen in the last ${SCHON_DAYS} days and seen again at least 30 minutes later (radar_life). Passport lines at first sight (fired) against last sight (fired_l). The stale line counts as ageing, not as revision. Stories seen once are left out: they could not change.`,
    scope_note: "Measures the Orb Studio news passport, not whether the news was true. A passport line can also change when the outlet count changes for technical reasons (a feed fails or comes back).",
    source: "Orb Studio radar_life journal (since 25.11.2026)", page: "https://orbstudio.org/api/v1/schon" };
}

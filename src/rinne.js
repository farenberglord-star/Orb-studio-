// Датчик «Ринне» — в честь Хорста Ринне (1939–2023): надёжность данных видна по тому, как часто и насколько их потом пересматривают.
// Вместе с Рамезом Эльмасри (хранить версии записи): мы сами храним первую и последнюю версию каждого числа и считаем правки.
// Первый источник — магнитуды землетрясений USGS (лента 2.5_day): служба нередко меняет магнитуду уже опубликованного толчка
// и иногда убирает его совсем. Это не оценка USGS и не прогноз: только то, что мы сами записали, и сколько раз оно менялось.
export const RINNE = {
  name: "Horst Rinne", years: "1939–2023",
  idea: "The reliability of a published figure shows in how often and how much it is revised later.",
  wiki: { en: "https://de.wikipedia.org/wiki/Horst_Rinne", ru: "https://de.wikipedia.org/wiki/Horst_Rinne" },
  note: "Named in his honour (with Ramez Elmasri, who wrote on keeping versions of a record). Orb Studio is not connected with them or their universities.",
};
export const USGS_2_5_DAY = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson";
export const RINNE_MIN = 30, RINNE_BIG = 0.3, RINNE_WINDOW_H = 20;
export function parseUsgsEvents(j) {
  const out = [];
  for (const f of (j && j.features) || []) {
    const p = (f && f.properties) || {};
    if (!f || !f.id || (p.type && p.type !== "earthquake") || typeof p.mag !== "number" || !p.time) continue;
    out.push({ id: String(f.id).slice(0, 40), mag: Math.round(p.mag * 100) / 100, time: +p.time });
  }
  return out;
}
// stored: Map id -> { first_mag, last_mag, n_rev, max_shift, ev_ts, removed }; возвращает { upserts, removed_ids }
export function mergeVersions(stored, events, now = Date.now()) {
  const upserts = [], seen = new Set();
  for (const e of events) {
    seen.add(e.id); const s = stored.get(e.id);
    if (!s) { upserts.push({ id: e.id, first_mag: e.mag, last_mag: e.mag, n_rev: 0, max_shift: 0, ev_ts: e.time, removed: 0, ts: now }); continue; }
    const d = Math.round(Math.abs(e.mag - s.last_mag) * 100) / 100;
    if (d > 0 || s.removed) upserts.push({ ...s, last_mag: e.mag, n_rev: s.n_rev + (d > 0 ? 1 : 0), max_shift: Math.max(s.max_shift, d), removed: 0, ts: now });
  }
  // толчок, который был в ленте, а теперь исчез, хотя ему меньше суток: USGS его убрал (лента держит 24 ч, берём запас)
  const removed_ids = [...stored.entries()].filter(([id, s]) => !seen.has(id) && !s.removed && s.ev_ts > now - RINNE_WINDOW_H * 3600e3).map(([id]) => id);
  return { upserts, removed_ids };
}
// rows: строки value_versions за последние 30 суток
// store: { v: { "id|время замера": { first, last, first_seen, last_seen, changes } } } — собирает rinneTick (воркер) с 25.11.2026
export function sensorNumbersBlock(store) {
  const v = store && store.v && typeof store.v === "object" ? Object.entries(store.v) : [], n = v.length, ch = v.filter(([, e]) => e && e.changes > 0);
  const firstSeen = v.map(([, e]) => e && e.first_seen).filter(Boolean).sort()[0] || null;
  return { readings_tracked: n, changed_after_first_read: ch.length, changed_pct: n ? Math.round((1000 * ch.length) / n) / 10 : null, since: firstSeen,
    verdict: n < RINNE_MIN ? "collecting" : ch.length / n >= 0.2 ? "often_revised" : ch.length / n >= 0.05 ? "sometimes_revised" : "rarely_revised",
    examples: ch.slice(0, 5).map(([k, e]) => ({ sensor_number: k.split("|")[0], measured_at: k.split("|")[1] || null, first: e.first, last: e.last, changes: e.changes })),
    note: "Numbers of Orb Studio's own sensors (/api/v1/sensors): the value of one reading (same sensor, same measurement time) compared on each later read." };
}
export function rinneReport(rows, since = null, now = Date.now(), store = null) {
  const rs = (rows || []).filter((r) => r && Number.isFinite(+r.first_mag));
  const n = rs.length, rev = rs.filter((r) => +r.n_rev > 0), big = rs.filter((r) => +r.max_shift >= RINNE_BIG), gone = rs.filter((r) => +r.removed === 1);
  const pct = (a) => (n ? Math.round((1000 * a) / n) / 10 : null);
  const shifts = rev.map((r) => +r.max_shift).sort((a, b) => a - b);
  return {
    sensor: "rinne", verdict: n < RINNE_MIN ? "collecting" : pct(rev.length) >= 20 ? "often_revised" : pct(rev.length) >= 5 ? "sometimes_revised" : "rarely_revised",
    source: { id: "usgs_quakes", name: "USGS earthquake feed (2.5+ magnitude, last 24 h, read every 30 minutes)", url: "https://earthquake.usgs.gov/earthquakes/feed/" },
    sensor_numbers: sensorNumbersBlock(store),
    events_tracked: n, revised: rev.length, revised_pct: pct(rev.length), revised_by_0_3_or_more: big.length, removed_after_publication: gone.length,
    largest_shift: shifts.length ? shifts[shifts.length - 1] : null, median_shift: shifts.length ? shifts[shifts.length >> 1] : null,
    question: "How often does a published number get changed later, and by how much? (here: the magnitude of earthquakes in the USGS feed)",
    method: `Every 30 minutes the feed is read; for each event id the first and the latest magnitude are stored. Revised = the magnitude differs from the one stored before. Removed = an event younger than ${RINNE_WINDOW_H} h that disappeared from the feed. A verdict needs ${RINNE_MIN} tracked events. Events are kept for 30 days.`,
    rule: "Treat a first release of a number as provisional: say that it may be revised, and when a source is known to revise often, quote the figure with the time you read it.",
    caveat: "Two sources: earthquake magnitudes (USGS) and the numbers of our own sensors. An event already revised before our first read looks unrevised; a revision between two reads is counted once. This is not a judgement of USGS.",
    bridge: "Crystal Library bridge 'how often numbers are revised': Rinne (reliability seen in revisions) + Elmasri (keep versions of a record) + Morgenstern + Damerau.",
    history_since: since ? new Date(+since).toISOString() : null, honour: RINNE,
    similar: "Revision studies exist for macro data (for example ALFRED vintages of the St. Louis Fed); this sensor keeps its own first and latest values of a live open feed, for agents.",
    generated_at: new Date(now).toISOString(),
  };
}

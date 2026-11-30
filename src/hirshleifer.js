// Датчик «Хиршлейфер» — в честь Джека Хиршлейфера (1925–2005), автора «The Private and Social Value of Information and the Reward
// to Inventive Activity» (American Economic Review, 1971): знать раньше других выгодно частно, обществу это ничего не добавляет,
// а на гонку уходят лишние ресурсы. Мостик «Гонка за скоростью» (Хотеллинг + Стиглер + Муэрс + Коуз + Хиршлейфер).
// Вопрос: насколько издания, писавшие об одном событии, выходили почти одновременно с первым? Считаем долю изданий, давших заголовок
// в первые 15 минут после первого, и минуты от первого до последнего. Не говорим, кто был прав и принесла ли скорость пользу.
import { commonStems, sameStory } from "./duo.js";
export const HIRSHLEIFER = {
  name: "Jack Hirshleifer", years: "1925–2005",
  idea: "Knowing earlier than others pays privately but adds nothing for society, and resources are spent on the race.",
  wiki: { en: "https://en.wikipedia.org/wiki/Jack_Hirshleifer", ru: "https://en.wikipedia.org/wiki/Jack_Hirshleifer" },
  note: "Named in his honour. Orb Studio is not connected with Hirshleifer's family or UCLA.",
};
export const RACE_MIN = 15, RACE_MIN_OUTLETS = 3, RACE_MIN_EVENTS = 5, RACE_WINDOW_H = 24, RACE_ROWS = 4000; // рабочие допущения, не пороги вердикта
const outletOf = (s) => String(s || "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/+$/, "");
const median = (a) => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length ? (s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2) : null; };
// События: заголовки одного события собираются тем же правилом, что и в студии на двоих (sameStory); у издания берётся его самый ранний заголовок.
export function groupEvents(rows) {
  const rs = (rows || []).filter((r) => r && r.headline && r.source && Number.isFinite(r.first_ts)).sort((a, b) => a.first_ts - b.first_ts).slice(0, RACE_ROWS);
  const common = commonStems(rs.map((r) => r.headline)), events = [];
  for (const r of rs) {
    const ev = events.find((e) => r.first_ts - e.t0 <= 48 * 3600e3 && sameStory(e.headline, r.headline, common));
    const o = outletOf(r.source);
    if (!ev) { events.push({ headline: r.headline, t0: r.first_ts, first_outlet: o, outlets: new Map([[o, r.first_ts]]) }); continue; }
    if (!ev.outlets.has(o)) ev.outlets.set(o, r.first_ts);
  }
  return events;
}
export function raceOf(ev) { // → { outlets, within, share, minutes_to_last }
  const ts = [...ev.outlets.values()], t0 = Math.min(...ts), n = ts.length, within = ts.filter((t) => t - t0 <= RACE_MIN * 60e3).length;
  return { outlets: n, within, share: Math.round((within / n) * 100) / 100, minutes_to_last: Math.round((Math.max(...ts) - t0) / 60e3) };
}
export function hirshleiferReport(rows, now = Date.now()) {
  const since = now - RACE_WINDOW_H * 3600e3;
  const evs = groupEvents((rows || []).filter((r) => r.first_ts > since - 48 * 3600e3)).filter((e) => e.outlets.size >= RACE_MIN_OUTLETS && e.t0 > since);
  const list = evs.map((e) => ({ headline: e.headline, first_outlet: e.first_outlet, first_at: new Date(e.t0).toISOString(), ...raceOf(e) })).sort((a, b) => b.outlets - a.outlets);
  const verdict = list.length < RACE_MIN_EVENTS ? "collecting" : "measured";
  return {
    sensor: "hirshleifer", honour: HIRSHLEIFER, generated_at: new Date(now).toISOString(), verdict,
    definition: { window_hours: RACE_WINDOW_H, race_minutes: RACE_MIN, min_outlets_per_event: RACE_MIN_OUTLETS, same_event: "the same headline-similarity rule as the studio duo (shared word stems); an outlet counts at its earliest headline" },
    events_measured: list.length,
    median_share_within_15_min: list.length ? median(list.map((x) => x.share)) : null,
    median_minutes_first_to_last: list.length ? median(list.map((x) => x.minutes_to_last)) : null,
    events: list.slice(0, 8),
    reading: "A share close to 1 means the outlets came almost together after the first headline; a low share means the story spread over hours. Hirshleifer's point is that being first pays the outlet, not the reader: look at what later headlines add, not how early they came.",
    limits: "Grouping by shared words can split one event or join two; an outlet's first stored headline is not always its first publication. A reason to look, never a verdict on who was right or whether being first helped.",
  };
}

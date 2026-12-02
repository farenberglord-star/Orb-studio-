// Датчик «Зохари» — в честь Михаэля Зохари (1898–1983), ботаника, который ввёл принцип антителехории: семена пустынного растения
// падают рядом с материнским, и новое растение встаёт там, где старое уже выжило. Мостик «История держится рядом с местом рождения»:
// событие, которое первым дало издание на одном языке, долго ли остаётся в изданиях этого языка, прежде чем его подхватит другой язык.
// Данные — radar_life (заголовок, издание, когда впервые на радаре). События собираются тем же правилом, что у «Хиршлейфера» (sameStory),
// переход на другой язык — тем же правилом, что у «Райса» (общие «кто и где» на трёх языках).
import { groupEvents } from "./hirshleifer.js";
import { langOf, sameStoryAcross, commonAnchors, anchorsOf } from "./reiss.js";
// мягче «Райса»: та же история на другом языке, если общие «кто и где» и хотя бы один из них редкий (не стоит в каждом двадцатом заголовке)
export function crossMatch(a, b, common) {
  if (sameStoryAcross(a, b, common)) return true;
  const A = anchorsOf(a, "entity"), B = anchorsOf(b, "entity"), shared = [...A].filter((x) => B.has(x));
  return shared.length >= 2 && shared.some((x) => !common.has(x));
}
export const ZOHARY = {
  name: "Michael Zohary", years: "1898–1983",
  idea: "Antitelechory: seeds of desert plants fall near the parent plant, so a new plant grows where the old one already survived.",
  wiki: { en: "https://en.wikipedia.org/wiki/Michael_Zohary" },
  note: "Named in his honour. Orb Studio is not connected with Michael Zohary's family or the Hebrew University of Jerusalem.",
};
export const ZOH_HOURS = 6, ZOH_MIN_OUTLETS = 2, ZOH_MIN_EVENTS = 10, ZOH_WINDOW_H = 48;
const r2 = (x) => Math.round(x * 100) / 100;
const median = (a) => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length ? (s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2) : null; };

// rows: [{ source, headline, first_ts }]
export function zoharyReport(rows, now = Date.now()) {
  const all = (rows || []).filter((r) => r && r.headline && r.source && Number.isFinite(+r.first_ts)).map((r) => ({ ...r, first_ts: +r.first_ts, lang: langOf(r.headline) }));
  const since = now - ZOH_WINDOW_H * 3600e3, until = now - ZOH_HOURS * 3600e3; // событию нужно дать 6 часов, чтобы судить
  const common = commonAnchors(all.map((r) => r.headline));
  const events = groupEvents(all).filter((e) => e.outlets.size >= ZOH_MIN_OUTLETS && e.t0 > since && e.t0 <= until);
  const out = [], byLang = {};
  for (const e of events) {
    const home = langOf(e.headline);
    const other = all.filter((r) => r.lang !== home && r.first_ts >= e.t0 - 30 * 60e3 && r.first_ts <= e.t0 + ZOH_HOURS * 3600e3 && crossMatch(e.headline, r.headline, common));
    const crossed = other.length > 0, hours = crossed ? Math.max(0, (Math.min(...other.map((r) => r.first_ts)) - e.t0) / 3600e3) : null;
    out.push({ headline: e.headline, home_language: home, first_outlet: e.first_outlet, first_at: new Date(e.t0).toISOString(), outlets_home: e.outlets.size,
      crossed_within_6h: crossed, hours_to_other_language: hours === null ? null : r2(hours), other_languages: [...new Set(other.map((r) => r.lang))] });
    const b = (byLang[home] ||= { events: 0, stayed: 0 }); b.events++; if (!crossed) b.stayed++;
  }
  const n = out.length, stayed = out.filter((x) => !x.crossed_within_6h).length;
  for (const k in byLang) byLang[k].share_stayed_home = r2(byLang[k].stayed / byLang[k].events);
  return {
    sensor: "zohary", honour: ZOHARY, generated_at: new Date(now).toISOString(),
    verdict: n < ZOH_MIN_EVENTS ? "collecting" : "measured",
    question: "Does a news event stay in the language where it first appeared, or is it picked up in other languages within 6 hours?",
    events_measured: n, share_stayed_home_6h: n ? r2(stayed / n) : null,
    median_hours_to_other_language: median(out.filter((x) => x.crossed_within_6h).map((x) => x.hours_to_other_language)),
    by_home_language: byLang,
    stayed_home: out.filter((x) => !x.crossed_within_6h).sort((a, b) => b.outlets_home - a.outlets_home).slice(0, 6),
    crossed: out.filter((x) => x.crossed_within_6h).sort((a, b) => b.outlets_home - a.outlets_home).slice(0, 6),
    rule: `Events of the last ${ZOH_WINDOW_H} h with ${ZOH_MIN_OUTLETS}+ outlets in one language (same headline-similarity rule as Hirshleifer), judged after ${ZOH_HOURS} h. An event crossed if a headline in another of our three languages (en, de, ru) shares who and where with it within ${ZOH_HOURS} h.`,
    how_to_use: "An event that stayed home is told by one language community only: before calling it widely reported, say it was reported in one language. A crossed event has at least one other language version to compare (Reiss).",
    limits: "Only three languages; matching across languages uses a fixed list of people, places and bodies, so stories about unlisted places look as if they stayed home. Says nothing about whether the story is true.",
    disclaimer: "Indicator, not advice.",
  };
}

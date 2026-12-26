// Новые законы Германии: Bundesgesetzblatt Teil I (recht.bund.de, официальная RSS-лента, без ключа; ~500 последних публикаций).
// Находка n8n-эстафеты 26.12.2026 (задача #31), «да» владельца. Отвечает на вопрос «закон из новости уже опубликован или о нём только говорят?».
// Только метаданные и ссылка. Публикация — не вступление в силу: даты вступления в ленте нет. Нет в ленте — не значит «нет закона».
export const BGBL_FEED = "https://www.recht.bund.de/rss/feeds/rss_bgbl-1.xml?nn=211452";
export const ATTRIBUTION = "Bundesgesetzblatt Teil I, Verkündungsplattform des Bundes (Bundesministerium der Justiz, www.recht.bund.de), RSS. Metadata and links only.";
const DAY = 864e5;
const ent = (s) => String(s).replace(/&(#x?[0-9a-f]+|amp|lt|gt|quot|apos);/gi, (m, e) => {
  const l = e.toLowerCase(), named = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" }[l];
  if (named) return named;
  const n = l[1] === "x" ? parseInt(l.slice(2), 16) : parseInt(l.slice(1), 10);
  return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : m;
});
const tag = (b, t) => { const m = b.match(new RegExp(`<${t}(?:\\s[^>]*)?>([\\s\\S]*?)</${t}>`, "i")); return m ? ent(m[1].replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, "$1")).replace(/\s+/g, " ").trim() : ""; };
const KIND = { Gesetz: "law", Verordnung: "ordinance" };
export function parseBgbl(xml) {
  const out = [], seen = new Set();
  for (const b of String(xml || "").match(/<item[\s>][\s\S]*?<\/item>/gi) || []) {
    const title = tag(b, "title"), url = tag(b, "link"), date = tag(b, "pubDate");
    if (!title || !/^https:\/\/www\.recht\.bund\.de\//.test(url) || !/^\d{4}-\d{2}-\d{2}$/.test(date) || seen.has(url)) continue;
    seen.add(url);
    out.push({ date, kind: KIND[tag(b, "meta:typ")] || "other", title: title.slice(0, 400), short: tag(b, "meta:shortTitle") || tag(b, "meta:amtliche-abkuerzung") || null,
      ministry: tag(b, "meta:initiant") || null, area: tag(b, "meta:sachgebiet") || null, number: tag(b, "meta:fundstelle").replace(/ vom .*$/, "") || null,
      correction: tag(b, "meta:hinweis").split(", https")[0] || null, url });
  }
  // свежие сверху; в один день — больший номер выше
  const nr = (x) => +((x.number || "").match(/Nr\. (\d+)/) || [])[1] || 0;
  return out.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : nr(b) - nr(a)));
}
export function summarize(all, now = Date.now()) {
  if (!all || !all.length) return { ok: false, reason: "no items in the gazette feed" };
  const since = new Date(now - 30 * DAY).toISOString().slice(0, 10), m = all.filter((x) => x.date >= since), n = (k) => m.filter((x) => x.kind === k).length;
  const by = {}; for (const x of m) if (x.kind === "law" && x.ministry) by[x.ministry] = (by[x.ministry] || 0) + 1;
  return { ok: true, newest: all[0].date, feed_from: all[all.length - 1].date, items_in_feed: all.length,
    laws_30d: n("law"), ordinances_30d: n("ordinance"), other_30d: n("other"),
    laws_by_ministry_30d: Object.fromEntries(Object.entries(by).sort((a, b) => b[1] - a[1])),
    latest_laws: all.filter((x) => x.kind === "law").slice(0, 12), latest_ordinances: all.filter((x) => x.kind === "ordinance").slice(0, 8) };
}
// ä = ae = a: люди и агенты пишут и так, и так
const fold = (s) => String(s || "").toLowerCase().replace(/ä|ae/g, "a").replace(/ö|oe/g, "o").replace(/ü|ue/g, "u").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, " ").trim();
export function searchLaws(all, q) {
  const query = String(q || "").replace(/\s+/g, " ").trim().slice(0, 120), words = fold(query).split(" ").filter((w) => w.length > 2).slice(0, 8);
  if (!words.length) return { query, result: "query_too_short", note: "Give a German word from the title, for example Wohngeld or Tierschutz." };
  const hits = all.filter((x) => { const h = fold([x.title, x.short, x.area].join(" ")); return words.every((w) => h.includes(w)); });
  const from = all.length ? all[all.length - 1].date : null;
  return hits.length
    ? { query, result: "published", count: hits.length, laws: hits.filter((x) => x.kind === "law").length, matches: hits.slice(0, 10), note: "Published in the Federal Law Gazette. Check that the title is the law you mean, and open the link for the date it enters into force: the feed does not carry it." }
    : { query, result: "not_in_feed", count: 0, laws: 0, matches: [], searched_from: from, note: `No publication since ${from} matches these words. It may still be in parliament, be older, or carry another title. This is not proof that the law does not exist.` };
}

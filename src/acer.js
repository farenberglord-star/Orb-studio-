// Новости ACER — агентства ЕС по сотрудничеству регуляторов энергетики (официальная RSS-лента, без ключа, 10 последних записей).
// Находка n8n-эстафеты 28.12.2026 (задача #37), «да» владельца. Отвечает на вопрос «правило уже утверждено, идёт консультация, это штраф или только отчёт?».
// Лента кривая: в title лежит тег <a>, в link — закодированный тег, pubDate вида «Tue, 12/22/2026 - 13:53». Адрес берём из href, время — из <time datetime>.
export const ACER_FEED = "https://www.acer.europa.eu/rss.xml";
export const ATTRIBUTION = "European Union Agency for the Cooperation of Energy Regulators (ACER), www.acer.europa.eu, RSS. Titles, dates and links only.";
const DAY = 864e5;
const ent = (s) => String(s).replace(/&(#x?[0-9a-f]+|amp|lt|gt|quot|apos|nbsp);/gi, (m, e) => {
  const l = e.toLowerCase(), named = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " }[l];
  if (named) return named;
  const n = l[1] === "x" ? parseInt(l.slice(2), 16) : parseInt(l.slice(1), 10);
  return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : m;
});
const raw = (b, t) => { const m = b.match(new RegExp(`<${t}(?:\\s[^>]*)?>([\\s\\S]*?)</${t}>`, "i")); return m ? m[1].replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, "$1") : ""; };
const text = (s) => ent(ent(s).replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
// Вид записи — наше правило по словам заголовка и анонса, не разметка ACER. Порядок важен: сначала то, что легче спутать с «решено».
export function kindOf(title, desc = "") {
  const t = title.toLowerCase(), d = desc.toLowerCase();
  if (/\bfin(es|ed)\b|\bbreach|penalt|sanction/.test(t)) return "enforcement";
  if (/\bconsult|feedback|call for (evidence|input)|public hearing/.test(t)) return "consultation";
  if (/guidance|guidelines|q&a/.test(t)) return "guidance";
  if (/\bacer (has )?(approve|amend|decide|adopt)(s|d|ed)?\b/.test(t) || /\bacer (has )?(approved|adopted|decided)\b/.test(d)) return "decision";
  if (/report|monitoring|opinion/.test(t + " " + d)) return "report";
  return "other";
}
export function parseAcer(xml) {
  const out = [], seen = new Set();
  for (const b of String(xml || "").match(/<item[\s>][\s\S]*?<\/item>/gi) || []) {
    const rt = ent(raw(b, "title")), title = text(rt);
    let href = (rt.match(/href\s*=\s*["']([^"']+)["']/i) || [])[1] || raw(b, "link").trim();
    if (/%3Ca|<a/i.test(href)) { try { href = decodeURIComponent(href); } catch { /* остаётся как есть */ } href = (href.match(/href=["']([^"']+)["']/i) || [])[1] || ""; }
    let url; try { url = new URL(href, "https://www.acer.europa.eu/"); } catch { continue; }
    if (!title || !href || url.protocol !== "https:" || url.hostname !== "www.acer.europa.eu" || seen.has(url.pathname)) continue;
    const iso = (b.match(/datetime\s*=\s*["']([^"']+)["']/i) || [])[1], us = raw(b, "pubDate").match(/(\d{2})\/(\d{2})\/(\d{4})/);
    const t = iso ? Date.parse(iso) : us ? Date.parse(`${us[3]}-${us[1]}-${us[2]}T00:00:00Z`) : Date.parse(raw(b, "pubDate"));
    if (!Number.isFinite(t)) continue;
    seen.add(url.pathname);
    out.push({ date: new Date(t).toISOString(), kind: kindOf(title, text(raw(b, "description"))), title: title.slice(0, 300), url: url.href });
  }
  return out.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}
export function summarize(all, now = Date.now()) {
  if (!all || !all.length) return { ok: false, reason: "no items in the ACER feed" };
  const by = {}; for (const x of all) by[x.kind] = (by[x.kind] || 0) + 1;
  const last = (k) => all.find((x) => x.kind === k) || null;
  return { ok: true, newest: all[0].date, feed_from: all[all.length - 1].date, items_in_feed: all.length,
    items_7d: all.filter((x) => Date.parse(x.date) >= now - 7 * DAY).length, by_kind_in_feed: by,
    latest_decision: last("decision"), latest_consultation: last("consultation"), latest_enforcement: last("enforcement"), items: all };
}
const words = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter((w) => w.length > 2);
export function searchAcer(all, q) {
  const query = String(q || "").replace(/\s+/g, " ").trim().slice(0, 120), w = words(query).slice(0, 8);
  if (!w.length) return { query, result: "query_too_short", note: "Give an English word from the subject, for example intraday, REMIT or tariff." };
  const hits = all.filter((x) => { const h = words(x.title).join(" "); return w.every((k) => h.includes(k)); }), from = all.length ? all[all.length - 1].date : null;
  return hits.length
    ? { query, result: "found", count: hits.length, matches: hits, note: "Check that the title is the matter you mean. kind is Orb Studio's reading of the wording: decision, consultation, enforcement, guidance, report or other." }
    : { query, result: "not_in_feed", count: 0, matches: [], searched_from: from, note: `The feed holds only the last ${all.length} items, back to ${from ? from.slice(0, 10) : "unknown"}. This is not proof that ACER did not act on it.` };
}

// Совет ЕС: пресс-релизы и заявления (официальная RSS-лента, без ключа, около 20 последних записей). Находка n8n (#34), задача #38.
// Теги — наше правило по заголовку, анонсу и рубрикам Совета. Анонс читаем только для тега и не храним: наружу заголовок, дата, ссылка, теги.
export const COUNCIL_FEED = "https://www.consilium.europa.eu/en/rss/pressreleases.ashx";
export const COUNCIL_ATTR = "Council of the EU and European Council, press releases RSS, www.consilium.europa.eu. Titles, dates and links only.";
const DAY = 864e5;
const ent = (s) => String(s).replace(/&(#x?[0-9a-f]+|amp|lt|gt|quot|apos|nbsp);/gi, (m, e) => {
  const l = e.toLowerCase(), named = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " }[l]; if (named) return named;
  const n = l[1] === "x" ? parseInt(l.slice(2), 16) : parseInt(l.slice(1), 10); return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : m;
});
const raw = (b, t) => { const m = b.match(new RegExp(`<${t}(?:\\s[^>]*)?>([\\s\\S]*?)</${t}>`, "i")); return m ? m[1].replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, "$1") : ""; };
const text = (s) => ent(ent(s).replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
const CRYPTO = /\b(crypto\w*|mica|markets in crypto-assets|amla|anti-money[- ]laundering|stablecoins?|digital euro|bitcoin|blockchain|e-money tokens?)\b/i;
const SANCTIONS = /\b(sanctions?|sanctioned|restrictive measures?|asset freeze)\b/i;
const ENERGY = /\b(energy|electricity|gas|lng|oil|nuclear|hydrogen|renewables?)\b/i;
export function tagsOf(title, desc = "", cats = []) {
  const all = `${title} ${desc} ${cats.join(" ")}`, out = [];
  if (CRYPTO.test(all)) out.push("crypto");
  if (SANCTIONS.test(`${title} ${cats.join(" ")}`) || SANCTIONS.test(desc)) out.push("sanctions");
  // рубрика Energy стоит и у переговоров о вступлении: энергетика — только если слово есть в заголовке или анонсе
  if (ENERGY.test(`${title} ${desc}`)) out.push("energy");
  return out.length ? out : ["other"];
}
export function parseCouncil(xml) {
  const out = [], seen = new Set();
  for (const b of String(xml || "").match(/<item[\s>][\s\S]*?<\/item>/gi) || []) {
    const title = text(raw(b, "title")); let url; try { url = new URL(text(raw(b, "link"))); } catch { continue; }
    if (!title || url.protocol !== "https:" || url.hostname !== "www.consilium.europa.eu" || seen.has(url.pathname)) continue;
    const t = Date.parse(raw(b, "a10:updated").trim() || raw(b, "pubDate").trim()); if (!Number.isFinite(t)) continue;
    const cats = [...b.matchAll(/<category(?:\s[^>]*)?>([\s\S]*?)<\/category>/gi)].map((m) => text(m[1]));
    seen.add(url.pathname);
    out.push({ date: new Date(t).toISOString(), tags: tagsOf(title, text(raw(b, "description")), cats), title: title.slice(0, 300), url: url.origin + url.pathname });
  }
  return out.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}
export function councilSummary(all, now = Date.now()) {
  if (!all || !all.length) return { ok: false, reason: "no items in the Council feed" };
  const by = { crypto: 0, sanctions: 0, energy: 0, other: 0 }; for (const x of all) for (const t of x.tags) by[t]++;
  return { ok: true, newest: all[0].date, feed_from: all[all.length - 1].date, items_in_feed: all.length, items_7d: all.filter((x) => Date.parse(x.date) >= now - 7 * DAY).length,
    by_tag_in_feed: by, latest_crypto: all.find((x) => x.tags.includes("crypto")) || null, latest_sanctions: all.find((x) => x.tags.includes("sanctions")) || null, items: all };
}
const words = (s) => String(s || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim().split(" ").filter((w) => w.length > 2);
export function searchCouncil(all, q) {
  const query = String(q || "").replace(/\s+/g, " ").trim().slice(0, 120), w = words(query).slice(0, 8);
  if (!w.length) return { query, result: "query_too_short", note: "Give an English word from the title, or a tag: crypto, sanctions, energy, other." };
  const hits = all.filter((x) => { const h = words(x.title); return w.every((k) => x.tags.includes(k) || h.some((y) => y.startsWith(k))); }), from = all.length ? all[all.length - 1].date : null;
  return hits.length ? { query, result: "found", count: hits.length, matches: hits, note: "tags are Orb Studio's reading of the wording, not labels by the Council." }
    : { query, result: "not_in_feed", count: 0, matches: [], searched_from: from, note: `The feed holds only the last ${all.length} items. This is not proof that the Council said nothing.` };
}
// Справка для паспорта крипторынка: только теги crypto и sanctions, за 7 дней. На режим не влияет.
export function councilForPassport(d, now = Date.now()) {
  if (!d || !d.items) return { status: "unavailable" };
  const it = d.items.filter((x) => (x.tags.includes("crypto") || x.tags.includes("sanctions")) && Date.parse(x.date) >= now - 7 * DAY);
  return { status: d.status || "ok", crypto_7d: it.filter((x) => x.tags.includes("crypto")).length, sanctions_7d: it.filter((x) => x.tags.includes("sanctions")).length, latest: it.slice(0, 3) };
}

// METR — независимые оценки ИИ-агентов (metr.org, RSS, без ключа). Находка n8n-эстафеты 28.12.2026 (задача #36), «да» владельца.
// Отвечает на вопрос «об этой модели или компании есть независимая публикация METR или только слова разработчика?».
// Лента тяжёлая (≈3,4 МБ: полный текст статей) и без pubDate: дату берём из адреса /blog/ГГГГ-ММ-ДД-…, нет её там — null, не выдумываем.
// Текст статей не храним и не отдаём: только заголовок, дата, ссылка и список названных моделей и компаний.
export const METR_FEED = "https://metr.org/feed.xml";
export const ATTRIBUTION = "METR (metr.org), RSS. Titles, dates, links and a list of names found in the text; the texts themselves stay at METR.";
const DAY = 864e5, MAX = 12e6;
const ent = (s) => String(s).replace(/&(#x?[0-9a-f]+|amp|lt|gt|quot|apos);/gi, (m, e) => {
  const l = e.toLowerCase(), named = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" }[l];
  if (named) return named;
  const n = l[1] === "x" ? parseInt(l.slice(2), 16) : parseInt(l.slice(1), 10);
  return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : m;
});
const between = (s, a, b) => { const i = s.indexOf(a); if (i < 0) return ""; const j = s.indexOf(b, i + a.length); return j < 0 ? "" : s.slice(i + a.length, j); };
const clean = (s) => ent(s.replace(/^\s*<!\[CDATA\[/, "").replace(/\]\]>\s*$/, "").replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
const NAMES = [["Anthropic", /\bAnthropic\b/g], ["Claude", /\bClaude\b/g], ["OpenAI", /\bOpenAI\b/g], ["GPT", /\bGPT-?\d/g], ["Google DeepMind", /\bDeepMind\b/g], ["Gemini", /\bGemini\b/g],
  ["xAI", /\bxAI\b/g], ["Grok", /\bGrok\b/g], ["Meta", /\bMeta AI\b|\bLlama\b/g], ["DeepSeek", /\bDeepSeek\b/g], ["Qwen", /\bQwen/g], ["Kimi", /\bKimi\b/g], ["Mistral", /\bMistral\b/g]];
const validDay = (s) => { const t = Date.parse(s + "T00:00:00Z"); return Number.isFinite(t) && new Date(t).toISOString().slice(0, 10) === s ? s : null; };
export function parseMetr(xml) {
  const s = String(xml || "").slice(0, MAX), out = [], seen = new Set();
  // Идём по indexOf, а не одним регулярным выражением: статьи по сотне килобайт. Конец записи ищем после конца CDATA — внутри текста может стоять «</item>».
  for (let i = s.indexOf("<item>"); i >= 0;) {
    const c = s.indexOf("<content:encoded>", i), e0 = s.indexOf("</item>", i);
    if (e0 < 0) break;
    const cdEnd = c >= 0 && c < e0 ? s.indexOf("]]></content:encoded>", c) : -1, end = cdEnd >= 0 ? s.indexOf("</item>", cdEnd) : e0;
    if (end < 0) break;
    const head = cdEnd >= 0 ? s.slice(i, c) + s.slice(cdEnd, end) : s.slice(i, end), body = cdEnd >= 0 ? s.slice(c, cdEnd) : "";
    i = s.indexOf("<item>", end);
    const title = clean(between(head, "<title>", "</title>")), url = clean(between(head, "<link>", "</link>"));
    if (!title || !/^https:\/\/([a-z0-9-]+\.)?metr\.org\//.test(url) || seen.has(url)) continue;
    seen.add(url);
    const p = Date.parse(clean(between(head, "<pubDate>", "</pubDate>"))), slug = (url.match(/\/(20\d\d-\d\d-\d\d)-/) || [])[1];
    const date = Number.isFinite(p) ? new Date(p).toISOString().slice(0, 10) : slug ? validDay(slug) : null;
    const names = NAMES.map(([n, re]) => [n, ((title + " " + body).match(re) || []).length]).filter((x) => x[1] >= 3).sort((a, b) => b[1] - a[1]).map((x) => x[0]);
    out.push({ date, title: title.slice(0, 300), url, names_in_text: names });
  }
  return out.sort((a, b) => ((a.date || "") < (b.date || "") ? 1 : (a.date || "") > (b.date || "") ? -1 : 0));
}
export function summarize(all, now = Date.now()) {
  const dated = (all || []).filter((x) => x.date);
  if (!dated.length) return { ok: false, reason: "no dated items in the METR feed" };
  const since = new Date(now - 30 * DAY).toISOString().slice(0, 10);
  return { ok: true, newest: dated[0].date, feed_from: dated[dated.length - 1].date, items_in_feed: all.length, undated: all.length - dated.length,
    items_30d: dated.filter((x) => x.date >= since).length, latest: all.slice(0, 12) };
}
const fold = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const STOP = new Set(["the", "a", "an", "of", "and", "ai", "model", "agent", "metr"]);
export function searchMetr(all, q) {
  const query = String(q || "").replace(/\s+/g, " ").trim().slice(0, 120), w = fold(query).split(" ").filter((x) => x && !STOP.has(x)).slice(0, 8);
  if (!w.length || w.every((x) => x.length < 3)) return { query, result: "query_too_short", note: "Give a model or company name, for example Anthropic, GPT-5 or monitoring." };
  const has = (h) => { const set = h.split(" "); return w.every((k) => (k.length < 4 ? set.includes(k) : h.includes(k))); };
  const inTitle = all.filter((x) => has(fold(x.title))), inText = all.filter((x) => !inTitle.includes(x) && has(fold(x.names_in_text.join(" "))));
  if (inTitle.length) return { query, result: "in_title", count: inTitle.length, matches: inTitle.slice(0, 10), named_in_text_count: inText.length, note: "METR published something with these words in the title. Open the link: a title is not the finding, and an assessment holds only for its date, scope and model version." };
  if (inText.length) return { query, result: "named_in_text", count: inText.length, matches: inText.slice(0, 10), note: "The name comes up in the text of these publications. Being named is not being assessed: open the link before saying METR evaluated it." };
  return { query, result: "not_found", count: 0, matches: [], note: "No title matches, and the text is checked only for the best-known company and model families, not for exact versions. Not proof that no independent assessment exists; other institutes publish too." };
}

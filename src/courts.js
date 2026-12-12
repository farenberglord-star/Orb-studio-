// Решения судов: свежие решения федеральных судов Германии (Rechtsinformationen des Bundes, тестовая фаза, без ключа)
// и пресс-релизы Суда ЕС (curia.europa.eu, RSS). Эстафета открытий #19, прогон 8; «да» владельца 12.12.2026. Раздел «Судья».
// Окно 14 дней: суды публикуют решения с задержкой в одну-две недели, за 7 дней счёт был бы почти пустым.
// Только метаданные (суд, сенат, вид, дата, номер дела, заглавие, ссылка) и счёт за 14 дней. Тексты решений не копируем.
// Счёт — опубликованные решения, а не вынесенные: суды публикуют с задержкой и не всё. Не юридическая консультация.
export const RIS_URL = "https://testphase.rechtsinformationen.bund.de/v1/rechtsprechung?size=100";
export const RIS_BASE = "https://testphase.rechtsinformationen.bund.de";
export const CURIA_RSS = "https://curia.europa.eu/site/rss.jsp?lang=de&secondLang=en";
export const ATTRIBUTION = "Rechtsinformationsportal des Bundes (Bundesministerium der Justiz, testphase.rechtsinformationen.bund.de, test phase); Court of Justice of the European Union, press releases RSS (curia.europa.eu). Metadata and links only.";
const DAY = 864e5;
const clean = (s) => String(s || "").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const tag = (s, n) => { const m = String(s).match(new RegExp(`<${n}[^>]*>([\\s\\S]*?)<\\/${n}>`, "i")); return m ? m[1] : ""; };

export function parseRis(j) {
  const out = [];
  for (const m of (j && j.member) || []) {
    const it = m && m.item; if (!it || !/^\d{4}-\d{2}-\d{2}$/.test(String(it.decisionDate || ""))) continue;
    const html = (it.encoding || []).find((e) => e && e.encodingFormat === "text/html");
    out.push({ court: it.courtName || it.courtType || null, body: it.judicialBody || null, type: it.documentType || null, date: it.decisionDate,
      file_numbers: (it.fileNumbers || []).slice(0, 3), title: it.titleLine ? String(it.titleLine).slice(0, 300) : null, ecli: it.ecli || null,
      url: html && html.contentUrl ? RIS_BASE + html.contentUrl : (it["@id"] ? RIS_BASE + it["@id"] : null) });
  }
  return out;
}
// В ленте Суда ЕС у пунктов нет <title>: дело, область права и суть лежат в <description> через <br/>.
export function parseCuria(xml) {
  const out = [];
  for (const it of String(xml || "").match(/<item[\s>][\s\S]*?<\/item>/gi) || []) {
    const raw = tag(it, "description").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
    const parts = raw.split(/<br\s*\/?>/i).map(clean);
    const summary = parts.length > 1 ? parts[parts.length - 1] : parts[0] || clean(tag(it, "title"));
    if (!summary) continue;
    const t = Date.parse(clean(tag(it, "pubDate")));
    out.push({ case: parts.length > 2 ? parts[0].slice(0, 200) || null : null, area: parts.length > 2 ? parts[1] || null : null, summary: summary.slice(0, 300),
      published: Number.isFinite(t) ? new Date(t).toISOString() : null, url: clean(tag(it, "link")) || clean(tag(it, "guid")) || null });
  }
  return out;
}
export function summarize(ris, curia, now = Date.now()) {
  if (!(ris && ris.length) && !(curia && curia.length)) return { ok: false, reason: "no court source answered" };
  const since = new Date(now - 14 * DAY).toISOString().slice(0, 10);
  let de = null, eu = null;
  if (ris && ris.length) {
    const sorted = [...ris].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)), week = sorted.filter((x) => x.date >= since), by = {};
    for (const x of week) by[x.court || "?"] = (by[x.court || "?"] || 0) + 1;
    de = { published_14d: week.length, by_court_14d: by, newest_decision_date: sorted[0].date, latest: sorted.slice(0, 12) };
  }
  if (curia && curia.length) {
    const sorted = [...curia].sort((a, b) => String(b.published || "").localeCompare(String(a.published || ""))), week = sorted.filter((x) => x.published && x.published.slice(0, 10) >= since);
    eu = { press_releases_14d: week.length, newest: sorted[0].published, latest: sorted.slice(0, 8) };
  }
  return { ok: true, germany_federal_courts: de, eu_court_of_justice: eu };
}

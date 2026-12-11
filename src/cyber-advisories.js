// Киберпредупреждения (эстафета открытий #19, 11.12.2026): официальные бюллетени без ключа.
// CERT-EU (уровень ЕС) и BSI CERT-Bund WID (Германия) — RSS; NIST NVD — сколько новых уязвимостей (CVE) за 7 дней и сколько из них критических.
// Это официальные публикации, а не оценка угрозы: агентам не толковать, пересказывать заголовок и давать ссылку. Логотипы ведомств не используем.
export const FEEDS = [
  { id: "cert_eu", name: "CERT-EU security advisories", url: "https://cert.europa.eu/publications/security-advisories-rss", region: "EU" },
  { id: "cert_bund", name: "BSI CERT-Bund WID advisories", url: "https://wid.cert-bund.de/content/public/securityAdvisory/rss", region: "DE" },
];
export const NVD_API = "https://services.nvd.nist.gov/rest/json/cves/2.0";
export const ATTRIBUTION = "CERT-EU (cert.europa.eu), BSI CERT-Bund WID (wid.cert-bund.de), NIST National Vulnerability Database (nvd.nist.gov). This product uses the NVD API but is not endorsed or certified by the NVD.";

const decode = (s) => String(s || "").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const tag = (x, t) => { const m = x.match(new RegExp("<" + t + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + t + ">", "i")); return m ? decode(m[1]) : ""; };

// RSS 2.0 и Atom: заголовок, ссылка, дата.
export function parseFeed(xml) {
  const s = String(xml || ""); const out = [];
  const items = s.match(/<item[\s>][\s\S]*?<\/item>/gi) || s.match(/<entry[\s>][\s\S]*?<\/entry>/gi) || [];
  for (const it of items) {
    const title = tag(it, "title");
    let link = tag(it, "link"); if (!link) { const m = it.match(/<link[^>]*href="([^"]+)"/i); link = m ? m[1] : ""; }
    const date = tag(it, "pubDate") || tag(it, "updated") || tag(it, "published") || tag(it, "dc:date");
    const t = Date.parse(date);
    if (title) out.push({ title: title.slice(0, 220), url: link || null, published: Number.isFinite(t) ? new Date(t).toISOString() : null });
  }
  return out;
}

export function nvdUrl(now = Date.now(), days = 7, severity = null) {
  const iso = (t) => new Date(t).toISOString().replace(/\.\d{3}Z$/, ".000");
  const q = new URLSearchParams({ pubStartDate: iso(now - days * 864e5), pubEndDate: iso(now), resultsPerPage: "1" });
  if (severity) q.set("cvssV3Severity", severity);
  return NVD_API + "?" + q;
}

// feeds: { cert_eu: xml|null, cert_bund: xml|null }; nvd: { all: json|null, critical: json|null }
export function summarize(feeds, nvd = {}, now = Date.now()) {
  const week = now - 7 * 864e5;
  const sources = FEEDS.map((f) => {
    const xml = feeds[f.id];
    if (xml == null) return { id: f.id, name: f.name, region: f.region, status: "no_signal", count_7d: null, latest: [] };
    const items = parseFeed(xml).sort((a, b) => String(b.published || "").localeCompare(String(a.published || "")));
    const dated = items.filter((i) => i.published);
    return { id: f.id, name: f.name, region: f.region, status: "ok", feed: f.url,
      count_7d: dated.length ? dated.filter((i) => Date.parse(i.published) >= week).length : null, newest: dated[0] ? dated[0].published : null, latest: items.slice(0, 5),
      recent: items.filter((i) => !i.published || Date.parse(i.published) >= now - 14 * 864e5).slice(0, 40) };
  });
  const n = (x) => (x && Number.isFinite(Number(x.totalResults)) ? Number(x.totalResults) : null);
  const all = n(nvd.all), crit = n(nvd.critical);
  const newest = sources.map((s) => s.newest).filter(Boolean).sort().pop() || null;
  const ok = sources.some((s) => s.status === "ok") || all != null;
  if (!ok) return { ok: false, reason: "no advisory feed and no NVD answer" };
  return { ok: true, as_of: new Date(now).toISOString(), newest_advisory: newest, sources,
    nvd_7d: { new_cves: all, critical: crit, critical_share_pct: all && crit != null ? Math.round((1000 * crit) / all) / 10 : null } };
}

// ---------- Связка с паспортом новости (просьба владельца 11.12.2026) ----------
// Заголовок про взлом, уязвимость или утечку → есть ли официальный бюллетень CERT-EU / BSI CERT-Bund за 14 дней.
// Это проверка «слух или факт» на настоящих данных. Уверенность паспорта она не меняет (калибровка «Хармана»), только добавляет строку для ведущих.
export const CYBER_TOPIC = /(?<![\p{L}])(hack\p{L}*|cyber\p{L}*|ransomware|malware|spyware|zero[- ]day|vulnerabilit\p{L}*|exploit\p{L}*|data breach\p{L}*|data leak\p{L}*|phishing|ddos|botnet|CVE-\d{4}-\d{3,}|Hacker\p{L}*|Cyberangriff\p{L}*|Cyberattacke\p{L}*|Sicherheitslücke\p{L}*|Schwachstelle\p{L}*|Datenleck\p{L}*|Erpressersoftware|хакер\p{L}*|кибер\p{L}*|уязвимост\p{L}*|утечк\p{L}* данных|вирус\p{L}*-вымогател\p{L}*|фишинг\p{L}*)(?![\p{L}])/iu;
const GENERIC = new Set("hack hacker hackers hacked hacking cyber cyberattack attack attacks breach data leak security vulnerability vulnerabilities exploit exploited critical patch update warning warns users systems system millions thousands company companies government agency report says after over with from into their this that bank banks server servers network networks software update hackerangriff sicherheitslücke angriff warnung nutzer kunden millionen".split(" "));
const tokens = (s) => (String(s || "").match(/[\p{L}\p{N}][\p{L}\p{N}.-]{2,}/gu) || []).map((w) => w.toLowerCase().replace(/[.-]+$/, ""));
// Не кибер-атака: распродажа «Cyber Monday». Кражи у криптобирж и DeFi — не тема CERT: бюллетеня не будет, строку не ставим.
const NOT_CYBER = /cyber\s*monday|cyber\s*week/i;
const CRYPTO_CTX = /(?<![\p{L}])(bitcoin|btc|ether\p{L}*|crypto\p{L}*|krypto\p{L}*|крипт\p{L}*|defi|blockchain|token\p{L}*|binance|bybit|coinbase|kraken|stablecoin\p{L}*|usdt|usdc|wallet\p{L}*|chain|miners?|exchange)(?![\p{L}])/iu;
export function cyberCheck(headline, snap) {
  const h = String(headline || "");
  if (!CYBER_TOPIC.test(h.replace(/cyber\s*(monday|week)/gi, ""))) return null;
  if (CRYPTO_CTX.test(h) && !/CVE-\d{4}-\d{3,}/i.test(h)) return { topic: "cyber", status: "out_of_scope", matches: [], say: "" };
  const pool = snap && snap.ok !== false && Array.isArray(snap.sources) ? snap.sources.filter((s) => s.status === "ok") : [];
  if (!pool.length) return { topic: "cyber", status: "no_signal", matches: [],
    say: "Cyber topic: the official advisory feeds (CERT-EU, BSI CERT-Bund) could not be checked right now; say it is reported, not that it is officially confirmed." };
  const cves = (h.match(/CVE-\d{4}-\d{3,}/gi) || []).map((x) => x.toUpperCase());
  // отличительные слова: имена производителей и продуктов (с большой буквы или с цифрами), не общие слова
  const marks = [...new Set((h.match(/[\p{Lu}][\p{L}\p{N}.-]{2,}|[\p{L}]*\d[\p{L}\p{N}.-]*/gu) || []).map((w) => w.toLowerCase().replace(/[.-]+$/, "")).filter((w) => w.length >= 4 && !GENERIC.has(w) && !CYBER_TOPIC.test(w)))];
  const matches = [];
  for (const src of pool) for (const a of src.recent || src.latest || []) {
    const t = String(a.title || ""), tt = new Set(tokens(t));
    const byCve = cves.find((c) => t.toUpperCase().includes(c));
    const byName = marks.filter((m) => tt.has(m));
    if (byCve || byName.length) matches.push({ body: src.name, region: src.region, title: t, url: a.url, published: a.published, matched_on: byCve ? byCve : byName.slice(0, 3).join(", "), strong: !!byCve || byName.length >= 2 });
  }
  matches.sort((a, b) => Number(b.strong) - Number(a.strong) || String(b.published || "").localeCompare(String(a.published || "")));
  if (matches.length) {
    const m = matches[0];
    return { topic: "cyber", status: m.strong ? "advisory_found" : "advisory_maybe", matches: matches.slice(0, 3),
      say: (m.strong ? "An official advisory exists: " : "A possibly related official advisory: ") + m.body + " — \"" + m.title.slice(0, 140) + "\"" + (m.published ? " (" + m.published.slice(0, 10) + ")" : "") + ". Quote the advisory with its link; the bulletin, not the retelling, is the source." + (m.strong ? "" : " The match is by product name only — check it is the same flaw.") };
  }
  return { topic: "cyber", status: "no_advisory_found", matches: [],
    say: "No matching CERT-EU or BSI CERT-Bund advisory in the last 14 days: present it as reported by the media. The bulletin may still come, or the story may not concern EU or German systems." };
}

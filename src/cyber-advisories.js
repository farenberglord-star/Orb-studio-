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
      count_7d: dated.length ? dated.filter((i) => Date.parse(i.published) >= week).length : null, newest: dated[0] ? dated[0].published : null, latest: items.slice(0, 5) };
  });
  const n = (x) => (x && Number.isFinite(Number(x.totalResults)) ? Number(x.totalResults) : null);
  const all = n(nvd.all), crit = n(nvd.critical);
  const newest = sources.map((s) => s.newest).filter(Boolean).sort().pop() || null;
  const ok = sources.some((s) => s.status === "ok") || all != null;
  if (!ok) return { ok: false, reason: "no advisory feed and no NVD answer" };
  return { ok: true, as_of: new Date(now).toISOString(), newest_advisory: newest, sources,
    nvd_7d: { new_cves: all, critical: crit, critical_share_pct: all && crit != null ? Math.round((1000 * crit) / all) / 10 : null } };
}

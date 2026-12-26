// Федеральный реестр США (Federal Register API v1, без ключа): официальные решения исполнительной власти раньше пересказа в новостях.
// Президентские документы (указы, прокламации, меморандумы) за последние 14 дней и число финальных и проектов правил агентств за 7 дней.
// Это официальная публикация, а не оценка: смысл и последствия документа здесь не толкуются. Логотипы NARA/OFR не используем (условие сайта).
export const API = "https://www.federalregister.gov/api/v1/documents.json";
export const ATTRIBUTION = "Federal Register (Office of the Federal Register, NARA), https://www.federalregister.gov, public API v1. Not an official edition; the official edition is on govinfo.gov.";
const FIELDS = ["title", "type", "publication_date", "signing_date", "html_url", "document_number", "subtype", "executive_order_number", "agencies"]; // вид документа — subtype; поле presidential_document_type API отклоняет (HTTP 400, найдено 26.12.2026)
const day = (t) => new Date(t).toISOString().slice(0, 10);
// plain = true: без списка полей (запасной запрос: с 15.12.2026 запрос с fields[] получал HTTP 400, без него API отдаёт поля по умолчанию)
export function presUrl(now = Date.now(), days = 14, plain = false) {
  const q = new URLSearchParams({ per_page: "20", order: "newest" });
  q.append("conditions[type][]", "PRESDOCU"); q.set("conditions[publication_date][gte]", day(now - days * 864e5));
  if (!plain) for (const f of FIELDS) q.append("fields[]", f);
  return API + "?" + q;
}
// Самый свежий документ реестра любого вида: по нему видно, что реестр жив, даже когда новых указов нет (праздники)
export function newestUrl(now = Date.now(), days = 14) {
  const q = new URLSearchParams({ per_page: "1", order: "newest" });
  q.set("conditions[publication_date][gte]", day(now - days * 864e5)); q.append("fields[]", "publication_date");
  return API + "?" + q;
}
export function countUrl(type, now = Date.now(), days = 7) {
  const q = new URLSearchParams({ per_page: "1" });
  q.append("conditions[type][]", type); q.set("conditions[publication_date][gte]", day(now - days * 864e5)); q.append("fields[]", "document_number");
  return API + "?" + q;
}
const KIND = { executive_order: "executive order", proclamation: "proclamation", memorandum: "memorandum", notice: "notice", determination: "determination" };
const kindOf = (r) => { const s = r.subtype || r.presidential_document_type; return s ? KIND[String(s).toLowerCase().replace(/ /g, "_")] || String(s).replace(/_/g, " ").toLowerCase() : "presidential document"; };
// pres: ответ на presUrl; counts: { RULE: ответ, PRORULE: ответ } (ответ может быть null — тогда число null, а не 0)
export function summarize(pres, counts = {}, now = Date.now(), newest = null) {
  const rows = pres && Array.isArray(pres.results) ? pres.results : null;
  if (!rows) return { ok: false, reason: "Federal Register answer has no results" };
  const docs = rows.map((r) => ({
    title: String(r.title || "").replace(/\s+/g, " ").trim().slice(0, 220),
    kind: kindOf(r),
    executive_order_number: r.executive_order_number || null,
    signed: r.signing_date || null, published: r.publication_date || null,
    url: r.html_url || null, document_number: r.document_number || null,
  })).filter((d) => d.title && d.published);
  const n = (x) => (x && Number.isFinite(Number(x.count)) ? Number(x.count) : null);
  const byKind = {}; for (const d of docs) byKind[d.kind] = (byKind[d.kind] || 0) + 1;
  const reg = newest && Array.isArray(newest.results) && newest.results[0] && newest.results[0].publication_date;
  return { ok: true, register_latest: reg || (docs[0] && docs[0].published) || null, window_days: 14, presidential_documents: docs.length, by_kind: byKind, latest: docs.slice(0, 10),
    agency_rules_7d: { final_rules: n(counts.RULE), proposed_rules: n(counts.PRORULE) }, as_of: day(now) };
}

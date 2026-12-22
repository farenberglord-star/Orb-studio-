// Федеральный реестр США (Federal Register API v1, без ключа): официальные решения исполнительной власти раньше пересказа в новостях.
// Президентские документы (указы, прокламации, меморандумы) за последние 14 дней и число финальных и проектов правил агентств за 7 дней.
// Это официальная публикация, а не оценка: смысл и последствия документа здесь не толкуются. Логотипы NARA/OFR не используем (условие сайта).
export const API = "https://www.federalregister.gov/api/v1/documents.json";
export const ATTRIBUTION = "Federal Register (Office of the Federal Register, NARA), https://www.federalregister.gov, public API v1. Not an official edition; the official edition is on govinfo.gov.";
const FIELDS = ["title", "type", "publication_date", "signing_date", "html_url", "document_number", "presidential_document_type", "executive_order_number", "agencies"];
const day = (t) => new Date(t).toISOString().slice(0, 10);
// plain = true: без списка полей (запасной запрос: с 15.12.2026 запрос с fields[] получал HTTP 400, без него API отдаёт поля по умолчанию)
export function presUrl(now = Date.now(), days = 14, plain = false) {
  const q = new URLSearchParams({ per_page: "20", order: "newest" });
  q.append("conditions[type][]", "PRESDOCU"); q.set("conditions[publication_date][gte]", day(now - days * 864e5));
  if (!plain) for (const f of FIELDS) q.append("fields[]", f);
  return API + "?" + q;
}
export function countUrl(type, now = Date.now(), days = 7) {
  const q = new URLSearchParams({ per_page: "1" });
  q.append("conditions[type][]", type); q.set("conditions[publication_date][gte]", day(now - days * 864e5)); q.append("fields[]", "document_number");
  return API + "?" + q;
}
const KIND = { executive_order: "executive order", proclamation: "proclamation", memorandum: "memorandum", notice: "notice", determination: "determination" };
// pres: ответ на presUrl; counts: { RULE: ответ, PRORULE: ответ } (ответ может быть null — тогда число null, а не 0)
export function summarize(pres, counts = {}, now = Date.now()) {
  const rows = pres && Array.isArray(pres.results) ? pres.results : null;
  if (!rows) return { ok: false, reason: "Federal Register answer has no results" };
  const docs = rows.map((r) => ({
    title: String(r.title || "").replace(/\s+/g, " ").trim().slice(0, 220),
    kind: KIND[r.presidential_document_type] || (r.presidential_document_type ? String(r.presidential_document_type).replace(/_/g, " ") : "presidential document"),
    executive_order_number: r.executive_order_number || null,
    signed: r.signing_date || null, published: r.publication_date || null,
    url: r.html_url || null, document_number: r.document_number || null,
  })).filter((d) => d.title && d.published);
  const n = (x) => (x && Number.isFinite(Number(x.count)) ? Number(x.count) : null);
  const byKind = {}; for (const d of docs) byKind[d.kind] = (byKind[d.kind] || 0) + 1;
  return { ok: true, window_days: 14, presidential_documents: docs.length, by_kind: byKind, latest: docs.slice(0, 10),
    agency_rules_7d: { final_rules: n(counts.RULE), proposed_rules: n(counts.PRORULE) }, as_of: day(now) };
}

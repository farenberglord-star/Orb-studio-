// Ausbildungsmarkt Deutschland (эстафета открытий #19, прогон 20, 13.12.2026): официальная статистика Bundesagentur für Arbeit, CSV без ключа.
// Месяц: сколько заявителей на обучение, сколько из них без места, сколько мест заявлено и сколько не занято — против того же месяца года раньше.
// Это публикация статистики, а не прогноз: агентам не делать вывод о «кризисе» и не пересчитывать за БА. Логотип ведомства не используем.
export const URL_NATIONAL = "https://statistik-dr.arbeitsagentur.de/bifrontend/bids-api/ct/v1/tableFetch/csv/EckwerteTabelleBB";
export const ATTRIBUTION = "Statistik der Bundesagentur für Arbeit (statistik.arbeitsagentur.de), Ausbildungsmarkt – Eckwertetabelle. Zahlenwerte i. d. R. auf Vielfache von Zehn gerundet; Datenlizenz nach Angaben der BA.";

const num = (s) => { const t = String(s ?? "").trim().replace(/\./g, "").replace(",", "."); if (t === "" || t === "x" || t === "-" || t === ".") return null; const n = Number(t); return Number.isFinite(n) ? n : null; };
const MONTHS = { januar: 1, februar: 2, "märz": 3, april: 4, mai: 5, juni: 6, juli: 7, august: 8, september: 9, oktober: 10, november: 11, dezember: 12 };
const ROWS = [
  [/^Bewerber/i, "applicants"], [/^darunter unversorgt/i, "applicants_unplaced"],
  [/^Gemeldete Berufsausbildungsstellen/i, "places_reported"], [/^darunter betrieblich/i, "places_company"], [/^darunter unbesetzt/i, "places_unfilled"],
];

export function parseEckwerte(csv) {
  const lines = String(csv || "").replace(/^﻿/, "").split(/\r?\n/);
  const meta = {}; let header = null; const out = {};
  for (const ln of lines) {
    const c = ln.split(";");
    if (/^Region:/i.test(c[0])) meta.region = (c[1] || "").trim();
    else if (/^Berichtsmonat:/i.test(c[0])) meta.report_month = (c[1] || "").trim();
    else if (/^Datenstand:/i.test(c[0])) meta.data_as_of = (c[1] || "").trim();
    else if (/^Ausgewählte Merkmale/i.test(c[0])) header = c;
    else if (header) { const hit = ROWS.find(([re]) => re.test(c[0].trim())); if (hit && !(hit[1] in out)) out[hit[1]] = { now: num(c[1]), year_ago: num(c[2]), two_years_ago: num(c[3]), change_abs: num(c[4]), change_pct: num(c[5]) }; }
  }
  if (!header || !("applicants" in out) || out.applicants.now == null) return null;
  const m = String(meta.report_month || "").toLowerCase().match(/([a-zä]+)\s+(\d{4})/);
  const month = m && MONTHS[m[1]] ? `${m[2]}-${String(MONTHS[m[1]]).padStart(2, "0")}` : null;
  return { ...meta, month, ...out };
}

// Отношение считаем сами из опубликованных чисел: заявители на одно заявленное место; делим только на ненулевое.
export function summarize(csv, now = Date.now()) {
  const p = parseEckwerte(csv);
  if (!p) return { ok: false, reason: "no table" };
  const ratio = (a, b) => (a != null && b ? Math.round((1000 * a) / b) / 1000 : null);
  const unp = p.applicants_unplaced, unf = p.places_unfilled;
  return { ok: true, as_of: new Date(now).toISOString(), region: p.region || "Deutschland", report_month: p.month, report_month_label: p.report_month || null, data_as_of: p.data_as_of || null,
    applicants: p.applicants, applicants_unplaced: unp || null, places_reported: p.places_reported || null, places_company: p.places_company || null, places_unfilled: unf || null,
    applicants_per_reported_place: { now: ratio(p.applicants.now, p.places_reported && p.places_reported.now), year_ago: ratio(p.applicants.year_ago, p.places_reported && p.places_reported.year_ago) },
    open_on_both_sides: { unplaced_applicants: unp ? unp.now : null, unfilled_places: unf ? unf.now : null } };
}

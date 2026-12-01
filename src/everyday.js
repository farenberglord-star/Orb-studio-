// Бытовые справочные данные для людей и агентов: школьные каникулы по землям (OpenHolidays, ODbL) и социальные константы Германии на 2026 год.
export const DE_STATES = { BW: "Baden-Württemberg", BY: "Bayern", BE: "Berlin", BB: "Brandenburg", HB: "Bremen", HH: "Hamburg", HE: "Hessen", MV: "Mecklenburg-Vorpommern", NI: "Niedersachsen", NW: "Nordrhein-Westfalen", RP: "Rheinland-Pfalz", SL: "Saarland", SN: "Sachsen", ST: "Sachsen-Anhalt", SH: "Schleswig-Holstein", TH: "Thüringen" };
const ALIASES = { bayern: "BY", bavaria: "BY", "baden-wuerttemberg": "BW", "lower saxony": "NI", "north rhine-westphalia": "NW", nrw: "NW", saxony: "SN", "saxony-anhalt": "ST", thuringia: "TH", "rhineland-palatinate": "RP", "mecklenburg-western pomerania": "MV", hesse: "HE" };
const fold = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/ß/g, "ss").replace(/\s+/g, " ").trim();
export function stateCode(x) {
  const s = String(x || "").trim(); if (!s) return null;
  const u = s.toUpperCase().replace(/^DE-/, ""); if (DE_STATES[u]) return u;
  const f = fold(s); if (ALIASES[f]) return ALIASES[f];
  for (const [c, n] of Object.entries(DE_STATES)) if (fold(n) === f) return c;
  return null;
}
export function schoolHolidaysUrl(code, fromIso, toIso) {
  return `https://openholidaysapi.org/SchoolHolidays?countryIsoCode=DE&subdivisionCode=DE-${code}&languageIsoCode=DE&validFrom=${fromIso}&validTo=${toIso}`;
}
const dayDiff = (a, b) => Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 864e5);
export function parseSchoolHolidays(list, todayIso) {
  if (!Array.isArray(list)) return { ok: false };
  const rows = list.filter((h) => h && /^\d{4}-\d{2}-\d{2}$/.test(h.startDate) && /^\d{4}-\d{2}-\d{2}$/.test(h.endDate)).map((h) => {
    const nm = Array.isArray(h.name) ? (h.name.find((n) => n.language === "DE") || h.name[0] || {}).text : null;
    return { name: nm || null, start: h.startDate, end: h.endDate, days: dayDiff(h.startDate, h.endDate) + 1 };
  }).sort((a, b) => a.start.localeCompare(b.start));
  const now = rows.find((r) => r.start <= todayIso && todayIso <= r.end) || null;
  const next = rows.find((r) => r.start > todayIso) || null;
  return { ok: true, holidays: rows, in_holiday_now: !!now, current: now ? { ...now, last_day_in: dayDiff(todayIso, now.end) } : null, next: next ? { ...next, starts_in_days: dayDiff(todayIso, next.start) } : null };
}
// Вычисляется по официальным публикациям; на 2027 год здесь нет значений, пока они не сверены.
export const SOCIAL_2026 = {
  year: 2026,
  pension_unemployment_ceiling: { per_month_eur: 8450, per_year_eur: 101400 },
  health_care_ceiling: { per_month_eur: 5812.5, per_year_eur: 69750 },
  health_insurance_obligation_threshold: { per_month_eur: 6450, per_year_eur: 77400 },
  average_additional_health_contribution_pct: 2.9,
  pension_contribution_rate_pct: 18.6,
  general_health_contribution_rate_pct: 14.6,
  previous_year_2025: { pension_ceiling_per_month_eur: 8050, health_ceiling_per_month_eur: 5512.5, threshold_per_month_eur: 6150 },
  sources: ["https://www.bundesregierung.de/breg-de/aktuelles/beitragsgemessungsgrenzen-2386514", "https://www.deutsche-rentenversicherung.de/DRV/DE/Experten/Arbeitgeber-und-Steuerberater/summa-summarum/Lexikon/B/beitragsbemessungsgrenze.html"],
  decided: "Cabinet 8 Oct 2025, Bundesrat 21 Nov 2025 (Sozialversicherungsrechengrößen-Verordnung 2026)",
  note: "Official figures passed through. Not tax or insurance advice. 2027 values are not included until checked against the official publication.",
};

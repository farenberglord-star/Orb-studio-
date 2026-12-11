// Экстренное картирование Copernicus EMS (эстафета открытий #19, прогон 3, 11.12.2026): где власти запросили у ЕС
// спутниковые карты бедствия (Rapid Mapping). Это не измерение бедствия, а сигнал серьёзности: активацию запускает уполномоченный орган.
// Открытый JSON без ключа: rapidmapping.emergency.copernicus.eu/backend/dashboard-api/public-activations-info/
export const CEMS_URL = "https://rapidmapping.emergency.copernicus.eu/backend/dashboard-api/public-activations-info/?limit=400";
export const ATTRIBUTION = "Copernicus Emergency Management Service (© European Union), Rapid Mapping activations — mapping.emergency.copernicus.eu. Free and open data, attribution required.";
const EUROPE = new Set(["Albania", "Andorra", "Austria", "Belarus", "Belgium", "Bosnia and Herzegovina", "Bulgaria", "Croatia", "Cyprus", "Czechia", "Czech Republic", "Denmark", "Estonia", "Finland", "France", "Germany", "Greece", "Hungary", "Iceland", "Ireland", "Italy", "Kosovo", "Latvia", "Liechtenstein", "Lithuania", "Luxembourg", "Malta", "Moldova", "Monaco", "Montenegro", "Netherlands", "North Macedonia", "Norway", "Poland", "Portugal", "Romania", "San Marino", "Serbia", "Slovakia", "Slovenia", "Spain", "Sweden", "Switzerland", "Ukraine", "United Kingdom"]);
const listOf = (c) => (Array.isArray(c) ? c : String(c || "").split(/\s*[,;]\s*/)).map((x) => String(x && x.name ? x.name : x).trim()).filter(Boolean);
const catOf = (c) => String(c && typeof c === "object" ? c.name || c.slug || "" : c || "").trim() || null;
const t = (s) => { const v = Date.parse(s && !/Z|[+-]\d\d:?\d\d$/.test(s) ? s + "Z" : s); return Number.isFinite(v) ? v : null; };

export function summarize(json, now = Date.now()) {
  const rows = Array.isArray(json?.results) ? json.results : Array.isArray(json) ? json : null;
  if (!rows || !rows.length) return { ok: false, reason: "no activations in the answer" };
  const acts = rows.map((r) => {
    const countries = listOf(r.countries);
    return { code: r.code || null, name: r.name || null, category: catOf(r.category), countries,
      europe: countries.some((c) => EUROPE.has(c)), activated: r.activationTime || null, event: r.eventTime || null,
      updated: r.lastUpdate || null, open: r.closed === false, gdacs_id: r.gdacsId || null, products: r.n_products ?? null,
      url: r.code ? "https://mapping.emergency.copernicus.eu/activations/" + r.code : null };
  }).filter((a) => a.code).sort((a, b) => (t(b.activated) || 0) - (t(a.activated) || 0));
  const d30 = now - 30 * 864e5, d7 = now - 7 * 864e5;
  const last30 = acts.filter((a) => (t(a.activated) || 0) >= d30);
  const byCat = {}; for (const a of last30) { const k = a.category || "other"; byCat[k] = (byCat[k] || 0) + 1; }
  return { ok: true, as_of: new Date(now).toISOString(), newest_activation: acts[0]?.activated || null, total_listed: acts.length,
    open_now: acts.filter((a) => a.open).length, new_7d: acts.filter((a) => (t(a.activated) || 0) >= d7).length, new_30d: last30.length,
    europe_30d: last30.filter((a) => a.europe).length, by_category_30d: byCat,
    latest: acts.slice(0, 12), open: acts.filter((a) => a.open).slice(0, 20) };
}

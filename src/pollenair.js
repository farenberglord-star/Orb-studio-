// Пыльца (DWD Pollenflug-Gefahrenindex, GeoNutzV) и воздух (UBA Luftdaten API v4, dl-de/by-2-0) — два бытовых датчика.
export const POLLEN_LEVELS = { "0": "none", "0-1": "none to low", "1": "low", "1-2": "low to moderate", "2": "moderate", "2-3": "moderate to high", "3": "high" };
const fold = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/ß/g, "ss");
const num = (v) => { const s = String(v == null ? "" : v).trim(); if (!(s in POLLEN_LEVELS)) return null; return s.includes("-") ? s.split("-").map(Number).reduce((a, b) => a + b, 0) / 2 : Number(s); };
export function parsePollen(feed, region) {
  const rows = feed && Array.isArray(feed.content) ? feed.content : null; if (!rows) return { ok: false };
  const q = fold(region).trim();
  const all = rows.map((r) => ({ region_id: r.region_id, region: r.region_name, partregion_id: r.partregion_id, partregion: r.partregion_name, pollen: r.Pollen || {} }));
  const picked = q ? all.filter((r) => fold(r.region).includes(q) || fold(r.partregion).includes(q) || String(r.region_id) === q || String(r.partregion_id) === q) : [];
  const regions = [...new Map(all.map((r) => [r.region_id, r.region])).entries()].map(([id, name]) => ({ id, name }));
  if (!picked.length) return { ok: true, matched: false, regions, last_update: feed.last_update || null };
  const out = picked.map((r) => {
    const types = Object.entries(r.pollen).map(([name, v]) => ({ type: name, today: String(v.today), tomorrow: String(v.tomorrow), day_after_tomorrow: String(v.dayafter_to), today_level: POLLEN_LEVELS[String(v.today)] || null, today_value: num(v.today), tomorrow_value: num(v.tomorrow) }));
    const top = types.filter((t) => t.today_value != null).sort((a, b) => b.today_value - a.today_value)[0];
    return { region: r.region, partregion: r.partregion, highest_today: top && top.today_value > 0 ? { type: top.type, level: top.today_level } : null, types: types.map(({ today_value, tomorrow_value, ...t }) => t) };
  });
  return { ok: true, matched: true, areas: out, last_update: feed.last_update || null, next_update: feed.next_update || null, legend: POLLEN_LEVELS };
}
export const UBA_COMPONENTS = { PM10: 1, O3: 3, NO2: 5, PM25: 9 };
export const UBA_DEFAULT_STATION = { id: 802, name: "Hamburg Stresemannstraße", code: "DEHH026" };
export function uballUrl(station, component, fromIso, toIso) {
  return `https://luftdaten.umweltbundesamt.de/api/air-data/v4/measures/json?date_from=${fromIso}&time_from=1&date_to=${toIso}&time_to=24&station=${station}&component=${component}&scope=2`;
}
export function parseUbaSeries(body, station) {
  const d = body && body.data && body.data[String(station)]; if (!d || typeof d !== "object") return { ok: false };
  const pts = Object.entries(d).map(([start, v]) => ({ start, value: Array.isArray(v) && Number.isFinite(+v[2]) && v[2] !== null ? +v[2] : null, end: Array.isArray(v) ? v[3] : null })).sort((a, b) => a.start.localeCompare(b.start));
  const vals = pts.filter((p) => p.value != null && p.value >= 0); if (!vals.length) return { ok: true, empty: true, hours: pts.length };
  const last24 = vals.slice(-24), latest = vals[vals.length - 1];
  const mean = last24.reduce((a, p) => a + p.value, 0) / last24.length, max = last24.reduce((m, p) => (p.value > m.value ? p : m), last24[0]);
  const r = (x) => Math.round(x * 10) / 10;
  return { ok: true, latest: { value: latest.value, hour_start: latest.start }, mean_24h: r(mean), max_24h: { value: max.value, hour_start: max.start }, hours_used: last24.length };
}

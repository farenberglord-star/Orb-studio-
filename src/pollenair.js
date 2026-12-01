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
// Станции, проверенные по ответу Грока 01.12.2026 (meta/json UBA: тип и вещества). type: background | traffic; o3: измеряет ли озон.
export const UBA_STATIONS = [
  { id: 784, city: "Hamburg", name: "Hamburg Sternschanze", code: "DEHH008", type: "background", o3: true },
  { id: 802, city: "Hamburg", name: "Hamburg Stresemannstraße", code: "DEHH026", type: "traffic", o3: false },
  { id: 121, city: "Berlin", name: "Berlin Wedding", code: "DEBE010", type: "background", o3: true },
  { id: 172, city: "Berlin", name: "Berlin Frankfurter Allee", code: "DEBE065", type: "traffic", o3: true },
  { id: 473, city: "München", name: "München/Lothstraße", code: "DEBY039", type: "background", o3: true },
  { id: 535, city: "München", name: "München/Landshuter Allee", code: "DEBY115", type: "traffic", o3: false },
  { id: 1108, city: "Köln", name: "Köln-Chorweiler", code: "DENW053", type: "background", o3: true },
  { id: 1254, city: "Köln", name: "Köln Clevischer Ring", code: "DENW211", type: "traffic", o3: false },
  { id: 636, city: "Frankfurt am Main", name: "Frankfurt Ost", code: "DEHE008", type: "background", o3: true },
  { id: 669, city: "Frankfurt am Main", name: "Frankfurt Friedberger Landstraße", code: "DEHE041", type: "traffic", o3: false },
  { id: 224, city: "Stuttgart", name: "Stuttgart-Bad Cannstatt", code: "DEBW013", type: "background", o3: true },
  { id: 10470, city: "Stuttgart", name: "Stuttgart Hauptstätter Straße", code: "DEBW249", type: "traffic", o3: false },
  { id: 1647, city: "Leipzig", name: "Leipzig-West", code: "DESN059", type: "background", o3: true },
  { id: 1613, city: "Leipzig", name: "Leipzig-Mitte", code: "DESN025", type: "traffic", o3: true },
  { id: 617, city: "Bremen", name: "Bremen-Ost", code: "DEHB002", type: "background", o3: true },
  { id: 10468, city: "Bremen", name: "Bremen-Nordstraße", code: "DEHB014", type: "traffic", o3: false },
];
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

// «Бартлетт»: через сколько часов почасовой ряд теряет память. Формула Бартлетта (1946): у белого шума выборочная автокорреляция
// имеет дисперсию около 1/n, значения внутри ±2/√n — шум. Берём последний непрерывный отрезок без пропусков (минимум 48 часов).
export function bartlettMemory(series, maxLag = 48) {
  const pts = (series || []).map((v) => (Number.isFinite(v) && v >= 0 ? +v : null));
  let run = [], cur = [];
  for (const v of pts) { if (v === null) { if (cur.length >= run.length) run = cur; cur = []; } else cur.push(v); }
  if (cur.length >= run.length) run = cur;
  const n = run.length; if (n < 48) return { ok: false, reason: "need at least 48 consecutive hourly values", hours_available: n };
  const mean = run.reduce((a, b) => a + b, 0) / n, c0 = run.reduce((a, b) => a + (b - mean) ** 2, 0) / n;
  if (c0 === 0) return { ok: false, reason: "series is constant", hours_available: n };
  const lim = Math.min(maxLag, Math.floor(n / 3)), band = 2 / Math.sqrt(n), r = [];
  for (let k = 1; k <= lim; k++) { let s = 0; for (let i = 0; i + k < n; i++) s += (run[i] - mean) * (run[i + k] - mean); r.push(s / n / c0); }
  const first = r.findIndex((x) => Math.abs(x) < band), rd = (x) => Math.round(x * 1000) / 1000;
  return { ok: true, hours_used: n, noise_band: rd(band), memory_hours: first === -1 ? null : first + 1, memory_beyond_hours: first === -1 ? lim : null, r_lag1: rd(r[0]), r_lag24: lim >= 24 ? rd(r[23]) : null, cv: rd(Math.sqrt(c0) / mean) };
}

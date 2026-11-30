// Meteoalarm (EUMETNET): действующие предупреждения национальных метеослужб Европы, как опубликовано; мы только считаем действующие.
// Не прогноз и не оценка; для решения о поездке — официальный сайт метеослужбы страны.
export const METEOALARM_COUNTRIES = ["austria", "belgium", "bosnia-herzegovina", "bulgaria", "croatia", "cyprus", "czechia", "denmark", "estonia", "finland", "france", "germany", "greece", "hungary", "iceland", "ireland", "israel", "italy", "latvia", "lithuania", "luxembourg", "malta", "moldova", "montenegro", "netherlands", "north-macedonia", "norway", "poland", "portugal", "romania", "serbia", "slovakia", "slovenia", "spain", "sweden", "switzerland", "ukraine", "united-kingdom"];
export const meteoalarmUrl = (country) => `https://feeds.meteoalarm.org/api/v1/warnings/feeds-${country}`;
const arr = (x) => (Array.isArray(x) ? x : x == null ? [] : [x]);
const param = (info, name) => { const p = arr(info.parameter).find((q) => q && String(q.valueName || "").toLowerCase() === name); return p ? String(p.value || "") : ""; };
const LEVELS = { yellow: "yellow", orange: "orange", red: "red", green: "green" };
export function levelOf(info) { // «2; yellow; Moderate» → yellow
  const w = param(info, "awareness_level").toLowerCase(); for (const k of Object.keys(LEVELS)) if (w.includes(k)) return k;
  const sev = String(info.severity || "").toLowerCase(); return sev === "moderate" ? "yellow" : sev === "severe" ? "orange" : sev === "extreme" ? "red" : "unknown";
}
export function typeOf(info) { const w = param(info, "awareness_type"); const t = w.split(";")[1]; return (t || w || String(info.event || "other")).trim().toLowerCase() || "other"; }
export function parseMeteoalarm(j, country, now = Date.now()) {
  const ws = j && Array.isArray(j.warnings) ? j.warnings : null; if (!ws) return { ok: false };
  const levels = { yellow: 0, orange: 0, red: 0, unknown: 0 }, types = {}, areas = new Set(); let active = 0;
  for (const w of ws) {
    const a = (w && w.alert) || w || {}, infos = arr(a.info); if (!infos.length) continue;
    const info = infos.find((i) => /^en/i.test(String(i.language || ""))) || infos[0], on = Date.parse(info.onset || info.effective || a.sent), ex = Date.parse(info.expires);
    if (!(Number.isFinite(ex) && ex > now) || (Number.isFinite(on) && on > now)) continue; // действует сейчас: началось и не истекло
    const lv = levelOf(info); if (lv === "green") continue;
    active++; levels[lv] = (levels[lv] || 0) + 1; const t = typeOf(info); types[t] = (types[t] || 0) + 1;
    for (const ar of arr(info.area)) if (ar && ar.areaDesc) areas.add(String(ar.areaDesc));
  }
  const highest = levels.red ? "red" : levels.orange ? "orange" : levels.yellow ? "yellow" : active ? "unknown" : "none";
  return { ok: true, country, active_warnings: active, by_level: levels, highest_level: highest, by_type: types, areas_affected: areas.size,
    note: "Warnings in force right now, as published by the national weather service through Meteoalarm; each counted once. Levels: yellow, orange, red. Not a forecast; for a decision about a journey use the official service of that country." };
}

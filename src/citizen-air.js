// «Гражданские датчики против официальной станции» (слепые зоны «микрофизика» и «линейка меняет длину», чат Gemini 24.12.2026):
// медиана PM2.5 и PM10 уличных датчиков Sensor.Community вокруг станции UBA против часового значения самой станции.
// Если они расходятся, агент говорит «данные расходятся», а не выбирает удобную цифру. Чистые функции.
// Sensor.Community: открытые данные (ODbL), дешёвые оптические датчики; при высокой влажности и тумане они обычно завышают.
import { distKm } from "./flood-rumour.js";
export const CA_STATION = { id: 784, name: "Hamburg Sternschanze", lat: 53.5642, lon: 9.9673, radius_km: 8 };
export const CA_MIN_SENSORS = 5;
const num = (x) => { const v = x == null || x === "" ? NaN : +x; return Number.isFinite(v) ? v : null; };
const median = (a) => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

// list — ответ data.sensor.community/airrohr/v1/filter/area=…; берём последнее значение каждого уличного датчика в радиусе.
export function citizenMedians(list, lat, lon, radiusKm, now = Date.now(), maxAgeMin = 30) {
  const last = new Map();
  for (const it of Array.isArray(list) ? list : []) {
    const loc = it && it.location; if (!loc || String(loc.indoor) === "1") continue;
    const la = num(loc.latitude), lo = num(loc.longitude); if (la == null || lo == null || distKm(lat, lon, la, lo) > radiusKm) continue;
    const t = Date.parse(String(it.timestamp || "").replace(" ", "T") + "Z"); if (!Number.isFinite(t) || now - t > maxAgeMin * 60e3) continue;
    const v = {}; for (const d of it.sensordatavalues || []) { if (d && (d.value_type === "P1" || d.value_type === "P2")) { const x = num(d.value); if (x != null && x >= 0 && x < 1000) v[d.value_type] = x; } }
    if (v.P1 == null && v.P2 == null) continue;
    const id = String((it.sensor && it.sensor.id) || it.id), prev = last.get(id); if (!prev || prev.t < t) last.set(id, { t, ...v });
  }
  const s = [...last.values()], p25 = s.map((x) => x.P2).filter((x) => x != null), p10 = s.map((x) => x.P1).filter((x) => x != null);
  return { sensors: s.length, pm25_median: p25.length ? Math.round(median(p25) * 10) / 10 : null, pm10_median: p10.length ? Math.round(median(p10) * 10) / 10 : null, pm25_n: p25.length, pm10_n: p10.length };
}
export function compareOne(citizen, official, n) {
  if (citizen == null || official == null || n < CA_MIN_SENSORS) return { verdict: "no_signal", citizen, official, citizen_sensors: n };
  const diff = Math.round((citizen - official) * 10) / 10, tol = Math.max(5, 0.3 * official);
  return { verdict: Math.abs(diff) <= tol ? "agree" : diff > 0 ? "citizen_higher" : "citizen_lower", citizen, official, difference: diff, tolerance: Math.round(tol * 10) / 10, citizen_sensors: n };
}
export function citizenAirReport(list, uba, now = Date.now(), st = CA_STATION) {
  const m = citizenMedians(list, st.lat, st.lon, st.radius_km, now), hm = (uba && uba.hourly_means) || {};
  const off = (k) => (hm[k] && hm[k].latest ? num(hm[k].latest.value) : null), hour = (hm.PM25 && hm.PM25.latest && hm.PM25.latest.hour_start) || null;
  const pm25 = compareOne(m.pm25_median, off("PM25"), m.pm25_n), pm10 = compareOne(m.pm10_median, off("PM10"), m.pm10_n);
  const vs = [pm25.verdict, pm10.verdict].filter((v) => v !== "no_signal");
  return {
    sensor: "citizen_air", generated_at: new Date(now).toISOString(), station: { ...st, official_hour_start: hour },
    verdict: !vs.length ? "no_signal" : vs.every((v) => v === "agree") ? "agree" : "disagree",
    question: "Do the citizen street sensors around the official air station show the same fine dust as the station itself?",
    pm25, pm10, citizen_sensors_in_radius: m.sensors,
    how_to_use: "agree: quote the official value and say citizen sensors around it agree. disagree: say the readings disagree and quote both, with the official one first; do not pick the convenient number. citizen_higher in fog or high humidity is common for cheap optical sensors.",
    limits: `Official value is the latest UBA hourly mean (may lag up to 2 h); citizen value is the median of the newest readings (30 min) of outdoor Sensor.Community sensors within ${st.radius_km} km; at least ${CA_MIN_SENSORS} sensors needed. Cheap sensors are uncalibrated; neither number is a health rating.`,
    source: "Sensor.Community (data.sensor.community, ODbL); Umweltbundesamt (luftdaten.umweltbundesamt.de, dl-de/by-2-0)",
  };
}

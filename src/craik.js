// Датчик «Крейк» — в честь Кеннета Крейка (1914–1945), автора «The Nature of Explanation» (1943): ум строит малую модель действительности
// и с её помощью предсказывает события; модель хороша ровно настолько, насколько совпадает с событиями, которые она замещает.
// Мостик «Примета против показания»: календарное правило («Eisheilige», ледяные святые 11–15 мая) — это модель; температура почвы на станции DWD — то, что она замещает.
// Датчик показывает измеренное (почва на 5 и 10 см у ближайшей станции) рядом с правилом. Не говорит, когда сажать.
import { haversineKm } from "./radiation.js";
export const CRAIK = {
  name: "Kenneth Craik", years: "1914–1945",
  idea: "An internal model is useful only as far as it matches the events it stands for: check it against them when the surroundings change.",
  wiki: { en: "https://en.wikipedia.org/wiki/Kenneth_Craik", ru: "https://en.wikipedia.org/wiki/Kenneth_Craik" },
  note: "Named in his honour. Orb Studio is not connected with Craik's family or the University of Cambridge.",
};
export const CDC_SOIL = "https://opendata.dwd.de/climate_environment/CDC/observations_germany/climate/daily/soil_temperature/recent/";
export const CDC_STATIONS_URL = CDC_SOIL + "EB_Tageswerte_Beschreibung_Stationen.txt";
export const cdcDataUrl = (id) => CDC_SOIL + "tageswerte_EB_" + String(id).padStart(5, "0") + "_akt.zip";
export const CRAIK_ATTRIBUTION = "Quelle: Deutscher Wetterdienst (DWD), Climate Data Center (CDC), tägliche Stationsbeobachtungen Bodentemperatur, https://opendata.dwd.de/climate_environment/CDC/. Terms of use: https://opendata.dwd.de/climate_environment/CDC/Terms_of_use.pdf. Orb Studio only picks the station and the values and does not change them.";
export const CRAIK_FRESH_DAYS = 5, CRAIK_NEAR_KM = 80; // рабочие допущения, не пороги вердикта
export const EISHEILIGE = { name: "Eisheilige (Ice Saints)", dates: "11–15 May", kind: "calendar tradition, not a measurement" };
// Станции: строки «Stations_id von bis Höhe Breite Länge Name Land» (фиксированная ширина, шапка пропускается)
export function parseSoilStations(text) {
  const out = [];
  for (const ln of String(text || "").split(/\r?\n/)) {
    const m = /^\s*(\d{1,5})\s+(\d{8})\s+(\d{8})\s+(-?\d+)\s+(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s+(\S.*?)\s{2,}(\S.*?)\s*$/.exec(ln);
    if (!m) continue;
    const to = Date.UTC(+m[3].slice(0, 4), +m[3].slice(4, 6) - 1, +m[3].slice(6, 8));
    out.push({ id: m[1].padStart(5, "0"), from: m[2], to: m[3], to_ms: to, height_m: +m[4], lat: +m[5], lon: +m[6], name: m[7], state: m[8] });
  }
  return out;
}
export function nearestStation(stations, point, now = Date.now()) {
  const live = (stations || []).filter((s) => Number.isFinite(s.lat) && Number.isFinite(s.lon) && now - s.to_ms <= 10 * 864e5);
  if (!live.length) return null;
  const best = live.map((s) => ({ s, d: haversineKm(point, s) })).sort((a, b) => a.d - b.d)[0];
  return { ...best.s, distance_km: Math.round(best.d * 10) / 10 };
}
// Минимальное чтение zip: центральный каталог, первая запись с именем produkt_*.txt (или первая), метод 0 или 8
export async function unzipText(buf) {
  const u = buf instanceof Uint8Array ? buf : new Uint8Array(buf), v = new DataView(u.buffer, u.byteOffset, u.byteLength);
  let e = -1; for (let i = u.length - 22; i >= Math.max(0, u.length - 65557); i--) if (v.getUint32(i, true) === 0x06054b50) { e = i; break; }
  if (e < 0) throw new Error("zip: no end record");
  const n = v.getUint16(e + 10, true); let p = v.getUint32(e + 16, true); const entries = [];
  for (let i = 0; i < n; i++) {
    if (v.getUint32(p, true) !== 0x02014b50) throw new Error("zip: bad central entry");
    const nl = v.getUint16(p + 28, true), xl = v.getUint16(p + 30, true), cl = v.getUint16(p + 32, true);
    entries.push({ method: v.getUint16(p + 10, true), csize: v.getUint32(p + 20, true), off: v.getUint32(p + 42, true), name: new TextDecoder().decode(u.subarray(p + 46, p + 46 + nl)) });
    p += 46 + nl + xl + cl;
  }
  const ent = entries.find((x) => /^produkt_.*\.txt$/i.test(x.name)) || entries.find((x) => /\.txt$/i.test(x.name));
  if (!ent) throw new Error("zip: no text entry");
  const lh = ent.off, data = u.subarray(lh + 30 + v.getUint16(lh + 26, true) + v.getUint16(lh + 28, true), lh + 30 + v.getUint16(lh + 26, true) + v.getUint16(lh + 28, true) + ent.csize);
  if (ent.method === 0) return new TextDecoder().decode(data);
  if (ent.method !== 8) throw new Error("zip: method " + ent.method);
  return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text();
}
// Дневные значения: STATIONS_ID;MESS_DATUM;QN_2;V_TE002M;V_TE005M;V_TE010M;...; колонки ищем по имени, -999 = нет значения
export function parseSoil(text) {
  const lines = String(text || "").split(/\r?\n/).filter(Boolean); if (lines.length < 2) return [];
  const head = lines[0].split(";").map((x) => x.trim()), ix = (k) => head.indexOf(k);
  const iD = ix("MESS_DATUM"), i5 = ix("V_TE005M"), i10 = ix("V_TE010M"), iQ = ix("QN_2");
  if (iD < 0 || (i5 < 0 && i10 < 0)) return [];
  const val = (a, i) => { if (i < 0) return null; const x = parseFloat(String(a[i]).trim()); return Number.isFinite(x) && x > -990 ? x : null; };
  const out = [];
  for (const ln of lines.slice(1)) { const a = ln.split(";"), d = String(a[iD] || "").trim(); if (!/^\d{8}$/.test(d)) continue; out.push({ date: d.slice(0, 4) + "-" + d.slice(4, 6) + "-" + d.slice(6, 8), ts05: val(a, i5), ts10: val(a, i10), qn: iQ >= 0 ? val(a, iQ) : null }); }
  return out.sort((a, b) => (a.date < b.date ? -1 : 1));
}
const r1 = (x) => (x == null ? null : Math.round(x * 10) / 10);
export function craikReport(station, rows, now = Date.now(), point = null) {
  const base = { sensor: "craik", honour: CRAIK, generated_at: new Date(now).toISOString(), attribution: CRAIK_ATTRIBUTION,
    rule_of_thumb: { ...EISHEILIGE, today_inside_window: (() => { const d = new Date(now), m = d.getUTCMonth() + 1, dd = d.getUTCDate(); return m === 5 && dd >= 11 && dd <= 15; })() } };
  if (!station) return { ...base, verdict: "no_station", note: "No soil temperature station with recent data was found. Nothing is estimated." };
  const st = { id: station.id, name: station.name, state: station.state, height_m: station.height_m, distance_km: station.distance_km, near_enough: station.distance_km <= CRAIK_NEAR_KM };
  const have = (rows || []).filter((r) => r.ts05 != null || r.ts10 != null);
  if (!have.length) return { ...base, verdict: "not_read", station: st, note: "The station file had no readable soil values. Nothing is estimated." };
  const last = have[have.length - 1], ageDays = Math.floor((now - Date.parse(last.date + "T00:00:00Z")) / 864e5);
  const back = have.find((r) => Math.round((Date.parse(last.date) - Date.parse(r.date)) / 864e5) === 7), w7 = have.filter((r) => Date.parse(last.date) - Date.parse(r.date) < 7 * 864e5 && r.ts05 != null);
  return { ...base, verdict: ageDays > CRAIK_FRESH_DAYS ? "stale" : "measured", station: st, point,
    latest: { date: last.date, age_days: ageDays, soil_5cm_c: r1(last.ts05), soil_10cm_c: r1(last.ts10), quality_level: last.qn },
    last_7_days: { soil_5cm_min_c: w7.length ? r1(Math.min(...w7.map((r) => r.ts05))) : null, soil_5cm_max_c: w7.length ? r1(Math.max(...w7.map((r) => r.ts05))) : null, days_with_value: w7.length,
      soil_5cm_change_vs_7_days_earlier_c: back && back.ts05 != null && last.ts05 != null ? r1(last.ts05 - back.ts05) : null },
    reading: "Daily mean soil temperature at 5 and 10 cm depth at the nearest DWD station, next to a calendar rule of thumb. The rule says when frost usually ends; the reading says what the soil is now. Craik's point: check the model against what it stands for.",
    limits: "One station, not your plot: soil, shade and slope differ. A daily mean says nothing about tonight's air frost. The data are the latest quality-controlled-or-not DWD daily values. This sensor never says when to plant and gives no advice.",
  };
}

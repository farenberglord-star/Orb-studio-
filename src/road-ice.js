// «Дорога сейчас»: Берлин – Гамбург (A10, A24, A1). Температура самого покрытия и его состояние с дорожных метеостанций DWD
// (opendata.dwd.de, SWIS, BUFR, каждые 15 минут). Идея владельца «лёд на дороге», 29.12.2026.
// Датчик НЕ объявляет гололёд и никогда не пишет «льда нет»: на морозе правило ещё не проверено. Станция молчит — no_data, а не «сухо».
export const RI_BASE = "https://opendata.dwd.de/weather/weather_reports/road_weather_stations/";
export const RI_ATTR = "Source: Deutscher Wetterdienst (DWD), open data, road weather stations (SWIS). Decoded, filtered and rounded by Orb Studio.";
export const RI_ICE_CHECKED = false; // станет true только после сверки на настоящем морозе

// Станции по порядку пути. bridge — станция стоит на мосту; side — рядом с маршрутом, не на нём.
export const RI_STATIONS = [
  { g: "SP", id: "F348", road: "A10", name: "Dreieck Oranienburg" },
  { g: "SP", id: "F442", road: "A10", name: "Havelkanal", side: true },
  { g: "SP", id: "F351", road: "A24", name: "Fehrbellin" },
  { g: "SP", id: "F233", road: "A24", name: "Netzeband" },
  { g: "SP", id: "F136", road: "A24", name: "Karstedtshof" },
  { g: "SP", id: "F122", road: "A24", name: "Rapshagen" },
  { g: "MC", id: "B922", road: "A24", name: "Ruhner Berge" },
  { g: "MC", id: "B826", road: "A24", name: "Blievenstorf" },
  { g: "MC", id: "B822", road: "A24", name: "Ludwigslust" },
  { g: "MC", id: "B717", road: "A24", name: "Scharbower Berg" },
  { g: "MC", id: "B707", road: "A24", name: "Valluhner Sack" },
  { g: "SH", id: "A983", road: "A24", name: "Elbe-Lübeck-Kanal", bridge: true },
  { g: "SH", id: "A970", road: "A24", name: "Sachsenwald" },
  { g: "SH", id: "A961", road: "A24", name: "Kreuz Hamburg-Ost" },
  { g: "SH", id: "C590", road: "A1", name: "Glinder Au" },
  { g: "SH", id: "C334", road: "A1", name: "Bille", bridge: true },
  { g: "SH", id: "C311", road: "A1", name: "Norderelbe", bridge: true },
  { g: "SH", id: "C315", road: "A1", name: "Süderelbe", bridge: true },
  { g: "HV", id: "E270", road: "A1", name: "Buchholz" },
  { g: "HV", id: "E280", road: "A250", name: "Maschen", side: true },
  { g: "HJ", id: "C503", road: "HH", name: "Köhlbrandbrücke Ost", bridge: true, side: true },
  { g: "HJ", id: "C506", road: "HH", name: "Köhlbrandbrücke West", bridge: true, side: true },
];
export const RI_GROUPS = [...new Set(RI_STATIONS.map((s) => s.g))];
export const RI_CONDITION = { 0: "dry", 1: "moist", 2: "wet", 3: "rime", 4: "snow", 5: "ice", 6: "glaze", 7: "not_dry" };
const WINTER = new Set(["rime", "snow", "ice", "glaze"]);

// ---------- BUFR, издание 4: только шаблон дорожных станций ----------
// дескриптор → [бит, масштаб, опорное]; строки — 'S' + бит.
const EL = { 1018: ["S", 40], 1015: ["S", 160], 1241: ["S", 32], 1242: ["S", 40], 1243: [14, -2, 0], 2243: [6, 0, 0], 2244: [5, 0, 0], 2245: [4, 0, 0],
  4001: [12, 0, 0], 4002: [4, 0, 0], 4003: [6, 0, 0], 4004: [5, 0, 0], 4005: [6, 0, 0], 4025: [12, 0, -2048], 5001: [25, 5, -9000000], 6001: [26, 5, -18000000],
  7030: [17, 1, -4000], 7032: [16, 2, 0], 7061: [14, 2, 0], 8021: [5, 0, 0], 11001: [9, 0, 0], 11002: [12, 1, 0], 11041: [12, 1, 0], 11043: [9, 0, 0],
  12101: [16, 2, 0], 12103: [16, 2, 0], 12241: [16, 2, 0], 12242: [16, 2, 0], 13003: [7, 0, 0], 13011: [14, 1, -1], 13055: [8, 4, 0], 13241: [7, 3, 0],
  20001: [13, -1, 0], 20021: [30, 0, 0], 20024: [3, 0, 0], 20241: [4, 0, 0], 2242: [4, 0, 0], 31001: [8, 0, 0], 33005: [30, 0, 0] };
const SEQ = { 301011: [4001, 4002, 4003], 301012: [4004, 4005], 301021: [5001, 6001] };

export function decodeRoadBufr(buf) {
  const b = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  const u = (p, n) => { let v = 0; for (let i = 0; i < n; i++) v = v * 256 + b[p + i]; return v; };
  let s = -1; for (let i = 0; i + 8 < b.length && i < 400; i++) if (b[i] === 66 && b[i + 1] === 85 && b[i + 2] === 70 && b[i + 3] === 82) { s = i; break; }
  if (s < 0) throw new Error("no BUFR message");
  const total = u(s + 4, 3); if (b[s + 7] !== 4) throw new Error("BUFR edition " + b[s + 7]);
  if (s + total > b.length) throw new Error("BUFR message cut short");
  let p = s + 8; const hasOptional = b[p + 9] & 128; p += u(p, 3); if (hasOptional) p += u(p, 3);
  const len3 = u(p, 3), subsets = u(p + 4, 2), compressed = b[p + 6] & 64; if (compressed) throw new Error("compressed BUFR not supported");
  const desc = []; for (let q = p + 7; q + 1 < p + len3; q += 2) { const f = b[q] >> 6, x = b[q] & 63, y = b[q + 1]; if (f || x || y) desc.push(f * 100000 + x * 1000 + y); }
  p += len3; const end = (p + u(p, 3)) * 8; let bit = (p + 4) * 8;
  const read = (n) => { if (bit + n > end) throw new Error("BUFR data ended early"); let v = 0, ones = true; for (let i = 0; i < n; i++, bit++) { const k = (b[bit >> 3] >> (7 - (bit & 7))) & 1; v = v * 2 + k; if (!k) ones = false; } return ones && n > 1 ? null : v; };
  const text = (n) => { let t = ""; for (let i = 0; i < n; i += 8) { const c = read(8); if (c) t += String.fromCharCode(c); } return t.trim(); };
  const out = [];
  for (let k = 0; k < subsets; k++) {
    const row = {}; let dw = 0, ds = 0;
    const run = (list) => {
      for (let i = 0; i < list.length; i++) {
        const d = list[i], f = Math.floor(d / 100000), x = Math.floor(d / 1000) % 100, y = d % 1000;
        if (f === 0) {
          const e = EL[d]; if (!e) throw new Error("unknown BUFR element " + d);
          let v; if (e[0] === "S") v = text(e[1]); else { const raw = read(e[0] + dw); v = raw == null ? null : (raw + e[2]) / 10 ** (e[1] + ds); }
          (row[d] ||= []).push(v);
        } else if (f === 1) {
          let n = y, at = i + 1; if (y === 0) { n = read(EL[list[at]][0]); if (n == null) throw new Error("bad replication"); at++; }
          const body = list.slice(at, at + x); for (let r = 0; r < n; r++) run(body); i = at + x - 1;
        } else if (f === 2) { if (x === 1) dw = y ? y - 128 : 0; else if (x === 2) ds = y ? y - 128 : 0; else throw new Error("unknown BUFR operator " + d); }
        else { if (!SEQ[d]) throw new Error("unknown BUFR sequence " + d); run(SEQ[d]); }
      }
    };
    run(desc); out.push(row);
  }
  return out.map((r) => { const v = (d) => (r[d] ? r[d][0] : null);
    const c = (x) => (x == null ? null : Math.round((x - 273.15) * 10) / 10), t = [4001, 4002, 4003, 4004, 4005].map(v);
    return { id: v(1018), name: v(1015), highway: v(1242), lat: v(5001), lon: v(6001), at: t.some((x) => x == null) ? null : new Date(Date.UTC(t[0], t[1] - 1, t[2], t[3], t[4])).toISOString(),
      road: (r[12241] || []).map(c).filter((x) => x != null), condition: (r[20241] || []).filter((x) => x != null), air: c(v(12101)), dew: c(v(12103)) }; });
}

// ---------- имя свежего файла в папке группы ----------
export function newestFiles(html, n = 2) {
  const f = [...new Set([...String(html || "").matchAll(/href="([^"?/]+_\d{6}-\d{10}-[^"?/]*)"/g)].map((m) => m[1]))];
  return f.sort((a, b) => b.match(/-(\d{10})-/)[1].localeCompare(a.match(/-(\d{10})-/)[1])).slice(0, n);
}

// ---------- фильтр: правдоподобен ли замер ----------
// Летом асфальт бывает на 30° теплее воздуха, а холоднее — лишь на несколько градусов: отсюда несимметричный коридор.
export function plausibleRoad(t, air) {
  if (t == null || t < -35 || t > 65) return false;
  if (air == null || air < -40 || air > 45) return t !== 0;
  if (t === 0 && Math.abs(air) >= 4) return false; // застрявший ноль
  return t - air >= -10 && t - air <= 32;
}
const WET = ["dry", "moist", "not_dry", "wet", "rime", "snow", "ice", "glaze"];
export function judgeStation(st, m, now = Date.now()) {
  const base = { id: st.id, road: st.road, name: st.name, bridge: !!st.bridge, beside_route: !!st.side, road_c: null, air_c: null, condition: null, measured_at: null, age_min: null };
  if (!m || !m.at) return { ...base, status: "no_data", reason: "station not in the feed" };
  const age = Math.round((now - Date.parse(m.at)) / 60000), air = m.air != null && m.air > -40 && m.air < 45 ? m.air : null;
  const seen = { ...base, measured_at: m.at, age_min: Math.max(0, age) };
  if (!m.road.length && !m.condition.length) return { ...seen, air_c: air, status: "no_data", reason: "station sends no road reading" };
  if (age > 60 || age < -20) return { ...seen, status: "no_data", reason: age > 60 ? "last reading is older than an hour" : "reading carries a wrong time" };
  const good = m.road.filter((t) => plausibleRoad(t, air)), dropped = m.road.length - good.length;
  const road = good.length ? Math.min(...good) : null;
  let cond = m.condition.map((c) => RI_CONDITION[c]).filter(Boolean).sort((a, b) => WET.indexOf(b) - WET.indexOf(a)), note = null;
  // «Лёд» отбрасываем, только если его опровергает температура дороги, а без неё — тёплый воздух. Иначе показываем как сообщённое станцией.
  const warm = road != null ? road > 3 : air != null && air > 3;
  if (WINTER.has(cond[0]) && warm) { note = "winter_code_contradicted_by_temperature"; cond = cond.filter((c) => !WINTER.has(c)); }
  if (road == null && !cond.length) return { ...seen, air_c: air, status: "no_data", reason: note || "reading failed the plausibility check" };
  return { ...seen, status: road == null ? "condition_only" : "ok", road_c: road, air_c: air, condition: cond[0] || null, dropped_readings: dropped, ...(note ? { note } : {}) };
}

export function summarizeRoute(byGroup, now = Date.now()) {
  const stations = RI_STATIONS.map((s) => judgeStation(s, (byGroup[s.g] || []).find((m) => m.id === s.id), now));
  const t = stations.filter((s) => s.road_c != null), silent = stations.filter((s) => s.status === "no_data");
  if (silent.length === stations.length) return { ok: false, reason: "no station on the route has a usable reading" };
  const coldest = t.length ? t.reduce((a, b) => (b.road_c < a.road_c ? b : a)) : null;
  const winter = stations.filter((s) => WINTER.has(s.condition));
  return { ok: true, route: "Berlin – Hamburg (A10, A24, A1)", as_of: stations.map((s) => (s.status === "no_data" ? null : s.measured_at)).filter(Boolean).sort().pop(),
    verdict: winter.length ? "winter_surface_reported" : !coldest ? "no_road_temperature" : coldest.road_c <= 0 ? "road_at_or_below_zero" : coldest.road_c <= 3 ? "road_near_zero" : "measured_roads_above_3c",
    coldest: coldest && { name: coldest.name, road: coldest.road, road_c: coldest.road_c, measured_at: coldest.measured_at },
    counts: { stations: stations.length, with_road_temperature: t.length, condition_only: stations.filter((s) => s.status === "condition_only").length, no_data: silent.length, winter_surface: winter.length },
    bridges_without_data: silent.filter((s) => s.bridge).map((s) => s.name), ice_rule_checked_in_frost: RI_ICE_CHECKED, stations };
}

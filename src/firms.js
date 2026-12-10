// «Спутник видит огонь»: тепловые точки NASA FIRMS (VIIRS) над Германией.
// Спутник видит жар, а не причину: костёр, факел завода и лесной пожар для него одинаковы.
// «Не видит» ≠ «пожара нет»: облака, время пролёта (2–4 раза в сутки), маленький очаг.
export const FIRMS_KEY = "firms-v1", FIRMS_DAILY = "firms-daily-v1";
// Грубый контур Германии (lon, lat), точность у границы ~10 км
export const DE_POLY = [[6.0,53.5],[7.0,53.7],[8.0,53.9],[8.6,54.0],[8.3,55.06],[9.4,54.84],[10.0,54.6],[11.0,54.4],[11.6,54.2],[12.3,54.5],[13.4,54.7],[14.2,53.9],[14.4,53.3],[14.1,52.8],[14.7,52.1],[14.7,51.5],[15.0,51.0],[14.3,50.9],[13.0,50.4],[12.1,50.3],[12.5,49.8],[13.4,49.2],[13.8,48.8],[13.4,48.5],[12.8,48.2],[13.0,47.5],[12.2,47.7],[11.0,47.4],[10.2,47.3],[9.6,47.5],[8.6,47.65],[7.6,47.6],[7.5,48.1],[8.2,48.97],[6.4,49.2],[6.1,50.1],[6.1,50.8],[5.9,51.0],[6.2,51.9],[6.9,52.2],[7.0,52.6],[7.2,53.2],[6.9,53.4]];
export const DE_BBOX = [5.8, 47.2, 15.1, 55.1];
export const CITIES = [["Hamburg", 53.55, 9.99], ["Berlin", 52.52, 13.40], ["München", 48.14, 11.58], ["Köln", 50.94, 6.96], ["Frankfurt", 50.11, 8.68], ["Leipzig", 51.34, 12.37], ["Hannover", 52.37, 9.74], ["Stuttgart", 48.78, 9.18]];
export function inDE(lat, lon) {
  if (lon < DE_BBOX[0] || lon > DE_BBOX[2] || lat < DE_BBOX[1] || lat > DE_BBOX[3]) return false;
  let ins = false;
  for (let i = 0, j = DE_POLY.length - 1; i < DE_POLY.length; j = i++) { const [xi, yi] = DE_POLY[i], [xj, yj] = DE_POLY[j]; if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) ins = !ins; }
  return ins;
}
export function km(a, b, c, d) { const R = 6371, r = Math.PI / 180, x = Math.sin(((c - a) * r) / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(((d - b) * r) / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); }
// CSV FIRMS (VIIRS): latitude,longitude,bright_ti4,scan,track,acq_date,acq_time,satellite,instrument,confidence,version,bright_ti5,frp,daynight
export function parseFirms(text) {
  const lines = String(text || "").trim().split(/\r?\n/); if (lines.length < 2) return [];
  const h = lines[0].split(","), ix = (n) => h.indexOf(n), out = [];
  const iLa = ix("latitude"), iLo = ix("longitude"), iD = ix("acq_date"), iT = ix("acq_time"), iS = ix("satellite"), iC = ix("confidence"), iF = ix("frp"), iN = ix("daynight");
  if (iLa < 0 || iLo < 0 || iD < 0) return [];
  for (let k = 1; k < lines.length; k++) {
    const c = lines[k].split(","), lat = +c[iLa], lon = +c[iLo]; if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
    const conf = String(c[iC] || "").trim().toLowerCase(); if (conf === "l" || conf === "low" || (/^\d+$/.test(conf) && +conf < 30)) continue;   // низкую уверенность не берём
    const t = String(c[iT] || "0").padStart(4, "0"), at = Date.parse(`${c[iD]}T${t.slice(0, 2)}:${t.slice(2)}:00Z`); if (!Number.isFinite(at)) continue;
    out.push({ lat, lon, at, frp: +c[iF] || 0, sat: c[iS] || "", night: c[iN] === "N" });
  }
  return out;
}
// Соседние срабатывания (до 1,5 км, один пролёт или соседние) — один очаг
export function clusters(points) {
  const ps = [...points].sort((a, b) => b.frp - a.frp), out = [];
  for (const p of ps) {
    const c = out.find((x) => km(x.lat, x.lon, p.lat, p.lon) <= 1.5);
    if (c) { c.n++; c.frp = Math.max(c.frp, p.frp); c.first = Math.min(c.first, p.at); c.last = Math.max(c.last, p.at); }
    else out.push({ lat: Math.round(p.lat * 1000) / 1000, lon: Math.round(p.lon * 1000) / 1000, frp: p.frp, n: 1, first: p.at, last: p.at });
  }
  return out;
}
const median = (a) => { if (!a.length) return null; const b = [...a].sort((x, y) => x - y), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; };
const iso = (t) => new Date(t).toISOString();
// daily: {"2026-12-10": число очагов за этот день}; дополняется при каждом обновлении
export function updateDaily(daily, points, nowMs) {
  const d = { ...(daily || {}) }, by = {};
  for (const p of points) { const k = iso(p.at).slice(0, 10); (by[k] ||= []).push(p); }
  for (const [k, ps] of Object.entries(by)) d[k] = Math.max(d[k] || 0, clusters(ps).length);
  const cut = iso(nowMs - 90 * 864e5).slice(0, 10); for (const k of Object.keys(d)) if (k < cut) delete d[k];
  return d;
}
export function summary(points, daily, nowMs = Date.now()) {
  const day = points.filter((p) => p.at > nowMs - 864e5 && inDE(p.lat, p.lon)), hs = clusters(day);
  const today = iso(nowMs).slice(0, 10), past = Object.entries(daily || {}).filter(([k]) => k < today).sort().slice(-30).map(([, v]) => v);
  const norm = past.length >= 7 ? median(past) : null, strong = hs.filter((h) => h.frp >= 10).length;
  const lastPass = points.length ? Math.max(...points.map((p) => p.at)) : null;
  let status = "learning";
  if (!points.length) status = "no_data";
  else if (norm != null) status = hs.length >= Math.max(2.5 * norm, norm + 8) ? "unusual_high" : "usual";
  const week = Object.entries(daily || {}).sort().slice(-7).map(([date, n]) => ({ date, hotspots: n }));
  return { status, hotspots_24h: hs.length, strong_24h: strong, detections_24h: day.length, norm_per_day: norm, history_days: past.length,
    last_pass_utc: lastPass ? iso(lastPass) : null, pass_age_h: lastPass ? Math.round(((nowMs - lastPass) / 36e5) * 10) / 10 : null, week,
    hotspots: hs.sort((a, b) => b.frp - a.frp).slice(0, 300).map((h) => ({ lat: h.lat, lon: h.lon, frp_mw: Math.round(h.frp * 10) / 10, detections: h.n, last_utc: iso(h.last) })) };
}
// Проверка слуха: есть ли тепловая точка в радиусе r км за последние hours часов
export function checkRumour(points, lat, lon, radiusKm = 5, hours = 6, nowMs = Date.now()) {
  const r = Math.max(1, Math.min(25, radiusKm)), H = Math.max(1, Math.min(24, hours));
  const near = points.filter((p) => p.at > nowMs - H * 36e5 && km(lat, lon, p.lat, p.lon) <= r).map((p) => ({ ...p, dist_km: Math.round(km(lat, lon, p.lat, p.lon) * 10) / 10 }));
  const passes = [...new Set(points.filter((p) => p.at > nowMs - H * 36e5).map((p) => p.at))].length;
  const lastPass = points.length ? Math.max(...points.map((p) => p.at)) : null;
  const seen = near.length > 0, top = near.sort((a, b) => a.dist_km - b.dist_km)[0];
  return { seen, verdict: seen ? "heat_seen" : "not_seen", radius_km: r, hours: H, detections: near.length,
    nearest: top ? { lat: top.lat, lon: top.lon, dist_km: top.dist_km, frp_mw: top.frp, at_utc: iso(top.at) } : null,
    last_pass_utc: lastPass ? iso(lastPass) : null, satellite_passes_in_window: passes,
    note_ru: seen ? "Спутник видит жар рядом. Причину он не знает: это может быть пожар, факел завода или костёр." : "Спутник жара не видит. Это не значит, что пожара нет: облака, время пролёта или маленький очаг.",
    note_en: seen ? "The satellite sees heat nearby. It cannot tell the cause: fire, industrial flare or bonfire." : "No heat seen. That does not mean there is no fire: clouds, pass timing or a small blaze." };
}

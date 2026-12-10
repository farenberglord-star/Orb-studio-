// «Видна ли страна в маршрутах интернета»: RIPEstat country-resource-stats (RIPE NCC, RIS, без ключа).
// Сколько IPv4-префиксов и автономных систем (ASN) страны видно в глобальной таблице маршрутов BGP — сегодня против медианы прошлых 7 дней.
// Дополняет IODA/OONI: те видят пропажу трафика и блокировки, этот — пропажу самих маршрутов. Падение маршрутов ≠ отключение (бывает агрегация префиксов),
// а целые маршруты ≠ «всё работает» (блокировки по DNS/HTTP маршруты не трогают). Перехваты префиксов (hijack) этот датчик не ловит.
export const API = "https://stat.ripe.net/data/country-resource-stats/data.json";
export const ATTRIBUTION = "RIPEstat Data API (RIPE NCC), country-resource-stats from the Routing Information Service (RIS), https://stat.ripe.net";
export const COUNTRIES = [["DE", "Germany"], ["UA", "Ukraine"], ["RU", "Russia"], ["IR", "Iran"], ["IL", "Israel"], ["TR", "Türkiye"]];
export const DROP_PCT = 5; // меньше чем на 5 % ниже медианы недели — обычные колебания
export function url(cc, now = Date.now(), days = 8) {
  const st = new Date(now - days * 864e5).toISOString().slice(0, 16);
  return `${API}?resource=${cc.toLowerCase()}&starttime=${st}&resolution=1d&sourceapp=orbstudio`;
}
const num = (v) => { const x = Number(v); return v != null && v !== "" && Number.isFinite(x) ? x : null; };
// Ответ RIPEstat: data.stats — массив точек { timeline: [{ starttime, endtime }], asns_ris, v4_prefixes_ris, v6_prefixes_ris, ... };
// на случай другой формы принимаем и один объект stats с отдельным data.timeline.
export function points(body) {
  const d = body && (body.data || body), s = d && d.stats;
  const arr = Array.isArray(s) ? s : s && typeof s === "object" ? [{ ...s, timeline: s.timeline || d.timeline }] : [];
  return arr.map((p) => {
    const tl = Array.isArray(p.timeline) ? p.timeline[p.timeline.length - 1] : p.timeline || {};
    const t = Date.parse(tl && (tl.endtime || tl.starttime) ? (tl.endtime || tl.starttime) + (/[zZ+]/.test(tl.endtime || tl.starttime) ? "" : "Z") : "");
    return { t: Number.isFinite(t) ? t : null, v4: num(p.v4_prefixes_ris), v6: num(p.v6_prefixes_ris), asns: num(p.asns_ris) };
  }).filter((p) => p.t != null && (p.v4 != null || p.asns != null)).sort((a, b) => a.t - b.t);
}
const median = (xs) => { const a = xs.filter((x) => x != null).sort((p, q) => p - q); if (!a.length) return null; const m = a.length >> 1; return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2; };
const pct = (now, base) => (now != null && base ? Math.round(((now - base) / base) * 1000) / 10 : null);
export function country(cc, name, body) {
  const ps = points(body);
  if (!ps.length) return { country: cc, name, status: "no_signal", note: "RIPEstat returned no routing points for this country. Not zero: no data." };
  const last = ps[ps.length - 1], prev = ps.slice(0, -1);
  if (prev.length < 3) return { country: cc, name, status: "learning", as_of_utc: new Date(last.t).toISOString(), v4_prefixes: last.v4, asns: last.asns };
  const mv4 = median(prev.map((p) => p.v4)), mas = median(prev.map((p) => p.asns));
  const dv4 = pct(last.v4, mv4), das = pct(last.asns, mas);
  const worst = Math.min(dv4 ?? 0, das ?? 0);
  return { country: cc, name, as_of_utc: new Date(last.t).toISOString(),
    v4_prefixes: last.v4, v4_prefixes_week_median: mv4, v4_change_pct: dv4,
    asns: last.asns, asns_week_median: mas, asns_change_pct: das, v6_prefixes: last.v6,
    status: worst <= -DROP_PCT ? "fewer_routes" : "usual" };
}
export function summarize(list) {
  const ok = list.filter((c) => c.status === "usual" || c.status === "fewer_routes");
  if (!ok.length) return { ok: false, reason: "RIPEstat gave no usable country" };
  return { ok: true, countries: list, fewer_routes: list.filter((c) => c.status === "fewer_routes").map((c) => c.country), threshold_pct: DROP_PCT };
}

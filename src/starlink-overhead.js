// Спутники Starlink над Гамбургом (15.12.2026, просьба владельца) — живые данные для баннера Starlink (public/sl-globe.js).
// Источник — средние элементы орбит CelesTrak (GP, формат TLE, группа starlink). Здесь только разбор и расчёт; сеть — в worker.js.
// Расчёт упрощённый: кеплерова орбита + вековые поправки J2 (прецессия узла и перигея) + торможение из поля ndot TLE.
// Это не полный SGP4: сверка с SGP4 (satellite.js) 15.12.2026 на сроке до 48 ч от эпохи — расхождение 6–12 км, угол над горизонтом совпадает до 0,01°.
// Для баннера и подсчёта «над нами» достаточно, для слежения — нет.

const MU = 398600.4418 * 3600; // км³/мин²
const RE = 6378.137, J2 = 1.08262668e-3, F = 1 / 298.257223563, E2 = F * (2 - F);
const TAU = 2 * Math.PI, D = Math.PI / 180;
export const HAMBURG = { name: "Hamburg", lat: 53.55, lon: 9.99, alt_km: 0.01 };

// TLE: строка 1 — номер NORAD, эпоха, ndot/2; строка 2 — наклонение, узел, e, перигей, средняя аномалия, среднее движение.
export function parseTle(text) {
  const lines = String(text || "").split(/\r?\n/).map((l) => l.trimEnd()).filter(Boolean), out = [];
  for (let i = 0; i < lines.length; i++) {
    const l1 = lines[i], l2 = lines[i + 1];
    if (!l1 || !l2 || l1[0] !== "1" || l2[0] !== "2" || l1.length < 63 || l2.length < 63) continue;
    const name = i > 0 && lines[i - 1][0] !== "1" && lines[i - 1][0] !== "2" ? lines[i - 1].trim() : null;
    const yy = +l1.slice(18, 20), day = +l1.slice(20, 32);
    const year = yy < 57 ? 2000 + yy : 1900 + yy;
    const epoch = Date.UTC(year, 0, 1) + (day - 1) * 864e5;
    const el = {
      id: +l1.slice(2, 7), name, epoch,
      ndot2: +l1.slice(33, 43), // об/сутки², это уже ndot/2
      inc: +l2.slice(8, 16), raan: +l2.slice(17, 25), ecc: +("0." + l2.slice(26, 33).trim()),
      argp: +l2.slice(34, 42), m: +l2.slice(43, 51), n: +l2.slice(52, 63),
    };
    if ([el.id, epoch, el.inc, el.raan, el.ecc, el.argp, el.m, el.n].every(Number.isFinite) && el.n > 0) out.push(el);
    i++;
  }
  return out;
}

// Компактная форма для общего кэша D1: [id, epoch, inc, raan, ecc, argp, m, n, ndot2]
export const pack = (els) => els.map((e) => [e.id, e.epoch, e.inc, e.raan, e.ecc, e.argp, e.m, e.n, e.ndot2]);
export const unpack = (rows) => (rows || []).map((r) => ({ id: r[0], epoch: r[1], inc: r[2], raan: r[3], ecc: r[4], argp: r[5], m: r[6], n: r[7], ndot2: r[8] }));

function gmst(tMs) { // звёздное время по Гринвичу, радианы
  const jd = tMs / 864e5 + 2440587.5, d = jd - 2451545.0;
  return ((280.46061837 + 360.98564736629 * d) % 360 + 360) % 360 * D;
}

// Положение в земной системе (ECEF, км) на момент tMs
export function propagate(e, tMs) {
  const dt = (tMs - e.epoch) / 6e4; // минуты от эпохи
  const n0 = e.n * TAU / 1440, a = Math.cbrt(MU / (n0 * n0)), ecc = e.ecc, inc = e.inc * D;
  const p = a * (1 - ecc * ecc), k = 1.5 * J2 * (RE / p) ** 2 * n0, si = Math.sin(inc);
  const raan = e.raan * D - k * Math.cos(inc) * dt, argp = e.argp * D + k * (2 - 2.5 * si * si) * dt;
  const M = e.m * D + n0 * dt + (e.ndot2 || 0) * TAU * (dt / 1440) ** 2;
  let E = M; for (let j = 0; j < 8; j++) E -= (E - ecc * Math.sin(E) - M) / (1 - ecc * Math.cos(E));
  const xp = a * (Math.cos(E) - ecc), yp = a * Math.sqrt(1 - ecc * ecc) * Math.sin(E);
  const cw = Math.cos(argp), sw = Math.sin(argp), cO = Math.cos(raan), sO = Math.sin(raan), ci = Math.cos(inc);
  const x = (cO * cw - sO * sw * ci) * xp + (-cO * sw - sO * cw * ci) * yp;
  const y = (sO * cw + cO * sw * ci) * xp + (-sO * sw + cO * cw * ci) * yp;
  const z = (sw * si) * xp + (cw * si) * yp;
  const g = gmst(tMs), cg = Math.cos(g), sg = Math.sin(g);
  return [cg * x + sg * y, -sg * x + cg * y, z];
}

export function geodetic(r) {
  const [x, y, z] = r, lon = Math.atan2(y, x), pr = Math.hypot(x, y);
  let lat = Math.atan2(z, pr * (1 - E2)), N = RE;
  for (let j = 0; j < 5; j++) { const s = Math.sin(lat); N = RE / Math.sqrt(1 - E2 * s * s); lat = Math.atan2(z + E2 * N * s, pr); }
  const alt = pr / Math.cos(lat) - N;
  return { lat: lat / D, lon: lon / D, alt };
}

function observer(place) {
  const la = place.lat * D, lo = place.lon * D, s = Math.sin(la), N = RE / Math.sqrt(1 - E2 * s * s), h = place.alt_km || 0;
  return { r: [(N + h) * Math.cos(la) * Math.cos(lo), (N + h) * Math.cos(la) * Math.sin(lo), (N * (1 - E2) + h) * s], la, lo };
}

// Угол над горизонтом и азимут спутника для наблюдателя
export function lookAngles(r, place) {
  const o = observer(place), dx = r[0] - o.r[0], dy = r[1] - o.r[1], dz = r[2] - o.r[2];
  const sl = Math.sin(o.la), cl = Math.cos(o.la), so = Math.sin(o.lo), co = Math.cos(o.lo);
  const east = -so * dx + co * dy, north = -sl * co * dx - sl * so * dy + cl * dz, up = cl * co * dx + cl * so * dy + sl * dz;
  const range = Math.hypot(dx, dy, dz);
  return { el: Math.asin(up / range) / D, az: ((Math.atan2(east, north) / D) + 360) % 360, range };
}

const r1 = (v) => Math.round(v * 10) / 10, r2 = (v) => Math.round(v * 100) / 100;

// Кто сейчас над местом выше minEl градусов; для каждого — положение сейчас и через step секунд (баннер двигает точки между опросами)
export function overhead(els, { now = Date.now(), place = HAMBURG, minEl = 10, step = 60, max = 250, maxAgeDays = 10 } = {}) {
  const fresh = (els || []).filter((e) => Math.abs(now - e.epoch) < maxAgeDays * 864e5);
  if (!fresh.length) return { status: "no_data", place, min_elevation: minEl, count: null, sats: [] };
  const vis = [];
  for (const e of fresh) {
    const r = propagate(e, now);
    if (!r.every(Number.isFinite)) continue;
    const la = lookAngles(r, place);
    if (la.el < minEl) continue;
    const g = geodetic(r), g2 = geodetic(propagate(e, now + step * 1000));
    if (g.alt < 150 || g.alt > 2500) continue; // сошедшие с орбиты или ошибочные элементы
    vis.push({ id: e.id, lat: r2(g.lat), lon: r2(g.lon), lat2: r2(g2.lat), lon2: r2(g2.lon), alt: Math.round(g.alt), el: r1(la.el), az: Math.round(la.az) });
  }
  vis.sort((a, b) => b.el - a.el);
  const epochs = fresh.map((e) => e.epoch).sort((a, b) => a - b), median = epochs[epochs.length >> 1];
  return {
    status: "ok", place, min_elevation: minEl, count: vis.length, overhead_25deg: vis.filter((s) => s.el >= 25).length,
    in_orbit_elements: fresh.length, step, computed_at: new Date(now).toISOString(),
    elements_median_age_h: r1((now - median) / 3600e3),
    source: "CelesTrak GP elements (group starlink)", source_url: "https://celestrak.org/NORAD/elements/gp.php?GROUP=starlink&FORMAT=tle",
    method: "Kepler orbit + J2 secular drift + ndot drag term from mean elements; not full SGP4, checked against SGP4: 6-12 km within 48 h of epoch — fine for counting, not for tracking",
    sats: vis.slice(0, max),
  };
}

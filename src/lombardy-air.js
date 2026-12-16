// Воздух Ломбардии: NO2 по часам, PM10 и PM2.5 по суткам на трёх станциях (Милан, Бергамо, Брешия).
// Источник — ARPA Lombardia на портале dati.lombardia.it (Socrata), набор nicp-bhqi «Dati sensori aria», лицензия CC0 1.0, без ключа.
// Проверка Grok-бота 16.12.2026 и тест доступа из воркера в тот же день; «да» владельца 16.12.2026.
// Время в поле data — «ora solare» (CET, UTC+1 круглый год); для nicp-bhqi это принято по аналогии с соседними наборами ARPA.
// PM в валидированном наборе только суточные. Данные года предварительные до 30.03 следующего года. stato=NA (valore -9999) — невалидно, не ноль.
export const BASE = "https://www.dati.lombardia.it/resource/";
export const DATASET = "nicp-bhqi";
export const REGISTRY = "ib47-atvt";
export const ATTRIBUTION = "ARPA Lombardia, dati.lombardia.it — 'Dati sensori aria' (nicp-bhqi), CC0 1.0. Provisional data for the current year until 30 March of the following year.";

// ID датчиков проверены Grok-ботом по набору nicp-bhqi (storico=N) и тестом из воркера 16.12.2026.
export const STATIONS = [
  { city: "Milano", station: "Milano - via Marche", province: "MI", no2: "5504", pm10: "20429", pm25: "20529" },
  { city: "Bergamo", station: "Bergamo - via Meucci", province: "BG", no2: "5586", pm10: "6931", pm25: "10399" },
  { city: "Brescia", station: "Brescia - Villaggio Sereno", province: "BS", no2: "30163", pm10: "9961", pm25: "9984" },
];
// Нормы ЕС, действующие сейчас: Directive 2008/50/EC, Annex XI B. Новая директива (EU) 2024/2881 ужесточает их с 2030 года.
export const EU_LIMITS = {
  no2_1h: { value: 200, unit: "µg/m³", allowed_per_year: 18, basis: "Directive 2008/50/EC, Annex XI B (in force; stricter limits under Directive (EU) 2024/2881 apply from 2030)" },
  pm10_24h: { value: 50, unit: "µg/m³", allowed_per_year: 35, basis: "Directive 2008/50/EC, Annex XI B (in force; stricter limits under Directive (EU) 2024/2881 apply from 2030)" },
};

const ALL = () => STATIONS.flatMap((s) => [s.no2, s.pm10, s.pm25]);
const inList = (ids) => "idsensore in(" + ids.map((x) => "'" + x + "'").join(",") + ")";
// Метка времени в CET (UTC+1) в формате набора: 2026-12-16T16:00:00
export const cetStamp = (ms) => new Date(ms + 3600e3).toISOString().slice(0, 19);
export const cetToUtc = (s) => { const t = Date.parse(String(s || "").slice(0, 19) + "+01:00"); return Number.isFinite(t) ? t : null; };
const iso = (t) => (t == null ? null : new Date(t).toISOString().replace(".000Z", "Z"));

export function urls(now = Date.now()) {
  const q = (o) => BASE + DATASET + ".json?" + new URLSearchParams(o);
  return {
    no2: q({ $where: inList(STATIONS.map((s) => s.no2)) + " AND data >= '" + cetStamp(now - 30 * 3600e3) + "'", $order: "data DESC", $limit: "500" }),
    pm: q({ $where: inList(STATIONS.flatMap((s) => [s.pm10, s.pm25])) + " AND data >= '" + cetStamp(now - 16 * 864e5) + "'", $order: "data DESC", $limit: "500" }),
    registry: BASE + REGISTRY + ".json?" + new URLSearchParams({ $where: inList(ALL()), $limit: "50" }),
  };
}

const val = (r) => { const v = Number(r && r.valore); return r && r.stato === "VA" && Number.isFinite(v) && v > -9000 ? v : null; };
const r1 = (x) => (x == null ? null : Math.round(x * 10) / 10);
const median = (a) => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

function series(rows, id) {
  const out = [];
  for (const r of rows || []) if (String(r.idsensore) === id) { const t = cetToUtc(r.data); if (t != null) out.push({ t, v: val(r), stato: r.stato || null }); }
  return out.sort((a, b) => b.t - a.t);
}

function no2Block(rows, id, now) {
  const s = series(rows, id), newest = s[0] ? s[0].t : null;
  const win = newest == null ? [] : s.filter((x) => x.t > newest - 24 * 3600e3);
  const ok = win.filter((x) => x.v != null).map((x) => x.v);
  const latest = s.find((x) => x.v != null) || null;
  return { sensor: id, latest: latest ? { at: iso(latest.t), value: r1(latest.v) } : null,
    window_24h: { rows: win.length, valid: ok.length, invalid: win.filter((x) => x.v == null).length,
      mean: ok.length ? r1(ok.reduce((n, x) => n + x, 0) / ok.length) : null, max: ok.length ? r1(Math.max(...ok)) : null,
      hours_above_eu_1h_limit: ok.filter((x) => x > EU_LIMITS.no2_1h.value).length },
    status: latest ? "ok" : "no_signal" };
}

function dailyBlock(rows, id, limit) {
  const s = series(rows, id);
  const days = s.slice(0, 14), ok = days.filter((x) => x.v != null);
  const latest = s.find((x) => x.v != null) || null;
  const b = { sensor: id, latest: latest ? { day: cetDay(latest.t), value: r1(latest.v) } : null,
    window_14d: { days: days.length, valid: ok.length, median: r1(median(ok.map((x) => x.v))), max: ok.length ? r1(Math.max(...ok.map((x) => x.v))) : null },
    status: latest ? "ok" : "no_signal" };
  if (limit) b.window_14d.days_above_eu_daily_limit = ok.filter((x) => x.v > limit).length;
  return b;
}
const cetDay = (t) => new Date(t + 3600e3).toISOString().slice(0, 10);

export function summarize(no2Rows, pmRows, regRows, now = Date.now()) {
  if (!Array.isArray(no2Rows) && !Array.isArray(pmRows)) return { ok: false, reason: "ARPA Lombardia did not answer" };
  const reg = {};
  for (const r of Array.isArray(regRows) ? regRows : []) reg[String(r.idsensore)] = r;
  const stations = STATIONS.map((s) => {
    const g = reg[s.no2] || reg[s.pm10] || {};
    const lat = Number(g.lat), lon = Number(g.lng);
    return { city: s.city, province: s.province, station: g.nomestazione || s.station,
      lat: Number.isFinite(lat) ? lat : null, lon: Number.isFinite(lon) ? lon : null,
      no2_hourly: no2Block(no2Rows, s.no2, now),
      pm10_daily: dailyBlock(pmRows, s.pm10, EU_LIMITS.pm10_24h.value),
      pm25_daily: dailyBlock(pmRows, s.pm25, null) };
  });
  const newest = Math.max(...stations.map((s) => (s.no2_hourly.latest ? Date.parse(s.no2_hourly.latest.at) : -Infinity)));
  const newestDay = stations.map((s) => s.pm10_daily.latest && s.pm10_daily.latest.day).filter(Boolean).sort().pop() || null;
  if (!Number.isFinite(newest) && !newestDay) return { ok: false, reason: "no valid rows for the stations" };
  return { ok: true, region: "Lombardy (Italy)", unit: "µg/m³",
    latest_measurement_at: Number.isFinite(newest) ? iso(newest) : null,
    lag_hours: Number.isFinite(newest) ? r1((now - newest) / 3600e3) : null,
    latest_pm_day: newestDay, time_basis: "ARPA timestamps are CET (UTC+1, no summer time); converted to UTC here. For this dataset CET is assumed from ARPA's sibling datasets.",
    eu_limits: EU_LIMITS, stations };
}

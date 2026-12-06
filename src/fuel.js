// Цены на топливо: Гамбург и пригороды. Данные: Tankerkönig.de (MTS-K, Bundeskartellamt), CC BY 4.0, «Tankerkönig.de».
// Условия API: атрибуция CC BY 4.0 со ссылкой на tankerkoenig.de; радиус не больше 25 км; без массового обхода;
// опрос не чаще раза в 5 минут (общий кэш в D1 на 6 минут для всех посетителей); сырой набор оптом дальше не отдаём.
// Ключ TANKERKOENIG_KEY живёт только в секретах воркера и никогда не попадает в ответ.
// «Паспорт данных»: только фильтрует и помечает, цены не меняет.
export const FUEL_ATTRIBUTION = "Tankerkönig.de, CC BY 4.0";
export const FUEL_CENTER = { lat: 53.5, lng: 9.98 }; // Гамбург и южные пригороды (Харбург, Букстехуде, Винзен)
export const FUEL_STADE = { lat: 53.5993, lng: 9.4764 }; // второй круг: Стаде (владелец, 06.12.2026), считается отдельно от Гамбурга
export const FUEL_RADIUS_KM = 25;                   // потолок условий API
export const FUEL_TTL_MS = 6 * 60e3;                // не чаще раза в 5 минут
export const FUEL_KEY = "fuel-hamburg-v2";
export const FUEL_TYPES = ["diesel", "e5", "e10"];
export const FUEL_RANGE = { diesel: [1.2, 5.0], e5: [1.3, 5.0], e10: [1.25, 5.0] }; // рабочие допущения паспорта; потолок 5,0 только отсекает опечатки (учения 06.12.2026: при 2,6 скачок цены выше 3,30 отбрасывался целиком и датчик слеп)
export const FUEL_ALERT = { diesel: 2.6, e5: 2.8, e10: 2.75 };   // «слишком дорого»: цена не отбрасывается, а считается отдельно
export const FUEL_ALERT_MEDIAN = { diesel: 2.5 };                 // дизель в среднем выше этого — сигнал
export const FUEL_ALERT_SHARE = 1 / 3;                            // или столько заправок выше FUEL_ALERT
export const FUEL_OUTLIER = 0.12;                   // отклонение от медианы соседей, при котором цена считается выбросом
export const FUEL_TOP = 10;

const median = (a) => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const clean = (s, n) => String(s == null ? "" : s).replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, n);

// Паспорт одного вида топлива. Вход — станции Tankerkönig (type=all). Выход: что прошло и что отсеяно с причиной.
export function fuelPassport(stations, fuel) {
  const rejected = { closed: 0, no_price: 0, out_of_range: 0, outlier: 0 };
  const examples = [];
  const note = (s, reason, v) => { rejected[reason]++; if (examples.length < 6) examples.push({ name: clean(s.brand || s.name, 40), place: clean(s.place, 30), reason, price: typeof v === "number" ? v : null }); };
  const ok = [];
  for (const s of Array.isArray(stations) ? stations : []) {
    if (!s || typeof s !== "object") continue;
    const v = s[fuel];
    if (s.isOpen === false) { note(s, "closed", v); continue; }
    if (typeof v !== "number" || !Number.isFinite(v) || v <= 0) { note(s, "no_price", v); continue; }
    const [lo, hi] = FUEL_RANGE[fuel];
    if (v < lo || v > hi) { note(s, "out_of_range", v); continue; }
    ok.push(s);
  }
  const alertAt = FUEL_ALERT[fuel], above = ok.filter((s) => s[fuel] >= alertAt).length; // считаем до отсева выбросов: ранний скачок у меньшинства не должен пропасть
  const med0 = ok.length ? median(ok.map((s) => s[fuel])) : null;
  const kept = [];
  for (const s of ok) { if (Math.abs(s[fuel] - med0) / med0 > FUEL_OUTLIER) note(s, "outlier", s[fuel]); else kept.push(s); }
  const bounds = med0 == null ? null : { low: Math.round(med0 * (1 - FUEL_OUTLIER) * 1000) / 1000, high: Math.round(med0 * (1 + FUEL_OUTLIER) * 1000) / 1000 };
  kept.sort((a, b) => a[fuel] - b[fuel]);
  const total = (Array.isArray(stations) ? stations : []).length;
  return {
    fuel, stations_total: total, stations_passed: kept.length, rejected, outlier_bounds: bounds, rejected_examples: examples,
    alert: { price_eur: alertAt, stations_at_or_above: above, share: ok.length ? Math.round((above / ok.length) * 1000) / 1000 : null, of: ok.length },
    median: kept.length ? Math.round(median(kept.map((s) => s[fuel])) * 1000) / 1000 : null,
    lowest: kept.length ? kept[0][fuel] : null,
    top: kept.slice(0, FUEL_TOP).map((s) => ({ name: clean(s.brand || s.name, 40), place: clean(s.place, 30), street: clean(s.street, 40), price: s[fuel] })),
  };
}

export function fuelReport(stations, fetchedAt, stade) {
  const r = { status: "ok", area: "Hamburg and suburbs (25 km around central Hamburg and its southern outskirts)", fetched_at: new Date(fetchedAt).toISOString(), cache_minutes: 6,
    source: { name: "Tankerkönig.de", url: "https://www.tankerkoenig.de", license: "CC BY 4.0", origin: "Markttransparenzstelle für Kraftstoffe (MTS-K), Bundeskartellamt" },
    attribution: FUEL_ATTRIBUTION, fuels: {},
    passport: { rules: ["closed stations are dropped", "missing or zero prices are dropped", "prices outside a plausible range (typo guard, up to 5 EUR/l) are dropped", "prices more than 12% from the median of all stations are flagged as outliers and dropped"],
      note: "The passport only filters and flags; it never changes a price. Prices at or above the alert level (diesel 2.60 EUR/l) are counted separately before outliers are dropped. The station list carries no timestamp per price, so no freshness check is possible here. Orb Studio shows the time the list was fetched.",
      thresholds: { range_eur: FUEL_RANGE, outlier_share: FUEL_OUTLIER } },
    not_advice: "Prices as reported by MTS-K; they can change within minutes. Check the price at the pump." };
  for (const f of FUEL_TYPES) r.fuels[f] = fuelPassport(stations, f);
  if (Array.isArray(stade)) { // отдельный круг, медианы Гамбурга не смешиваются со Стаде
    r.stade = { area: "Stade and surroundings (25 km around Stade)", fuels: {} };
    for (const f of FUEL_TYPES) r.stade.fuels[f] = fuelPassport(stade, f);
  } else r.stade = null;
  return r;
}

// Загрузка: общий кэш D1 (sharedGet/sharedPut), при сбое источника — последняя удачная копия (до 3 часов) с пометкой stale.
const pick = (s) => ({ name: s.name, brand: s.brand, street: s.street, place: s.place, isOpen: s.isOpen, diesel: s.diesel, e5: s.e5, e10: s.e10 });
async function fuelCircle(env, c) {
  const u = `https://creativecommons.tankerkoenig.de/json/list.php?lat=${c.lat}&lng=${c.lng}&rad=${FUEL_RADIUS_KM}&sort=dist&type=all&apikey=${encodeURIComponent(env.TANKERKOENIG_KEY)}`;
  const r = await fetch(u, { headers: { "User-Agent": "Orb Studio (https://orbstudio.org)", Accept: "application/json" }, signal: AbortSignal.timeout(9000) });
  if (!r.ok) throw new Error("http " + r.status);
  const j = await r.json();
  if (!j || j.ok !== true || !Array.isArray(j.stations)) throw new Error("api not ok");
  return j.stations.map(pick);
}

export async function fuelData(env, deps) {
  const { sharedGet, sharedPut } = deps;
  const fresh = await sharedGet(env, FUEL_KEY, FUEL_TTL_MS);
  if (fresh && fresh.stations) return { ...fuelReport(fresh.stations, fresh.at, fresh.stade), cached: true };
  if (!env || !env.TANKERKOENIG_KEY) return { status: "unavailable", reason: "not_configured", attribution: FUEL_ATTRIBUTION };
  try {
    const [stations, stade] = await Promise.all([fuelCircle(env, FUEL_CENTER), fuelCircle(env, FUEL_STADE).catch(() => null)]);
    const at = Date.now();
    await sharedPut(env, FUEL_KEY, { stations, stade, at });
    return { ...fuelReport(stations, at, stade), cached: false };
  } catch (e) {
    const old = await sharedGet(env, FUEL_KEY, 3 * 3600e3);
    if (old && old.stations) return { ...fuelReport(old.stations, old.at, old.stade), cached: true, stale: true };
    return { status: "unavailable", reason: "source_down", attribution: FUEL_ATTRIBUTION };
  }
}

// Тревога по дизелю (06.12.2026, «да» владельца после учений «дизель выше 3,30»): в среднем ≥ 2,50 или ≥ трети заправок ≥ 2,60.
export function dieselAlert(report) {
  const out = [];
  if (!report || report.status !== "ok") return out;
  const one = (area, f) => {
    if (!f || !f.alert || !(f.alert.of >= 20)) return;
    const med = f.median, byMedian = typeof med === "number" && med >= FUEL_ALERT_MEDIAN.diesel, byShare = f.alert.share != null && f.alert.share >= FUEL_ALERT_SHARE;
    if (byMedian || byShare) out.push({ type: "value_fuel_diesel_high", sensor: "/api/v1/fuel-hamburg", area, median_eur: med, share_at_or_above_alert: f.alert.share, alert_eur: f.alert.price_eur, stations: f.alert.of, fetched_at: report.fetched_at,
      rule: "Diesel average at or above " + FUEL_ALERT_MEDIAN.diesel + " EUR/l, or at least a third of the stations at or above " + f.alert.price_eur + " EUR/l (Tankerkönig / MTS-K, " + area + "); prices are counted before the outlier filter so an early jump at a minority of stations is not hidden. Working assumption, review ~22.12." });
  };
  one("Hamburg", report.fuels && report.fuels.diesel);
  one("Stade", report.stade && report.stade.fuels && report.stade.fuels.diesel);
  return out;
}

// Датчик «Помехи GPS над Балтикой» (в честь Пола Фиттса: шаг, который машина по месту делает хуже, отдай человеку или второму источнику).
// Самолёты сами сообщают в ADS-B, насколько точно знают своё место (NACp). Когда рядом глушат навигацию, у многих рейсов точность падает разом.
// Считаем раз в час долю самолётов с ухудшенной точностью над Балтикой и сравниваем с собственной обычной долей за 28 дней.
// Не прогноз и не причина: низкая точность бывает и у старых приёмников — для этого и нужна своя норма.
export const ADSB_BASE = "https://api.adsb.lol/v2/point";
// три круга по 250 морских миль закрывают Балтику: юг (Калининград, Гданьск, Борнхольм), середина (Рижский залив, Готланд), север (Финский залив)
export const GPSJAM_CIRCLES = [{ id: "south", lat: 55.0, lon: 19.0, nm: 250 }, { id: "middle", lat: 57.5, lon: 22.0, nm: 250 }, { id: "north", lat: 59.8, lon: 24.5, nm: 250 }];
export const GPSJAM_BOX = { lat0: 53.5, lat1: 61, lon0: 12, lon1: 30.5 };
// другие районы — свои круги, своя рамка и СВОЯ история (норма не смешивается с Балтикой); опрашиваются раз в час, чтобы беречь adsb.lol
export const GPSJAM_REGIONS = {
  baltic: { sensor: "gps_jam_baltic", circles: GPSJAM_CIRCLES, box: GPSJAM_BOX, hist: "gpsjam-hist-v1", cache: "gpsjam-v1", cache_ms: 30 * 60e3, // 15.12: adsb.lol отвечал 429 — для почасовой нормы хватает опроса раз в 30 минут
    since: "2026-12-08",
    region: "Baltic Sea, 3 circles of 250 nm (south, middle, north)", en: "the Baltic", ru: "над Балтикой", Ru: "Балтика" },
  // Чёрное море: запад (Румыния, Болгария, Стамбул) и восток (север Турции, Грузия); воздушное пространство над Украиной закрыто — самолётов меньше
  black_sea: { sensor: "gps_jam_black_sea", circles: [{ id: "west", lat: 43.5, lon: 31.0, nm: 250 }, { id: "east", lat: 43.0, lon: 37.5, nm: 250 }], box: { lat0: 40.5, lat1: 47.5, lon0: 27, lon1: 42 }, hist: "gpsjam-hist-black_sea-v1", cache: "gpsjam-black_sea-v1", cache_ms: 50 * 60e3, since: "2026-12-17",
    region: "Black Sea, 2 circles of 250 nm (west, east)", en: "the Black Sea", ru: "над Чёрным морем", Ru: "Чёрное море" },
  // восток Средиземного моря: запад (Крит, Родос, юг Турции) и восток (Кипр, Ливан, Израиль, Синай)
  east_med: { sensor: "gps_jam_east_med", circles: [{ id: "west", lat: 34.5, lon: 28.5, nm: 250 }, { id: "east", lat: 33.5, lon: 34.0, nm: 250 }], box: { lat0: 30, lat1: 38.5, lon0: 24, lon1: 37 }, hist: "gpsjam-hist-east_med-v1", cache: "gpsjam-east_med-v1", cache_ms: 50 * 60e3, since: "2026-12-19",
    region: "Eastern Mediterranean, 2 circles of 250 nm (west, east)", en: "the Eastern Mediterranean", ru: "над востоком Средиземного моря", Ru: "Восток Средиземного моря" },
};
export const GPSJAM_THRESHOLDS = { degraded_nacp_max: 7, min_aircraft: 15, min_samples: 336, window_samples: 672, raised_factor: 2, raised_add_pp: 10, strong_add_pp: 25, skip_last: 3, record_every_ms: 55 * 60e3 };

// один самолёт → {hex, lat, lon, nacp} или null: только в воздухе, только если самолёт сообщил NACp (нет поля — не ноль)
export function parseGpsAircraft(json, box = GPSJAM_BOX) {
  const out = [], seen = new Set(), B = box || GPSJAM_BOX;
  for (const a of (json && json.ac) || []) {
    if (!a || a.lat == null || a.lon == null || a.alt_baro === "ground") continue;
    const alt = typeof a.alt_baro === "number" ? a.alt_baro : null;
    if (alt != null && alt < 1000) continue; // у земли приёмники чаще шумят по другим причинам
    if (a.lat < B.lat0 || a.lat > B.lat1 || a.lon < B.lon0 || a.lon > B.lon1) continue;
    const nacp = typeof a.nac_p === "number" ? a.nac_p : null;
    if (nacp == null) continue;
    const hex = String(a.hex || "").toLowerCase(); if (!hex || seen.has(hex)) continue;
    seen.add(hex); out.push({ hex, lat: +a.lat, lon: +a.lon, nacp });
  }
  return out;
}
// несколько кругов пересекаются: один самолёт — один раз
export function mergeAircraft(lists) { const m = new Map(); for (const l of lists) for (const a of l || []) if (!m.has(a.hex)) m.set(a.hex, a); return [...m.values()]; }
export function sampleOf(aircraft, now = Date.now()) {
  const n = aircraft.length, bad = aircraft.filter((a) => a.nacp <= GPSJAM_THRESHOLDS.degraded_nacp_max).length;
  return { t: now, n, bad };
}
const median = (xs) => { const s = [...xs].sort((a, b) => a - b), m = s.length >> 1; return s.length ? (s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2) : null; };
// история: добавляем не чаще раза в 55 минут, держим не больше 28 суток
export function appendSample(history, sample) {
  const h = Array.isArray(history) ? history.slice() : [], T = GPSJAM_THRESHOLDS;
  if (!sample || sample.n < T.min_aircraft) return h;
  if (h.length && sample.t - h[h.length - 1].t < T.record_every_ms) return h;
  h.push({ t: sample.t, n: sample.n, bad: sample.bad });
  return h.slice(-T.window_samples);
}
export function gpsJamReport({ sample = null, history = [], circlesRead = 0, now = Date.now(), region = "baltic" } = {}) {
  const T = GPSJAM_THRESHOLDS, h = Array.isArray(history) ? history : [], R = GPSJAM_REGIONS[region] || GPSJAM_REGIONS.baltic, RID = GPSJAM_REGIONS[region] ? region : "baltic";
  const base = {
    sensor: R.sensor, region_id: RID, generated_at: new Date(now).toISOString(), region: R.region, circles_read: circlesRead, collecting_since: R.since,
    rule: `Share of airborne aircraft above ${R.en} whose ADS-B accuracy category NACp is ${T.degraded_nacp_max} or lower (position error 185 m or worse), against this sensor's own median share over the last 28 days (hourly samples). Raised: at least ${T.raised_factor} times the usual share and ${T.raised_add_pp} points more. Strong: ${T.strong_add_pp} points above the usual. Needs ${T.min_aircraft}+ aircraft in the sample and ${T.min_samples} hourly samples of history (14 days) before it gives a verdict. Thresholds are working assumptions, to be reviewed after the first month.`,
    source: "https://api.adsb.lol (ADS-B, community receivers; ODbL)", note: "Degraded accuracy can come from radio interference near the aircraft or from old receivers; the own baseline removes the second. Indicator of local interference, not its cause, not a forecast, not a statement about any party.",
    in_honour_of: "Paul M. Fitts (1912–1965): when the machine is worse at a step, give it to a person or a second source.",
    agent_rule: "If level is raised or strong, do not let an agent decide alone any step that depends on a position taken from satellite navigation in this region (timing of a delivery, a geofence, a route); use a second source or ask a person.",
  };
  if (!sample || sample.n < T.min_aircraft) return { ...base, status: "no_signal", level: null, say_en: "Too few aircraft reporting accuracy right now to say anything (not zero: no reading).", say_ru: "Сейчас слишком мало самолётов с данными о точности, чтобы что-то сказать (это не ноль, а отсутствие показания).", aircraft_counted: sample ? sample.n : 0, history_samples: h.length, history_needed: T.min_samples };
  const share = sample.bad / sample.n, pct = Math.round(share * 1000) / 10;
  const past = h.length > T.skip_last ? h.slice(0, h.length - T.skip_last) : [];
  const out = { ...base, aircraft_counted: sample.n, degraded_aircraft: sample.bad, share_now_pct: pct, history_samples: h.length, history_needed: T.min_samples };
  const preEn = RID === "baltic" ? "" : `${R.region.split(",")[0]}: `, preRu = RID === "baltic" ? "" : `${R.Ru}: `;
  if (past.length < T.min_samples) {
    return { ...out, status: "collecting", level: null, baseline_pct: null, say_en: `${preEn}Collecting history: ${past.length} of ${T.min_samples} hourly samples. Right now ${pct}% of ${sample.n} aircraft report degraded accuracy; no verdict yet.`, say_ru: `${preRu}Копим историю: ${past.length} из ${T.min_samples} почасовых замеров. Сейчас у ${pct}% из ${sample.n} самолётов точность ухудшена; вывода пока нет.` };
  }
  const baseline = median(past.filter((x) => x.n >= T.min_aircraft).map((x) => x.bad / x.n)), bpct = Math.round(baseline * 1000) / 10;
  const level = pct >= bpct + T.strong_add_pp ? "strong" : (pct >= bpct * T.raised_factor && pct >= bpct + T.raised_add_pp) ? "raised" : "normal";
  const RU = { normal: "в норме", raised: "повышены", strong: "сильные" };
  return { ...out, status: "ok", level, baseline_pct: bpct, say_en: `GPS interference over ${R.en}: ${level}. ${pct}% of ${sample.n} aircraft report degraded accuracy against a usual ${bpct}%.`, say_ru: `Помехи GPS ${R.ru}: ${RU[level]}. Точность ухудшена у ${pct}% из ${sample.n} самолётов при обычных ${bpct}%.` };
}

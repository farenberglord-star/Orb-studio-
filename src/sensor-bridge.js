// «Сенсорный шлюз» (Sensor Bridge): сырые замеры → переходы состояния, понятные агенту.
// Перенос прототипа на Python (FastMCP) в воркер. Правила те же:
//  · гистерезис: тревога при value ≥ trigger_high (или ≤ trigger_low для «низких» метрик), снятие только за reset;
//  · min_dwell замеров подряд за порогом; события только при переходе (CRITICAL_TRANSITION / RECOVERY);
//  · время → UTC ISO-8601, место → H3; уверенность = качество × 0.5^(возраст / max_age); TTL снимает забытые тревоги;
//  · запоздавшие и повторные замеры отбрасываются, состояние назад не откатывается.
// Чистые функции: состояние — обычный JSON (храним в D1 shared, ключ sensor-bridge-v1).
import { latLngToCell, getResolution, cellToParent } from "h3-js";

export const SB_KEY = "sensor-bridge-v1";
// Пороги — рабочие допущения Orb Studio, а не официальные предупреждения; у каждого указан источник замера.
export const SB_METRICS = {
  surge_hh: { unit: "cm", metric: "water_above_mean_high", direction: "high", trigger: 150, reset: 120, ttl_seconds: 3 * 3600, max_age_seconds: 1800, min_dwell: 2, h3_resolution: 8,
    implication: "Elbe at Hamburg St. Pauli 1.5 m+ above mean high water: by the BSH definition that is storm-surge level; low quays (Fischmarkt) can flood.",
    recommended_action: "Say it is a measurement, not a warning; point to the official BSH storm-surge service; avoid the Fischmarkt and low quays.",
    source: "PEGELONLINE (WSV), current level minus the station's mean high water" },
  surge_cux: { unit: "cm", metric: "water_above_mean_high", direction: "high", trigger: 150, reset: 120, ttl_seconds: 3 * 3600, max_age_seconds: 1800, min_dwell: 2, h3_resolution: 8,
    implication: "Elbe mouth at Cuxhaven 1.5 m+ above mean high water: storm-surge level arrives in Hamburg about 4 hours later.",
    recommended_action: "Watch St. Pauli over the next hours; refer to the official BSH storm-surge service.",
    source: "PEGELONLINE (WSV), current level minus the station's mean high water" },
  rhine_kaub_low: { unit: "cm", metric: "water_level", direction: "low", trigger: 80, reset: 100, ttl_seconds: 6 * 3600, max_age_seconds: 3600, min_dwell: 2, h3_resolution: 8,
    implication: "Rhine at Kaub at 80 cm or lower: barges must sail partly loaded, freight on the Rhine gets dearer.",
    recommended_action: "Mention shipping limits on the middle Rhine; it is a gauge reading, not a closure.",
    source: "PEGELONLINE (WSV), Kaub gauge" },
  elbtunnel_delay: { unit: "min", metric: "jam_delay", direction: "high", trigger: 30, reset: 10, ttl_seconds: 2 * 3600, max_age_seconds: 1200, min_dwell: 1, h3_resolution: 8,
    implication: "Jam at the Elbtunnel (A7) with 30+ minutes delay.",
    recommended_action: "Suggest leaving earlier or another crossing; check /de/vor-der-fahrt-hamburg.",
    source: "Autobahn GmbH (open data), longest delay in reports naming the Elbtunnel" },
};
export const SB_SENSORS = {
  "elbe-st-pauli": { metric: "surge_hh", lat: 53.5458, lon: 9.9706, name: "Hamburg St. Pauli (Elbe)" },
  "elbe-cuxhaven": { metric: "surge_cux", lat: 53.8678, lon: 8.7173, name: "Cuxhaven Steubenhöft (Elbe)" },
  "rhine-kaub": { metric: "rhine_kaub_low", lat: 50.0853, lon: 7.7650, name: "Kaub (Rhine)" },
  "a7-elbtunnel": { metric: "elbtunnel_delay", lat: 53.5390, lon: 9.9330, name: "A7 Elbtunnel" },
};

export function toUtc(ts) {
  if (ts == null) return null;
  if (typeof ts === "number") return new Date(ts > 1e11 ? ts : ts * 1000);
  const s = String(ts).trim(), d = new Date(/[zZ]|[+-]\d\d:?\d\d$/.test(s) ? s : s + "Z"); // без пояса — UTC по договорённости
  return Number.isFinite(d.getTime()) ? d : null;
}
export const iso = (d) => new Date(d).toISOString();
export const freshness = (ageS, halfLifeS) => Math.round(Math.exp(-Math.LN2 * Math.max(0, ageS) / Math.max(1e-9, halfLifeS)) * 1000) / 1000;
const r6 = (x) => Math.round(x * 1e6) / 1e6;

export function emptyState() { return { sensors: {}, active: {}, stats: { ingested: 0, ignored_out_of_order: 0, transitions: 0 }, events: [] }; }

function envelope(st, cfg, kind, nowMs) {
  const crit = kind === "CRITICAL_TRANSITION";
  return { event: kind, sensor_id: st.sensor_id, name: st.name, h3_index: st.h3_index, timestamp_utc: iso(st.last_ts), ttl_seconds: cfg.ttl_seconds,
    state: { status: st.status, metric: cfg.metric, current_value: st.last_value, delta: r6(st.delta), rate_per_s: r6(st.rate_per_s), unit: cfg.unit },
    implication: crit ? cfg.implication : `${cfg.metric} back ${cfg.direction === "low" ? "above" : "below"} ${cfg.reset} ${cfg.unit}.`,
    confidence: Math.round(freshness((nowMs - st.last_ts) / 1000, cfg.max_age_seconds) * (st.quality ?? 1) * 1000) / 1000,
    recommended_action: crit ? cfg.recommended_action : "Close the incident; keep watching the trend.",
    thresholds: { direction: cfg.direction, trigger: cfg.trigger, reset: cfg.reset }, source: cfg.source };
}

// reading: { sensor_id, value, timestamp, quality? }. Возвращает envelope при переходе, иначе null. state меняется на месте.
export function ingest(state, reading, nowMs = Date.now(), sensors = SB_SENSORS, metrics = SB_METRICS) {
  const sc = sensors[reading.sensor_id], cfg = sc && metrics[sc.metric];
  if (!cfg || !Number.isFinite(+reading.value)) return null;
  const t = toUtc(reading.timestamp); if (!t) return null;
  const ts = t.getTime(), v = +reading.value;
  const st = state.sensors[reading.sensor_id] ||= { sensor_id: reading.sensor_id, name: sc.name, metric: sc.metric, status: "NORMAL", last_value: null, last_ts: null, delta: 0, rate_per_s: 0, pending: 0, quality: 1,
    h3_index: latLngToCell(sc.lat, sc.lon, cfg.h3_resolution) };
  if (st.last_ts != null && ts <= st.last_ts) { state.stats.ignored_out_of_order++; return null; }
  state.stats.ingested++;
  if (st.last_value != null) { const dt = (ts - st.last_ts) / 1000; st.delta = v - st.last_value; st.rate_per_s = dt > 0 ? st.delta / dt : 0; }
  st.last_value = v; st.last_ts = ts; st.quality = Math.max(0, Math.min(1, reading.quality ?? 1));
  const hi = cfg.direction !== "low";
  const beyond = st.status === "NORMAL" ? (hi ? v >= cfg.trigger : v <= cfg.trigger) : (hi ? v <= cfg.reset : v >= cfg.reset);
  st.pending = beyond ? st.pending + 1 : 0;
  if (st.pending < cfg.min_dwell) {
    if (st.status === "CRITICAL" && state.active[st.sensor_id]) state.active[st.sensor_id] = { env: envelope(st, cfg, "CRITICAL_TRANSITION", nowMs), expires: ts + cfg.ttl_seconds * 1000 };
    return null;
  }
  st.pending = 0; st.status = st.status === "NORMAL" ? "CRITICAL" : "NORMAL";
  const kind = st.status === "CRITICAL" ? "CRITICAL_TRANSITION" : "RECOVERY", env = envelope(st, cfg, kind, nowMs);
  state.stats.transitions++;
  if (kind === "CRITICAL_TRANSITION") state.active[st.sensor_id] = { env, expires: ts + cfg.ttl_seconds * 1000 };
  else delete state.active[st.sensor_id];
  state.events = [env, ...(state.events || [])].slice(0, 30);
  return env;
}

export function activeAnomalies(state, h3Index = null, nowMs = Date.now(), metrics = SB_METRICS) {
  for (const [k, a] of Object.entries(state.active || {})) if (a.expires <= nowMs) delete state.active[k];
  let res = null; if (h3Index) { try { res = getResolution(h3Index); } catch { return { error: "invalid h3_index" }; } }
  return Object.values(state.active || {}).filter((a) => !h3Index || (getResolution(a.env.h3_index) >= res && cellToParent(a.env.h3_index, res) === h3Index))
    .map((a) => { const st = state.sensors[a.env.sensor_id], cfg = metrics[st.metric];
      return { ...a.env, confidence: Math.round(freshness((nowMs - st.last_ts) / 1000, cfg.max_age_seconds) * (st.quality ?? 1) * 1000) / 1000, expires_utc: iso(a.expires) }; })
    .sort((x, y) => (x.timestamp_utc < y.timestamp_utc ? 1 : -1));
}

export function bridgeSummary(state, nowMs = Date.now()) {
  const act = activeAnomalies(state, null, nowMs);
  return { generated_utc: iso(nowMs), sensors_tracked: Object.keys(state.sensors || {}).length, active_triggers: act.length,
    triggers: act.map((a) => ({ sensor_id: a.sensor_id, name: a.name, h3_index: a.h3_index, metric: a.state.metric, value: a.state.current_value, unit: a.state.unit, confidence: a.confidence, since_utc: a.timestamp_utc })),
    sensors: Object.values(state.sensors || {}).map((s) => ({ sensor_id: s.sensor_id, name: s.name, status: s.status, value: s.last_value, unit: SB_METRICS[s.metric]?.unit, at_utc: s.last_ts ? iso(s.last_ts) : null, h3_index: s.h3_index,
      thresholds: { direction: SB_METRICS[s.metric]?.direction, trigger: SB_METRICS[s.metric]?.trigger, reset: SB_METRICS[s.metric]?.reset } })),
    recent_events: (state.events || []).slice(0, 10), stats: state.stats,
    note: "Readings every 6 minutes from open sources (PEGELONLINE, Autobahn GmbH). Thresholds with hysteresis are Orb Studio working assumptions, not official warnings. Events only on real transitions." };
}

// Из ответов наших датчиков — в замеры шлюза
export function readingsFrom({ hydro, rhine, roads } = {}) {
  const out = [];
  for (const s of (hydro && hydro.stations) || []) {
    const id = s.station === "st_pauli" ? "elbe-st-pauli" : s.station === "cuxhaven" ? "elbe-cuxhaven" : null;
    const mhw = s.high_water_vs_mean && s.high_water_vs_mean.mean_high_water_cm;
    if (id && s.ok && Number.isFinite(+s.water_level_cm) && Number.isFinite(+mhw)) out.push({ sensor_id: id, value: +s.water_level_cm - +mhw, timestamp: s.measured_at });
  }
  for (const s of (rhine && rhine.stations) || []) if (s.station === "kaub" && s.ok && Number.isFinite(+s.water_level_cm)) out.push({ sensor_id: "rhine-kaub", value: +s.water_level_cm, timestamp: s.measured_at });
  if (roads && roads.summary && !roads.stale && roads.updated) {
    const d = (roads.summary.elbtunnel || []).reduce((m, x) => Math.max(m, x.delay_min || 0), 0);
    out.push({ sensor_id: "a7-elbtunnel", value: d, timestamp: roads.updated });
  }
  return out;
}

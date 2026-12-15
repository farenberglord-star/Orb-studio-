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
    source: "PEGELONLINE (WSV), current level minus the station's mean high water", modality: "water_level", noise: true, max_static_s: 3600, max_skew_s: 3600, tremor_floor: 9, tide_period_s: 44712 },
  surge_cux: { unit: "cm", metric: "water_above_mean_high", direction: "high", trigger: 150, reset: 120, ttl_seconds: 3 * 3600, max_age_seconds: 1800, min_dwell: 2, h3_resolution: 8,
    implication: "Elbe mouth at Cuxhaven 1.5 m+ above mean high water: storm-surge level arrives in Hamburg about 4 hours later.",
    recommended_action: "Watch St. Pauli over the next hours; refer to the official BSH storm-surge service.",
    source: "PEGELONLINE (WSV), current level minus the station's mean high water", modality: "water_level", noise: true, max_static_s: 3600, max_skew_s: 3600, tremor_floor: 9, tide_period_s: 44712 },
  rhine_kaub_low: { unit: "cm", metric: "water_level", direction: "low", trigger: 80, reset: 100, ttl_seconds: 6 * 3600, max_age_seconds: 3600, min_dwell: 2, h3_resolution: 8,
    implication: "Rhine at Kaub at 80 cm or lower: barges must sail partly loaded, freight on the Rhine gets dearer.",
    recommended_action: "Mention shipping limits on the middle Rhine; it is a gauge reading, not a closure.",
    source: "PEGELONLINE (WSV), Kaub gauge", modality: "water_level", noise: true, max_static_s: 6 * 3600, max_skew_s: 3600, tremor_floor: 4 },
  maas_high: { unit: "m3/s", metric: "discharge", direction: "high", trigger: 1250, reset: 1000, ttl_seconds: 6 * 3600, max_age_seconds: 3600, min_dwell: 2, h3_resolution: 8,
    implication: "Maas at Sint Pieter (Maastricht, entering the Netherlands) carries 1,250 m3/s or more: high water on the Meuse; floodplains along the Dutch Maas fill and river shipping can be restricted.",
    recommended_action: "Say it is a discharge measurement, not a warning; point to the official Rijkswaterstaat water bulletin (waterinfo.rws.nl).",
    source: "Rijkswaterstaat WaterWebservices (DDL 2.0, public domain), discharge Q at Sint Pieter", modality: "discharge", noise: false, max_static_s: null, max_skew_s: 3600, tremor_floor: null },
  surge_hvh: { unit: "cm", metric: "water_level_nap", direction: "high", trigger: 250, reset: 200, ttl_seconds: 3 * 3600, max_age_seconds: 1800, min_dwell: 2, h3_resolution: 8,
    implication: "North Sea at Hoek van Holland 2.5 m+ above NAP (an ordinary high tide is roughly 1 m): storm surge at the entrance to the port of Rotterdam.",
    recommended_action: "Say it is a gauge reading, not a warning; the Maeslant barrier and port closures are decided by Rijkswaterstaat (waterinfo.rws.nl).",
    source: "Rijkswaterstaat WaterWebservices (DDL 2.0, public domain), water level WATHTE at Hoek van Holland", modality: "water_level", noise: true, max_static_s: 3600, max_skew_s: 3600, tremor_floor: 9, tide_period_s: 44712 },
  elbtunnel_delay: { unit: "min", metric: "jam_delay", direction: "high", trigger: 30, reset: 10, ttl_seconds: 2 * 3600, max_age_seconds: 1200, min_dwell: 1, h3_resolution: 8,
    implication: "Jam at the Elbtunnel (A7) with 30+ minutes delay.",
    recommended_action: "Suggest leaving earlier or another crossing; check /de/vor-der-fahrt-hamburg.",
    source: "Autobahn GmbH (open data), longest delay in reports naming the Elbtunnel", modality: "traffic_delay", noise: false, max_static_s: null, max_skew_s: 1800, tremor_floor: null },
};
export const SB_SENSORS = {
  "elbe-st-pauli": { metric: "surge_hh", lat: 53.5458, lon: 9.9706, name: "Hamburg St. Pauli (Elbe)" },
  "elbe-cuxhaven": { metric: "surge_cux", lat: 53.8678, lon: 8.7173, name: "Cuxhaven Steubenhöft (Elbe)" },
  "rhine-kaub": { metric: "rhine_kaub_low", lat: 50.0853, lon: 7.7650, name: "Kaub (Rhine)" },
  "maas-sint-pieter": { metric: "maas_high", lat: 50.8323, lon: 5.6967, name: "Sint Pieter, Maastricht (Maas)" },
  "sea-hoek-van-holland": { metric: "surge_hvh", lat: 51.9775, lon: 4.1200, name: "Hoek van Holland (North Sea / port of Rotterdam)" },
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

export function emptyState() { return { sensors: {}, active: {}, stats: { ingested: 0, ignored_out_of_order: 0, duplicates: 0, transitions: 0 }, events: [] }; }

// ---------- Cognitive Sensor Core: детекторы здоровья датчика (v2) ----------
export const CORE = { allowed_lateness_s: 15 * 60, history: 150, tide_tremor_k: 2.0, silence_factor: 3, tremor_k: 1.0, tremor_window: 8, skew_penalty: 0.5 };
const COST = { CRITICAL_TRANSITION: ["HIGH", 600], RECOVERY: ["MEDIUM", 600], SILENCE_ANOMALY: ["LOW", 3600], ZOMBIE_STALE: ["MEDIUM", 6 * 3600], PRE_FAILURE_TREMOR: ["LOW", 3 * 3600], LATE_OUT_OF_ORDER: ["LOW", 3600], CALIBRATION_DRIFT: ["MEDIUM", 3600] };
const ACTION = { CRITICAL_TRANSITION: "NOTIFY_OPERATOR", RECOVERY: "NONE", SILENCE_ANOMALY: "RECHECK_CROSS_MODALITY", ZOMBIE_STALE: "SUPPRESS_SENSOR", PRE_FAILURE_TREMOR: "RECHECK_CROSS_MODALITY", LATE_OUT_OF_ORDER: "NONE", CALIBRATION_DRIFT: "RECHECK_CROSS_MODALITY" };
const variance = (a) => { if (a.length < 2) return 0; const m = a.reduce((x, y) => x + y, 0) / a.length; return a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length - 1); };
const median = (a) => { if (!a.length) return null; const b = [...a].sort((x, y) => x - y), k = b.length >> 1; return b.length % 2 ? b[k] : (b[k - 1] + b[k]) / 2; };
const uuid = () => (globalThis.crypto && crypto.randomUUID ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx".replace(/x/g, () => ((Math.random() * 16) | 0).toString(16)));

// Скорость роста дисперсии вторых разностей (у прилива они плавные, дрожь прибора их раскачивает)
export function tremorRatio(values, w = CORE.tremor_window, floor = 0) {
  const d2 = []; for (let i = 2; i < values.length; i++) d2.push(values[i] - 2 * values[i - 1] + values[i - 2]);
  if (d2.length < 2 * w) return null;
  const now = variance(d2.slice(-w)), before = variance(d2.slice(-2 * w, -w));
  return { now, before, ratio: now / Math.max(before, floor || 1e-9) };
}
export function tideTremor(hist, nowTs, periodMs, floor = 0, winMs = CORE.tremor_window * 6 * 60e3) {
  const d2 = []; for (let i = 2; i < hist.length; i++) d2.push({ t: hist[i].t, v: hist[i].v - 2 * hist[i - 1].v + hist[i - 2].v });
  const cur = d2.filter((x) => x.t > nowTs - winMs).map((x) => x.v), old = d2.filter((x) => x.t > nowTs - periodMs - winMs && x.t <= nowTs - periodMs + 6 * 60e3).map((x) => x.v);
  if (cur.length < 5 || old.length < 5) return null;
  const now = variance(cur), before = variance(old);
  return { now, before, ratio: now / Math.max(before, floor || 1e-9) };
}
function confidenceOf(st, cfg, nowMs) {
  const age = (nowMs - st.last_ts) / 1000;
  let c = freshness(age, cfg.max_age_seconds) * (st.quality ?? 1);
  if (st.skew_s != null && cfg.max_skew_s && st.skew_s > cfg.max_skew_s) c *= CORE.skew_penalty;   // часы источника отстают
  if (st.health === "ZOMBIE_STALE") c *= 0.1;
  if (st.drift && st.drift.flag) c *= 0.5;   // соседи не согласны
  return Math.round(c * 1000) / 1000;
}
function envelope(st, cfg, kind, nowMs, extra = {}) {
  const crit = kind === "CRITICAL_TRANSITION", [cost, cooldown] = COST[kind] || ["LOW", 600];
  const imp = { CRITICAL_TRANSITION: cfg.implication, RECOVERY: `${cfg.metric} back ${cfg.direction === "low" ? "above" : "below"} ${cfg.reset} ${cfg.unit}.`,
    SILENCE_ANOMALY: `No new reading for ${extra.silent_min} min, about ${extra.missed} expected readings missing: say "no data", not "calm".`,
    ZOMBIE_STALE: `Value has not changed at all for ${extra.static_min} min, though this kind of gauge always moves a little: the feed is probably frozen; do not rely on it.`,
    PRE_FAILURE_TREMOR: `Value still inside the thresholds, but its jitter grew ${extra.growth_pct}% against the previous window: an early sign of an unstable gauge or feed.`,
    LATE_OUT_OF_ORDER: `A reading arrived ${extra.late_min} min after newer ones; kept for history only, it triggers nothing.`,
    CALIBRATION_DRIFT: extra.text || "Neighbouring sensors disagree." }[kind];
  return { envelope_version: "2.0", event_id: uuid(), event: kind, signal_type: kind, sensor_id: st.sensor_id, name: st.name, modality: cfg.modality || cfg.metric, h3_index: st.h3_index,
    event_time_utc: iso(extra.event_ts ?? st.last_ts), timestamp_utc: iso(extra.event_ts ?? st.last_ts), ingest_time_utc: iso(extra.ingest_ts ?? st.last_ingest ?? nowMs), ttl_seconds: cfg.ttl_seconds,
    state: { status: st.status, health: st.health || "OK", metric: cfg.metric, current_value: st.last_value, delta: r6(st.delta), rate_per_s: r6(st.rate_per_s), unit: cfg.unit },
    metrics: { current_value: extra.value ?? st.last_value, delta_rate: r6(st.rate_per_s), rolling_variance: r6(st.rolling_variance || 0), variance_growth_ratio: r6(st.variance_growth_ratio ?? 1), unit: cfg.unit },
    physics_constraint: { transition_cost: cost, cooldown_seconds: cooldown },
    implication: imp, confidence: confidenceOf(st, cfg, nowMs),
    recommended_action: ACTION[kind], advice: crit ? cfg.recommended_action : kind === "RECOVERY" ? "Close the incident; keep watching the trend." : null,
    clock_skew_s: st.skew_s ?? null, cross_check: crossCheck(st), thresholds: { direction: cfg.direction, trigger: cfg.trigger, reset: cfg.reset }, source: cfg.source };
}
function emit(state, st, cfg, kind, nowMs, extra) {
  const last = (st.last_signal || {})[kind], cd = (COST[kind] || [0, 600])[1] * 1000;
  if (kind !== "CRITICAL_TRANSITION" && kind !== "RECOVERY" && last && nowMs - last < cd) return null;   // cooldown
  (st.last_signal ||= {})[kind] = nowMs;
  const env = envelope(st, cfg, kind, nowMs, extra);
  state.events = [env, ...(state.events || [])].slice(0, 40);
  return env;
}

// reading: { sensor_id, value, timestamp (event time), quality? }; nowMs = ingest time. Возвращает массив конвертов (может быть пустым).
export function ingestAll(state, reading, nowMs = Date.now(), sensors = SB_SENSORS, metrics = SB_METRICS) {
  const sc = sensors[reading.sensor_id], cfg = sc && metrics[sc.metric], out = [];
  if (!cfg || !Number.isFinite(+reading.value)) return out;
  const t = toUtc(reading.timestamp); if (!t) return out;
  const ts = t.getTime(), v = +reading.value;
  const st = state.sensors[reading.sensor_id] ||= { sensor_id: reading.sensor_id, name: sc.name, metric: sc.metric, status: "NORMAL", health: "OK", last_value: null, last_ts: null, delta: 0, rate_per_s: 0, pending: 0, quality: 1,
    h3_index: latLngToCell(sc.lat, sc.lon, cfg.h3_resolution), hist: [] };
  st.hist ||= [];
  if (st.last_ts != null && ts === st.last_ts) { state.stats.duplicates = (state.stats.duplicates || 0) + 1; return out; }   // тот же замер ещё раз
  if (st.last_ts != null && ts < st.last_ts) {   // опоздавший: в историю, без триггеров реального времени
    state.stats.ignored_out_of_order++;
    if (st.last_ts - ts > CORE.allowed_lateness_s * 1000) { const e = emit(state, st, cfg, "LATE_OUT_OF_ORDER", nowMs, { event_ts: ts, ingest_ts: nowMs, value: v, late_min: Math.round((st.last_ts - ts) / 60e3) }); if (e) out.push(e); }
    st.hist.push({ t: ts, v, i: nowMs }); st.hist.sort((a, b) => a.t - b.t); st.hist = st.hist.slice(-CORE.history);
    return out;
  }
  state.stats.ingested++;
  if (st.last_value != null) { const dt = (ts - st.last_ts) / 1000; st.delta = v - st.last_value; st.rate_per_s = dt > 0 ? st.delta / dt : 0; }
  st.last_value = v; st.last_ts = ts; st.last_ingest = nowMs; st.quality = Math.max(0, Math.min(1, reading.quality ?? 1));
  st.skew_s = Math.round((nowMs - ts) / 1000); st.silent_flag = false;
  st.hist.push({ t: ts, v, i: nowMs }); st.hist = st.hist.slice(-CORE.history);
  const vals = st.hist.map((h) => h.v);
  st.rolling_variance = variance(vals.slice(-CORE.tremor_window));
  // ZOMBIE_STALE: ни малейшего движения дольше max_static_s у прибора, который всегда шумит
  if (cfg.noise && cfg.max_static_s) {
    let k = st.hist.length - 1; while (k > 0 && st.hist[k - 1].v === v) k--;
    const staticS = (ts - st.hist[k].t) / 1000;
    if (staticS >= cfg.max_static_s && st.hist.length - k >= 3) { if (st.health !== "ZOMBIE_STALE") { st.health = "ZOMBIE_STALE"; const e = emit(state, st, cfg, "ZOMBIE_STALE", nowMs, { static_min: Math.round(staticS / 60) }); if (e) out.push(e); } }
    else if (st.health === "ZOMBIE_STALE") st.health = "OK";
  }
  if (st.health === "ZOMBIE_STALE") return out;   // замороженный датчик исключён из расчётов
  // Гистерезис (переходы состояния)
  const hi = cfg.direction !== "low";
  const beyond = st.status === "NORMAL" ? (hi ? v >= cfg.trigger : v <= cfg.trigger) : (hi ? v <= cfg.reset : v >= cfg.reset);
  st.pending = beyond ? st.pending + 1 : 0;
  if (st.pending >= cfg.min_dwell) {
    st.pending = 0; st.status = st.status === "NORMAL" ? "CRITICAL" : "NORMAL";
    const kind = st.status === "CRITICAL" ? "CRITICAL_TRANSITION" : "RECOVERY", env = emit(state, st, cfg, kind, nowMs, {});
    state.stats.transitions++;
    if (kind === "CRITICAL_TRANSITION") state.active[st.sensor_id] = { env, expires: ts + cfg.ttl_seconds * 1000 }; else delete state.active[st.sensor_id];
    out.push(env);
  } else if (st.status === "CRITICAL" && state.active[st.sensor_id]) state.active[st.sensor_id] = { env: envelope(st, cfg, "CRITICAL_TRANSITION", nowMs, {}), expires: ts + cfg.ttl_seconds * 1000 };
  // PRE_FAILURE_TREMOR: среднее ещё в норме, а дрожь выросла больше чем на K
  if (cfg.noise && st.status === "NORMAL") {
    // У приливных приборов дрожь сравниваем с тем же моментом прошлого прилива (12 ч 25 мин назад):
    // на повороте воды кривизна всегда больше, и это не поломка.
    const tr = cfg.tide_period_s ? tideTremor(st.hist, ts, cfg.tide_period_s * 1000, cfg.tremor_floor) : tremorRatio(vals, CORE.tremor_window, cfg.tremor_floor);
    const k = cfg.tide_period_s ? CORE.tide_tremor_k : CORE.tremor_k;
    st.variance_growth_ratio = tr ? Math.round(tr.ratio * 100) / 100 : 1;
    if (tr && tr.now > (cfg.tremor_floor || 0) && tr.ratio > 1 + k) { const e = emit(state, st, cfg, "PRE_FAILURE_TREMOR", nowMs, { growth_pct: Math.round((tr.ratio - 1) * 100) }); if (e) out.push(e); }
  }
  return out;
}
// Совместимость: один конверт перехода или null
export function ingest(state, reading, nowMs = Date.now(), sensors = SB_SENSORS, metrics = SB_METRICS) {
  return ingestAll(state, reading, nowMs, sensors, metrics).find((e) => e.event === "CRITICAL_TRANSITION" || e.event === "RECOVERY") || null;
}
// SILENCE_ANOMALY: тишина дольше 3 × среднего интервала между замерами (вызывать на каждом такте, даже без новых данных)
export function checkSilence(state, nowMs = Date.now(), metrics = SB_METRICS) {
  const out = [];
  for (const st of Object.values(state.sensors || {})) {
    const cfg = metrics[st.metric], h = (st.hist || []).map((x) => x.t);
    if (!cfg || h.length < 4) continue;
    const gaps = []; for (let i = 1; i < h.length; i++) gaps.push(h[i] - h[i - 1]);
    const mean = gaps.reduce((a, b) => a + b, 0) / gaps.length, silent = nowMs - st.last_ts;
    st.expected_interval_s = Math.round(mean / 1000);
    if (silent > CORE.silence_factor * Math.max(mean, 6 * 60e3)) {   // не чаще нашего такта в 6 минут
      if (!st.silent_flag) { st.silent_flag = true; const e = emit(state, st, cfg, "SILENCE_ANOMALY", nowMs, { silent_min: Math.round(silent / 60e3), missed: Math.max(1, Math.round(silent / mean) - 1) }); if (e) out.push(e); }
    }
  }
  return out;
}

// ---------- CALIBRATION_DRIFT: соседние приборы на той же реке ----------
// Разница «наш прибор − медиана соседей» обычно держится в своём коридоре (смещение нулей, ход прилива).
// Если она ушла за коридор и держится там 30 минут — один из приборов врёт.
export const SB_NEIGHBORS = {
  "elbe-st-pauli": { match: [/SEEMANNSH/i, /SCHULAU/i], floor: 15, window_s: 44712 },
  "elbe-cuxhaven": { match: [/BRUNSB/i, /OTTERNDORF/i], floor: 15, window_s: 44712 },
  "rhine-kaub": { match: [/BINGEN/i, /GOAR/i, /OBERWESEL/i], floor: 10, window_s: 2 * 3600 },
};
export const DRIFT = { alpha_min: 0.005, warmup: 30, k_on: 4, k_off: 2, dwell_on: 5, dwell_off: 3, max_gap_ms: 20 * 60e3 };
// stations: список PEGELONLINE (stations.json с includeTimeseries и includeCurrentMeasurement)
export function neighborsFrom(stations, conf = SB_NEIGHBORS) {
  const out = {};
  for (const [id, c] of Object.entries(conf)) {
    out[id] = [];
    for (const re of c.match) {
      const st = (stations || []).find((x) => re.test(String(x.shortname || "")));
      const W = st && (st.timeseries || []).find((t) => t.shortname === "W"), m = W && W.currentMeasurement;
      if (m && Number.isFinite(+m.value) && toUtc(m.timestamp)) out[id].push({ name: st.shortname, value: +m.value, ts: toUtc(m.timestamp).getTime() });
    }
  }
  return out;
}
// Сравниваем не отдельные замеры (у соседей прилив приходит на 10–40 минут раньше или позже),
// а среднюю разницу за целый прилив: ход воды усредняется, остаётся сдвиг самого прибора.
export function checkDrift(state, neighbors, nowMs = Date.now(), conf = SB_NEIGHBORS, metrics = SB_METRICS) {
  const out = [];
  for (const [id, list] of Object.entries(neighbors || {})) {
    const st = state.sensors[id], c = conf[id]; if (!st || !c || st.last_ts == null) continue;
    const cfg = metrics[st.metric];
    if (!st.drift || st.drift.v !== 2) st.drift = { v: 2, gaps: [], n: 0, base: null, scale: c.floor / 3, on: 0, off: 0, flag: false, t: null };
    const d = st.drift, W = (c.window_s || 7200) * 1000;
    const near = list.filter((x) => Math.abs(x.ts - st.last_ts) <= DRIFT.max_gap_ms);
    d.neighbors = near.map((x) => x.name);
    if (!near.length || d.t === st.last_ts || st.health === "ZOMBIE_STALE") continue;
    d.t = st.last_ts;
    d.gaps.push([st.last_ts, st.last_value - median(near.map((x) => x.value))]);
    d.gaps = d.gaps.filter((g) => g[0] > st.last_ts - W);
    if (d.gaps[0][0] > st.last_ts - 0.8 * W || d.gaps.length < 8) continue;   // окно ещё не накрыло прилив
    const mean = d.gaps.reduce((x, g) => x + g[1], 0) / d.gaps.length;
    if (d.base == null) { d.base = mean; d.n = 1; continue; }
    const dev = mean - d.base, lim = Math.max(c.floor, DRIFT.k_on * d.scale);
    d.dev = Math.round(dev);
    if (d.n >= DRIFT.warmup && !d.flag) {
      d.on = Math.abs(dev) > lim ? d.on + 1 : 0;
      if (d.on >= DRIFT.dwell_on) { d.flag = true; d.off = 0;
        const e = emit(state, st, cfg, "CALIBRATION_DRIFT", nowMs, { text: `Averaged over ${Math.round(W / 36e5 * 10) / 10} h, this gauge sits ${Math.abs(d.dev)} ${cfg.unit} away from its usual gap to its neighbours (${d.neighbors.join(", ")}): one of the gauges is probably off. Cross-check before acting on it.` });
        if (e) out.push(e); }
    } else if (d.flag) {
      d.off = Math.abs(dev) < Math.max(c.floor / 2, DRIFT.k_off * d.scale) ? d.off + 1 : 0;
      if (d.off >= DRIFT.dwell_off) { d.flag = false; d.on = 0; }
    }
    if (!d.flag && d.on === 0) { const a = Math.max(DRIFT.alpha_min, 1 / (d.n + 1)); d.base += a * dev; d.scale += a * (Math.abs(dev) - d.scale); d.n++; }
  }
  return out;
}
export function crossCheck(st) {
  const d = st && st.drift; if (!d || !d.neighbors) return { available: false };
  return { available: d.n >= DRIFT.warmup && d.neighbors.length > 0, neighbors: d.neighbors, learned_readings: d.n, disagreement: d.dev ?? 0, corroborated: d.n >= DRIFT.warmup ? !d.flag : null };
}

export function activeAnomalies(state, h3Index = null, nowMs = Date.now(), metrics = SB_METRICS) {
  for (const [k, a] of Object.entries(state.active || {})) if (a.expires <= nowMs) delete state.active[k];
  let res = null; if (h3Index) { try { res = getResolution(h3Index); } catch { return { error: "invalid h3_index" }; } }
  const inCell = (c) => !h3Index || (getResolution(c) >= res && cellToParent(c, res) === h3Index);
  const crit = Object.values(state.active || {}).filter((a) => inCell(a.env.h3_index)).map((a) => { const st = state.sensors[a.env.sensor_id], cfg = metrics[st.metric];
    return { ...a.env, confidence: confidenceOf(st, cfg, nowMs), expires_utc: iso(a.expires) }; });
  const health = Object.values(state.sensors || {}).filter((st) => inCell(st.h3_index) && (st.health === "ZOMBIE_STALE" || st.silent_flag || (st.drift && st.drift.flag)))
    .map((st) => ({ sensor_id: st.sensor_id, name: st.name, h3_index: st.h3_index, signal_type: st.health === "ZOMBIE_STALE" ? "ZOMBIE_STALE" : st.silent_flag ? "SILENCE_ANOMALY" : "CALIBRATION_DRIFT", last_value: st.last_value, last_event_time_utc: iso(st.last_ts),
      recommended_action: st.health === "ZOMBIE_STALE" ? "SUPPRESS_SENSOR" : "RECHECK_CROSS_MODALITY", cross_check: crossCheck(st), confidence: confidenceOf(st, metrics[st.metric], nowMs) }));
  return [...crit.sort((x, y) => (x.timestamp_utc < y.timestamp_utc ? 1 : -1)), ...health];
}

export function bridgeSummary(state, nowMs = Date.now()) {
  const act = activeAnomalies(state, null, nowMs), trig = act.filter((a) => a.signal_type === "CRITICAL_TRANSITION");
  return { envelope_version: "2.0", generated_utc: iso(nowMs), sensors_tracked: Object.keys(state.sensors || {}).length, active_triggers: trig.length, health_flags: act.length - trig.length, neighbors_seen: state.neighbors_seen || null,
    triggers: trig.map((a) => ({ sensor_id: a.sensor_id, name: a.name, h3_index: a.h3_index, metric: a.state.metric, value: a.state.current_value, unit: a.state.unit, confidence: a.confidence, since_utc: a.timestamp_utc })),
    sensors: Object.values(state.sensors || {}).map((s) => { const cfg = SB_METRICS[s.metric] || {};
      return { sensor_id: s.sensor_id, name: s.name, modality: cfg.modality, status: s.status, health: s.health === "ZOMBIE_STALE" ? "ZOMBIE_STALE" : s.silent_flag ? "SILENCE_ANOMALY" : s.drift && s.drift.flag ? "CALIBRATION_DRIFT" : "OK", cross_check: crossCheck(s), value: s.last_value, unit: cfg.unit,
        at_utc: s.last_ts ? iso(s.last_ts) : null, ingest_utc: s.last_ingest ? iso(s.last_ingest) : null, clock_skew_s: s.skew_s ?? null, expected_interval_s: s.expected_interval_s ?? null,
        rolling_variance: s.rolling_variance != null ? r6(s.rolling_variance) : null, variance_growth_ratio: s.variance_growth_ratio ?? null, confidence: s.last_ts ? confidenceOf(s, cfg, nowMs) : null, h3_index: s.h3_index,
        thresholds: { direction: cfg.direction, trigger: cfg.trigger, reset: cfg.reset } }; }),
    recent_events: (state.events || []).slice(0, 12), stats: state.stats,
    detectors: ["CRITICAL_TRANSITION / RECOVERY (hysteresis)", "ZOMBIE_STALE (no movement at all on a gauge that always moves)", "SILENCE_ANOMALY (gap > 3 × usual interval)", "PRE_FAILURE_TREMOR (jitter of second differences grew > 100% while still in range)", "LATE_OUT_OF_ORDER (late readings kept for history only)", "CALIBRATION_DRIFT (gauge leaves its usual gap to neighbouring gauges on the same river for 30+ min; triggers carry cross_check.corroborated)", "clock skew lowers confidence"],
    note: "Readings every 6 minutes from open sources (PEGELONLINE, Autobahn GmbH, Rijkswaterstaat for the Maas at Sint Pieter and the sea at Hoek van Holland). Thresholds are Orb Studio working assumptions, not official warnings. Neighbour gauges: Seemannshöft and Schulau for St. Pauli, Brunsbüttel and Otterndorf for Cuxhaven, Bingen, St. Goar and Oberwesel for Kaub (whichever PEGELONLINE publishes). The gap is averaged over a whole tide (12.4 h; 2 h on the Rhine), so the tide arriving earlier at one gauge does not count as drift; the usual gap is learned over the first ~15 hours." };
}

// Из ответов наших датчиков — в замеры шлюза
export function readingsFrom({ hydro, rhine, roads, rws } = {}) {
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
  for (const [id, r] of Object.entries(rws || {})) if (r && Number.isFinite(+r.value) && r.timestamp && SB_SENSORS[id]) out.push({ sensor_id: id, value: +r.value, timestamp: r.timestamp });   // Нидерланды (Rijkswaterstaat)
  return out;
}

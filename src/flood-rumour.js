// «Слух о наводнении против датчиков уровня воды»: сообщение «наводнение / Hochwasser / Sturmflut в <месте>» сверяется
// с датчиками PEGELONLINE (WSV, открытые данные) в радиусе и с официальными предупреждениями LHP. Как check_fire_rumour:
// вторичный сигнал (текст) не подтверждает сам себя без физического якоря (слепая зона «синтетическое эхо», чат Gemini 24.12.2026).
// Чистые функции. Уровень и классы WSV передаются как опубликованы; Orb Studio ничего не прогнозирует.
const num = (x) => { const v = x == null || x === "" ? NaN : +x; return Number.isFinite(v) ? v : null; };
export function distKm(a, b, c, d) {
  const R = 6371, r = Math.PI / 180, x = Math.sin(((c - a) * r) / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(((d - b) * r) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

// stations — ответ PEGELONLINE stations.json (includeTimeseries, includeCurrentMeasurement); lhp — результат parseLhp.
export function floodCheck(stations, lhp, lat, lon, radiusKm = 25, place = "") {
  const near = (Array.isArray(stations) ? stations : []).map((s) => {
    const la = num(s && s.latitude), lo = num(s && s.longitude); if (la == null || lo == null) return null;
    const km = distKm(lat, lon, la, lo); if (km > radiusKm) return null;
    const W = Array.isArray(s.timeseries) ? s.timeseries.find((t) => t && t.shortname === "W") : null, cm = W && W.currentMeasurement;
    if (!cm || num(cm.value) == null) return null;
    const mhw = String(cm.stateMnwMhw || "unknown").toLowerCase(), hsw = String(cm.stateNswHsw || "unknown").toLowerCase();
    return { name: s.longname || s.shortname || null, water: (s.water && (s.water.longname || s.water.shortname)) || null, km: Math.round(km * 10) / 10,
      level_cm: num(cm.value), measured_at: cm.timestamp || null, vs_mean_low_high_water: mhw, vs_highest_navigable_water: hsw,
      trend: num(cm.trend) == null ? null : ({ "-1": "falling", "0": "stable", "1": "rising" })[String(num(cm.trend))] || null };
  }).filter(Boolean).sort((a, b) => a.km - b.km);
  const high = near.filter((s) => s.vs_mean_low_high_water === "high" || s.vs_highest_navigable_water === "high");
  const known = near.filter((s) => s.vs_mean_low_high_water !== "unknown" || s.vs_highest_navigable_water !== "unknown");
  const verdict = !near.length ? "no_gauge_nearby" : high.length ? "high_water_measured" : known.length ? "no_high_water_measured" : "gauges_unclassified";
  const p = String(place || "").toLowerCase();
  const lhpItems = lhp && lhp.ok ? lhp.items.filter((i) => p && i.name && i.name.toLowerCase().includes(p)) : [];
  const say = {
    high_water_measured: "Gauges nearby measure high water now: the report fits the measurements. Quote the gauge and the official warning, not the headline's words.",
    no_high_water_measured: "Gauges nearby do not measure high water now. Do not repeat the report as a current flood; it may be old, local (a street, a cellar) or a forecast — say what the gauges show and when.",
    gauges_unclassified: "Gauges nearby report levels but no high/normal class (often tidal stations): give the level and its change, and say the gauges do not classify it; check official warnings.",
    no_gauge_nearby: "No federal gauge in the radius: this check cannot confirm or deny the report. Look for official warnings of the state.",
  }[verdict];
  return {
    verdict, say, radius_km: radiusKm, gauges: near.slice(0, 8), gauges_in_radius: near.length, gauges_high: high.length,
    official_warnings: lhp && lhp.ok ? { active_in_germany: lhp.active_count, highest_class: lhp.highest_class, highest_class_name: lhp.highest_class_name, naming_this_place: lhpItems.slice(0, 5).map((i) => ({ name: i.name, class: i.class, class_name: i.class_name, url: i.url })), stand: lhp.stand } : null,
    limits: "Federal waterways gauges only (PEGELONLINE): small rivers, heavy-rain flooding in streets and cellars are not measured here. 'high' is WSV's class against mean high water or highest navigable water, not a flood warning. Not a forecast; for danger follow official warnings.",
  };
}

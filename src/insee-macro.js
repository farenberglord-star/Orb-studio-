// Макроиндикаторы Франции (INSEE, BDM SDMX) — эстафета открытий #19, 16.12.2026. Без ключа, Licence Ouverte 2.0.
// Адрес и серии принесла разведка (Grok), воркер при первом ответе проверяет сам: нет разбора — null / no_signal, ничего не оценивается.
export const BDM = "https://bdm.insee.fr/series/sdmx/data/SERIES_BDM/";
export const ATTRIBUTION = "Source : Insee (bdm.insee.fr), Licence Ouverte 2.0. Orb Studio only reads and re-publishes the latest published values.";
// idbank, ключ, имя, период обновления, единица
export const SERIES = [
  { idbank: "011814630", key: "cpi_index", name: "Consumer price index (base 2025)", freq: "monthly", unit: "index" },
  { idbank: "011814632", key: "inflation_yoy", name: "Consumer price inflation, year on year", freq: "monthly", unit: "%" },
  { idbank: "011818543", key: "unemployment_rate", name: "Unemployment rate", freq: "quarterly", unit: "%" },
  { idbank: "011794844", key: "gdp_growth_qoq", name: "GDP growth, quarter on quarter", freq: "quarterly", unit: "%" },
  { idbank: "011794860", key: "gdp_level", name: "GDP, million euro", freq: "quarterly", unit: "million EUR" },
  { idbank: "010562695", key: "base_wage_index", name: "Basic wage index", freq: "quarterly", unit: "index" },
  { idbank: "010562675", key: "base_wage_yoy", name: "Basic wage growth, year on year", freq: "quarterly", unit: "%" },
];
export function bdmUrl(n = 3) { return BDM + SERIES.map((s) => s.idbank).join("+") + "?lastNObservations=" + n; }

const attrs = (s) => { const o = {}; for (const m of String(s).matchAll(/([A-Za-z_:][\w:.-]*)\s*=\s*"([^"]*)"/g)) o[m[1]] = m[2]; return o; };
// SDMX-ML: <Series ... IDBANK="..."> <Obs TIME_PERIOD=".." OBS_VALUE=".." OBS_QUAL=".."/> ... </Series>
export function parseBdm(xml) {
  const out = {};
  for (const blk of String(xml || "").split(/(?=<(?:\w+:)?Series\b)/)) {
    const head = blk.match(/^<(?:\w+:)?Series\b([^>]*)>/); if (!head) continue; const a = attrs(head[1]);
    const id = a.IDBANK || a.idbank; if (!id) continue;
    const obs = [];
    for (const m of blk.matchAll(/<(?:\w+:)?Obs\b([^>]*?)\/?>/g)) {
      const o = attrs(m[1]); const v = Number(o.OBS_VALUE);
      if (o.TIME_PERIOD && o.OBS_VALUE !== "" && Number.isFinite(v)) obs.push({ period: o.TIME_PERIOD, value: v, quality: o.OBS_QUAL || null });
    }
    obs.sort((x, y) => y.period.localeCompare(x.period));
    out[id] = obs;
  }
  return out;
}

// Конец периода как «ГГГГ-ММ»: квартал сравниваем с месяцем по последнему месяцу (раньше «2026-Q3» как текст оказывался новее «2026-11»).
export function periodEnd(p) { const q = /^(\d{4})-Q([1-4])$/.exec(p); return q ? `${q[1]}-${String(q[2] * 3).padStart(2, "0")}` : p; }
export function summarize(xml, now = Date.now()) {
  if (xml == null) return { ok: false, reason: "no INSEE answer" };
  const parsed = parseBdm(xml);
  const series = SERIES.map((s) => {
    const obs = parsed[s.idbank] || [];
    if (!obs.length) return { key: s.key, idbank: s.idbank, name: s.name, freq: s.freq, unit: s.unit, status: "no_signal", latest: null, previous: null, change: null };
    const [l, p] = obs;
    return { key: s.key, idbank: s.idbank, name: s.name, freq: s.freq, unit: s.unit, status: "ok", latest: l, previous: p || null,
      change: p ? Math.round((l.value - p.value) * 100) / 100 : null, provisional: l.quality && l.quality !== "DEF" ? true : false };
  });
  if (!series.some((s) => s.status === "ok")) return { ok: false, reason: "INSEE answered but no series could be read" };
  const newest = series.filter((s) => s.latest).map((s) => s.latest.period).sort((a, b) => periodEnd(a).localeCompare(periodEnd(b))).pop();
  return { ok: true, as_of: new Date(now).toISOString(), newest_period: newest, series };
}

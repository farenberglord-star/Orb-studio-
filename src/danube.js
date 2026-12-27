// Уровень Дуная на румынских постах: AFDJ Galați (Administrația Fluvială a Dunării de Jos), открытая XML-таблица «Cotele Dunării», без ключа.
// Находка разведчика Grok 27.12.2026 (тетрадь глубины z20261227_g51), «да» владельца 27.12.2026.
// Слепая зона: агент даёт уровень Дуная в метрах над морем или по памяти, а румынские посты публикуют сантиметры от нуля своего поста
// и изменение за сутки. Сравнивать можно только пост с самим собой. Не прогноз судоходства и не предупреждение о паводке.
export const AFDJ_XML = "https://afdj.ro/ro/tabel_cotele_dunarii/xml";
export const ATTRIBUTION = "Administrația Fluvială a Dunării de Jos R.A. Galați (AFDJ), table «Cotele Dunării» (https://afdj.ro). Converted by Orb Studio; not endorsed by AFDJ.";
const HOUR = 3600e3;
const ent = (s) => String(s).replace(/&(#x?[0-9a-f]+|amp|lt|gt|quot|apos);/gi, (m, e) => {
  const l = e.toLowerCase(), named = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" }[l];
  if (named) return named;
  const n = l[1] === "x" ? parseInt(l.slice(2), 16) : parseInt(l.slice(1), 10);
  return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : m;
});
// Все простые поля одного <item>: имя тега → текст (CDATA и вложенные теги снимаются). Названия полей AFDJ (Drupal) могут меняться,
// поэтому ищем по смыслу, а не по одному точному имени.
function fields(block) {
  const out = {};
  const inner = block.replace(/^\s*<item(?:\s[^>]*)?>/i, "").replace(/<\/item>\s*$/i, "");
  for (const m of inner.matchAll(/<([a-z][\w:-]*)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/gi)) {
    const k = m[1].toLowerCase(); if (k === "item") continue;
    const v = ent(m[2].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
    if (!(k in out)) out[k] = v;
  }
  return out;
}
const num = (v) => { if (v == null) return null; const s = String(v).replace(",", ".").replace(/\s+/g, "").match(/^[+-]?\d+(\.\d+)?$/); return s ? Number(s[0]) : null; };
const pick = (f, re) => { for (const k of Object.keys(f)) if (re.test(k)) return f[k]; return null; };
// «2026-12-27 02:00 (+02:00)», «2026-12-27T02:00:00+02:00», «27.12.2026 02:00» → ISO UTC; без зоны считаем время Румынии зимой (+02:00) и говорим об этом
export function parseTime(v) {
  const s = String(v || "");
  let m = s.match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::\d{2})?(?:\.\d+)?\s*\(?\s*(Z|[+-]\d{2}:?\d{2})?/);
  let y, mo, d, h, mi, z;
  if (m) [, y, mo, d, h, mi, z] = m;
  else { m = s.match(/(\d{2})\.(\d{2})\.(\d{4})\s+(\d{2}):(\d{2})/); if (!m) return null; [, d, mo, y, h, mi] = m; }
  const zone = !z ? "+02:00" : z === "Z" ? "Z" : z.length === 5 ? z.slice(0, 3) + ":" + z.slice(3) : z;
  const t = Date.parse(`${y}-${mo}-${d}T${h}:${mi}:00${zone}`);
  return Number.isFinite(t) ? new Date(t).toISOString() : null;
}
const slug = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
export function parseAfdj(xml) {
  const out = [], seen = new Set();
  for (const b of String(xml || "").match(/<item[\s>][\s\S]*?<\/item>/gi) || []) {
    const f = fields(b), name = pick(f, /localitat|statie|station|post/) || "";
    const level = num(pick(f, /^field_cota$|cota$/)), id = slug(name);
    if (!id || seen.has(id) || level === null || Math.abs(level) > 5000) continue; // см; в Оршове (озеро Железных Ворот) около 2500 — это норма, больше 50 м — не уровень
    seen.add(id);
    const forecast = {};
    for (const [k, v] of Object.entries(f)) { const h = k.match(/(?:^|[^0-9])(24|48|72|96|120|144|168)(?:h|_?ore)?$/); const n = num(v); if (h && n !== null && /prog|tend|prev/.test(k)) forecast[h[1] + "h"] = n; }
    out.push({ id, station: name, river_km: num(pick(f, /(^|_)km$/)), level_cm: level, change_24h_cm: num(pick(f, /variati/)),
      water_temp_c: num(pick(f, /temp/)), measured_at: parseTime(pick(f, /actualiz.*cot|data_cot/)),
      forecast_cm: Object.values(forecast).some((v) => v !== 0) ? Object.fromEntries(Object.entries(forecast).sort((a, b) => parseInt(a[0]) - parseInt(b[0]))) : null, forecast_issued: parseTime(pick(f, /actualiz.*progn|data_progn/)) });
  }
  return out.sort((a, b) => (a.river_km ?? 1e9) - (b.river_km ?? 1e9));
}
export function summarize(stations, now = Date.now()) {
  if (!stations || stations.length < 3) return { ok: false, reason: "fewer than 3 Danube stations in the AFDJ table" };
  const times = stations.map((x) => x.measured_at).filter(Boolean).sort(), newest = times[times.length - 1] || null;
  const age_h = newest ? Math.max(0, Math.round((now - Date.parse(newest)) / HOUR * 10) / 10) : null;
  const ch = stations.filter((x) => x.change_24h_cm !== null);
  return { ok: true, measured_at: newest, age_hours: age_h, stale: age_h === null || age_h > 36, stations_count: stations.length,
    rising: ch.filter((x) => x.change_24h_cm > 0).length, falling: ch.filter((x) => x.change_24h_cm < 0).length, steady: ch.filter((x) => x.change_24h_cm === 0).length,
    stations };
}
export function select(d, station) {
  if (!station || station === "all") return d;
  const s = slug(station), hit = (d.stations || []).filter((x) => x.id === s || x.id.startsWith(s));
  return hit.length ? { ...d, stations: hit, stations_count: hit.length } : { ...d, stations: [], stations_count: 0, note: `No station '${String(station).slice(0, 40)}' in the AFDJ table. Known: ${(d.stations || []).map((x) => x.id).join(", ")}.` };
}
export const AGENT_RULE = "level_cm is centimetres above the zero of that gauge, which is different at every station: it is not depth, not metres above sea level, and two stations cannot be compared by it. Compare a station only with itself (change_24h_cm, earlier days). Negative values are possible and normal at low water. forecast_cm is AFDJ's own forecast, its hours counted from forecast_issued, not from now: if that date is old, say so or leave the forecast out. The table is published about once a day; say the time of measured_at. Not a navigation clearance, not a ferry timetable and not a flood warning.";

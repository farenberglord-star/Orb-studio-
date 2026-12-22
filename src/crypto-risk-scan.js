// Сканер рисков крипторынка (n8n «Orb Studio — Сканер рисков крипторынка», с 22.12.2026, решение владельца).
// Два раза в сутки n8n собирает то, что может ударить по рынку в ближайшие часы: сбои Kraken (status.kraken.com),
// решения центробанков (/api/v1/live), макрособытия и крупные взломы (Grok с веб-поиском, только со ссылкой на источник).
// Уровень решает код n8n по жёстким правилам, сайт его только принимает и кладёт седьмой проверкой в паспорт крипторынка.
// Проверка может только ограничить торговлю (режим = худший из признаков), но не подтолкнуть к ней.
// Отдельно — «бумажный» прогноз направления BTC на 24 ч: он НЕ идёт в паспорт и в торговлю, сайт сам сверяет его
// с ценой Kraken через сутки, чтобы через 4–6 недель понять, лучше ли он случайного угадывания.
const LEVELS = ["calm", "nervous", "storm"];
const DIRS = ["up", "down", "flat"];
export const SCAN_MAX_AGE_H = 14; // прогоны в 07:00 и 19:00 по Берлину: 12 ч + запас
export const PAPER_HORIZON_H = 24;
export const FLAT_BAND_PCT = 1; // |изменение| ≤ 1 % за 24 ч = «боковик»
const str = (v, n) => String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, n);
const isUrl = (u) => /^https:\/\/\S+$/.test(u);
const iso = (v) => { const t = Date.parse(v); return Number.isFinite(t) ? t : null; };

export function cleanScan(body, now = Date.now()) {
  const b = body && typeof body === "object" ? body : null;
  if (!b) return { error: "body must be a JSON object" };
  const level = str(b.level, 10);
  if (!LEVELS.includes(level)) return { error: "level must be calm, nervous or storm" };
  const reason_ru = str(b.reason_ru, 400);
  if (!reason_ru) return { error: "reason_ru is required" };
  const until = b.until ? iso(b.until) : null;
  const events = (Array.isArray(b.events) ? b.events : []).slice(0, 12).map((e) => ({
    title: str(e && e.title, 200), when: e && e.when && iso(e.when) ? new Date(iso(e.when)).toISOString() : null,
    kind: str(e && e.kind, 30), level: LEVELS.includes(e && e.level) ? e.level : null, source_url: isUrl(str(e && e.source_url, 500)) ? str(e.source_url, 500) : null,
  })).filter((e) => e.title);
  let paper = null;
  if (b.paper && typeof b.paper === "object" && DIRS.includes(b.paper.direction)) {
    const c = +b.paper.confidence;
    paper = { asset: "BTC", direction: b.paper.direction, confidence: Number.isFinite(c) ? Math.max(0, Math.min(1, Math.round(c * 100) / 100)) : null, reason_ru: str(b.paper.reason_ru, 300), by: str(b.paper.by, 30) || null };
  }
  return { scan: { at: now, level, reason_ru, reason_en: str(b.reason_en, 400) || null, until: until && until > now ? until : null, events, test: b.test === true, run_id: str(b.run_id, 40) || null, sources: (Array.isArray(b.sources) ? b.sources : []).map((s) => str(s, 200)).filter(Boolean).slice(0, 10) }, paper };
}

// седьмая проверка паспорта; null — сканер ещё не настроен на сайте (нет секрета), тогда проверки нет вовсе
export function scanCheck(scan, now = Date.now(), configured = true) {
  if (!configured) return null;
  const fresh = scan && Number.isFinite(+scan.at) && now - +scan.at <= SCAN_MAX_AGE_H * 3600e3;
  if (!fresh) return { id: "event_scan", level: "nervous", value: scan ? { last_scan_at: new Date(+scan.at).toISOString() } : null,
    say_ru: `сканер событий не прочитан${scan ? " (последний прогон старше " + SCAN_MAX_AGE_H + " ч)" : ""} — считаем «нервно»`, say_en: "event scan not read — counted as nervous" };
  const over = scan.until && now > +scan.until, level = over ? "calm" : scan.level, tag = scan.test ? "ТЕСТ: " : "";
  return { id: "event_scan", level, value: { scanned_at: new Date(+scan.at).toISOString(), until: scan.until ? new Date(+scan.until).toISOString() : null, test: !!scan.test, events: scan.events || [] },
    say_ru: tag + (over ? "событие из сканера уже прошло" : scan.reason_ru) + (scan.until && !over ? ` (до ${new Date(+scan.until).toISOString().slice(11, 16)} UTC)` : ""),
    say_en: (scan.test ? "TEST: " : "") + (over ? "the scanned event has passed" : scan.reason_en || scan.reason_ru) };
}

// исход бумажного прогноза: направление цены за 24 ч с «боковиком» ±1 %
export function paperOutcome(priceAt, priceAfter) {
  const a = +priceAt, b = +priceAfter;
  if (!(a > 0) || !(b > 0)) return null;
  const pct = Math.round(((b - a) / a) * 10000) / 100;
  return { change_pct: pct, actual: pct > FLAT_BAND_PCT ? "up" : pct < -FLAT_BAND_PCT ? "down" : "flat" };
}

// сводка: попадания против двух простых соперников — «всегда самый частый исход» и случайное угадывание (1/3)
export function paperReport(rows, now = Date.now()) {
  const done = (rows || []).filter((r) => r && r.actual), open = (rows || []).filter((r) => r && !r.actual);
  const hits = done.filter((r) => r.direction === r.actual).length, n = done.length;
  const freq = { up: 0, down: 0, flat: 0 }; for (const r of done) freq[r.actual]++;
  const major = n ? Math.max(freq.up, freq.down, freq.flat) / n : null, rate = n ? hits / n : null;
  const first = (rows || []).reduce((m, r) => Math.min(m, +r.ts || Infinity), Infinity), weeks = Number.isFinite(first) ? (now - first) / (7 * 864e5) : 0;
  let verdict = "мало данных: сравнивать можно после 4 недель и 40+ проверенных прогнозов";
  if (n >= 40 && weeks >= 4) verdict = rate > major + 0.1 && rate > 0.43 ? "прогноз заметно лучше простых соперников — можно обсуждать с владельцем" : "прогноз не лучше простых соперников — в торговлю не брать";
  return {
    tool: "paper_signals", generated_at: new Date(now).toISOString(), asset: "BTC/EUR (Kraken public ticker)", horizon_h: PAPER_HORIZON_H, flat_band_pct: FLAT_BAND_PCT,
    checked: n, open: open.length, hits, hit_rate: rate == null ? null : Math.round(rate * 1000) / 10,
    baselines: { always_most_frequent_pct: major == null ? null : Math.round(major * 1000) / 10, random_pct: 33.3, outcome_counts: freq },
    weeks_running: Math.round(weeks * 10) / 10, verdict,
    recent: (rows || []).slice(-20).reverse().map((r) => ({ at: new Date(+r.ts).toISOString(), direction: r.direction, confidence: r.confidence, by: r.by || null, price_at: r.price_at, price_after: r.price_after ?? null, change_pct: r.change_pct ?? null, actual: r.actual || null, hit: r.actual ? r.direction === r.actual : null })),
    not_a_signal: "Paper test only: these forecasts are never used for trading and never enter the crypto passport. Not financial advice.",
  };
}

// Датчик «Буато» — в честь Марселя Буато (1922–2023) и Питера О. Штайнера (1922–2010).
// Буато («La tarification des demandes en pointe», 1949): в пик, когда мощность загружена полностью, цена покрывает текущие затраты плюс стоимость мощности;
// вне пика — только текущие затраты. Штайнер («Peak Loads and Efficient Pricing», 1957): если цена вне пика слишком низкая, спрос перетекает туда и пик сдвигается.
// Мостик «Цена пика оплачивает мощность, а дешёвый час может стать новым пиком» (Буато + Штайнер + Лернер + Купманс).
// Вопрос: насколько цена на электричество на сутки вперёд в пиковые часы выше, чем вне пика, и не переезжает ли час с максимальной ценой в другой блок суток.
// Мы показываем два числа по ценовым зонам; не прогноз, не совет по сделкам, не оценка стоимости мощности.
export const BOITEUX = {
  name: "Marcel Boiteux and Peter O. Steiner", years: "1922–2023 / 1922–2010",
  idea: "At the peak the price pays for capacity as well as running cost, off peak only running cost; if the off-peak price is too low, demand moves there and the peak shifts.",
  wiki: { en: "https://en.wikipedia.org/wiki/Marcel_Boiteux", steiner: "https://en.wikipedia.org/wiki/Peter_O._Steiner" },
  note: "Named in their honour. Orb Studio is not connected with their families, EDF or the University of Michigan.",
};
export const BOITEUX_ZONES = ["DE-LU", "FR", "NL", "AT"]; // ценовые зоны Energy-Charts (bzn)
export const PEAK_FROM = 8, PEAK_TO = 20; // «Peak» биржевого продукта: будни 08–20 по местному времени (рабочее допущение, как у EEX)
export const BLOCKS = [{ id: "night", from: 0, to: 6 }, { id: "morning", from: 6, to: 12 }, { id: "afternoon", from: 12, to: 18 }, { id: "evening", from: 18, to: 24 }]; // блоки суток для сдвига пика
export const MIN_FULL_DAYS = 7; // меньше — «собираем», объём окна — рабочее допущение, не порог вердикта

const TZ = "Europe/Berlin";
const FMT = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23", weekday: "short" });
export function berlin(t) { // → { day: "2026-11-30", hour: 0..23, weekend: bool }
  const o = {}; for (const p of FMT.formatToParts(new Date(t))) o[p.type] = p.value;
  return { day: `${o.year}-${o.month}-${o.day}`, hour: Number(o.hour) % 24, weekend: o.weekday === "Sat" || o.weekday === "Sun" };
}
export const blockOf = (hour) => BLOCKS.find((b) => hour >= b.from && hour < b.to).id;
const mean = (a) => (a.length ? a.reduce((s, v) => s + v, 0) / a.length : null);
const r2 = (x) => (x == null ? null : Math.round(x * 100) / 100);

// pts: [{ t: мс, p: EUR/MWh }] (шаг 15 минут или час) → по дням Берлина: 24 почасовых среднего, только полные сутки
export function fullDays(pts) {
  const byHour = new Map();
  for (const x of pts || []) { if (!x || typeof x.p !== "number" || !Number.isFinite(x.t)) continue;
    const k = Math.floor(x.t / 3600e3), a = byHour.get(k) || []; a.push(x.p); byHour.set(k, a); }
  const byDay = new Map();
  for (const [k, a] of byHour) { const b = berlin(k * 3600e3 + 1800e3); const d = byDay.get(b.day) || { day: b.day, weekend: b.weekend, hours: new Map() };
    d.hours.set(k, mean(a)); byDay.set(b.day, d); }
  const out = [];
  for (const d of [...byDay.values()].sort((a, b) => (a.day < b.day ? -1 : 1))) {
    if (d.hours.size < 23) continue; // сутки при переходе на зимнее время — 25 часов, на летнее — 23
    const hs = [...d.hours.entries()].sort((a, b) => a[0] - b[0]).map(([k, p]) => ({ hour: berlin(k * 3600e3 + 1800e3).hour, p }));
    out.push({ day: d.day, weekend: d.weekend, hours: hs });
  }
  return out;
}

// Буато: средняя цена в пиковые часы (будни 08–20) против остальных часов того же дня
export function peakVsOffpeak(day) {
  if (day.weekend) return null;
  const pk = day.hours.filter((h) => h.hour >= PEAK_FROM && h.hour < PEAK_TO).map((h) => h.p);
  const op = day.hours.filter((h) => h.hour < PEAK_FROM || h.hour >= PEAK_TO).map((h) => h.p);
  const mp = mean(pk), mo = mean(op); if (mp == null || mo == null) return null;
  return { day: day.day, peak_mean_eur_mwh: r2(mp), offpeak_mean_eur_mwh: r2(mo), diff_eur_mwh: r2(mp - mo), ratio: mo > 0 ? r2(mp / mo) : null };
}

// Штайнер: в каком блоке суток час с максимальной ценой и переехал ли он по сравнению с предыдущими сутками
export function peakBlocks(days) {
  const rows = days.map((d) => { const mx = d.hours.reduce((m, h) => (h.p > m.p ? h : m)); return { day: d.day, max_hour: mx.hour, max_eur_mwh: r2(mx.p), block: blockOf(mx.hour) }; });
  let moved = 0, trans = 0;
  for (let i = 1; i < rows.length; i++) { trans++; if (rows[i].block !== rows[i - 1].block) moved++; }
  const share = {}; for (const b of BLOCKS) share[b.id] = 0; for (const r of rows) share[r.block]++;
  const top = BLOCKS.map((b) => b.id).sort((a, b) => share[b] - share[a])[0];
  const outsidePeak = rows.filter((r) => r.max_hour < PEAK_FROM || r.max_hour >= PEAK_TO).length;
  return { days: rows.length, transitions: trans, days_block_changed: moved, most_common_block: top, most_common_block_days: share[top], days_by_block: share, days_max_outside_peak_hours: outsidePeak, last: rows[rows.length - 1] || null };
}

// zones: { "DE-LU": [{t,p}…], … } (null/пусто — зона не прочитана) → отчёт
export function boiteuxReport(zones, now = Date.now()) {
  const out = {}; let measured = 0;
  for (const z of BOITEUX_ZONES) {
    const pts = zones && zones[z]; if (!pts || !pts.length) { out[z] = { verdict: "not_read" }; continue; }
    const cutoff = now - 31 * 864e5, days = fullDays(pts.filter((x) => x.t >= cutoff && x.t < now + 36e5)).slice(-30);
    if (days.length < MIN_FULL_DAYS) { out[z] = { verdict: "collecting", full_days: days.length, needs_days: MIN_FULL_DAYS }; continue; }
    const pvo = days.map(peakVsOffpeak).filter(Boolean), last = pvo[pvo.length - 1] || null;
    const ratios = pvo.map((x) => x.ratio).filter((x) => x != null), diffs = pvo.map((x) => x.diff_eur_mwh);
    out[z] = { verdict: "measured", full_days: days.length, window: { from: days[0].day, to: days[days.length - 1].day },
      peak_vs_offpeak: { last_weekday: last, median_diff_eur_mwh_30d: r2(med(diffs)), median_ratio_30d: ratios.length ? r2(med(ratios)) : null, weekdays: pvo.length, weekdays_with_peak_below_offpeak: pvo.filter((x) => x.diff_eur_mwh < 0).length },
      highest_hour: peakBlocks(days) };
    measured++;
  }
  return { verdict: measured ? "measured" : "collecting", zones: out, generated_at: new Date(now).toISOString(),
    definition: { peak: `weekdays ${PEAK_FROM}:00–${PEAK_TO}:00 Europe/Berlin (working assumption, as in the exchange peak product)`, blocks: BLOCKS.map((b) => `${b.id} ${b.from}–${b.to}`), unit: "EUR/MWh, day-ahead, hourly means of the exchange price" },
    source: "Energy-Charts (Fraunhofer ISE), data Bundesnetzagentur | SMARD.de, CC BY 4.0", source_url: "https://www.energy-charts.info",
    reading: "A higher peak price is what Boiteux expects: it pays for the capacity only the peak needs. When the highest hour keeps moving to another block of the day, Steiner's case: cheap off-peak hours fill up and the peak shifts. A reason to look at the price curve, never a forecast, trading signal or measure of what capacity costs.",
    in_honour_of: BOITEUX };
}
function med(a) { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length ? (s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2) : null; }

// Детектор аномалий: «тревожная группа слов проснулась» (value_alarm_factor). Разрешение владельца — 06.12.2026, по итогам учений «Идеальный шторм».
// Индекс радара считается по пяти самым тяжёлым заголовкам; когда верх уже занят (инфляция в бюджете, ставки в экономике),
// новая тревога его почти не двигает (учения: бюджет 57 → 59 при панике вкладчиков). Поэтому смотрим на сами кризисные группы.
// Сигнал: группа сейчас ≥ 50 и полчаса назад тоже ≥ 50 (≈ 3 из 12 главных заголовков, не мигание),
// а все сутки до этого (от 24 до 2 часов назад) была < 40 — то есть «впервые за сутки». Без истории (меньше 8 получасов) не судим.
// Второй случай (учения: группа «Обвал рынков» уже была 52 из-за настоящих новостей и выросла до 84): группа ≥ 70 сейчас и полчаса назад
// и на 30+ выше своей медианы за те же сутки — тревога заметно усилилась, а не просто продолжается.
export const ALARM_FACTORS = {
  crypto: ["Неплатёжеспособность", "Взломы"],
  politics: ["Экстренные меры"],
  economy: ["Обвал рынков", "Рецессия"],
  budget: ["Вклады и сбережения"],
};
export const ALARM_ON = 50, ALARM_QUIET = 40, ALARM_MIN_HISTORY = 8, ALARM_LOUD = 70, ALARM_RISE = 30;
export const ALARM_RULE = `a crisis word group of a radar is >= ${ALARM_ON} now and half an hour ago, after staying below ${ALARM_QUIET} from 24 to 2 hours ago (first time in a day), or >= ${ALARM_LOUD} now and half an hour ago and ${ALARM_RISE}+ points above its median of that day; catches new alarm even when the radar index is already high`;

// radars: [{ id, fac: [[name, value]] }] — текущие радары; hist: [{ ts, f: { "radar|factor": value } }] — получасовые записи
export function alarmSnapshot(radars, now = Date.now()) {
  const f = {};
  for (const r of radars || []) for (const name of ALARM_FACTORS[r.id] || []) { const x = (r.fac || []).find((p) => p[0] === name); if (x && Number.isFinite(+x[1])) f[r.id + "|" + name] = +x[1]; }
  return { ts: now, f };
}
export function alarmFactorSignals(hist, now = Date.now()) {
  const rows = (hist || []).filter((h) => h && h.f && +h.ts <= now).sort((a, b) => a.ts - b.ts), out = [];
  if (rows.length < 2) return out;
  const cur = rows[rows.length - 1], prev = rows.filter((h) => +h.ts <= +cur.ts - 25 * 60e3).pop();
  if (!prev || now - cur.ts > 45 * 60e3) return out;
  for (const [key, v] of Object.entries(cur.f)) {
    const p = prev.f[key]; if (!(v >= ALARM_ON && p >= ALARM_ON)) continue;
    const before = rows.filter((h) => +h.ts >= now - 24 * 3600e3 && +h.ts <= now - 2 * 3600e3).map((h) => h.f[key]).filter((x) => Number.isFinite(x));
    if (before.length < ALARM_MIN_HISTORY) continue;
    const mx = Math.max(...before), so = [...before].sort((x, y) => x - y), med = so[Math.floor(so.length / 2)]; // медиана: тревога часто нарастает постепенно, и максимум суток уже «съел» бы рост
    const first = mx < ALARM_QUIET, louder = v >= ALARM_LOUD && p >= ALARM_LOUD && v - med >= ALARM_RISE && p - med >= ALARM_RISE;
    if (!first && !louder) continue;
    const [radar, factor] = key.split("|");
    out.push({ type: "value_alarm_factor", sensor: `/api/v1/radar/${radar}`, radar, factor, value: v, before_max_24h: mx, before_median_24h: med, kind: first ? "first_in_day" : "much_louder", rule: ALARM_RULE });
  }
  return out;
}
// получасовая история: одна запись на слот, хранится 26 часов
export function alarmHistoryAdd(hist, snap) {
  const slot = Math.floor(snap.ts / 18e5), keep = (hist || []).filter((h) => Math.floor(h.ts / 18e5) !== slot && snap.ts - h.ts < 26 * 3600e3);
  return [...keep, snap].sort((a, b) => a.ts - b.ts);
}

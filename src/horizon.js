// «Горизонт прогноза» — мостик Библиотеки кристаллов: Лоренц (предел предсказуемости) + Пуанкаре (малые различия растут)
// + Мандельброт и Хёрст (память ряда). Строка у каждого радара: сколько часов нынешнее показание ещё говорит больше, чем его обычный уровень.
// Способ проверяется задним числом: для каждого часа последних 30 дней сравниваем две догадки о показании через h часов —
// «останется как сейчас» и «вернётся к своему среднему за 30 дней». Горизонт — последний час, где первая догадка ещё точнее.
// Не прогноз уровня и не оценка события: только срок годности показания.
import { MACH_SERIES } from "./mach.js";
export const HORIZON_DAYS = 30, HORIZON_MAX_H = 72, HORIZON_MIN_HOURS = 14 * 24;
const HR = 3600e3;
// последнее показание каждого часа: Map(номер часа → уровень)
export function hourlyLevels(rows, col, from = -Infinity) {
  const m = new Map();
  for (const r of [...(rows || [])].sort((a, b) => +a.ts - +b.ts)) if (r && r[col] != null && Number.isFinite(+r[col]) && +r.ts >= from) m.set(Math.floor(+r.ts / HR), +r[col]);
  return m;
}
// выигрыш догадки «как сейчас» над «как обычно» через h часов: 1 — идеально, 0 — поровну, меньше 0 — хуже
export function holdSkill(m, h) {
  const v = [...m.values()]; if (!v.length) return null;
  const mean = v.reduce((s, x) => s + x, 0) / v.length; let hold = 0, usual = 0, n = 0;
  for (const [t, x] of m) { const y = m.get(t + h); if (y === undefined) continue; hold += (y - x) ** 2; usual += (y - mean) ** 2; n++; }
  return n >= 24 && usual > 0 ? 1 - hold / usual : null;
}
// последний час подряд, где «как сейчас» ещё лучше; один случайный провал не считается концом, два подряд — конец
export function horizonOf(m, max = HORIZON_MAX_H) {
  let last = 0, miss = 0;
  for (let h = 1; h <= max; h++) { const s = holdSkill(m, h); if (s == null) return null; if (s > 0) { last = h; miss = 0; } else if (++miss >= 2) return last; }
  return last;
}
const r2 = (x) => (x == null ? null : Math.round(x * 100) / 100);
export function horizonReport(rows, now = Date.now()) {
  const from = now - HORIZON_DAYS * 24 * HR, out = {};
  for (const [id, col] of MACH_SERIES) {
    const m = hourlyLevels(rows, col, from);
    if (m.size < HORIZON_MIN_HOURS) { out[id] = { status: "collecting", valid_hours: null, hours_of_history: m.size }; continue; }
    const H = horizonOf(m), mid = now - (HORIZON_DAYS / 2) * 24 * HR; // половины месяца по отдельности: насколько число устойчиво
    const halves = [new Map([...m].filter(([t]) => t * HR < mid)), new Map([...m].filter(([t]) => t * HR >= mid))].map((x) => (x.size >= 7 * 24 ? horizonOf(x) : null)).filter((x) => x != null);
    if (H == null) { out[id] = { status: "flat", valid_hours: null, hours_of_history: m.size }; continue; } // ряд не менялся: сравнивать нечего
    out[id] = { status: "ok", valid_hours: H, at_least: H >= HORIZON_MAX_H, range_hours: halves.length === 2 ? [Math.min(H, ...halves), Math.max(H, ...halves)] : null, skill_3h: r2(holdSkill(m, 3)), skill_24h: r2(holdSkill(m, 24)), hours_of_history: m.size };
  }
  return { generated_at: new Date(now).toISOString(), radars: out };
}
export const HORIZON_NOTE = "valid_hours: for how many hours a radar reading has said more than the radar's own 30-day average, measured on the last 30 days: up to this lag 'it stays as it is now' was a better guess than 'it is back at its usual level' (skill above 0). range_hours: the lowest and highest result among the full month and its two halves; a wide range means the number is not stable. Beyond valid_hours do not carry the reading forward: read the radar again. It is a shelf life, not a forecast of the level or of events. Crystal Library bridge 'forecast horizon': Lorenz + Poincaré + Mandelbrot + Hurst.";

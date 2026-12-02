// Датчик «Пинскер» — в честь Марка Пинскера (1925–2003): неравенство Пинскера ограничивает вариационное расстояние
// между двумя распределениями через их информационную дивергенцию: TV ≤ sqrt(KL/2). Здесь распределения — доли слов
// в заголовках радара за сутки и обычные за 30 дней. Большая дивергенция — повестка говорит о другом. Не говорит, о чём лучше.
import { zipfWords } from "./zipf.js";
export const PINSKER = {
  name: "Mark Pinsker", years: "1925–2003",
  idea: "Pinsker's inequality: the total variation distance between two distributions is at most sqrt(KL/2).",
  wiki: { en: "https://en.wikipedia.org/wiki/Mark_Pinsker", ru: "https://ru.wikipedia.org/wiki/Пинскер,_Марк_Семёнович" },
  note: "Named in his honour. Orb Studio is not connected with his family or the Institute for Information Transmission Problems.",
};
export const PK_MARGIN = 1.25;
export const PK_MIN_TODAY = 20, PK_MIN_BASE = 150, PK_BASE_DAYS = 30, PK_PAST = 7;
const DAY = 864e5, r3 = (x) => Math.round(x * 1000) / 1000;
function counts(rows) { const c = new Map(); let n = 0; for (const r of rows) for (const w of r.w) { c.set(w, (c.get(w) || 0) + 1); n++; } return { c, n }; }
// KL(P||Q) в натах и точное TV; Q сглажено (+0.5), чтобы новые слова не давали бесконечность
export function divergence(P, Q) {
  const V = new Set([...P.c.keys(), ...Q.c.keys()]), a = 0.5, qn = Q.n + a * V.size;
  let kl = 0, tv = 0;
  for (const w of V) { const p = (P.c.get(w) || 0) / P.n, q = ((Q.c.get(w) || 0) + a) / qn; if (p > 0) kl += p * Math.log(p / q); tv += Math.abs(p - (Q.c.get(w) || 0) / Q.n); }
  return { kl: Math.max(0, kl), tv: tv / 2 };
}
const topMoved = (P, Q, k = 6) => [...P.c.entries()].map(([w, n]) => [w, n / P.n - (Q.c.get(w) || 0) / Q.n]).sort((x, y) => y[1] - x[1]).slice(0, k).map(([w, d]) => ({ word: w, share_up_pts: r3(d * 100) }));
// rows: [{ radar, headline, first_ts }] за 30+ дней
export function pinskerReport(rows, now = Date.now()) {
  const by = new Map();
  for (const r of rows || []) { if (!r || !r.radar || !r.headline || !(+r.first_ts > 0) || +r.first_ts > now) continue; const a = by.get(r.radar) || []; a.push({ t: +r.first_ts, w: zipfWords(r.headline) }); by.set(r.radar, a); }
  const out = [];
  for (const [radar, list] of by) {
    const day = (k) => list.filter((x) => x.t > now - (k + 1) * DAY && x.t <= now - k * DAY);
    const before = (k) => list.filter((x) => x.t <= now - (k + 1) * DAY && x.t > now - (k + 1 + PK_BASE_DAYS) * DAY);
    const T = counts(day(0)), B = counts(before(0));
    if (day(0).length < PK_MIN_TODAY || B.n < PK_MIN_BASE) { out.push({ radar, verdict: "collecting", headlines_today: day(0).length }); continue; }
    const d = divergence(T, B), past = [];
    for (let k = 1; k <= PK_PAST; k++) { const P = counts(day(k)), Q = counts(before(k)); if (day(k).length >= PK_MIN_TODAY && Q.n >= PK_MIN_BASE) past.push(divergence(P, Q).kl); }
    const maxPast = past.length ? Math.max(...past) : null;
    out.push({ radar, headlines_today: day(0).length, kl_nats: r3(d.kl), pinsker_bound: r3(Math.min(1, Math.sqrt(d.kl / 2))), tv_measured: r3(d.tv),
      kl_past_days: past.map(r3), verdict: maxPast == null ? "no_past_days" : d.kl > PK_MARGIN * maxPast ? "subject_shifted" : "usual_mix", words_up: topMoved(T, B) });
  }
  out.sort((a, b) => (b.kl_nats ?? -1) - (a.kl_nats ?? -1));
  const shifted = out.filter((x) => x.verdict === "subject_shifted");
  return { sensor: "pinsker", honour: PINSKER, generated_at: new Date(now).toISOString(),
    question: "Has a radar's news changed its subject: how far is today's word mix from its usual one?",
    verdict: !out.some((x) => x.kl_nats != null) ? "collecting" : shifted.length ? "some_radars_changed_subject" : "radars_on_usual_subjects",
    shifted: shifted.map((x) => ({ radar: x.radar, kl_nats: x.kl_nats, pinsker_bound: x.pinsker_bound, words_up: x.words_up.slice(0, 3) })), radars: out,
    rule: `Per radar: word shares of the headlines of the last 24 h (P) against the ${PK_BASE_DAYS} days before (Q, smoothed +0.5). kl_nats = KL(P||Q); pinsker_bound = sqrt(KL/2) caps the share of word mass that moved (Pinsker); tv_measured is that share counted directly. subject_shifted = today's KL more than ${PK_MARGIN} times the highest of the past ${PK_PAST} days measured the same way.`,
    how_to_use: "When a radar shows subject_shifted, look at words_up before comparing its level with yesterday's: the index may be measuring a different story.",
    limits: "Words, not meaning: a new name in an old story raises the divergence, and a quiet day with few headlines is noisier. Never says which subject matters more.",
    disclaimer: "Indicator, not advice." };
}

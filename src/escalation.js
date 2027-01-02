// «Эскалация» (испытание, 02.01.2027): резкий рост числа новых сюжетов об ударах по одной стране.
// Зачем: индекс Гео-радара отвечает на вопрос «сколько военных новостей» и при войне упирается в 70 (все 12 заголовков весят 90,
// остальные факторы пусты). Поэтому удары США и Израиля по Ирану 02.01.2027 его не сдвинули.
// Сигнал считается отдельно, индекс не меняет. Ведущие, робот, детектор аномалий, паспорт и правила Kraken его пока не читают.
// Данные: radar_life — заголовки, побывавшие в 12 главных Гео-радара, с временем первого появления (проверка раз в полчаса).
import { stateMediaOf } from "./statemedia.js";

const H = 3600e3, STEP = H / 2;
export const ESC_WINDOW_H = 6, ESC_MIN_STORIES = 4, ESC_MIN_OUTLETS = 3, ESC_TIMES = 2;
export const ESC_BASE_DAYS = 14, ESC_MIN_HISTORY_DAYS = 7, ESC_HOLD_H = 24, ESC_STALE_H = 2;
const w = (latin, cyr) => new RegExp(`(?<!\\p{L})(${latin})|(?<!\\p{L})(${cyr})`, "iu");
export const ESC_PLACES = [
  { id: "iran", ru: "Иран", de: "Iran", en: "Iran", re: w("iran|tehran|teheran", "иран|тегеран") },
  { id: "israel", ru: "Израиль и Газа", de: "Israel und Gaza", en: "Israel and Gaza", re: w("israel|gaza|tel aviv", "израил|газ[аеу](?!\\p{L})|тель-авив") },
  { id: "gulf", ru: "страны Залива", de: "Golfstaaten", en: "Gulf states", re: w("bahrain|qatar|saudi|riyadh|kuwait|emirates|uae(?!\\p{L})|oman(?!\\p{L})", "бахрейн|катар|саудовск|эр-рияд|кувейт|оаэ|эмират") },
  { id: "iraq", ru: "Ирак", de: "Irak", en: "Iraq", re: w("iraq|irak|baghdad", "ирак|багдад") },
  { id: "lebanon", ru: "Ливан", de: "Libanon", en: "Lebanon", re: w("leban|libanon|hezbollah|beirut", "ливан|хезболл|бейрут") },
  { id: "syria", ru: "Сирия", de: "Syrien", en: "Syria", re: w("syria|syrien|damascus", "сири[яиюй]|дамаск") },
  { id: "yemen", ru: "Йемен", de: "Jemen", en: "Yemen", re: w("yemen|jemen|houthi", "йемен|хусит") },
  { id: "ukraine", ru: "Украина", de: "Ukraine", en: "Ukraine", re: w("ukrain|kyiv|kiev|odesa|odessa|kharkiv|kryvyi", "украин|киев|одесс|харьков|крив") },
  { id: "russia", ru: "Россия", de: "Russland", en: "Russia", re: w("russia|russland|moscow|belgorod|kursk|crimea", "росси|москв|белгород|курск|крым") },
  { id: "nato_east", ru: "Польша и Балтия", de: "Polen und Baltikum", en: "Poland and the Baltics", re: w("poland|polish(?!\\p{L})|lithuania|latvia|estonia|baltic", "польш|литв|латви|эстони|балти") },
  { id: "cuba", ru: "Куба", de: "Kuba", en: "Cuba", re: w("cuba|havana|kuba", "куб[аеуы](?!\\p{L})|кубинск|гаван") },
  { id: "venezuela", ru: "Венесуэла", de: "Venezuela", en: "Venezuela", re: w("venezuel|caracas", "венесуэл|каракас") },
  { id: "colombia", ru: "Колумбия", de: "Kolumbien", en: "Colombia", re: w("colombia", "колумби") },
  { id: "china_taiwan", ru: "Китай и Тайвань", de: "China und Taiwan", en: "China and Taiwan", re: w("china|chinese|taiwan|beijing", "кита[йяюе]|тайван|пекин") },
  { id: "korea", ru: "Корея", de: "Korea", en: "Korea", re: w("korea|pyongyang", "коре[яию]|пхеньян") },
  { id: "south_asia", ru: "Индия и Пакистан", de: "Indien und Pakistan", en: "India and Pakistan", re: w("india|pakistan|kashmir", "инди[яийю]|пакистан|кашмир") },
  { id: "sudan", ru: "Судан", de: "Sudan", en: "Sudan", re: w("sudan|khartoum", "судан|хартум") },
];
// слова о насилии; стихия, кибератаки и забастовки — не сюда
const HARD = w("air ?strikes?|strikes?(?!\\p{L})|struck|attack|missile|bomb|kill|dead(?!\\p{L})|invad|invasion|salvo|shelling", "удар|атак|ракет|бомб|погиб|убит|обстрел|вторж|авиаудар");
const NOT_WAR = w("avalanche|earthquake|flood|storm(?!\\p{L})|cyber|hacker|shark|strike action|on strike|walkout", "лавин|землетряс|наводн|хакер|кибер|забастов");
// угроза или план, а не состоявшийся удар
const THREAT = w("threat|warns?(?!\\p{L})|warned|warning|weigh|eyeing|mull|consider|plans?(?!\\p{L})|planning|planned|could|may(?!\\p{L})|might|locked and loaded|ready to|readies|if (?:it|iran|cuba|russia)", "угро|предупре|обдум|обсужда|планир|готов|может|могут|допуска");
export const isStrikeStory = (h) => HARD.test(h) && !NOT_WAR.test(h);
export const isThreat = (h) => THREAT.test(h);

export const ESC_RULE = `At least ${ESC_MIN_STORIES} new geo-radar stories about strikes or attacks naming one place within ${ESC_WINDOW_H} hours, from at least ${ESC_MIN_OUTLETS} outlets that are not state media, and at least ${ESC_TIMES} times the place's own busy level (95th percentile of its ${ESC_WINDOW_H}-hour windows over the previous ${ESC_BASE_DAYS} days). It must hold for two half-hour readings; it stays on until ${ESC_HOLD_H} hours after the rule was last met. kind: threats = most of the stories are warnings or plans, strikes = most report attacks.`;
export const ESC_LIMIT = "Trial since 2027-01-02. Counts headlines, not weapons or casualties, and only those among the radar's 12 leading ones. A long war becomes its own background, so a slow build-up can be missed. Thresholds were chosen on three weeks of history that contained the events they catch. Not used for hosts, alarms, the news passport or trading.";

const upTo = (a, t) => { let lo = 0, hi = a.length; while (lo < hi) { const m = (lo + hi) >> 1; if (a[m].ts <= t) lo = m + 1; else hi = m; } return lo; };

// rows: [{ headline, source, first_ts, last_ts }] Гео-радара
export function escalationReport(rows, now = Date.now()) {
  const all = (rows || []).filter((r) => r && r.headline && +r.first_ts > 0 && +r.first_ts <= now).sort((a, b) => a.first_ts - b.first_ts);
  const base = { sensor: "escalation", trial: true, generated_at: new Date(now).toISOString(), active: [], rule: ESC_RULE, limit: ESC_LIMIT };
  if (!all.length) return { ...base, status: "no_data" };
  const start = +all[0].first_ts, lastSeen = all.reduce((m, r) => Math.max(m, +r.last_ts || +r.first_ts), 0);
  if (now - lastSeen > ESC_STALE_H * H) return { ...base, status: "stale", data_through: new Date(lastSeen).toISOString() };
  if (now - start < ESC_MIN_HISTORY_DAYS * 24 * H) return { ...base, status: "collecting", history_since: new Date(start).toISOString() };
  const W = ESC_WINDOW_H * H, hits = [], t1 = Math.floor(now / STEP) * STEP, ticks = [];
  for (let t = t1 - 2 * ESC_HOLD_H * H; t < t1; t += STEP) ticks.push(t); ticks.push(now); // последнее чтение — сейчас
  for (const p of ESC_PLACES) {
    const s = all.filter((r) => p.re.test(r.headline) && isStrikeStory(r.headline)).map((r) => ({ ts: +r.first_ts, h: r.headline, src: r.source || "", state: !!stateMediaOf(r.source) }));
    if (s.length < ESC_MIN_STORIES) continue;
    const win = (t) => s.slice(upTo(s, t - W), upTo(s, t));
    const check = (t) => {
      const k = win(t); if (k.length < ESC_MIN_STORIES) return null;
      const outlets = [...new Set(k.filter((x) => !x.state).map((x) => x.src))]; if (outlets.length < ESC_MIN_OUTLETS) return null;
      const b = []; for (let u = t - 2 * W; u - W >= Math.max(start, t - ESC_BASE_DAYS * 24 * H); u -= 3 * H) b.push(upTo(s, u) - upTo(s, u - W));
      if (b.length < 8) return null;
      b.sort((x, y) => x - y); const busy = b[Math.floor(b.length * 0.95)] || 0;
      return k.length >= ESC_TIMES * Math.max(1, busy) ? { t, k, outlets, busy } : null;
    };
    let prev = null, since = null, last = null, peak = null;
    for (const t of ticks) {
      if (last && t - last.t > ESC_HOLD_H * H) { since = last = peak = null; }
      const c = check(t);
      if (c && prev) { if (!since) since = prev.t; last = c; if (!peak || c.k.length > peak.k.length) peak = c; }
      prev = c;
    }
    if (!last) continue;
    const cur = win(now), threats = last.k.filter((x) => isThreat(x.h)).length;
    hits.push({ ids: [p.id], names: [p], since, last: last.t, rising: last.t === now, n: cur.length, peak: peak.k.length, busy: last.busy, outlets: last.outlets, kind: threats * 2 > last.k.length ? "threats" : "strikes", heads: last.k });
  }
  // одно событие в двух странах (США и Израиль бьют по Ирану) — один сигнал, а не два: общих заголовков не меньше половины
  hits.sort((a, b) => b.peak - a.peak); const ev = [];
  for (const x of hits) {
    const set = new Set(x.heads.map((h) => h.h)), same = ev.find((e) => { const c = e.heads.filter((h) => set.has(h.h)).length; return c * 2 >= Math.min(e.heads.length, x.heads.length); });
    if (same) { same.ids.push(...x.ids); same.names.push(...x.names); same.since = Math.min(same.since, x.since); same.rising = same.rising || x.rising; } else ev.push(x);
  }
  const line = { ru: (e) => `${e.names.map((p) => p.ru).join(", ")}: резкий рост сообщений ${e.kind === "threats" ? "об угрозах ударов" : "об ударах"}`, de: (e) => `${e.names.map((p) => p.de).join(", ")}: sprunghaft mehr Meldungen über ${e.kind === "threats" ? "angedrohte Angriffe" : "Angriffe"}`, en: (e) => `${e.names.map((p) => p.en).join(", ")}: sharp rise in reports of ${e.kind === "threats" ? "threatened strikes" : "strikes"}` };
  const active = ev.map((e) => ({
    places: e.ids, kind: e.kind, state: e.rising ? "rising" : "holding", since: new Date(e.since).toISOString(), last_met: new Date(e.last).toISOString(),
    stories_6h_now: e.n, stories_6h_peak: e.peak, usual_busy_6h: e.busy, outlets_not_state: e.outlets.length, outlets: e.outlets.slice(0, 8),
    line_ru: line.ru(e), line_de: line.de(e), line_en: line.en(e),
    examples: [...e.heads].sort((a, b) => a.state - b.state || b.ts - a.ts).slice(0, 3).map((x) => ({ headline: x.h, source: x.src, first_seen: new Date(x.ts).toISOString() })),
  }));
  return { ...base, status: active.length ? "escalation" : "none", active };
}

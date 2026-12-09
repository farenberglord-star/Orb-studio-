// «Лаборатория датчиков» (тестовый режим): свой датчик из готовых кубиков.
// Источник (ряд чисел, который у нас уже копится) + кубик-правило + окно. Сразу проверка задним числом.
const RU_R = { geo: "геополитика", crypto: "крипто", economy: "экономика", energy: "энергетика", politics: "политика", justice: "правосудие", web: "интернет", budget: "бюджет" };
export const LAB_SOURCES = {
  "radar:geo": { col: "g", ru: "Радар геополитики", en: "Geopolitics radar", unit: "pts", step_min: 30 },
  "radar:crypto": { col: "k", ru: "Крипторадар", en: "Crypto radar", unit: "pts", step_min: 30 },
  "radar:economy": { col: "e", ru: "Радар экономики", en: "Economy radar", unit: "pts", step_min: 30 },
  "radar:energy": { col: "n", ru: "Радар энергетики", en: "Energy radar", unit: "pts", step_min: 30 },
  "radar:politics": { col: "p", ru: "Радар политики", en: "Politics radar", unit: "pts", step_min: 30 },
  "radar:justice": { col: "j", ru: "Радар правосудия", en: "Justice radar", unit: "pts", step_min: 30 },
  "radar:web": { col: "w", ru: "Радар интернета", en: "Web radar", unit: "pts", step_min: 30 },
  "radar:budget": { col: "b", ru: "Радар бюджета", en: "Budget radar", unit: "pts", step_min: 30 },
  "index:consensus": { col: "c", ru: "Барометр согласия", en: "Consensus barometer", unit: "pts", step_min: 30 },
  ...Object.fromEntries(["geo", "crypto", "economy", "energy", "politics", "justice", "web", "budget"].flatMap((r) => [
    [`news:${r}`, { news: r, kind: "count", ru: `Новые заголовки за 6 ч: ${RU_R[r]}`, en: `New headlines per 6 h: ${r}`, unit: "headlines", step_min: 360 }],
    [`outlets:${r}`, { news: r, kind: "top_share", ru: `Доля самого громкого издания за сутки: ${RU_R[r]}`, en: `Top outlet share over 24 h: ${r}`, unit: "%", step_min: 360, bridges: ["outlet_concentration", "one_outlet_holds_index", "independent_or_same_root"] }],
  ])),
  "gauge:elbe-st-pauli": { gauge: "elbe-st-pauli", ru: "Эльба, St. Pauli (к среднему приливу)", en: "Elbe St. Pauli vs mean high water", unit: "cm", step_min: 6 },
  "gauge:elbe-cuxhaven": { gauge: "elbe-cuxhaven", ru: "Эльба, Куксхафен (к среднему приливу)", en: "Elbe Cuxhaven vs mean high water", unit: "cm", step_min: 6 },
  "gauge:rhine-kaub": { gauge: "rhine-kaub", ru: "Рейн у Кауба", en: "Rhine at Kaub", unit: "cm", step_min: 15 },
  "gauge:a7-elbtunnel": { gauge: "a7-elbtunnel", ru: "Пробка у Эльбтуннеля", en: "Elbtunnel delay", unit: "min", step_min: 6 },
};
export const LAB_BLOCKS = {
  above: { ru: "выше порога (с отбоем ниже второго порога)", params: ["trigger", "reset", "dwell"], bridges: ["regime_flicker"] },
  below: { ru: "ниже порога (с отбоем выше второго порога)", params: ["trigger", "reset", "dwell"], bridges: ["regime_flicker"] },
  jump: { ru: "сдвиг на N единиц, который держится заданное время", params: ["size", "hold_h"], bridges: ["quiet_shift", "smooth_drift_sudden_jump"] },
  frozen: { ru: "число не меняется дольше заданного времени", params: ["hours"], bridges: ["quiet_or_broken"] },
  silence: { ru: "новых замеров нет дольше обычного в 3 раза", params: [], bridges: ["quiet_or_broken"] },
  tremor: { ru: "разброс вырос, хотя уровень ещё обычный", params: ["factor", "window"], bridges: ["flicker_or_shift", "noise_or_shift"] },
  rhythm: { ru: "необычно для этого часа недели (учитывает выходные и ночи)", params: ["k", "side"], bridges: ["quiet_or_broken"] },
};
export const LAB_PRESETS = [
  { id: "rhine-90", ru: "Рейн у Кауба ниже 90 см больше 2 часов — баржи скоро начнут недогружать", source: "gauge:rhine-kaub", block: "below", trigger: 90, reset: 100, dwell: 8 },
  { id: "economy-frozen", ru: "Радар экономики застыл на 6 часов — данные, возможно, не обновляются", source: "radar:economy", block: "frozen", hours: 6 },
  { id: "economy-quiet-unusual", ru: "Экономических новостей необычно мало для этого времени недели — тишина не от выходных", source: "news:economy", block: "rhythm", k: 2, side: "low" },
  { id: "geo-one-outlet", ru: "Геополитику за сутки больше чем наполовину пишет одно издание — и это необычно для этого часа", source: "outlets:geo", block: "above", trigger: 50, reset: 40, dwell: 1, block2: "rhythm", "2.k": 2, "2.side": "high" },
  { id: "crypto-tremor", ru: "Крипторадар дрожит сильнее обычного — новости о рынке противоречат друг другу", source: "radar:crypto", block: "tremor", factor: 3, window: 6 },
];
const num = (x, d) => (x === undefined || x === null || x === "" || !Number.isFinite(+x) ? d : +x);
const vari = (a) => { if (a.length < 2) return 0; const m = a.reduce((x, y) => x + y, 0) / a.length; return a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length - 1); };
const iso = (t) => new Date(t).toISOString();

export function parseSpec(q = {}) {
  const one = parseOne(q); if (one.error || !q.block2) return one;
  const q2 = { source: q.source, block: q.block2 }; for (const [k, v] of Object.entries(q)) if (k.startsWith("2.")) q2[k.slice(2)] = v;
  if (q.block2 === "silence") return { error: "silence cannot be the second block" };
  const two = parseOne(q2); if (two.error) return { error: "block2: " + two.error };
  delete two.source; return { ...one, and: two };
}
function parseOne(q = {}) {
  const src = LAB_SOURCES[q.source], blk = LAB_BLOCKS[q.block];
  if (!src) return { error: "unknown source", sources: Object.keys(LAB_SOURCES) };
  if (!blk) return { error: "unknown block", blocks: Object.keys(LAB_BLOCKS) };
  const s = { source: q.source, block: q.block };
  if (q.block === "above" || q.block === "below") {
    s.trigger = num(q.trigger, null); if (s.trigger == null) return { error: "trigger required" };
    s.reset = num(q.reset, q.block === "above" ? s.trigger - Math.abs(s.trigger) * 0.1 - 1 : s.trigger + Math.abs(s.trigger) * 0.1 + 1);
    if (q.block === "above" ? s.reset > s.trigger : s.reset < s.trigger) return { error: "reset must be on the safe side of trigger" };
    s.dwell = Math.max(1, Math.min(48, Math.round(num(q.dwell, 2))));
  }
  if (q.block === "jump") { s.size = Math.abs(num(q.size, 10)); s.hold_h = Math.max(0.5, Math.min(24, num(q.hold_h, 2))); }
  if (q.block === "frozen") s.hours = Math.max(0.5, Math.min(72, num(q.hours, 6)));
  if (q.block === "rhythm") { s.k = Math.max(1, Math.min(5, num(q.k, 2))); s.side = ["low", "high", "both"].includes(q.side) ? q.side : "both"; }
  if (q.block === "tremor") { s.factor = Math.max(1.5, Math.min(20, num(q.factor, 3))); s.window = Math.max(4, Math.min(48, Math.round(num(q.window, 6)))); }
  return s;
}

const SLOT = (t, stepMin) => { const d = new Date(t + 36e5); return d.getUTCDay() * 1440 + Math.floor((d.getUTCHours() * 60 + d.getUTCMinutes()) / Math.max(stepMin, 60)) * Math.max(stepMin, 60); };   // час недели, Берлин (зимнее время)
// Каждый кубик: по каждой точке — горит ли он (act) и как назвать начало (label)
function activity(pts, spec, src, nowMs) {
  const n = pts.length, act = Array(n).fill(false), label = Array(n).fill("ON"), extra = {};
  if (spec.block === "above" || spec.block === "below") {
    const hi = spec.block === "above"; let on = false, pend = 0;
    for (let i = 0; i < n; i++) { const v = pts[i].v, beyond = !on ? (hi ? v >= spec.trigger : v <= spec.trigger) : (hi ? v <= spec.reset : v >= spec.reset);
      pend = beyond ? pend + 1 : 0; if (pend >= spec.dwell) { pend = 0; on = !on; } act[i] = on; }
  } else if (spec.block === "jump") {
    const H = spec.hold_h * 36e5; let j = 0;
    for (let i = 0; i < n; i++) { const p = pts[i]; while (j + 1 < n && pts[j + 1].t <= p.t - H) j++;
      const base = pts[j].t <= p.t - H ? pts[j] : null; if (!base) continue;
      const win = pts.slice(j + 1, i + 1), up = win.every((x) => x.v - base.v >= spec.size), down = win.every((x) => base.v - x.v >= spec.size);
      act[i] = win.length >= 2 && (up || down); label[i] = up ? "JUMP_UP" : "JUMP_DOWN"; }
  } else if (spec.block === "frozen") {
    const H = spec.hours * 36e5; let k = 0;
    for (let i = 0; i < n; i++) { if (i && pts[i].v !== pts[i - 1].v) k = i; act[i] = pts[i].t - pts[k].t >= H && i - k >= 2; label[i] = "FROZEN"; }
  } else if (spec.block === "silence") {
    const gaps = []; for (let i = 1; i < n; i++) gaps.push(pts[i].t - pts[i - 1].t);
    const usual = gaps.length ? [...gaps].sort((a, b) => a - b)[gaps.length >> 1] : (src.step_min || 30) * 60e3;
    for (let i = 1; i < n; i++) if (gaps[i - 1] > 3 * usual) { act[i] = true; label[i] = `GAP_${Math.round(gaps[i - 1] / 60e3)}_MIN`; }
    extra.usual_interval_min = Math.round(usual / 60e3); extra.silent_now = n > 0 && nowMs - pts[n - 1].t > 3 * usual;
  } else if (spec.block === "tremor") {
    const w = spec.window, d = pts.map((p, i) => (i ? p.v - pts[i - 1].v : 0)); let on = false;
    for (let i = 2 * w + 1; i < n; i++) {
      const now = vari(d.slice(i - w + 1, i + 1)), before = vari(d.slice(Math.max(1, i - 5 * w + 1), i - w + 1)), r = now / Math.max(before, 0.25);
      on = on ? r >= spec.factor / 2 : r >= spec.factor && now >= 1; act[i] = on; label[i] = `TREMOR_x${Math.round(r * 10) / 10}`; extra.ratio_now = Math.round(r * 100) / 100; }
  } else if (spec.block === "rhythm") {
    const by = new Map(), step = src.step_min || 30;
    for (let i = 0; i < n; i++) {
      const sl = SLOT(pts[i].t, step), h = by.get(sl) || [];
      if (h.length >= 2) { const m = h.reduce((a, b) => a + b, 0) / h.length, sd = Math.sqrt(vari(h)), z = (pts[i].v - m) / Math.max(sd, 1);
        act[i] = spec.side === "low" ? z <= -spec.k : spec.side === "high" ? z >= spec.k : Math.abs(z) >= spec.k;
        label[i] = z < 0 ? "UNUSUALLY_LOW" : "UNUSUALLY_HIGH"; if (i === n - 1) Object.assign(extra, { usual_for_this_hour: Math.round(m * 10) / 10, weeks_of_history: h.length }); }
      h.push(pts[i].v); by.set(sl, h.slice(-6));
    }
  }
  return { act, label, extra };
}
// series: [{t, v}] по возрастанию времени. Текущий статус и все срабатывания на истории.
export function evaluate(series, spec, nowMs = Date.now()) {
  const pts = (series || []).filter((p) => Number.isFinite(p.t) && Number.isFinite(p.v)).sort((a, b) => a.t - b.t);
  const src = LAB_SOURCES[spec.source] || {};
  const A = activity(pts, spec, src, nowMs), B2 = spec.and ? activity(pts, { ...spec.and, source: spec.source }, src, nowMs) : null;
  const act = A.act.map((x, i) => x && (!B2 || B2.act[i]));
  const fires = []; let on = false, since = null;
  for (let i = 0; i < pts.length; i++) {
    if (spec.block === "silence" && !B2) { if (act[i]) fires.push({ at_utc: iso(pts[i].t), value: pts[i].v, event: A.label[i] }); continue; }
    if (act[i] && !on) { on = true; since = pts[i].t; fires.push({ at_utc: iso(pts[i].t), value: pts[i].v, event: B2 ? "BOTH_ON" : A.label[i] }); }
    else if (!act[i] && on) { on = false; since = null; fires.push({ at_utc: iso(pts[i].t), value: pts[i].v, event: "OFF" }); }
  }
  if (spec.block === "silence" && !B2) { on = !!A.extra.silent_now; since = on && pts.length ? pts[pts.length - 1].t : null; }
  const last = pts[pts.length - 1] || null, starts = fires.filter((f) => f.event !== "OFF");
  const daysCovered = pts.length > 1 ? (pts[pts.length - 1].t - pts[0].t) / 864e5 : 0;
  const extra = { ...A.extra, ...(B2 ? { second: B2.extra } : {}) }; delete extra.silent_now;
  return { spec, source: { id: spec.source, name_ru: src.ru, name_en: src.en, unit: src.unit }, points: pts.length, history_days: Math.round(daysCovered * 10) / 10,
    now: { active: on, since_utc: since ? iso(since) : null, value: last ? last.v : null, at_utc: last ? iso(last.t) : null, ...extra },
    backtest: { times_fired: starts.length, per_week: daysCovered >= 1 ? Math.round((starts.length / daysCovered) * 7 * 10) / 10 : null, events: fires.slice(-20) },
    bridges: [...new Set([...(LAB_BLOCKS[spec.block].bridges || []), ...(spec.and ? LAB_BLOCKS[spec.and.block].bridges || [] : []), ...(src.bridges || [])])],
    verdict_ru: verdictRu(starts.length, daysCovered, on), mode: "test" };
}
function verdictRu(n, days, on) {
  if (days < 1) return "Истории пока мало (меньше суток), судить рано.";
  const w = (n / days) * 7;
  const now = on ? "Сейчас датчик горит. " : "Сейчас датчик спокоен. ";
  if (n === 0) return now + `За ${Math.round(days)} дн. ни разу не сработал: либо порог слишком далёк, либо событие редкое.`;
  if (w > 14) return now + `Срабатывает слишком часто (около ${Math.round(w)} раз в неделю): это шум, порог стоит отодвинуть.`;
  return now + `За ${Math.round(days)} дн. сработал ${n} раз — разумная частота, его можно наблюдать дальше.`;
}

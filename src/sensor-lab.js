// «Лаборатория датчиков» (тестовый режим): свой датчик из готовых кубиков.
// Источник (ряд чисел, который у нас уже копится) + кубик-правило + окно. Сразу проверка задним числом.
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
  "gauge:elbe-st-pauli": { gauge: "elbe-st-pauli", ru: "Эльба, St. Pauli (к среднему приливу)", en: "Elbe St. Pauli vs mean high water", unit: "cm", step_min: 6 },
  "gauge:elbe-cuxhaven": { gauge: "elbe-cuxhaven", ru: "Эльба, Куксхафен (к среднему приливу)", en: "Elbe Cuxhaven vs mean high water", unit: "cm", step_min: 6 },
  "gauge:rhine-kaub": { gauge: "rhine-kaub", ru: "Рейн у Кауба", en: "Rhine at Kaub", unit: "cm", step_min: 15 },
  "gauge:a7-elbtunnel": { gauge: "a7-elbtunnel", ru: "Пробка у Эльбтуннеля", en: "Elbtunnel delay", unit: "min", step_min: 6 },
};
export const LAB_BLOCKS = {
  above: { ru: "выше порога (с отбоем ниже второго порога)", params: ["trigger", "reset", "dwell"] },
  below: { ru: "ниже порога (с отбоем выше второго порога)", params: ["trigger", "reset", "dwell"] },
  jump: { ru: "сдвиг на N единиц, который держится заданное время", params: ["size", "hold_h"] },
  frozen: { ru: "число не меняется дольше заданного времени", params: ["hours"] },
  silence: { ru: "новых замеров нет дольше обычного в 3 раза", params: [] },
  tremor: { ru: "разброс вырос, хотя уровень ещё обычный", params: ["factor", "window"] },
};
export const LAB_PRESETS = [
  { id: "rhine-90", ru: "Рейн у Кауба ниже 90 см больше 2 часов — баржи скоро начнут недогружать", source: "gauge:rhine-kaub", block: "below", trigger: 90, reset: 100, dwell: 8 },
  { id: "economy-frozen", ru: "Радар экономики застыл на 6 часов — данные, возможно, не обновляются", source: "radar:economy", block: "frozen", hours: 6 },
  { id: "crypto-tremor", ru: "Крипторадар дрожит сильнее обычного — новости о рынке противоречат друг другу", source: "radar:crypto", block: "tremor", factor: 3, window: 6 },
];
const num = (x, d) => (x === undefined || x === null || x === "" || !Number.isFinite(+x) ? d : +x);
const vari = (a) => { if (a.length < 2) return 0; const m = a.reduce((x, y) => x + y, 0) / a.length; return a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length - 1); };
const iso = (t) => new Date(t).toISOString();

export function parseSpec(q = {}) {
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
  if (q.block === "tremor") { s.factor = Math.max(1.5, Math.min(20, num(q.factor, 3))); s.window = Math.max(4, Math.min(48, Math.round(num(q.window, 6)))); }
  return s;
}

// series: [{t, v}] по возрастанию времени. Возвращает текущий статус и все срабатывания на истории.
export function evaluate(series, spec, nowMs = Date.now()) {
  const pts = (series || []).filter((p) => Number.isFinite(p.t) && Number.isFinite(p.v)).sort((a, b) => a.t - b.t);
  const fires = [], src = LAB_SOURCES[spec.source] || {};
  let on = false, since = null, pend = 0, extra = {};
  const fire = (t, v, what) => { fires.push({ at_utc: iso(t), value: v, event: what }); };
  if (spec.block === "above" || spec.block === "below") {
    const hi = spec.block === "above";
    for (const p of pts) {
      const beyond = !on ? (hi ? p.v >= spec.trigger : p.v <= spec.trigger) : (hi ? p.v <= spec.reset : p.v >= spec.reset);
      pend = beyond ? pend + 1 : 0;
      if (pend >= spec.dwell) { pend = 0; on = !on; since = on ? p.t : null; fire(p.t, p.v, on ? "ON" : "OFF"); }
    }
  } else if (spec.block === "jump") {
    const H = spec.hold_h * 36e5;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], base = [...pts].reverse().find((x) => x.t <= p.t - H);   // уровень до начала окна
      if (!base) continue;
      const win = pts.filter((x) => x.t > p.t - H && x.t <= p.t);
      const up = win.every((x) => x.v - base.v >= spec.size), down = win.every((x) => base.v - x.v >= spec.size);
      const now = win.length >= 2 && (up || down);
      if (now && !on) { on = true; since = p.t; fire(p.t, p.v, up ? "JUMP_UP" : "JUMP_DOWN"); } else if (!now && on) { on = false; since = null; fire(p.t, p.v, "OFF"); }
    }
  } else if (spec.block === "frozen") {
    const H = spec.hours * 36e5; let k = 0;
    for (let i = 0; i < pts.length; i++) {
      if (i && pts[i].v !== pts[i - 1].v) k = i;
      const now = pts[i].t - pts[k].t >= H && i - k >= 2;
      if (now && !on) { on = true; since = pts[k].t; fire(pts[i].t, pts[i].v, "FROZEN"); } else if (!now && on) { on = false; since = null; fire(pts[i].t, pts[i].v, "MOVING_AGAIN"); }
    }
  } else if (spec.block === "silence") {
    const gaps = []; for (let i = 1; i < pts.length; i++) gaps.push(pts[i].t - pts[i - 1].t);
    const usual = gaps.length ? [...gaps].sort((a, b) => a - b)[gaps.length >> 1] : (src.step_min || 30) * 60e3;
    for (let i = 1; i < pts.length; i++) if (gaps[i - 1] > 3 * usual) fire(pts[i].t, pts[i].v, `GAP_${Math.round(gaps[i - 1] / 60e3)}_MIN`);
    const last = pts.length ? pts[pts.length - 1].t : null;
    on = last != null && nowMs - last > 3 * usual; since = on ? last : null; extra = { usual_interval_min: Math.round(usual / 60e3) };
  } else if (spec.block === "tremor") {
    const w = spec.window, d = []; for (let i = 1; i < pts.length; i++) d.push({ t: pts[i].t, v: pts[i].v - pts[i - 1].v });
    for (let i = 2 * w; i <= d.length; i++) {
      const now = vari(d.slice(i - w, i).map((x) => x.v)), before = vari(d.slice(0, i - w).slice(-4 * w).map((x) => x.v));
      const r = now / Math.max(before, 0.25), hit = r >= spec.factor && now >= 1;
      const p = d[i - 1];
      if (hit && !on) { on = true; since = p.t; fire(p.t, pts.find((x) => x.t === p.t).v, `TREMOR_x${Math.round(r * 10) / 10}`); } else if (!hit && on && r < spec.factor / 2) { on = false; since = null; fire(p.t, pts.find((x) => x.t === p.t).v, "CALM"); }
      extra = { ratio_now: Math.round(r * 100) / 100 };
    }
  }
  const last = pts[pts.length - 1] || null;
  const starts = fires.filter((f) => !["OFF", "MOVING_AGAIN", "CALM"].includes(f.event));
  const daysCovered = pts.length > 1 ? (pts[pts.length - 1].t - pts[0].t) / 864e5 : 0;
  return { spec, source: { id: spec.source, name_ru: src.ru, name_en: src.en, unit: src.unit }, points: pts.length, history_days: Math.round(daysCovered * 10) / 10,
    now: { active: on, since_utc: since ? iso(since) : null, value: last ? last.v : null, at_utc: last ? iso(last.t) : null, ...extra },
    backtest: { times_fired: starts.length, per_week: daysCovered >= 1 ? Math.round((starts.length / daysCovered) * 7 * 10) / 10 : null, events: fires.slice(-20) },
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

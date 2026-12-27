// Перетоки электричества через границы Германии (ENTSO-E Transparency Platform, физические потоки A11).
// Эстафета открытий #19, прогоны 8 и раньше; ключ получен владельцем 12.12.2026. Ключ — только секрет воркера ENTSOE_TOKEN, в ответ не попадает.
// Только арифметика по опубликованным значениям: средняя мощность за 24 часа и последнее значение по каждой границе. Не прогноз и не оценка надёжности сети.
export const API = "https://web-api.tp.entsoe.eu/api";
export const DE_LU = "10Y1001A1001A82H";
export const NEIGHBOURS = [
  { key: "FR", name: "France", eic: "10YFR-RTE------C" }, { key: "NL", name: "Netherlands", eic: "10YNL----------L" },
  { key: "BE", name: "Belgium", eic: "10YBE----------2" }, { key: "CH", name: "Switzerland", eic: "10YCH-SWISSGRIDZ" },
  { key: "AT", name: "Austria", eic: "10YAT-APG------L" }, { key: "CZ", name: "Czechia", eic: "10YCZ-CEPS-----N" },
  { key: "PL", name: "Poland", eic: "10YPL-AREA-----S" }, { key: "DK1", name: "Denmark West", eic: "10YDK-1--------W" },
  { key: "DK2", name: "Denmark East", eic: "10YDK-2--------M" }, { key: "SE4", name: "Sweden South", eic: "10Y1001A1001A47J" },
  { key: "NO2", name: "Norway South", eic: "10YNO-2--------T" },
];
export const ATTRIBUTION = "ENTSO-E Transparency Platform (https://transparency.entsoe.eu), cross-border physical flows (Regulation (EU) 543/2013, article 12.1.G). Orb Studio computed 24-hour means and net values; nothing else was changed.";
const HOUR = 3600e3;
const stamp = (t) => new Date(t).toISOString().replace(/[-:T]/g, "").slice(0, 12); // yyyyMMddHHmm UTC
export function window24(now = Date.now()) { const end = Math.floor(now / HOUR) * HOUR; return { start: end - 24 * HOUR, end }; }
// Поток ИЗ out В in (in_Domain — принимающая зона). Токен подставляется только здесь.
export function flowUrl(token, inEic, outEic, now = Date.now()) {
  const w = window24(now);
  const q = new URLSearchParams({ documentType: "A11", in_Domain: inEic, out_Domain: outEic, periodStart: stamp(w.start), periodEnd: stamp(w.end) });
  return API + "?securityToken=" + encodeURIComponent(token) + "&" + q;
}
const tag = (s, n) => { const m = String(s).match(new RegExp(`<${n}>([^<]*)</${n}>`)); return m ? m[1].trim() : null; };
const RES_MIN = { PT15M: 15, PT30M: 30, PT60M: 60, PT1H: 60 };
// Все ответы платформы идут кривой A03: повторяющиеся значения пропущены, значение держится до следующей позиции — заполняем до конца периода (27.12.2026;
// раньше пропуск читался как «нет данных»: средние считались неверно, а граница с ровным нулём выглядела замолчавшей).
// XML → [{ t, mw }]. Ответ «нет данных» (Acknowledgement) → { empty: true, reason }.
export function parseFlows(xml) {
  const s = String(xml || "");
  if (/Acknowledgement_MarketDocument/.test(s)) return { points: [], empty: true, reason: (tag(s, "text") || "no data").slice(0, 120) };
  const points = [];
  for (const ts of s.match(/<TimeSeries>[\s\S]*?<\/TimeSeries>/g) || []) {
    for (const p of ts.match(/<Period>[\s\S]*?<\/Period>/g) || []) {
      const start = Date.parse(tag(p, "start") || ""), end = Date.parse(tag(p, "end") || ""), step = RES_MIN[tag(p, "resolution")] || null;
      if (!Number.isFinite(start) || !step) continue;
      const raw = [];
      for (const pt of p.match(/<Point>[\s\S]*?<\/Point>/g) || []) {
        const pos = +tag(pt, "position"), q = +tag(pt, "quantity");
        if (Number.isFinite(pos) && Number.isFinite(q) && pos >= 1) raw.push({ pos, q });
      }
      raw.sort((a, b) => a.pos - b.pos);
      const nMax = Number.isFinite(end) ? Math.round((end - start) / (step * 60e3)) : 0;
      raw.forEach((x, i) => { const last = i + 1 < raw.length ? raw[i + 1].pos - 1 : Math.max(x.pos, nMax);
        for (let pos = x.pos; pos <= last; pos++) points.push({ t: start + (pos - 1) * step * 60e3, mw: x.q }); });
    }
  }
  points.sort((a, b) => a.t - b.t);
  return { points, empty: !points.length };
}
const r1 = (x) => Math.round(x * 10) / 10;
const mean = (a) => (a.length ? Math.round(a.reduce((s, x) => s + x.mw, 0) / a.length) : null);
// flows: { [key]: { imp: parsed, exp: parsed } } (imp — в Германию, exp — из Германии).
// null вместо parsed — запрос не удался: сальдо этой границы не считаем (иначе оборванный запрос стал бы нулём) и в итог не берём.
// { empty: true } — платформа ответила «данных нет» по этому направлению.
export function summarize(flows, now = Date.now()) {
  const w = window24(now), borders = [];
  for (const n of NEIGHBOURS) {
    const f = flows && flows[n.key]; if (!f) continue;
    const failed = [f.imp ? null : "import", f.exp ? null : "export"].filter(Boolean);
    const imp = ((f.imp && f.imp.points) || []).filter((x) => x.t >= w.start && x.t < w.end), exp = ((f.exp && f.exp.points) || []).filter((x) => x.t >= w.start && x.t < w.end);
    if (!imp.length && !exp.length) { borders.push({ key: n.key, neighbour: n.name, import_mw_24h: null, export_mw_24h: null, net_import_mw_24h: null, latest_net_import_mw: null, latest_at: null, no_signal: true, reason: failed.length ? "request_failed" : (f.imp.reason || f.exp.reason || "no data in the window"), ...(failed.length ? { incomplete: failed } : {}) }); continue; }
    const mi = mean(imp), me = mean(exp), li = imp[imp.length - 1], le = exp[exp.length - 1];
    const latestT = li && le ? Math.min(li.t, le.t) : (li || le).t; // оба направления — на один и тот же момент
    const at = (arr) => { const x = arr.filter((p) => p.t === latestT); return x.length ? x[0].mw : 0; };
    borders.push({ key: n.key, neighbour: n.name, import_mw_24h: mi, export_mw_24h: me, net_import_mw_24h: failed.length ? null : (mi || 0) - (me || 0),
      latest_net_import_mw: failed.length ? null : r1(at(imp) - at(exp)), latest_at: new Date(latestT).toISOString(), no_signal: false, ...(failed.length ? { incomplete: failed } : {}) });
  }
  const live = borders.filter((b) => !b.no_signal);
  if (!live.length) return { ok: false, reason: "no flow data for any border" };
  const counted = live.filter((b) => b.net_import_mw_24h != null);
  const net = counted.length ? counted.reduce((s, b) => s + b.net_import_mw_24h, 0) : null;
  live.sort((a, b) => Math.abs(b.net_import_mw_24h || 0) - Math.abs(a.net_import_mw_24h || 0));
  return { ok: true, window: { from: new Date(w.start).toISOString(), to: new Date(w.end).toISOString() }, germany_net_import_mw_24h: net,
    direction: net == null ? null : net > 0 ? "net_import" : net < 0 ? "net_export" : "balanced", borders_with_data: live.length, borders_in_total: counted.length, borders_total: NEIGHBOURS.length,
    latest_at: live.map((b) => b.latest_at).sort().pop(), requests_failed: borders.reduce((s, b) => s + (b.incomplete ? b.incomplete.length : 0), 0),
    borders: [...live, ...borders.filter((b) => b.no_signal)] };
}

// ---- Копилка (27.12.2026): ENTSO-E бывает медленной, и 22 запроса разом срываются. Крон берёт по несколько направлений за тик, удачные хранятся в D1,
// страница отдаёт собранное сразу. leg: { at: когда получено, p: [[t, mw]…], reason? } — ключ «FR:imp» / «FR:exp».
export const LEG_FRESH = 2 * HOUR, LEG_MAX = 6 * HOUR;
export const LEGS = NEIGHBOURS.flatMap((n) => [{ id: n.key + ":imp", in: DE_LU, out: n.eic }, { id: n.key + ":exp", in: n.eic, out: DE_LU }]);
// Кого спросить сейчас: устаревшие, дольше всех не пробованные — первыми (сорвавшийся запрос не занимает очередь).
export function dueLegs(st, now = Date.now(), max = 8) {
  const legs = (st && st.legs) || {}, tried = (st && st.tried) || {};
  return LEGS.filter((l) => !legs[l.id] || now - legs[l.id].at > LEG_FRESH).sort((a, b) => (tried[a.id] || 0) - (tried[b.id] || 0)).slice(0, max);
}
export function legsToFlows(st, now = Date.now()) {
  const legs = (st && st.legs) || {}, get = (id) => { const l = legs[id]; if (!l || now - l.at > LEG_MAX) return null; const points = l.p.map(([t, mw]) => ({ t, mw })); return { points, empty: !points.length, reason: l.reason }; };
  return Object.fromEntries(NEIGHBOURS.map((n) => [n.key, { imp: get(n.key + ":imp"), exp: get(n.key + ":exp") }]));
}

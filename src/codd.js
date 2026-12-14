// Датчик Кодда (владелец 14.12.2026, «да» на два датчика из «Разговора о слепых зонах»): здоровье источников.
// 1) Статус ответа источника: ok / empty / error / timeout (+ stale из карты свежести). «Источник пуст» и «источник сломан» — разные вещи (Кодд: NULL — не ноль).
// 2) Смена формата: отпечаток структуры ответа (имена полей и типы, без значений); смена засчитывается, только если новый отпечаток виден два раза подряд.
// Чистые функции; данные собирает worker.js в том же обходе источников, что и карта свежести. Оценивает структуру и статус, не правильность значений.
export const CODD = {
  name: "Edgar F. Codd", years: "1923–2003",
  idea: "Relational model of data (1970): a missing value (NULL) is not zero and not an empty string but 'unknown'; programs must not break when the structure of stored data changes.",
  wiki: { en: "https://en.wikipedia.org/wiki/Edgar_F._Codd", ru: "https://en.wikipedia.org/wiki/Edgar_F._Codd" },
  note: "Named in his honour. Orb Studio is not connected with Codd, his family or IBM.",
};
export const TIMEOUT = Symbol("timeout");
const MAX_PATHS = 160, MAX_STORE = 3200, WIDE = 25, CHANGE_VISIBLE_MS = 7 * 864e5;

const typeOf = (v) => (v === null || v === undefined ? "null" : Array.isArray(v) ? "array" : typeof v === "object" ? "object" : typeof v);

// Карта «путь → типы». Массивы сливаются в путь «a[]» (до 5 элементов), очень широкие объекты (ключи — даты, id) — в «{*}».
export function pathMap(d) {
  const m = new Map(); let n = 0;
  const add = (p, t) => { if (n >= MAX_PATHS && !m.has(p)) return; if (!m.has(p)) { m.set(p, new Set()); n++; } m.get(p).add(t); };
  const walk = (v, p, depth) => {
    const t = typeOf(v); add(p || "$", t);
    if (depth >= 5) return;
    if (t === "array") for (const x of v.slice(0, 5)) walk(x, p + "[]", depth + 1);
    else if (t === "object") {
      const ks = Object.keys(v).sort();
      if (ks.length > WIDE) walk(v[ks[0]], p + "{*}", depth + 1);
      else for (const k of ks) walk(v[k], (p ? p + "." : "") + k, depth + 1);
    }
  };
  walk(d, "", 0);
  return m;
}
export function serialize(m) { return [...m.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([p, ts]) => p + ":" + [...ts].sort().join("|")).join("\n"); }
export function parse(s) { const m = new Map(); for (const line of String(s || "").split("\n")) { const i = line.lastIndexOf(":"); if (i > 0) m.set(line.slice(0, i), new Set(line.slice(i + 1).split("|"))); } return m; }
export function hash(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, "0"); }

// Что изменилось между двумя картами: added / removed / type_changed — структура; null_flips — поле стало пустым или снова заполнилось.
export function diff(oldM, newM) {
  const out = { added: [], removed: [], type_changed: [], null_flips: [] };
  for (const [p, ts] of newM) { if (!oldM.has(p)) out.added.push(p); }
  for (const [p, ts] of oldM) {
    if (!newM.has(p)) { out.removed.push(p); continue; }
    const a = [...ts].sort().join("|"), b = [...newM.get(p)].sort().join("|"); if (a === b) continue;
    const noNull = (s) => [...s].filter((x) => x !== "null").sort().join("|");
    (noNull(ts) === noNull(newM.get(p)) || !noNull(ts) || !noNull(newM.get(p)) ? out.null_flips : out.type_changed).push(p + " " + a + " → " + b);
  }
  for (const k of Object.keys(out)) out[k] = out[k].slice(0, 12);
  return out;
}

// Статус ответа источника. d — то, что вернул загрузчик (null/TIMEOUT — ничего).
export function statusOf(d) {
  if (d === TIMEOUT) return "timeout";
  if (d === null || d === undefined) return "error";
  if (typeof d === "object" && !Array.isArray(d) && (d.ok === false || d.status === "unavailable" || d.error)) return "error";
  if (Array.isArray(d)) return d.length ? "ok" : "empty";
  if (typeof d !== "object") return "ok";
  if (!Object.keys(d).length) return "empty";
  // «пусто»: в ответе есть списки, и все они пусты, а чисел и строк-значений нет
  let lists = 0, filled = 0;
  const walk = (v, depth) => {
    if (Array.isArray(v)) { lists++; if (v.length) filled++; return; }
    if (v && typeof v === "object" && depth < 2) for (const x of Object.values(v)) walk(x, depth + 1);
  };
  walk(d, 0);
  return lists > 0 && filled === 0 && !Object.values(d).some((x) => typeof x === "number" && x !== 0) ? "empty" : "ok";
}

// Обновление записи источника. prev — прежняя запись (или undefined). Структуру обновляем только при status=ok:
// пустой или сломанный ответ не должен выглядеть как «поля исчезли».
export function update(prev, d, now = Date.now()) {
  const status = statusOf(d), e = { ...(prev || {}) };
  e.checked = now;
  if (e.status !== status) e.status_since = now;
  e.status = status; if (e.status_since == null) e.status_since = now;
  if (status === "ok") e.last_ok = now;
  if (status !== "ok") return e;
  const m = pathMap(d), s = serialize(m).slice(0, MAX_STORE), h = hash(s);
  if (!e.base) { e.base = h; e.paths = s; e.n_obs = 1; return e; }
  e.n_obs = (e.n_obs || 1) + 1;
  if (h === e.base) { delete e.pending; delete e.pending_n; delete e.pending_paths; return e; }
  if (e.pending === h) e.pending_n = (e.pending_n || 1) + 1; else { e.pending = h; e.pending_n = 1; e.pending_paths = s; }
  if (e.pending_n >= 2) { // новый вид виден два раза подряд — это смена, а не случайное необязательное поле
    const df = diff(parse(e.paths), parse(s)), structural = df.added.length + df.removed.length + df.type_changed.length > 0;
    e.last_change = { at: now, from: e.base, to: h, structural, ...df };
    e.base = h; e.paths = s; delete e.pending; delete e.pending_n; delete e.pending_paths;
  }
  return e;
}

export function schemaState(e, now = Date.now()) {
  if (!e || e.base == null) return "learning";
  const c = e.last_change;
  if (c && now - c.at <= CHANGE_VISIBLE_MS) return c.structural ? "changed" : "null_flip";
  return e.n_obs >= 3 ? "same" : "learning";
}

const rank = { stale: 3, late: 2, unknown: 2, no_data: 3, on_time: 0, event: 0 };
// entries: { source: entry }, cat: { source: [id,...] }, fresh: { id: freshness status }
export function build(entries, cat = {}, fresh = {}, now = Date.now()) {
  const sources = Object.keys(cat).sort().map((s) => {
    const e = entries[s], ids = cat[s] || [];
    const worst = ids.map((i) => fresh[i]).filter(Boolean).sort((a, b) => (rank[b] || 0) - (rank[a] || 0))[0] || null;
    if (!e) return { source: s, sensors: ids, status: "not_checked_yet", schema: "learning" };
    let status = e.status; if (status === "ok" && worst === "stale") status = "stale";
    const c = e.last_change;
    return { source: s, sensors: ids, status, status_since: new Date(e.status_since).toISOString(), last_ok: e.last_ok ? new Date(e.last_ok).toISOString() : null, checked_at: new Date(e.checked).toISOString(),
      schema: schemaState(e, now), schema_hash: e.base || null, ...(c && now - c.at <= CHANGE_VISIBLE_MS ? { schema_change: { at: new Date(c.at).toISOString(), structural: c.structural, added: c.added, removed: c.removed, type_changed: c.type_changed, null_flips: c.null_flips } } : {}) };
  });
  const cnt = (f) => sources.filter(f).length, ids = (f) => sources.filter(f).map((x) => x.source);
  const notOk = (x) => x.status !== "ok" && x.status !== "not_checked_yet";
  return {
    schema: "orb.codd.v1", checked_at: new Date(now).toISOString(),
    answer: { question: "Can I say 'nothing found' about this source, and did its format change?",
      may_say_nothing_found: ids((x) => x.status === "ok" || x.status === "empty"),
      never_say_nothing_found: ids(notOk), format_changed_last_7d: ids((x) => x.schema === "changed"), fields_went_empty_last_7d: ids((x) => x.schema === "null_flip"),
      note: "empty = the source answered with lists that are all empty; error / timeout / stale = we do not know. Only 'empty' and 'ok' sources may support a statement that nothing was found." },
    summary: { sources: sources.length, ok: cnt((x) => x.status === "ok"), empty: cnt((x) => x.status === "empty"), error: cnt((x) => x.status === "error"), timeout: cnt((x) => x.status === "timeout"), stale: cnt((x) => x.status === "stale"), not_checked_yet: cnt((x) => x.status === "not_checked_yet"),
      format_changed: cnt((x) => x.schema === "changed"), learning: cnt((x) => x.schema === "learning") },
    sources,
    agent_rule: "Never turn 'the source did not answer' into 'nothing found' or 0: only a source with status ok or empty can support 'nothing found'. After schema=changed quote that source's numbers only with the change named; null_flip means fields that used to hold a value are now empty (parse break or genuinely no data — check both).",
    scope_note: "Codd sensor: structure and status of the answers of Orb Studio's own data sources, rechecked in turns about every 10 minutes (the freshness-map rounds). A format change counts only after the new shape is seen twice in a row. It judges shape and status, not whether the values are right; a changed format is a reason to look, never proof that a number is wrong.",
    source: "Orb Studio's own source loaders (see /api/v1/freshness)", page: "https://orbstudio.org/api/v1/codd",
  };
}

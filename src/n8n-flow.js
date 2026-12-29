// Живой датчик «Сканер слепых зон»: эстафета агентов в n8n (Gemini или Grok пишет запросы → Exa ищет → DeepSeek → проверка ссылок → Claude).
// Просьба владельца 17.12.2026. Воркер читает открытый API n8n (ключ N8N_API_KEY и адрес N8N_BASE_URL — только в секретах
// Cloudflare) и отдаёт наружу только сводку: статус цепочки, какие этапы пройдены и счётчики итогов.
// Никаких текстов промптов, ссылок кандидатов, учётных данных и сырых данных узлов в ответ не попадает.
// Только чтение: воркер ничего в n8n не меняет и не запускает.
export const N8N_FLOW_WORKFLOW = "plPFbq9qstQpVenX"; // «Orb Studio — Эстафета поиска слепых зон и мостиков»
export const N8N_FLOW_KEY = "n8n-flow-v1";
export const N8N_FLOW_TTL_IDLE_MS = 60e3;   // цепочка стоит: обновляем раз в минуту
export const N8N_FLOW_TTL_RUN_MS = 8e3;     // идёт запуск: чаще, чтобы этапы загорались вживую

// Этапы датчика ↔ узлы n8n (имена узлов как в цепочке).
// Ранняя проверка ссылок без ИИ (с 29.12.2026): до отбора восьми; в старых запусках этих узлов нет, поэтому они необязательные.
const EARLY_CHECK = ["3c. Список страниц", "3d. robots.txt (рано)", "3e. Сито robots (рано)", "3f. Открыть страницу", "3g. Метки данных"];
export const N8N_STAGES = [
  ["trg", ["1. Cron (00:00)", "Запуск по слову", "1. Cron (12 ч)", "1. Cron (20 мин)"]],
  ["mem", ["База: seen_sources", "База: seen_queries", "Слияние баз", "1b. Собрать seen_sources"]],
  ["q", ["2a. Чья очередь", "2a. Ход Grok?", "2. Запросы: Gemini", "2. Запросы: Grok", "2. DeepSeek: Запросы", "2b. Разбор запросов"]],
  ["g", ["2h. Exa: запросы", "2i. Exa поиск", "2j. Итоги Exa", "3. Gemini + Поиск", "3a. Был поиск?", "3r. Gemini: повтор", "3b. Разбор Gemini + дедуп"]],
  ["f", [...EARLY_CHECK, "4. DeepSeek: Фильтр", "4f. Mistral: запасной фильтр", "4g. Mistral: ответ фильтра", "4b. Разбор фильтра"]],
  ["u", ["4c. Есть кандидаты?", "4d. Grok: прямые ссылки", "4e. Ссылки от Grok", "5. Проверка URL", "5b. Оценка ответа URL", "5c. Собрать для Claude"]],
  ["v", ["6. Claude: Вердикт", "6b. Разбор вердикта"]],
  ["sw", ["7. Switch: Вердикт"]],
  ["p", ["7a. Публикация", "7a. Публикация (выкл. в тесте)"]],
  ["m2", ["7b. Обновить seen_sources"]],
  ["r", ["7c. Сводка отчёта", "8. Grok Bot: Отчёт", "8. Telegram: Отчёт"]],
];
// Узел сменил имя: этапу нужно любое из имён (новое — «Отчёт в чат Grok Bot» с 29.12.2026, старое — для прошлых запусков).
const RENAMED = { "8. Grok Bot: Отчёт": "8. Telegram: Отчёт", "8. Telegram: Отчёт": "8. Grok Bot: Отчёт" };
const SUMMARY_NODE = "7c. Сводка отчёта";
// Необязательные узлы: этап готов и без них (повтор Gemini идёт только без поиска, старое имя таймера — для прошлых запусков).
// «3. Gemini + Поиск» с 24.12.2026 выключен намеренно: ищет Exa, Gemini только пишет запросы.
const GEMINI_SEARCH = "3. Gemini + Поиск";
// Запасной фильтр Mistral (с 29.12.2026, версия 349cd1b3): идёт только при ошибке узла DeepSeek; отработал — этап f не ошибка.
const DEEPSEEK_FILTER = "4. DeepSeek: Фильтр", MISTRAL_FILTER = "4f. Mistral: запасной фильтр", MISTRAL_PARSE = "4g. Mistral: ответ фильтра";
const OPTIONAL = new Set([GEMINI_SEARCH, ...EARLY_CHECK, MISTRAL_FILTER, MISTRAL_PARSE, "1. Cron (00:00)", "Запуск по слову", "2h. Exa: запросы", "2i. Exa поиск", "2j. Итоги Exa", "7a. Публикация", "7a. Публикация (выкл. в тесте)", "2a. Чья очередь", "2a. Ход Grok?", "2. Запросы: Gemini", "2. Запросы: Grok", "2. DeepSeek: Запросы", "4c. Есть кандидаты?", "4d. Grok: прямые ссылки", "4e. Ссылки от Grok", "3r. Gemini: повтор", "3a. Был поиск?", "1. Cron (20 мин)", "1. Cron (12 ч)"]);
const STAT_KEYS = ["queries", "gemini_found", "grounded", "search_retried", "memory_only", "dup_seen", "fresh", "deepseek_passed", "deepseek_rejected", "url_verified", "url_failed", "claude_ok", "claude_maybe", "claude_no", "exa_found", "exa_fresh"];

const num = (x) => (typeof x === "number" && Number.isFinite(x) ? Math.max(0, Math.round(x)) : null);
const iso = (x) => { const t = Date.parse(x); return Number.isFinite(t) ? new Date(t).toISOString() : null; };
const STATUS = new Set(["success", "error", "running", "waiting", "canceled", "crashed", "new"]);

// Этапы по runData одного запуска: done — все узлы этапа отработали (или узел выключен), error — ошибка в узле.
export function flowStages(runData, finished, publishOn = false) {
  const rd = runData && typeof runData === "object" ? runData : {};
  const out = {};
  let lastDone = -1;
  N8N_STAGES.forEach(([id, nodes], i) => {
    const runs = nodes.map((n) => (Array.isArray(rd[n]) ? rd[n] : null));
    const bad = (r) => r && r.some((x) => x && (x.error || x.executionStatus === "error"));
    const saved = id === "f" && filterBy(rd) === "mistral"; // DeepSeek упал, но Mistral отфильтровал: сбой DeepSeek этап не роняет
    const err = runs.some((r, k) => bad(r) && !(saved && nodes[k] === DEEPSEEK_FILTER));
    const any = runs.some(Boolean), req = nodes.filter((n) => !OPTIONAL.has(n));
    const all = req.length ? req.every((n) => Array.isArray(rd[n]) || Array.isArray(rd[RENAMED[n]])) : any;
    out[id] = err ? "error" : all ? "done" : any ? "running" : "idle";
    if (out[id] === "done") lastDone = i;
  });
  // Публикация — боковая ветка: идёт только при одобренных находках. Не сработала — «нечего публиковать» (узел включён) или «выкл.».
  // Старое имя узла было только у выключенного узла (выключенный узел n8n пропускает данные дальше) — это не публикация.
  if (!Array.isArray(rd["7a. Публикация"])) out.p = publishOn ? (finished ? "skip" : "idle") : "off";
  else if (!publishOn && out.p === "done") out.p = "off";
  if (!finished) { // во время запуска следующий после последнего готового этап — «идёт»
    const next = N8N_STAGES.findIndex(([id], i) => i > lastDone && id !== "p" && out[id] === "idle");
    if (next >= 0 && lastDone >= 0 && out[N8N_STAGES[next][0]] === "idle") out[N8N_STAGES[next][0]] = "running";
  }
  return out;
}

// Кто отфильтровал находки: mistral — запасной фильтр отработал без ошибки (оба его узла), deepseek — основной, null — этап не дошёл.
export function filterBy(runData) {
  const rd = runData && typeof runData === "object" ? runData : {}, ok = (n) => Array.isArray(rd[n]) && !rd[n].some((x) => x && (x.error || x.executionStatus === "error"));
  if (ok(MISTRAL_FILTER) && ok(MISTRAL_PARSE)) return "mistral";
  return Array.isArray(rd[DEEPSEEK_FILTER]) ? "deepseek" : null;
}
// Счётчики итога из узла «7c. Сводка отчёта» (json.summary.stats) — только числа и да/нет.
export function flowStats(runData) {
  try {
    const it = runData[SUMMARY_NODE][0].data.main[0][0].json;
    const s = (it.summary && it.summary.stats) || {};
    const o = {};
    for (const k of STAT_KEYS) o[k] = k === "grounded" || k === "search_retried" ? (typeof s[k] === "boolean" ? s[k] : null) : num(s[k]);
    // Gemini в этом запуске не искал вовсе (узел выключен) — «без Google» и «0 находок» к нему не относятся.
    if (!Array.isArray(runData[GEMINI_SEARCH])) { o.grounded = null; o.gemini_found = null; o.memory_only = null; }
    o.approved = Array.isArray(it.summary.approved) ? it.summary.approved.length : null;
    return o;
  } catch { return null; }
}

// Самодиагностика: что в запуске пошло не так, простыми словами (ru/de/en).
export function flowDiagnosis(stats, status, filter = null) {
  const d = [];
  if (status === "error" || status === "crashed") d.push({ level: "bad", id: "run_error" });
  if (filter === "mistral") d.push({ level: "warn", id: "fallback_filter" }); // DeepSeek упал, отсеяла Mistral
  if (!stats) return d;
  if (stats.grounded === false) d.push({ level: "bad", id: "no_google" });
  if (stats.grounded === null && !stats.exa_found) d.push({ level: "bad", id: "no_finds" }); // единственный поисковик ничего не принёс
  if (stats.deepseek_passed > 0 && stats.url_verified != null && stats.url_verified / stats.deepseek_passed < 0.3) d.push({ level: "warn", id: "few_live_links" });
  if (status === "success") d.push({ level: "ok", id: "finished" });
  return d;
}

async function api(env, path) {
  const base = String(env.N8N_BASE_URL || "").replace(/\/+$/, "");
  const r = await fetch(base + "/api/v1" + path, { headers: { "X-N8N-API-KEY": env.N8N_API_KEY, Accept: "application/json" }, signal: AbortSignal.timeout(12000) });
  if (!r.ok) throw new Error("n8n http " + r.status);
  return r.json();
}

// Когда следующий запуск по таймеру: последний запуск по расписанию + шаг (12 ч), сдвинутый вперёд, если время уже прошло.
export function nextRunAt(execs, at, hours = 12) {
  const step = hours * 3600e3;
  // Таймер n8n срабатывает в начале часа; запуск «по таймеру» вручную через API (mode тоже trigger) в другую минуту не считаем.
  const sch = (Array.isArray(execs) ? execs : []).find((e) => e && e.mode === "trigger" && Number.isFinite(Date.parse(e.startedAt)) && new Date(e.startedAt).getUTCMinutes() === 0);
  if (!sch) return null;
  let t = Math.floor(Date.parse(sch.startedAt) / 60e3) * 60e3 + step;
  while (t <= at) t += step;
  return new Date(t).toISOString();
}

// Шаг таймера по имени узла в цепочке: «1. Cron (00:00)» — раз в сутки, иначе прежние 12 ч.
export function scheduleHours(wf) {
  return wf && Array.isArray(wf.nodes) && wf.nodes.some((n) => n && n.name === "1. Cron (00:00)" && !n.disabled) ? 24 : 12;
}

export function flowReport(wf, execs, detail, at) {
  const list = Array.isArray(execs) ? execs : [];
  const last = list[0] || null;
  const status = last && STATUS.has(last.status) ? last.status : null;
  const running = status === "running" || status === "new" || status === "waiting";
  const rd = detail && detail.data && detail.data.resultData ? detail.data.resultData.runData : null;
  const stats = rd ? flowStats(rd) : null;
  const pubNode = wf && Array.isArray(wf.nodes) ? wf.nodes.find((n) => n && typeof n.name === "string" && n.name.startsWith("7a.")) : null;
  const publishOn = !!(pubNode && !pubNode.disabled);
  const hours = scheduleHours(wf);
  return {
    status: "ok", sensor: "blind-spot scanner (n8n relay of AI agents)", fetched_at: new Date(at).toISOString(),
    workflow: { active: !!(wf && wf.active), schedule_hours: hours, next_run_at: wf && wf.active ? nextRunAt(list, at, hours) : null, publish: publishOn ? "on" : "off" },
    run: last ? { id: String(last.id).slice(0, 20), status, mode: last.mode === "manual" ? "manual" : last.mode === "trigger" ? "schedule" : "other", running, started_at: iso(last.startedAt), stopped_at: iso(last.stoppedAt),
      seconds: last.startedAt && last.stoppedAt ? Math.round((Date.parse(last.stoppedAt) - Date.parse(last.startedAt)) / 1000) : null } : null,
    stages: rd ? flowStages(rd, !running, publishOn) : null,
    planner: rd ? (rd["2. Запросы: Grok"] ? "grok" : rd["2. Запросы: Gemini"] ? "gemini" : rd["2. DeepSeek: Запросы"] ? "deepseek" : null) : null,
    filter: rd ? filterBy(rd) : null,
    stats, diagnosis: flowDiagnosis(stats, status, rd ? filterBy(rd) : null),
    recent: list.slice(0, 10).map((e) => ({ status: STATUS.has(e.status) ? e.status : null, started_at: iso(e.startedAt), stopped_at: iso(e.stoppedAt) })),
    note: "Read-only summary of the n8n relay: Gemini or Grok writes search queries, Exa searches the web, a no-AI check looks for live data on each page, DeepSeek filters (Mistral Nano as a fallback when DeepSeek fails; field filter), Grok looks for direct links, the relay checks links, Claude gives the verdict. No prompts, candidate links or node data are exposed. Publication node creates a GitHub issue \"new bridge\" for each approved find (proposal only; nothing goes on the site without the owner).",
  };
}

export async function n8nFlowData(env, deps) {
  const { sharedGet, sharedPut } = deps;
  const wfId = (env && env.N8N_WORKFLOW_ID) || N8N_FLOW_WORKFLOW;
  const hot = await sharedGet(env, N8N_FLOW_KEY, N8N_FLOW_TTL_RUN_MS);
  if (hot && hot.report) return { ...hot.report, cached: true };
  const warm = await sharedGet(env, N8N_FLOW_KEY, N8N_FLOW_TTL_IDLE_MS);
  if (warm && warm.report && !(warm.report.run && warm.report.run.running)) return { ...warm.report, cached: true };
  if (!env || !env.N8N_API_KEY || !env.N8N_BASE_URL) return { status: "unavailable", reason: "not_configured" };
  try {
    const [wf, ex] = await Promise.all([api(env, "/workflows/" + encodeURIComponent(wfId)).catch(() => null), api(env, "/executions?workflowId=" + encodeURIComponent(wfId) + "&limit=10")]);
    // Запуск обработчика сбоя (mode "error", узлы E1–E2) — не прогон эстафеты: иначе он закрывал бы собой упавший запуск.
    const execs = (ex && Array.isArray(ex.data) ? ex.data : []).filter((e) => e && e.mode !== "error");
    let detail = null;
    const last = execs[0];
    if (last) {
      const prev = warm || (await sharedGet(env, N8N_FLOW_KEY, 24 * 3600e3));
      const finished = !["running", "new", "waiting"].includes(last.status);
      if (finished && prev && prev.detailId === String(last.id) && prev.detail) detail = prev.detail; // законченный запуск читаем один раз
      else detail = await api(env, "/executions/" + encodeURIComponent(last.id) + "?includeData=true").catch(() => null);
    }
    const at = Date.now();
    const report = flowReport(wf, execs, detail, at);
    const slim = detail && detail.data ? { data: { resultData: { runData: slimRunData(detail.data.resultData && detail.data.resultData.runData) } } } : null;
    await sharedPut(env, N8N_FLOW_KEY, { report, at, detailId: last ? String(last.id) : null, detail: slim });
    return { ...report, cached: false };
  } catch (e) {
    const old = await sharedGet(env, N8N_FLOW_KEY, 24 * 3600e3);
    if (old && old.report) return { ...old.report, cached: true, stale: true };
    return { status: "unavailable", reason: "source_down" };
  }
}

// В кэш кладём только то, что нужно датчику: факт работы узла, ошибку и сводку 7c (без текстов).
export function slimRunData(rd) {
  const out = {};
  if (!rd || typeof rd !== "object") return out;
  for (const [, nodes] of N8N_STAGES) for (const n of nodes) {
    if (!Array.isArray(rd[n])) continue;
    out[n] = rd[n].map((x) => ({ executionStatus: x && x.executionStatus === "error" ? "error" : "success", error: x && x.error ? true : undefined }));
  }
  const st = flowStats(rd);
  if (st && out[SUMMARY_NODE]) {
    const { approved, ...stats } = st;
    out[SUMMARY_NODE][0].data = { main: [[{ json: { summary: { stats, approved: Array.from({ length: approved || 0 }, () => 1) } } }]] };
  }
  return out;
}

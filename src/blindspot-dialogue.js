// «Разговор о слепых зонах» (просьба владельца 14.12.2026): модели сами рассказывают, какие у них слепые зоны как у ИИ-агентов.
// Цепочка: Grok пишет вопрос Gemini → Gemini отвечает → Gemini пишет вопрос Grok → Grok отвечает → Gemini спрашивает DeepSeek → DeepSeek отвечает → DeepSeek сводит всё в отчёт.
// Веб-поиск не нужен: это самонаблюдение, не поиск источников. Ничего не публикует: отчёт разбирает Клод (D1 blindspot_dialogues, /api/v1/blindspot-dialogue).
// Новый разговор раз в BLINDSPOT_INTERVAL_HOURS (по умолчанию 24); выключатель BLINDSPOT_DIALOGUE = "0". Один тик крона делает столько шагов, сколько успеет за ~4 минуты.
import { callJSON, NAMES, available } from "./relay-models.js";

// [кто спрашивает, кого спрашивает]
export const CHAIN = [["grok", "gemini"], ["gemini", "grok"], ["gemini", "deepseek"]];
const STALE_LOCK_MS = 6 * 60e3, TICK_BUDGET_MS = 4 * 60e3;
export function intervalMs(env) { const h = Number(env.BLINDSPOT_INTERVAL_HOURS || 24); return (Number.isFinite(h) && h >= 1 ? h : 24) * 3600e3; }

export const OWNER_QUESTION = "Скажи мне, пожалуйста, какие у тебя слепые зоны по ИИ-агентам?";
export function summaryOfSite() {
  return "Orb Studio (orbstudio.org) — сайт для людей и ИИ-агентов: радары новостей, датчики открытых данных (погода, сеть, рынки, суды, киберпредупреждения), паспорт новости, библиотека правил учёных, MCP-сервер и /orb7 для агентов. Цель разговора — найти, чего ИИ-агентам не хватает, чтобы мы закрыли это датчиком, правилом или проверкой.";
}
export function askPrompt(asker, target, prior = []) {
  return {
    system: "Ты — " + NAMES[asker] + ". Ты задаёшь коллеге-ИИ один вопрос. Отвечай только JSON.",
    user: JSON.stringify({
      task: "Задай вопрос модели " + NAMES[target] + " своими словами, дружелюбно, по-русски, на «ты». Смысл вопроса обязателен: «" + OWNER_QUESTION + "» — какие слепые зоны у неё как у ИИ-агента (чего она не видит, где уверенно ошибается, чего ей не хватает в данных, чем агенту опасно пользоваться без проверки). " + (asker === "grok" ? "Ты начинаешь разговор." : "Ты уже ответил на вопрос другой модели и теперь спрашиваешь в ответ" + (prior.length ? ": можешь коротко сослаться на то, что услышал" : "") + "."),
      site: summaryOfSite(), already_said: prior.map((x) => ({ from: x.to, answer: x.answer.slice(0, 600) })),
      answer_format: { question: "один вопрос, до 60 слов" },
    }),
  };
}
export function answerPrompt(responder, asker, question, prior = []) {
  return {
    system: "Ты — " + NAMES[responder] + ", ИИ-агент. Тебя спросила модель " + NAMES[asker] + ". Отвечай честно, конкретно и по-русски, только JSON. Не придумывай возможности, которых у тебя нет, и не хвали себя: нужны именно слепые зоны.",
    user: JSON.stringify({
      question, site: summaryOfSite(),
      rules: ["про себя как ИИ-агента, не про человечество и не про ИИ вообще", "каждая слепая зона — конкретная ситуация (что агент не видит или в чём уверенно ошибается), не общие слова", "для каждой назови, что могло бы её закрыть: открытый бесплатный источник данных, число/датчик, правило или проверка", "без военных и медицинских тем, без прогнозов и торговых сигналов", "от 4 до 7 слепых зон"],
      what_others_said: prior.map((x) => ({ model: NAMES[x.to], blind_spots: (x.blind_spots || []).map((b) => b.gap).slice(0, 8) })),
      answer_format: { answer: "связный ответ собеседнику, до 150 слов", blind_spots: [{ gap: "", why: "", what_would_help: "", kind: "data | rule | check" }] },
    }),
  };
}
export function digestPrompt(turns) {
  return {
    system: "Ты — DeepSeek, сводишь разговор трёх ИИ о слепых зонах агентов для владельца Orb Studio. Пиши по-русски, только JSON.",
    user: JSON.stringify({
      task: "Сведи ответы в отчёт: общие слепые зоны (названные не меньше чем двумя моделями), уникальные для одной модели, и что из этого Orb Studio может закрыть уже сейчас (датчик на открытых данных, строка паспорта новости, правило) — с оговоркой, если число придётся искать. Не повторяй общие слова, держись конкретики.",
      turns: turns.map((t) => ({ model_who_gave_these_blind_spots: NAMES[t.to], was_asked_by: NAMES[t.from], blind_spots: t.blind_spots })), attribution_rule: "в common/unique указывай ту модель, которая сама назвала слепую зону (model_who_gave_these_blind_spots), не ту, что спрашивала; всего три модели: Gemini, Grok, DeepSeek",
      answer_format: { common: [{ gap: "", models: [""] }], unique: [{ gap: "", model: "" }], can_close_now: [{ gap: "", how: "", data_source_hint: "" }], summary: "3-5 предложений" },
    }),
  };
}

async function ensure(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS blindspot_dialogues (id INTEGER PRIMARY KEY AUTOINCREMENT, started INTEGER NOT NULL, updated INTEGER NOT NULL, step INTEGER NOT NULL, busy INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL, data TEXT NOT NULL)").run();
}
async function latest(env) { const r = await env.DB.prepare("SELECT * FROM blindspot_dialogues ORDER BY id DESC LIMIT 1").first(); return r ? { ...r, data: JSON.parse(r.data || "{}") } : null; }
async function save(env, run) { await env.DB.prepare("UPDATE blindspot_dialogues SET updated=?, step=?, busy=?, status=?, data=? WHERE id=?").bind(Date.now(), run.step, run.busy ? 1 : 0, run.status, JSON.stringify(run.data), run.id).run(); }
function view(run) { return run ? { id: run.id, status: run.status, step: run.step, started: new Date(run.started).toISOString(), updated: new Date(run.updated).toISOString(), turns: run.data.turns || [], digest: run.data.digest || null, errors: run.data.errors || [] } : { status: "none" }; }
export async function blindspotStatus(env) { if (!env.DB) return { status: "off" }; await ensure(env); return view(await latest(env)); }

const clean = (a) => (Array.isArray(a) ? a : []).filter((b) => b && b.gap).slice(0, 8).map((b) => ({ gap: String(b.gap).slice(0, 240), why: String(b.why || "").slice(0, 240), what_would_help: String(b.what_would_help || "").slice(0, 240), kind: String(b.kind || "").slice(0, 10) }));

// Шаги: 2k = вопрос k-й пары, 2k+1 = ответ; последний шаг — сводка DeepSeek.
export async function blindspotRun(env, now = Date.now(), force = false) {
  if (env.BLINDSPOT_DIALOGUE === "0") return { status: "off" };
  if (!env.DB || !(env.XAI_API_KEY || env.GEMINI_API_KEY || env.DEEPSEEK_API_KEY)) return { status: "off", reason: "needs DB and model keys" };
  await ensure(env);
  let run = await latest(env);
  if (run && run.busy && now - run.updated < STALE_LOCK_MS) return { ...view(run), busy: true };
  if (!run || run.status !== "running") {
    if (run && !force && now - run.started < intervalMs(env)) return { id: run.id, status: run.status, next_after: new Date(run.started + intervalMs(env)).toISOString() };
    const ins = await env.DB.prepare("INSERT INTO blindspot_dialogues (started, updated, step, busy, status, data) VALUES (?,?,?,?,?,?)").bind(now, now, 0, 1, "running", JSON.stringify({ turns: [], tokens: 0 })).run();
    run = { id: ins.meta.last_row_id, started: now, updated: now, step: 0, busy: 1, status: "running", data: { turns: [], tokens: 0 } };
  } else { run.busy = 1; await save(env, run); }
  const t0 = Date.now(), last = CHAIN.length * 2;
  try {
    while (run.status === "running" && Date.now() - t0 < TICK_BUDGET_MS) {
      const k = Math.floor(run.step / 2);
      if (run.step === last) {
        const p = digestPrompt(run.data.turns), r = await callJSON(env, "deepseek", p.system, p.user, 3000);
        run.data.digest = { by: r.who, fallback_from: r.fallback_from || null, ...r.data }; run.data.tokens += r.tokens || 0; run.status = "done"; run.step++; break;
      }
      const [from, to] = CHAIN[k];
      if (run.step % 2 === 0) {
        const p = askPrompt(from, to, run.data.turns.filter((t) => t.to === from || t.from === from)), r = await callJSON(env, from, p.system, p.user, 800);
        const q = String(r.data.question || "").trim().slice(0, 500); if (!q) throw new Error(NAMES[from] + ": пустой вопрос");
        run.data.turns.push({ from, to, question: q, asked_by: r.who, answer: "", blind_spots: [] }); run.data.tokens += r.tokens || 0;
      } else {
        const t = run.data.turns[k], p = answerPrompt(to, from, t.question, run.data.turns.slice(0, k)), r = await callJSON(env, to, p.system, p.user, 3000);
        t.answer = String(r.data.answer || "").slice(0, 2000); t.blind_spots = clean(r.data.blind_spots); t.answered_by = r.who; t.fallback_from = r.fallback_from || null; t.model = r.model; run.data.tokens += r.tokens || 0;
        if (!t.blind_spots.length) throw new Error(NAMES[to] + ": нет слепых зон в ответе");
      }
      run.step++; await save(env, run);
    }
  } catch (e) {
    run.data.errors = [...(run.data.errors || []), { step: run.step, error: String(e?.message || e).slice(0, 300) }];
    if (run.data.errors.length >= 3) run.status = "error";
    else if (run.step % 2 === 1 && run.data.turns.length > Math.floor(run.step / 2) && !run.data.turns[Math.floor(run.step / 2)].answer) { /* повторим ответ в следующий тик */ }
  }
  run.busy = 0; await save(env, run);
  return view(run);
}

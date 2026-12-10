// Эстафета разведчиков: DeepSeek → Gemini (с поиском Google) → DeepSeek → отчёт Клоду в чат.
// Задача владельца от 10.12.2026: DeepSeek придумывает ключевые слова для поиска учёных под слепые зоны агентов,
// Gemini ищет с живым поиском, DeepSeek разбирает её список. Решение, что выкладывать, принимают владелец и Клод: модуль ничего не публикует.
// Каждый вызов /api/v1/scout-relay/run делает ровно один шаг (каждый короче минуты), чтобы запрос не упирался в таймауты.
// Новый прогон — не чаще раза в 3 часа на весь сайт (расход ключей). Выключатель: SCOUT_RELAY = "0".
import { CRYSTAL_BRIDGES, BRIDGE_GROUPS } from "./crystal_bridges.js";
import { KNOWN_NAMES } from "./scout-known-names.js";

export const RELAY_COOLDOWN_MS = 3 * 3600e3;
const STALE_LOCK_MS = 4 * 60e3;

export const ZONE_TEXT = {
  stale_data: "the agent uses outdated data without noticing its age",
  one_model: "the agent trusts one model or one source instead of several",
  answer_cost: "the agent ignores the cost of answering and of checking",
  rumour_vs_fact: "the agent takes a rumour or claim for a fact",
  side_effects: "the agent does not see the consequences of its own answer",
  look_alike: "the agent takes similar things for the same thing",
  own_limits: "the agent does not see the limits of its own competence",
  measurement_error: "the agent ignores measurement error",
};
const OUR_DATA = "news headlines and outlets; publication time per outlet; number of outlets per story; radar indices 0-100 every 30 min; gaps (null); speech acts (claim, promise, threat, demand, event); measured events (earthquake magnitude, water level, grid frequency, prices, energy use)";

// Зоны, где меньше всего работающих мостиков, — туда и ищем.
export function weakZones(n = 4) {
  const z = {};
  for (const b of CRYSTAL_BRIDGES) { const r = (z[b.zone] = z[b.zone] || { zone: b.zone, bridges: 0, working: 0 }); r.bridges++; if (BRIDGE_GROUPS.working.includes(b.status)) r.working++; }
  return Object.values(z).filter((r) => ZONE_TEXT[r.zone]).sort((a, b) => a.working - b.working || a.bridges - b.bridges).slice(0, n);
}

// «Фамилия (год)» из списка известных имён → множество "фамилия|год".
let KNOWN_SET = null;
export function knownSet() {
  if (KNOWN_SET) return KNOWN_SET;
  KNOWN_SET = new Set();
  for (const m of KNOWN_NAMES.matchAll(/([^,()\n]+?)\s*\((\d{3,4})\)/g)) KNOWN_SET.add(norm(m[1]) + "|" + m[2]);
  return KNOWN_SET;
}
function norm(s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-zЀ-ӿ -]/g, "").trim(); }
export function isKnown(name, years) {
  const surname = norm(String(name || "").trim().split(/\s+/).pop());
  const born = (String(years || "").match(/\d{4}/) || [])[0];
  if (!surname || !born) return false;
  return knownSet().has(surname + "|" + born);
}

function parseJson(txt) {
  const s = String(txt || "").replace(/^\s*```(?:json)?/i, "").replace(/```\s*$/, "").trim();
  try { return JSON.parse(s); } catch { const m = s.match(/\{[\s\S]*\}/); try { return m ? JSON.parse(m[0]) : null; } catch { return null; } }
}

async function deepseek(env, system, user, maxTokens = 3000) {
  const model = env.DEEPSEEK_MODEL || "deepseek-chat";
  const r = await fetch("https://api.deepseek.com/chat/completions", { method: "POST", signal: AbortSignal.timeout(85000),
    headers: { "content-type": "application/json", authorization: "Bearer " + env.DEEPSEEK_API_KEY },
    body: JSON.stringify({ model, temperature: 0.4, max_tokens: maxTokens, response_format: { type: "json_object" }, messages: [{ role: "system", content: system }, { role: "user", content: user }] }) });
  if (!r.ok) throw new Error("DeepSeek " + r.status + " " + (await r.text()).slice(0, 160));
  const j = await r.json();
  const data = parseJson(j.choices?.[0]?.message?.content);
  if (!data) throw new Error("DeepSeek: answer is not JSON");
  return { data, model: j.model || model };
}

// Gemini с инструментом google_search: ответ — текст строками, плюс ссылки, которые нашёл поиск.
async function geminiSearch(env, system, user) {
  const chain = [...new Set([env.SCOUT_GEMINI_MODEL, env.GEMINI_MODEL, "gemini-3.6-flash", "gemini-3.5-flash"].filter(Boolean))], fails = [];
  for (const model of chain.slice(0, 2)) {
    try {
      const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent", { method: "POST", signal: AbortSignal.timeout(85000),
        headers: { "content-type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
        body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: [{ role: "user", parts: [{ text: user }] }], tools: [{ google_search: {} }],
          generationConfig: { maxOutputTokens: 8192, ...(/^gemini-3/.test(model) ? { thinkingConfig: { thinkingLevel: "low" } } : { temperature: 0.5 }) } }) });
      if (!r.ok) throw new Error(r.status + " " + (await r.text()).slice(0, 120));
      const j = await r.json(); const c0 = (j.candidates || [])[0] || {};
      const text = (c0.content?.parts || []).filter((p) => !p.thought).map((p) => p.text || "").join("").trim();
      if (!text) throw new Error("empty answer (" + (c0.finishReason || j.promptFeedback?.blockReason || "?") + ")");
      const gm = c0.groundingMetadata || {};
      const sources = (gm.groundingChunks || []).map((c) => c.web && { title: c.web.title, url: c.web.uri }).filter(Boolean).slice(0, 40);
      return { text, sources, queries: gm.webSearchQueries || [], model: j.modelVersion || model };
    } catch (e) { fails.push(model + ": " + String(e?.message || e).slice(0, 120)); }
  }
  throw new Error("Gemini " + fails.join(" | "));
}

// ---------- шаги ----------
export function step1Prompt(zones) {
  const system = "You are DeepSeek, scout planner for Orb Studio, a site that builds tools closing AI agents' blind spots, each named after a deceased scientist whose own published rule or measure can be computed on our data. Your job now: write web-search queries (keywords) that another model with live Google search will run. Answer with JSON only.";
  const user = JSON.stringify({
    task: "For each zone write 4 search queries (English; add one Russian or German query where it helps). Search from the number, not from the person: which named law / index / coefficient / test / effect / paradox / scale fits our data, and who (died 1900-2026) published it. Avoid famous names, military and medical topics, forecasts and trading signals.",
    our_data: OUR_DATA,
    zones: zones.map((z) => ({ zone: z.zone, blind_spot: ZONE_TEXT[z.zone], working_bridges: z.working })),
    answer_format: { queries: [{ zone: "zone id", query: "search query", why: "what measure we hope to find, <= 15 words" }] },
  });
  return { system, user };
}

export function step2Prompt(queries) {
  const system = "Du bist Gemini (im Team «Лиана»), Scout für Orb Studio. Nutze die Google-Suche aktiv und gründlich: Wikipedia in mehreren Sprachen, Google Scholar, Google Books, Nachrufe. Antworte auf Russisch. Erfinde nichts: wenn du ein Todesdatum oder einen Werktitel nicht in einer Quelle findest, lass den Namen weg.";
  const user = [
    "Задача: по этим поисковым запросам (их составил DeepSeek) найди учёных, умерших в 1900–2026 годах, у которых есть названная мера или правило, считающееся на наших данных.",
    "Наши данные: " + OUR_DATA + ".",
    "Запросы:\n" + queries.map((q, i) => (i + 1) + ". [" + q.zone + "] " + q.query + (q.why ? " — " + q.why : "")).join("\n"),
    "Не предлагать имена из этого списка (фамилия и год рождения; тёзку с другим годом можно):\n" + KNOWN_NAMES,
    "Не предлагать: военные и медицинские темы и работы, выросшие из военных задач; прогнозы и торговые сигналы; слова «первый» и «уникальный»; правило из поздней критики, а не из собственной работы; живых людей.",
    "Сделай по каждому запросу отдельный поиск. Цель — 8–15 новых имён; если честно нашлось меньше, верни сколько есть.\nВерни до 15 строк строго в формате, без вступления:\nИмя Фамилия | годы жизни | зона | правило для агента ≤ 20 слов | подлинное название работы, год | число: что мерить из наших данных и как часто | ссылка на источник даты смерти",
    "После списка одна строка: в каких датах ты не уверена.",
  ].join("\n\n");
  return { system, user };
}

export function step3Prompt(gem) {
  const system = "You are DeepSeek, the reviewer in the Orb Studio scout relay. Gemini searched the web and returned candidates. Check each one critically against the rules; you cannot search, so judge by consistency, the sources given and your knowledge, and say honestly when you are unsure. Write all text fields in Russian. Answer with JSON only.";
  const user = JSON.stringify({
    rules: [
      "deceased 1900-2026, death date with a source",
      "the rule comes from the scientist's own named work (title + year), not from later critics",
      "no military or medical topics, no forecasts or trading signals, no 'first'/'unique'",
      "the rule must be computable on our data, with a concrete number (what, from which data, how often)",
      "names already in Orb Studio are excluded (the relay marks known=true for them)",
    ],
    our_data: OUR_DATA,
    gemini_answer: gem.text,
    gemini_sources: gem.sources,
    answer_format: {
      candidates: [{ name: "", years: "", zone: "", rule: "", work: "title, year", number: "", source: "url or empty", verdict: "take | check | drop", reason: "<= 25 words, Russian" }],
      gemini_errors: ["concrete mistakes or doubtful claims in Gemini's answer, Russian"],
      summary: "3-5 sentences in Russian for the owner: what is worth taking, what to check, what to drop",
    },
  });
  return { system, user };
}

// ---------- хранение ----------
async function ensure(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS scout_relay (id INTEGER PRIMARY KEY AUTOINCREMENT, started INTEGER NOT NULL, updated INTEGER NOT NULL, step INTEGER NOT NULL, busy INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL, data TEXT NOT NULL)").run();
}
async function latest(env) {
  const r = await env.DB.prepare("SELECT * FROM scout_relay ORDER BY id DESC LIMIT 1").first();
  return r ? { ...r, data: JSON.parse(r.data || "{}") } : null;
}
async function save(env, run) {
  await env.DB.prepare("UPDATE scout_relay SET updated=?, step=?, busy=?, status=?, data=? WHERE id=?").bind(Date.now(), run.step, run.busy ? 1 : 0, run.status, JSON.stringify(run.data), run.id).run();
}

function view(run) {
  if (!run) return { status: "none", hint: "GET /api/v1/scout-relay/run starts a run" };
  const d = run.data || {};
  return { id: run.id, status: run.status, step: run.step, started: new Date(run.started).toISOString(), updated: new Date(run.updated).toISOString(),
    next: run.status === "done" ? "finished" : run.status === "error" ? "error; next /run starts over after cooldown" : "call /api/v1/scout-relay/run again for step " + (run.step + 1),
    zones: d.zones, keywords: d.keywords, gemini: d.gemini, review: d.review, errors: d.errors || [] };
}

export async function relayStatus(env) {
  if (!env.DB) return { status: "off", reason: "no D1" };
  await ensure(env);
  return view(await latest(env));
}

export async function relayRun(env, now = Date.now()) {
  if (env.SCOUT_RELAY === "0") return { status: "off" };
  if (!env.DB || !env.DEEPSEEK_API_KEY || !env.GEMINI_API_KEY) return { status: "off", reason: "needs DB, DEEPSEEK_API_KEY, GEMINI_API_KEY" };
  await ensure(env);
  let run = await latest(env);
  if (run && run.busy && now - run.updated < STALE_LOCK_MS) return { ...view(run), busy: true, hint: "a step is running, try again in a minute" };
  const finished = !run || run.status === "done" || run.status === "error";
  if (finished) {
    if (run && now - run.started < RELAY_COOLDOWN_MS) return { ...view(run), cooldown_until: new Date(run.started + RELAY_COOLDOWN_MS).toISOString() };
    const zones = weakZones(4);
    const ins = await env.DB.prepare("INSERT INTO scout_relay (started, updated, step, busy, status, data) VALUES (?,?,?,?,?,?)").bind(now, now, 0, 1, "running", JSON.stringify({ zones })).run();
    run = { id: ins.meta.last_row_id, started: now, updated: now, step: 0, busy: 1, status: "running", data: { zones } };
  } else {
    run.busy = 1; await save(env, run);
  }
  try {
    if (run.step === 0) {
      const p = step1Prompt(run.data.zones);
      const r = await deepseek(env, p.system, p.user, 1500);
      const qs = (r.data.queries || []).filter((q) => q && q.query).slice(0, 14).map((q) => ({ zone: String(q.zone || ""), query: String(q.query).slice(0, 200), why: String(q.why || "").slice(0, 160) }));
      if (!qs.length) throw new Error("DeepSeek returned no queries");
      run.data.keywords = { model: r.model, queries: qs };
      run.step = 1;
    } else if (run.step === 1) {
      const p = step2Prompt(run.data.keywords.queries);
      const g = await geminiSearch(env, p.system, p.user);
      run.data.gemini = { model: g.model, text: g.text.slice(0, 12000), sources: g.sources, search_queries: g.queries };
      run.step = 2;
    } else if (run.step === 2) {
      const p = step3Prompt(run.data.gemini);
      const r = await deepseek(env, p.system, p.user, 4000);
      const cands = (r.data.candidates || []).map((c) => ({ ...c, known: isKnown(c.name, c.years) }));
      run.data.review = { model: r.model, candidates: cands, gemini_errors: r.data.gemini_errors || [], summary: r.data.summary || "" };
      run.step = 3; run.status = "done";
    }
  } catch (e) {
    run.data.errors = [...(run.data.errors || []), { step: run.step + 1, error: String(e?.message || e).slice(0, 300) }];
    if (run.data.errors.length >= 3) run.status = "error";
  }
  run.busy = 0; await save(env, run);
  return view(run);
}

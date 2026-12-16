// Общие вызовы моделей для эстафет (scout-relay, discovery-relay) и карусель ролей (просьба владельца 11.12.2026):
// после каждого прогона модели меняются местами — кто писал запросы, тот в следующий раз ищет или проверяет.
// Веб-поиск у всех трёх в роли поисковика: Gemini — google_search, DeepSeek — deepseek_web_search (deepseek-flash, с 13.11.2026),
// Grok — web_search через Responses API (/v1/responses; Live Search в chat/completions устарел). Если поиск у DeepSeek или Grok не сработал — ответ без поиска, с пометкой web_search=false.
export const ORDER = ["deepseek", "gemini", "grok"];
export const NAMES = { deepseek: "DeepSeek", gemini: "Gemini", grok: "Grok (xAI)" };

// Три роли по кругу: планировщик → поисковик → проверяющий; номер прогона сдвигает круг.
// Правило владельца от 11.12.2026: DeepSeek не ищет (его веб-поиск падает) — только планирует запросы и проверяет/оценивает.
// Ищут Gemini и Grok по очереди; цикл из 4 прогонов: планировщик и проверяющий меняются, поисковик чередуется gemini ↔ grok.
export const SEARCHERS = ["gemini", "grok"];
const CYCLE = [["deepseek", "gemini", "grok"], ["gemini", "grok", "deepseek"], ["grok", "gemini", "deepseek"], ["deepseek", "grok", "gemini"]];
export function rolesFor(runId) {
  const k = ((Number(runId) || 0) % 4 + 4) % 4; const [planner, searcher, reviewer] = CYCLE[k];
  return { planner, searcher, reviewer };
}
// Поисковики эстафеты открытий: всегда Gemini и Grok.
export function searchersFor() { return [...SEARCHERS]; }

export function available(env, who) {
  return who === "deepseek" ? !!env.DEEPSEEK_API_KEY : who === "gemini" ? !!env.GEMINI_API_KEY : who === "grok" ? !!env.XAI_API_KEY : false;
}
// Нет ключа у назначенной модели — берём следующую по кругу, у которой ключ есть.
export function pick(env, who, pool = ORDER) {
  if (available(env, who) && pool.includes(who)) return who;
  if (pool !== ORDER) return pool.find((m) => available(env, m)) || null;
  const i = ORDER.indexOf(who);
  for (let j = 1; j < 3; j++) { const m = ORDER[(i + j) % 3]; if (available(env, m)) return m; }
  return null;
}

export function parseJson(txt) {
  const s = String(txt || "").replace(/^\s*```(?:json)?/i, "").replace(/```\s*$/, "").trim();
  try { return JSON.parse(s); } catch { const m = s.match(/\{[\s\S]*\}/); try { return m ? JSON.parse(m[0]) : null; } catch { return null; } }
}

async function openaiChat(url, key, model, system, user, maxTokens, json) {
  const r = await fetch(url, { method: "POST", signal: AbortSignal.timeout(110000),
    headers: { "content-type": "application/json", authorization: "Bearer " + key },
    body: JSON.stringify({ model, temperature: 0.4, max_tokens: maxTokens, ...(json ? { response_format: { type: "json_object" } } : {}), messages: [{ role: "system", content: system }, { role: "user", content: user }] }) });
  if (!r.ok) throw new Error(model + " " + r.status + " " + (await r.text()).slice(0, 160));
  const j = await r.json();
  return { text: String(j.choices?.[0]?.message?.content || ""), model: j.model || model, tokens: j.usage?.total_tokens || 0 };
}

async function geminiCall(env, system, user, { search = false, json = false, maxTokens = 8192 } = {}) {
  const chain = [...new Set([env.RELAY_GEMINI_MODEL, "gemini-3.5-flash", "gemini-3.6-flash"].filter(Boolean))], fails = [];
  for (const model of chain) {
    for (let attempt = 0; attempt < (search ? 2 : 1); attempt++) {
      try {
        // С поиском — без generationConfig: JSON-режим в 3.x выключает grounding. Без поиска — JSON можно.
        const body = { systemInstruction: { parts: [{ text: system }] }, contents: [{ role: "user", parts: [{ text: user }] }] };
        if (search) body.tools = [{ google_search: {} }];
        else body.generationConfig = { maxOutputTokens: maxTokens, ...(json ? { responseMimeType: "application/json" } : {}), ...(/^gemini-3/.test(model) ? { thinkingConfig: { thinkingLevel: "low" } } : {}) };
        const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent", { method: "POST", signal: AbortSignal.timeout(110000),
          headers: { "content-type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY }, body: JSON.stringify(body) });
        if (!r.ok) throw new Error(r.status + " " + (await r.text()).slice(0, 120));
        const j = await r.json(); const c0 = (j.candidates || [])[0] || {};
        const text = (c0.content?.parts || []).filter((p) => !p.thought).map((p) => p.text || "").join("").trim();
        const gm = c0.groundingMetadata || {}; const chunks = gm.groundingChunks || [];
        if (search && !chunks.length && attempt === 0) continue; // поиск не сработал — один повтор
        if (!text) throw new Error("empty answer");
        return { text, model: j.modelVersion || model, tokens: j.usageMetadata?.totalTokenCount || 0, grounding_hits: chunks.length,
          search_queries: gm.webSearchQueries || [], sources: chunks.map((c) => c.web && { title: c.web.title, url: c.web.uri }).filter(Boolean).slice(0, 40) };
      } catch (e) { fails.push(model + ": " + String(e?.message || e).slice(0, 120)); break; }
    }
  }
  throw new Error("Gemini " + fails.join(" | "));
}

// DeepSeek с поиском: chat/completions + встроенный инструмент deepseek_web_search (модель решает сама, сколько искать).
async function deepseekSearch(env, system, user, maxTokens) {
  const model = env.DEEPSEEK_SEARCH_MODEL || "deepseek-flash";
  // Поиск DeepSeek медленный (11.12.2026: не уложился в 110 с) — даём 170 с и просим не больше 6 поисков.
  const r = await fetch("https://api.deepseek.com/chat/completions", { method: "POST", signal: AbortSignal.timeout(170000),
    headers: { "content-type": "application/json", authorization: "Bearer " + env.DEEPSEEK_API_KEY },
    body: JSON.stringify({ model, max_tokens: Math.min(Math.max(maxTokens, 4000), 4500), tools: [{ type: "deepseek_web_search" }], messages: [{ role: "system", content: system + " Budget: at most 6 web searches, then answer." }, { role: "user", content: user }] }) });
  if (!r.ok) throw new Error("deepseek search " + r.status + " " + (await r.text()).slice(0, 160));
  const j = await r.json(); const c = j.choices?.[0]?.message?.content;
  const text = Array.isArray(c) ? c.map((p) => p.text || "").join("") : String(c || "");
  if (!text.trim()) throw new Error("deepseek search: empty answer (finish=" + (j.choices?.[0]?.finish_reason || "?") + ", tokens=" + (j.usage?.completion_tokens ?? "?") + ")");
  // 11.12.2026 (прогон открытий id 4): DeepSeek вернул только вступление «I'll search…» без списка —
  // такой ответ считаем сбоем поиска, чтобы роль ответила без поиска, а не пустым списком.
  const finish = j.choices?.[0]?.finish_reason || "";
  if ((finish && finish !== "stop") || text.trim().length < 200) throw new Error("deepseek search: no final answer (finish=" + (finish || "?") + ", " + text.trim().length + " chars)");
  const searches = j.usage?.server_tool_use?.web_search_requests ?? null;
  return { text, model: j.model || model, tokens: j.usage?.total_tokens || 0, web_search: true, searches };
}
// Grok с поиском: Responses API + инструмент web_search.
export function responsesText(j) {
  if (typeof j?.output_text === "string" && j.output_text.trim()) return j.output_text;
  return (j?.output || []).filter((o) => o.type === "message").flatMap((o) => o.content || []).map((p) => p.text || "").join("");
}
export function grokQueries(calls) {
  const out = [];
  for (const o of calls || []) {
    const a = o.action || {};
    for (const q of [a.query, ...(Array.isArray(a.queries) ? a.queries : []), o.query]) if (typeof q === "string" && q.trim() && !out.includes(q.trim())) out.push(q.trim().slice(0, 200));
  }
  return out.slice(0, 20);
}
async function grokSearchOnce(env, system, user, maxTokens, retry) {
  const model = env.RELAY_XAI_MODEL || env.XAI_MODEL || "grok-4.3";
  // Сбой 16.12.2026 (прогоны 35, 39, 44, 47): ответ ~100 знаков — лимит токенов уходил на рассуждения и поиск, до списка не доходило (status incomplete). Берём запас и один повтор с требованием сразу выдать список.
  const cap = Math.max(maxTokens * 3, 9000);
  const sys = retry ? system + " IMPORTANT: do at most 3 web searches, then immediately write the final answer in the exact requested format. Never reply with an introduction only." : system;
  const r = await fetch("https://api.x.ai/v1/responses", { method: "POST", signal: AbortSignal.timeout(110000),
    headers: { "content-type": "application/json", authorization: "Bearer " + env.XAI_API_KEY },
    body: JSON.stringify({ model, max_output_tokens: cap, tools: [{ type: "web_search" }], input: [{ role: "system", content: sys }, { role: "user", content: user }] }) });
  if (!r.ok) throw new Error("grok search " + r.status + " " + (await r.text()).slice(0, 160));
  const j = await r.json(); const text = responsesText(j);
  if (text.trim().length < 200) throw new Error("grok search: no final answer (" + text.trim().length + " chars, status=" + (j.status || "?") + ")"); // обрывок вместо списка (прогон 33, 14.12.2026) — сбой поиска
  const calls = (j.output || []).filter((o) => o.type === "web_search_call");
  const searches = calls.length;
  // Сами запросы Grok (раньше не сохранялись): action.query или action.queries у каждого web_search_call.
  const search_queries = grokQueries(calls);
  return { text, model: j.model || model, tokens: j.usage?.total_tokens || ((j.usage?.input_tokens || 0) + (j.usage?.output_tokens || 0)), web_search: true, searches, search_queries };
}
async function grokSearch(env, system, user, maxTokens) {
  try { return await grokSearchOnce(env, system, user, maxTokens, false); }
  catch (e) { if (!/no final answer/.test(String(e?.message))) throw e; return await grokSearchOnce(env, system, user, maxTokens, true); }
}

// Текстовый ответ (поисковик), всегда с попыткой веб-поиска.
async function callTextOne(env, who, system, user, maxTokens = 3000) {
  if (who === "gemini") return { who, web_search: true, ...(await geminiCall(env, system, user, { search: true })) };
  if (who === "deepseek") {
    try { return { who, ...(await deepseekSearch(env, system, user, maxTokens)) }; }
    catch (e) { return { who, web_search: false, search_error: String(e?.message || e).slice(0, 160), ...(await openaiChat("https://api.deepseek.com/chat/completions", env.DEEPSEEK_API_KEY, env.DEEPSEEK_MODEL || "deepseek-chat", system, user, maxTokens, false)) }; }
  }
  if (who === "grok") {
    try { return { who, ...(await grokSearch(env, system, user, maxTokens)) }; }
    catch (e) { return { who, web_search: false, search_error: String(e?.message || e).slice(0, 160), ...(await openaiChat("https://api.x.ai/v1/chat/completions", env.XAI_API_KEY, env.RELAY_XAI_MODEL || env.XAI_MODEL || "grok-4.3", system, user, maxTokens, false)) }; }
  }
  throw new Error("no model for " + who);
}
// JSON-ответ (планировщик, проверяющий).
async function callJSONOne(env, who, system, user, maxTokens = 3000) {
  let r;
  if (who === "gemini") r = await geminiCall(env, system, user, { json: true, maxTokens: Math.max(maxTokens, 4096) });
  else if (who === "deepseek") r = await openaiChat("https://api.deepseek.com/chat/completions", env.DEEPSEEK_API_KEY, env.DEEPSEEK_MODEL || "deepseek-chat", system, user, maxTokens, true);
  else if (who === "grok") r = await openaiChat("https://api.x.ai/v1/chat/completions", env.XAI_API_KEY, env.RELAY_XAI_MODEL || env.XAI_MODEL || "grok-4.3", system, user, maxTokens, true);
  else throw new Error("no model for " + who);
  const data = parseJson(r.text);
  if (!data) throw new Error(NAMES[who] + ": answer is not JSON");
  return { who, data, model: r.model, tokens: r.tokens };
}

// Отказ модели (11.12.2026: Gemini из крона — «User location is not supported») не должен останавливать прогон:
// роль подхватывает следующая по кругу модель с ключом; в ответе who — кто реально ответил, fallback_from — кого заменили.
async function withFallback(env, who, fn, pool = ORDER) {
  const order = [who, ...pool.filter((m) => m !== who)].filter((m) => pool.includes(m)).filter((m) => available(env, m)), fails = [];
  for (const m of order) {
    try { const r = await fn(m); return m === who ? r : { ...r, who: m, fallback_from: who, fallback_reason: fails.join(" | ").slice(0, 300) }; }
    catch (e) { fails.push(m + ": " + String(e?.message || e).slice(0, 140)); }
  }
  throw new Error(fails.join(" | "));
}
export const callText = (env, who, system, user, maxTokens) => withFallback(env, who, (m) => callTextOne(env, m, system, user, maxTokens), SEARCHERS);
export const callJSON = (env, who, system, user, maxTokens) => withFallback(env, who, (m) => callJSONOne(env, m, system, user, maxTokens));

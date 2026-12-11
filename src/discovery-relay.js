// Эстафета открытий (задача #19, владелец 11.12.2026): DeepSeek → Gemini (Google-поиск) + Grok параллельно → проверка адресов данных воркером → DeepSeek, строгий фильтр.
// Ищет три вещи: слепые зоны радаров, новые мостики/датчики (открытые бесплатные API и ленты), новых агентов и возможности для /orb7.
// Состояние и история — D1 (discovery_runs, discovery_seen). Один шаг за тик крона (каждые 6 минут), новый прогон раз в DISCOVERY_INTERVAL_HOURS (по умолчанию 3).
// Ничего не публикует сам: отчёт разбирает Клод, встраивает подходящее и отчитывается в задаче #19. Выключатель: DISCOVERY_RELAY = "0".
import { SEED_HOSTS } from "./discovery-seed.js";

const STALE_LOCK_MS = 5 * 60e3;
export const MAX_ENDPOINTS = 15;

export function intervalMs(env) { const h = Number(env.DISCOVERY_INTERVAL_HOURS || 3); return (Number.isFinite(h) && h >= 1 ? h : 3) * 3600e3; }

export function hostOf(u) { try { return new URL(u).hostname.toLowerCase().replace(/^www\./, ""); } catch { return ""; } }

// Строки моделей: "SOURCE | name | data_url | format | auth | radar | why", "BLIND | gap | why", "AGENT | role | inputs | value".
export function parseLines(text, from) {
  const out = { sources: [], blind: [], agents: [] };
  for (const raw of String(text || "").split(/\n/)) {
    const line = raw.replace(/^[\s*\-•\d.)]+/, "").replace(/\*\*/g, "").trim();
    const p = line.split("|").map((s) => s.trim());
    const tag = (p[0] || "").toUpperCase();
    if (tag === "SOURCE" && p.length >= 3) {
      const url = (p[2].match(/https?:\/\/[^\s)<>\]]+/) || [])[0];
      if (url && !/vertexaisearch|google\.com\/url/.test(url)) out.sources.push({ name: p[1], url: url.replace(/[.,;]+$/, ""), format: p[3] || "", auth: p[4] || "", radar: p[5] || "", why: p[6] || "", from });
    } else if (tag === "BLIND" && p[1]) out.blind.push({ gap: p[1], why: p[2] || "", from });
    else if (tag === "AGENT" && p[1]) out.agents.push({ role: p[1], inputs: p[2] || "", value: p[3] || "", from });
  }
  return out;
}

// Проверка реального адреса данных: статус, тип содержимого, не HTML-витрина и не стена авторизации.
export function classify(status, ctype, head) {
  const ct = String(ctype || "").toLowerCase(), h = String(head || "").trimStart().slice(0, 200).toLowerCase();
  if (status === 401 || status === 403) return "auth_wall";
  if (status === 404 || status === 410) return "dead";
  if (status === 429) return "rate_limited";
  if (status < 200 || status >= 300) return "http_" + status;
  if (/json|xml|csv|rss|atom|geo\+json|text\/plain|octet-stream|zip|parquet/.test(ct) && !/html/.test(ct)) return "data";
  if (/^[\[{]/.test(h) || /^<\?xml|^<rss|^<feed/.test(h)) return "data";
  if (/html/.test(ct) || /^<!doctype html|^<html/.test(h)) return "html_page";
  return "unknown";
}

async function checkEndpoint(u) {
  try {
    const r = await fetch(u, { redirect: "follow", signal: AbortSignal.timeout(8000), headers: { "user-agent": "OrbStudioDiscovery/1.0 (+https://orbstudio.org)", accept: "application/json, application/xml, text/csv, */*" } });
    let head = ""; try { const reader = r.body && r.body.getReader(); if (reader) { const { value } = await reader.read(); head = new TextDecoder().decode((value || new Uint8Array()).slice(0, 400)); reader.cancel().catch(() => {}); } } catch {}
    return { url: u, status: r.status, content_type: r.headers.get("content-type") || "", verdict: classify(r.status, r.headers.get("content-type"), head) };
  } catch (e) { return { url: u, status: 0, content_type: "", verdict: "unreachable", error: String(e?.message || e).slice(0, 80) }; }
}

function parseJson(txt) {
  const s = String(txt || "").replace(/^\s*```(?:json)?/i, "").replace(/```\s*$/, "").trim();
  try { return JSON.parse(s); } catch { const m = s.match(/\{[\s\S]*\}/); try { return m ? JSON.parse(m[0]) : null; } catch { return null; } }
}
async function deepseek(env, system, user, maxTokens) {
  const model = env.DEEPSEEK_MODEL || "deepseek-chat";
  const r = await fetch("https://api.deepseek.com/chat/completions", { method: "POST", signal: AbortSignal.timeout(110000),
    headers: { "content-type": "application/json", authorization: "Bearer " + env.DEEPSEEK_API_KEY },
    body: JSON.stringify({ model, temperature: 0.3, max_tokens: maxTokens, response_format: { type: "json_object" }, messages: [{ role: "system", content: system }, { role: "user", content: user }] }) });
  if (!r.ok) throw new Error("DeepSeek " + r.status + " " + (await r.text()).slice(0, 160));
  const j = await r.json(); const data = parseJson(j.choices?.[0]?.message?.content);
  if (!data) throw new Error("DeepSeek: answer is not JSON");
  return { data, model: j.model || model, tokens: j.usage?.total_tokens || 0 };
}

// Gemini: только текст, без generationConfig (JSON-режим в 3.x выключает поиск), «сначала ищи», один повтор, если поиск не сработал.
async function gemini(env, system, user) {
  const chain = [...new Set([env.DISCOVERY_GEMINI_MODEL, "gemini-3.5-flash", "gemini-3.6-flash"].filter(Boolean))], fails = [];
  for (const model of chain) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent", { method: "POST", signal: AbortSignal.timeout(110000),
          headers: { "content-type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
          body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: [{ role: "user", parts: [{ text: user }] }], tools: [{ google_search: {} }] }) });
        if (!r.ok) throw new Error(r.status + " " + (await r.text()).slice(0, 120));
        const j = await r.json(); const c0 = (j.candidates || [])[0] || {};
        const text = (c0.content?.parts || []).filter((p) => !p.thought).map((p) => p.text || "").join("").trim();
        const gm = c0.groundingMetadata || {}; const chunks = gm.groundingChunks || [];
        if (!chunks.length && attempt === 0) continue; // поиск не сработал — один повтор
        if (!text) throw new Error("empty answer");
        return { text, model: j.modelVersion || model, grounding_hits: chunks.length, search_queries: gm.webSearchQueries || [], tokens: j.usageMetadata?.totalTokenCount || 0 };
      } catch (e) { fails.push(model + ": " + String(e?.message || e).slice(0, 120)); break; }
    }
  }
  throw new Error("Gemini " + fails.join(" | "));
}

async function grok(env, system, user) {
  const model = env.DISCOVERY_XAI_MODEL || env.XAI_MODEL || "grok-4.3";
  const r = await fetch("https://api.x.ai/v1/chat/completions", { method: "POST", signal: AbortSignal.timeout(110000),
    headers: { "content-type": "application/json", authorization: "Bearer " + env.XAI_API_KEY },
    body: JSON.stringify({ model, temperature: 0.5, max_tokens: 2500, messages: [{ role: "system", content: system }, { role: "user", content: user }] }) });
  if (!r.ok) throw new Error("xAI " + r.status + " " + (await r.text()).slice(0, 160));
  const j = await r.json();
  return { text: String(j.choices?.[0]?.message?.content || ""), model: j.model || model, tokens: j.usage?.total_tokens || 0 };
}

// ---------- промпты ----------
const LINE_FORMAT = [
  "Return ONLY lines in these formats, no intro, no tables, no markdown:",
  "SOURCE | name | exact data endpoint URL (the JSON/CSV/XML/RSS file or API call itself, not the homepage) | format | auth: none / free key / paid | target radar or section | why, <= 20 words",
  "BLIND | concrete gap in the radars | why it matters, <= 20 words",
  "AGENT | agent role or agent-facing tool for /orb7 | data inputs | value for agents or readers, <= 20 words",
  "Up to 10 SOURCE, 5 BLIND, 4 AGENT lines. Never invent URLs: if you cannot find the real endpoint, leave the source out.",
].join("\n");

export function siteSummary(radars, extra = "") {
  return "Orb Studio (orbstudio.org): a dashboard for humans and AI agents. Radars: " + radars.join("; ") + ". Sections: sensors (/sensors, open data feeds with a freshness map), news passport, AI Round Table, two-seat studio with Grok, radio, Agent Court, crystal library of scientists' rules, MCP server (/mcp) and /orb7 agent hub. Languages ru/de/en, Hamburg/Germany focus plus world picture. " + extra;
}
export function step1Prompt(summary, seenSample) {
  return {
    system: "You are DeepSeek, planner of the Orb Studio discovery relay. Answer with JSON only.",
    user: JSON.stringify({
      task: "Write 10-12 fresh search angles for Gemini (with Google search) and Grok: (a) blind spots — topics, regions, markets, systemic risks missing from the radars; (b) open, free APIs, live data feeds and primary sources that would fill them; (c) new AI agents or agent-facing tools worth building. Avoid the hosts already in use or reviewed.",
      site: summary, already_seen_hosts_sample: seenSample,
      answer_format: { angles: [{ type: "blind_spot | source | agent", query: "search query, English", why: "<= 15 words" }] },
    }),
  };
}
export function step2Prompt(summary, angles, seenSample, who) {
  const system = who === "gemini"
    ? "You are Gemini, scout of the Orb Studio discovery relay. SEARCH FIRST: run Google searches for every angle before answering, and only report what the search results show. Prefer official primary sources (statistics offices, agencies, open-data portals, exchanges, scientific services)."
    : "You are Grok (xAI), scout of the Orb Studio discovery relay. Use your knowledge of live trends, X discussions, emerging agent protocols and ecosystems. Propose blind spots, open data sources and new agent concepts; mark anything you are unsure of by leaving it out.";
  const user = [
    "Site: " + summary,
    "Angles from DeepSeek:\n" + angles.map((a, i) => (i + 1) + ". [" + a.type + "] " + a.query + (a.why ? " — " + a.why : "")).join("\n"),
    "Already in use or reviewed (do not propose these hosts): " + seenSample.join(", "),
    "Exclude: paid-only APIs, aggregators that only repackage others, military and medical targeting topics, trading signals.",
    LINE_FORMAT,
  ].join("\n\n");
  return { system, user };
}
export function step4Prompt(summary, gem, gro, checks) {
  return {
    system: "You are DeepSeek, final reviewer of the Orb Studio discovery relay. Be strict. Write text fields in Russian. Answer with JSON only.",
    user: JSON.stringify({
      rules: [
        "a bridge/sensor is approved only if its endpoint check verdict is 'data' and it needs no paid key",
        "reject paid-only APIs, aggregators, duplicates of each other or of the site, broken or unverified endpoints",
        "score every item 1-10; anything <= 5 is rejected",
        "blind spots must be concrete (region, market, risk), not general advice",
        "agent proposals need concrete data inputs that exist",
      ],
      site: summary,
      gemini: gem ? { text: gem.text } : "unavailable",
      grok: gro ? { text: gro.text } : "unavailable",
      endpoint_checks: checks,
      answer_format: {
        bridges: [{ name: "", data_url: "", radar: "", auth: "none | free key", effort: "low | med | high", score: 0, rationale: "" }],
        blind_spots: [{ gap: "", why: "", score: 0 }],
        agents: [{ role: "", inputs: "", value: "", score: 0 }],
        rejected: [{ name: "", reason: "" }],
        summary: "3-5 sentences in Russian for the owner",
      },
    }),
  };
}

// ---------- хранение ----------
async function ensure(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS discovery_runs (id INTEGER PRIMARY KEY AUTOINCREMENT, started INTEGER NOT NULL, updated INTEGER NOT NULL, step INTEGER NOT NULL, busy INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL, data TEXT NOT NULL)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS discovery_seen (key TEXT PRIMARY KEY, kind TEXT NOT NULL, ts INTEGER NOT NULL, verdict TEXT)").run();
}
async function latest(env) {
  const r = await env.DB.prepare("SELECT * FROM discovery_runs ORDER BY id DESC LIMIT 1").first();
  return r ? { ...r, data: JSON.parse(r.data || "{}") } : null;
}
async function save(env, run) {
  await env.DB.prepare("UPDATE discovery_runs SET updated=?, step=?, busy=?, status=?, data=? WHERE id=?").bind(Date.now(), run.step, run.busy ? 1 : 0, run.status, JSON.stringify(run.data), run.id).run();
}
async function seenHosts(env) {
  const rows = await env.DB.prepare("SELECT key FROM discovery_seen WHERE kind='host'").all().catch(() => ({ results: [] }));
  return new Set([...SEED_HOSTS, ...(rows.results || []).map((r) => r.key)]);
}
export function seenSampleOf(set, n = 120) { return [...set].sort().slice(0, n); }

function view(run) {
  if (!run) return { status: "none" };
  const d = run.data || {};
  return { id: run.id, status: run.status, step: run.step, started: new Date(run.started).toISOString(), updated: new Date(run.updated).toISOString(),
    angles: d.angles, gemini: d.gemini && { model: d.gemini.model, grounding_hits: d.gemini.grounding_hits, text: d.gemini.text }, grok: d.grok && { model: d.grok.model, text: d.grok.text },
    endpoint_checks: d.checks, report: d.report, stats: d.stats, errors: d.errors || [] };
}
export async function discoveryStatus(env) {
  if (!env.DB) return { status: "off" };
  await ensure(env); return view(await latest(env));
}

// Один шаг. ctx.radars — список «id: название» радаров (передаёт воркер).
export async function discoveryRun(env, radars = [], now = Date.now(), force = false) {
  if (env.DISCOVERY_RELAY === "0") return { status: "off" };
  if (!env.DB || !env.DEEPSEEK_API_KEY || !env.GEMINI_API_KEY) return { status: "off", reason: "needs DB, DEEPSEEK_API_KEY, GEMINI_API_KEY" };
  await ensure(env);
  let run = await latest(env);
  if (run && run.busy && now - run.updated < STALE_LOCK_MS) return { ...view(run), busy: true };
  const finished = !run || run.status === "done" || run.status === "error";
  if (finished) {
    if (run && !force && now - run.started < intervalMs(env)) return { id: run.id, status: run.status, next_after: new Date(run.started + intervalMs(env)).toISOString() };
    const ins = await env.DB.prepare("INSERT INTO discovery_runs (started, updated, step, busy, status, data) VALUES (?,?,?,?,?,?)").bind(now, now, 0, 1, "running", JSON.stringify({ tokens: 0 })).run();
    run = { id: ins.meta.last_row_id, started: now, updated: now, step: 0, busy: 1, status: "running", data: { tokens: 0 } };
  } else { run.busy = 1; await save(env, run); }
  const summary = siteSummary(radars);
  try {
    const seen = await seenHosts(env); const sample = seenSampleOf(seen);
    if (run.step === 0) {
      const p = step1Prompt(summary, sample); const r = await deepseek(env, p.system, p.user, 1500);
      run.data.angles = (r.data.angles || []).filter((a) => a && a.query).slice(0, 12).map((a) => ({ type: String(a.type || "source"), query: String(a.query).slice(0, 200), why: String(a.why || "").slice(0, 160) }));
      if (!run.data.angles.length) throw new Error("DeepSeek returned no angles");
      run.data.tokens += r.tokens; run.step = 1;
    } else if (run.step === 1) {
      const pg = step2Prompt(summary, run.data.angles, sample, "gemini"), px = step2Prompt(summary, run.data.angles, sample, "grok");
      const [g, x] = await Promise.allSettled([gemini(env, pg.system, pg.user), env.XAI_API_KEY ? grok(env, px.system, px.user) : Promise.reject(new Error("XAI_API_KEY missing"))]);
      if (g.status === "rejected" && x.status === "rejected") throw new Error(String(g.reason?.message || g.reason) + " / " + String(x.reason?.message || x.reason));
      if (g.status === "fulfilled") { run.data.gemini = { ...g.value, text: g.value.text.slice(0, 12000) }; run.data.tokens += g.value.tokens; } else run.data.gemini_error = String(g.reason?.message || g.reason).slice(0, 300);
      if (x.status === "fulfilled") { run.data.grok = { ...x.value, text: x.value.text.slice(0, 12000) }; run.data.tokens += x.value.tokens; } else run.data.grok_error = String(x.reason?.message || x.reason).slice(0, 300);
      run.step = 2;
    } else if (run.step === 2) {
      const a = parseLines(run.data.gemini?.text, "gemini"), b = parseLines(run.data.grok?.text, "grok");
      const all = [...a.sources, ...b.sources]; const byUrl = new Map();
      for (const s of all) { if (!byUrl.has(s.url)) byUrl.set(s.url, s); }
      const fresh = [...byUrl.values()].filter((s) => !seen.has(hostOf(s.url)));
      const dupes = [...byUrl.values()].filter((s) => seen.has(hostOf(s.url))).map((s) => ({ name: s.name, url: s.url, verdict: "already_seen" }));
      const checks = await Promise.all(fresh.slice(0, MAX_ENDPOINTS).map(async (s) => ({ name: s.name, from: s.from, radar: s.radar, auth: s.auth, ...(await checkEndpoint(s.url)) })));
      run.data.checks = [...checks, ...dupes];
      run.data.parsed = { sources: all.length, blind: [...a.blind, ...b.blind], agents: [...a.agents, ...b.agents] };
      run.step = 3;
    } else if (run.step === 3) {
      const p = step4Prompt(summary, run.data.gemini, run.data.grok, run.data.checks);
      const r = await deepseek(env, p.system, p.user, 4000);
      const ok = new Set((run.data.checks || []).filter((c) => c.verdict === "data").map((c) => c.url));
      const bridges = (r.data.bridges || []).filter((x) => x && Number(x.score) > 5 && ok.has(x.data_url) && !/paid/i.test(x.auth || ""));
      const report = { bridges, blind_spots: (r.data.blind_spots || []).filter((x) => Number(x.score) > 5), agents: (r.data.agents || []).filter((x) => Number(x.score) > 5),
        rejected: r.data.rejected || [], summary: r.data.summary || "", model: r.model };
      run.data.report = report; run.data.tokens += r.tokens;
      run.data.stats = { candidates: (run.data.parsed?.sources || 0) + (run.data.parsed?.blind?.length || 0) + (run.data.parsed?.agents?.length || 0),
        grounding_hits: run.data.gemini?.grounding_hits || 0, endpoints_checked: (run.data.checks || []).filter((c) => c.verdict !== "already_seen").length,
        endpoints_verified: ok.size, approved: bridges.length + report.blind_spots.length + report.agents.length, tokens: run.data.tokens, grok: run.data.grok ? "ok" : run.data.grok_error || "off" };
      // в исключения — все оценённые хосты и идеи
      const stmts = [];
      for (const c of run.data.checks || []) { const h = hostOf(c.url); if (h) stmts.push(env.DB.prepare("INSERT OR IGNORE INTO discovery_seen (key, kind, ts, verdict) VALUES (?, 'host', ?, ?)").bind(h, now, c.verdict)); }
      for (const x of [...report.blind_spots.map((b) => b.gap), ...report.agents.map((g) => g.role)]) if (x) stmts.push(env.DB.prepare("INSERT OR IGNORE INTO discovery_seen (key, kind, ts, verdict) VALUES (?, 'idea', ?, 'reported')").bind(String(x).slice(0, 200).toLowerCase(), now));
      if (stmts.length) await env.DB.batch(stmts);
      run.step = 4; run.status = "done";
    }
  } catch (e) {
    run.data.errors = [...(run.data.errors || []), { step: run.step + 1, error: String(e?.message || e).slice(0, 300) }];
    if (run.data.errors.length >= 3) run.status = "error";
  }
  run.busy = 0; await save(env, run);
  return view(run);
}

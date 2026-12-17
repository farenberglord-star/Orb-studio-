// Эстафета открытий (задача #19, владелец 11.12.2026): планировщик → два поисковика параллельно → проверка адресов данных воркером → проверяющий, строгий фильтр.
// Роли DeepSeek / Gemini / Grok меняются по карусели после каждого прогона (src/relay-models.js); веб-поиск у всех трёх.
// Ищет три вещи: слепые зоны радаров, новые мостики/датчики (открытые бесплатные API и ленты), новых агентов и возможности для /orb7.
// Состояние и история — D1 (discovery_runs, discovery_seen). Один шаг за тик крона (каждые 6 минут), новый прогон раз в DISCOVERY_INTERVAL_HOURS (по умолчанию 3).
// Ничего не публикует сам: отчёт разбирает Клод, встраивает подходящее и отчитывается в задаче #19. Выключатель: DISCOVERY_RELAY = "0".
import { SEED_HOSTS } from "./discovery-seed.js";
import { isPaused } from "./relay-control.js";
import { rolesFor, searchersFor, SEARCHERS, pick, callJSON, callText, NAMES } from "./relay-models.js"; // карусель: планировщик, два поисковика и проверяющий меняются после каждого прогона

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
    let head = ""; try { const reader = r.body && r.body.getReader(); if (reader) { const { value } = await reader.read(); head = new TextDecoder().decode((value || new Uint8Array()).slice(0, 1500)); reader.cancel().catch(() => {}); } } catch {}
    const verdict = classify(r.status, r.headers.get("content-type"), head);
    // образец ответа (с 13.12.2026): Клод строит датчик по нему, потому что из его песочницы многие хосты закрыты прокси
    return { url: u, status: r.status, content_type: r.headers.get("content-type") || "", verdict, ...(verdict === "data" ? { sample: head.slice(0, 1200) } : {}) };
  } catch (e) { return { url: u, status: 0, content_type: "", verdict: "unreachable", error: String(e?.message || e).slice(0, 80) }; }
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
  return "Orb Studio (orbstudio.org): a dashboard for humans and AI agents. Radars: " + radars.join("; ") + ". Sections: sensors (/sensors, open data feeds with a freshness map), news passport, AI Round Table, two-seat studio with Grok, radio, Agent Court, crystal library of scientists' rules, MCP server (/mcp) and /orb7 agent hub. Languages ru/de/en. Home base Hamburg/Germany; SEARCH AREA (owner rule 15.12.2026) is the whole European Union: all 27 member states and EU institutions are in scope, plus the world picture. " + extra;
}
// Режим прогона (правило владельца от 13.12.2026): не всегда сужать. Каждый третий прогон — «узкий» (классы источников), остальные — «свободные»;
// в любом режиме 3 угла из 12 планировщик придумывает сам, вне наших списков («окно для фантазии»).
export const SOURCE_CLASSES = [
  "open data portals of EU member states, their regions and cities (Germany: Transparenzportal Hamburg, GovData, Open.NRW; also France, Netherlands, Nordics, Poland, Italy, Spain and others) with an /api/ or CKAN datastore endpoint and a stated update frequency",
  "agency feeds with a live number: weather services (DWD, GeoSphere, national met offices of EU states), water, air, grid, traffic and rail operators anywhere in the EU",
  "RSS/Atom and JSON feeds of courts, parliaments, regulators and statistics offices that update daily",
  "EU and UN open APIs that need no key (SDMX, OData, GeoJSON) with a time series that changes at least daily",
];
// Словарь владельца от 17.12.2026 для запросов планировщика (источники и датчики).
export const SENSOR_VOCAB = ["open data API", "real-time data", "near real-time", "sensor network", "public dataset", "no API key", "CC0", "open government data", "monitoring station", "measurement", "time series", "ground truth"];
export const NOISE_WORDS = ["marketing", "course", "tutorial", "hiring", "webinar", "crypto airdrop", "top 10"];
export function modeFor(runId) { return Number(runId) % 3 === 0 ? "focused" : "free"; }
export function step1Prompt(summary, seenSample, who = "deepseek", seenIdeas = [], mode = "free") {
  return {
    system: "You are " + NAMES[who] + ", planner of the Orb Studio discovery relay. Answer with JSON only.",
    user: JSON.stringify({
      task: "Write 10-12 fresh search angles for the two scouts of this run: (a) blind spots — topics, regions, markets, systemic risks missing from the radars; (b) open, free APIs, live data feeds and primary sources that would fill them; (c) new AI agents or agent-facing tools worth building. Avoid the hosts already in use or reviewed. Write each source/agent query in English and, where it fits, use words from this vocabulary: " + SENSOR_VOCAB.join(", ") + ". A blind-spot or agent angle must name a concrete agent error AND the concrete data source that would close it.  Do NOT repeat any blind spot or agent idea from already_reported_ideas: pick different topics, regions and sectors. Exactly 3 of the angles must be your own wild cards: write them as you see fit, outside the lists above, in any region or field, even odd ones, and say in why what made you think of it. " + (mode === "focused" ? "The other angles this run are FOCUSED on these source classes: " + SOURCE_CLASSES.join(" | ") : "The other angles this run are FREE: choose your own search directions without a fixed list."),
      site: summary, already_seen_hosts_sample: seenSample, already_reported_ideas: seenIdeas,
      answer_format: { angles: [{ type: "blind_spot | source | agent", query: "search query, English", why: "<= 15 words" }] },
    }),
  };
}
export function step2Prompt(summary, angles, seenSample, who, doneIdeas = []) {
  const tool = who === "gemini" ? "Google search" : "your web search tool";
  const system = "You are " + NAMES[who] + ", scout of the Orb Studio discovery relay. SEARCH FIRST: use " + tool + " for every angle before answering (about 8-12 searches in total, no more), and only report what the search results show. Prefer official primary sources (statistics offices, agencies, open-data portals, exchanges, scientific services). Give only endpoint URLs you actually found; they will be tested.";
  const user = [
    "TASK (owner's own wording, 15.12.2026): Ищи новые мостики для ИИ-агентов, слепые зоны и т.д. — find new bridges and new sensors for AI agents, blind spots of the radars, and anything else that would help the agents. Search broadly like a person asking Google; the angles below are only hints.",
    "Site: " + summary,
    "Angles from the planner:\n" + angles.map((a, i) => (i + 1) + ". [" + a.type + "] " + a.query + (a.why ? " — " + a.why : "")).join("\n"),
    "Already in use or reviewed (do not propose these hosts): " + seenSample.join(", "),
    doneIdeas.length ? "Blind spots and agent ideas already reported in earlier runs (do not repeat them, find different ones): " + doneIdeas.join("; ") : "",
    "Exclude pages about: " + NOISE_WORDS.join(", ") + ". Exclude: paid-only APIs, aggregators that only repackage others, military and medical targeting topics, trading signals.",
    LINE_FORMAT,
  ].filter(Boolean).join("\n\n");
  return { system, user };
}
export function step4Prompt(summary, finds, checks, who = "deepseek") {
  return {
    system: "You are " + NAMES[who] + ", final reviewer of the Orb Studio discovery relay. Be strict. Write text fields in Russian. Answer with JSON only.",
    user: JSON.stringify({
      rules: [
        "a bridge/sensor is approved only if its endpoint check verdict is 'data' and it needs no paid key",
        "reject paid-only APIs, aggregators, duplicates of each other or of the site, broken or unverified endpoints",
        "score every item 1-10; anything <= 5 is rejected",
        "blind spots must be concrete (region, market, risk), not general advice",
        "agent proposals need concrete data inputs that exist",
        "search area is the whole European Union (all 27 member states and EU institutions): do not reject a source for being outside Germany if it is in the EU; non-EU sources only if they are global or directly affect the EU",
      ],
      site: summary,
      scouts: finds.map((f) => ({ scout: NAMES[f.by], web_search: !!f.web_search, text: f.text })),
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
export async function seenIdeas(env, n = 60) {
  const rows = await env.DB.prepare("SELECT key FROM discovery_seen WHERE kind='idea' ORDER BY ts DESC LIMIT ?").bind(n).all().catch(() => ({ results: [] }));
  return (rows.results || []).map((r) => r.key);
}
export function seenSampleOf(set, n = 120) { return [...set].sort().slice(0, n); }

function view(run) {
  if (!run) return { status: "none" };
  const d = run.data || {};
  return { id: run.id, status: run.status, step: run.step, started: new Date(run.started).toISOString(), updated: new Date(run.updated).toISOString(),
    roles: d.roles, angles: d.angles, finds: (d.finds || []).map((f) => ({ by: f.by, model: f.model, web_search: f.web_search, grounding_hits: f.grounding_hits, text: f.text })), find_errors: d.find_errors,
    endpoint_checks: d.checks, report: d.report, stats: d.stats, errors: d.errors || [] };
}
export async function discoveryStatus(env) {
  if (!env.DB) return { status: "off" };
  await ensure(env); return { ...view(await latest(env)), paused: await isPaused(env, "discovery") };
}

// Один шаг. ctx.radars — список «id: название» радаров (передаёт воркер).
export async function discoveryRun(env, radars = [], now = Date.now(), force = false) {
  if (env.DISCOVERY_RELAY === "0") return { status: "off" };
  if (env.DB && await isPaused(env, "discovery")) return { status: "paused" };
  if (!env.DB || !(env.DEEPSEEK_API_KEY || env.GEMINI_API_KEY || env.XAI_API_KEY)) return { status: "off", reason: "needs DB and at least one model key" };
  await ensure(env);
  let run = await latest(env);
  if (run && run.busy && now - run.updated < STALE_LOCK_MS) return { ...view(run), busy: true };
  const finished = !run || run.status === "done" || run.status === "error";
  if (finished) {
    if (run && !force && now - run.started < intervalMs(env)) return { id: run.id, status: run.status, next_after: new Date(run.started + intervalMs(env)).toISOString() };
    const ins = await env.DB.prepare("INSERT INTO discovery_runs (started, updated, step, busy, status, data) VALUES (?,?,?,?,?,?)").bind(now, now, 0, 1, "running", JSON.stringify({ tokens: 0 })).run();
    const roles = { planner: "grok" }; // правило владельца от 14.12.2026: в эстафете открытий Grok пишет поисковые запросы, всегда ищет Gemini, DeepSeek проверяет (карусель здесь отключена)
    run = { id: ins.meta.last_row_id, started: now, updated: now, step: 0, busy: 1, status: "running", data: { tokens: 0, roles: { planner: roles.planner, searchers: ["gemini"], reviewer: "deepseek" } } };
  } else { run.busy = 1; await save(env, run); }
  const summary = siteSummary(radars);
  try {
    const seen = await seenHosts(env); const sample = seenSampleOf(seen);
    const roles = run.data.roles || { planner: "deepseek", searchers: ["gemini", "grok"], reviewer: "deepseek" };
    if (run.step === 0) {
      const who = pick(env, roles.planner); const ideas = await seenIdeas(env); const p = step1Prompt(summary, sample, who, ideas, modeFor(run.id)); run.data.mode = modeFor(run.id); const r = await callJSON(env, who, p.system, p.user, 1500);
      run.data.angles = (r.data.angles || []).filter((a) => a && a.query).slice(0, 12).map((a) => ({ type: String(a.type || "source"), query: String(a.query).slice(0, 200), why: String(a.why || "").slice(0, 160) }));
      if (!run.data.angles.length) throw new Error(who + " returned no angles");
      run.data.planner_used = r.who || who; run.data.planner_fallback = r.fallback_from ? { from: r.fallback_from, reason: r.fallback_reason || null } : null;
      run.data.tokens += r.tokens; run.step = 1;
    } else if (run.step === 1) {
      const scouts = [...new Set(roles.searchers.map((w) => pick(env, w, SEARCHERS)).filter(Boolean))];
      const ideas2 = await seenIdeas(env);
      const res = await Promise.allSettled(scouts.map((w) => { const p = step2Prompt(summary, run.data.angles, sample, w, ideas2); return callText(env, w, p.system, p.user, 2500); }));
      run.data.finds = []; run.data.find_errors = [];
      res.forEach((x, i) => { if (x.status === "fulfilled") { run.data.finds.push({ by: x.value.who || scouts[i], fallback_from: x.value.fallback_from || null, fallback_reason: x.value.fallback_reason || null, search_queries: x.value.search_queries || [], model: x.value.model, web_search: !!x.value.web_search, searches: x.value.searches ?? null, search_error: x.value.search_error || null, grounding_hits: x.value.grounding_hits || 0, text: x.value.text.slice(0, 12000) }); run.data.tokens += x.value.tokens || 0; } else run.data.find_errors.push(scouts[i] + ": " + String(x.reason?.message || x.reason).slice(0, 300)); });
      if (!run.data.finds.length) throw new Error(run.data.find_errors.join(" / "));
      run.step = 2;
    } else if (run.step === 2) {
      const parsed = (run.data.finds || []).map((f) => parseLines(f.text, f.by));
      const all = parsed.flatMap((x) => x.sources); const byUrl = new Map();
      for (const s of all) { if (!byUrl.has(s.url)) byUrl.set(s.url, s); }
      const fresh = [...byUrl.values()].filter((s) => !seen.has(hostOf(s.url)));
      const dupes = [...byUrl.values()].filter((s) => seen.has(hostOf(s.url))).map((s) => ({ name: s.name, url: s.url, verdict: "already_seen" }));
      const checks = await Promise.all(fresh.slice(0, MAX_ENDPOINTS).map(async (s) => ({ name: s.name, from: s.from, radar: s.radar, auth: s.auth, ...(await checkEndpoint(s.url)) })));
      run.data.checks = [...checks, ...dupes];
      run.data.parsed = { sources: all.length, blind: parsed.flatMap((x) => x.blind), agents: parsed.flatMap((x) => x.agents) };
      run.step = 3;
    } else if (run.step === 3) {
      const who = pick(env, roles.reviewer); const p = step4Prompt(summary, run.data.finds || [], run.data.checks, who);
      const r = await callJSON(env, who, p.system, p.user, 4000);
      const ok = new Set((run.data.checks || []).filter((c) => c.verdict === "data").map((c) => c.url));
      const bridges = (r.data.bridges || []).filter((x) => x && Number(x.score) > 5 && ok.has(x.data_url) && !/paid/i.test(x.auth || ""));
      const report = { bridges, blind_spots: (r.data.blind_spots || []).filter((x) => Number(x.score) > 5), agents: (r.data.agents || []).filter((x) => Number(x.score) > 5),
        rejected: r.data.rejected || [], summary: r.data.summary || "", model: r.model, by: r.who || who, fallback_from: r.fallback_from || null, fallback_reason: r.fallback_reason || null };
      run.data.report = report; run.data.tokens += r.tokens;
      run.data.stats = { candidates: (run.data.parsed?.sources || 0) + (run.data.parsed?.blind?.length || 0) + (run.data.parsed?.agents?.length || 0),
        grounding_hits: (run.data.finds || []).reduce((n, f) => n + (f.grounding_hits || 0), 0), endpoints_checked: (run.data.checks || []).filter((c) => c.verdict !== "already_seen").length,
        endpoints_verified: ok.size, approved: bridges.length + report.blind_spots.length + report.agents.length, tokens: run.data.tokens, roles: { planner: run.data.planner_used, scouts: (run.data.finds || []).map((f) => f.by), reviewer: r.who || who } };
      // в исключения — все оценённые хосты и идеи
      const stmts = [];
      for (const c of run.data.checks || []) { const h = hostOf(c.url); if (h) stmts.push(env.DB.prepare("INSERT OR IGNORE INTO discovery_seen (key, kind, ts, verdict) VALUES (?, 'host', ?, ?)").bind(h, now, c.verdict)); }
      for (const x of [...(run.data.parsed?.blind || []).map((b) => b.gap), ...(run.data.parsed?.agents || []).map((g) => g.role), ...report.blind_spots.map((b) => b.gap), ...report.agents.map((g) => g.role)]) if (x) stmts.push(env.DB.prepare("INSERT OR IGNORE INTO discovery_seen (key, kind, ts, verdict) VALUES (?, 'idea', ?, 'reported')").bind(String(x).slice(0, 200).toLowerCase(), now));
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

// Эстафета разведчиков: планировщик → поисковик → проверяющий (DeepSeek, Gemini, Grok по карусели, src/relay-models.js) → отчёт Клоду в чат.
// Задача владельца от 10.12.2026: DeepSeek придумывает ключевые слова для поиска учёных под слепые зоны агентов,
// Gemini ищет с живым поиском, DeepSeek разбирает её список. Решение, что выкладывать, принимают владелец и Клод: модуль ничего не публикует.
// Каждый вызов /api/v1/scout-relay/run делает ровно один шаг (каждый короче минуты), чтобы запрос не упирался в таймауты.
// Новый прогон — не чаще раза в 3 часа на весь сайт (расход ключей). Выключатель: SCOUT_RELAY = "0".
import { CRYSTAL_BRIDGES, BRIDGE_GROUPS } from "./crystal_bridges.js";
import { KNOWN_NAMES } from "./scout-known-names.js";
import { isPaused } from "./relay-control.js";
import { rolesFor, SEARCHERS, pick, callJSON, callText, NAMES } from "./relay-models.js"; // карусель ролей: после каждого прогона модели меняются местами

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
// Кириллица → латиница (11.12.2026: Grok написал «Гарольд Иннис», а список известных латиницей — повтор не поймали).
const TR = { а:"a",б:"b",в:"v",г:"g",д:"d",е:"e",ё:"e",ж:"zh",з:"z",и:"i",й:"y",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"h",ц:"ts",ч:"ch",ш:"sh",щ:"sch",ъ:"",ы:"y",ь:"",э:"e",ю:"yu",я:"ya" };
const translit = (s) => String(s || "").toLowerCase().split("").map((c) => (c in TR ? TR[c] : c)).join("");
const skel = (s) => translit(norm(s)).replace(/[^a-z]/g, "").replace(/w/g, "v").replace(/ph/g, "f").replace(/[ck]/g, "k").replace(/(.)\1+/g, "$1").replace(/[aeiouy]/g, ""); // без гласных и двойных букв; w=v (Lewin/Левин)
let KNOWN_SKEL = null;
export function isKnown(name, years) {
  const surname = norm(String(name || "").trim().split(/\s+/).pop());
  const born = (String(years || "").match(/\d{4}/) || [])[0];
  if (!surname || !born) return false;
  if (knownSet().has(surname + "|" + born)) return true;
  if (!KNOWN_SKEL) { KNOWN_SKEL = new Set(); for (const k of knownSet()) { const [n, y] = k.split("|"); KNOWN_SKEL.add(skel(n) + "|" + y); } }
  const sk = skel(surname);
  return sk.length >= 2 && KNOWN_SKEL.has(sk + "|" + born); // год рождения тоже должен совпасть
}

// ---------- шаги ----------
// Семьи мер, которые у нас уже есть (13.12.2026): новое имя из такой семьи — близнец, его отклоняем.
export const TWIN_FAMILIES = [
  "set overlap / similarity coefficients (Jaccard, Tanimoto, Dice, Sorensen, Czekanowski, Sokal-Michener, Sneath, Simpson, Bray-Curtis, Kulczynski)",
  "distances between distributions (Kullback-Leibler, Bhattacharyya, Hellinger, Jensen-Shannon, Shannon entropy)",
  "agreement between raters (Cohen, Fleiss, Scott pi, McNemar, Spearman-Brown, Kemeny)",
  "paired comparison and choice models (Bradley-Terry, Luce, Thurstone)",
  "unintended consequences and self-fulfilling claims (Merton), measure-becomes-target (Campbell), epidemic of ideas (Goffman)",
];
export function ourMeasures(zones) {
  const ids = new Set(zones.map((z) => z.zone));
  return CRYSTAL_BRIDGES.filter((b) => ids.has(b.zone) && BRIDGE_GROUPS.working.includes(b.status)).map((b) => b.en).slice(0, 40);
}
// Режим (правило владельца от 13.12.2026): каждый третий прогон «focused» (подсказка про виды мер), остальные «free»; три запроса планировщик придумывает сам всегда.
export function modeFor(runId) { return Number(runId) % 3 === 0 ? "focused" : "free"; }
export function step1Prompt(zones, who = "deepseek", mode = "free", era = false) {
  const system = "You are " + NAMES[who] + ", scout planner for Orb Studio, a site that builds tools closing AI agents' blind spots, each named after a deceased scientist whose own published rule or measure can be computed on our data. Your job now: write web-search queries (keywords) that another model with live Google search will run. Answer with JSON only.";
  const user = JSON.stringify({
    task: "For each zone write 4 search queries (English; add one Russian or German query where it helps). Search from the number, not from the person: which named law / index / coefficient / test / effect / paradox / scale fits our data, and who (died " + (era ? "1801-1900, the nineteenth century" : "1900-2026") + ") published it. Avoid famous names, military and medical topics, forecasts and trading signals.",
    our_data: OUR_DATA,
    already_have_families_do_not_repeat: TWIN_FAMILIES,
    already_working_bridges_in_these_zones: ourMeasures(zones),
    hint: mode === "focused" ? "Our library already holds the families above, so a new name from the same family is a twin and will be rejected. Aim at a different KIND of measure: e.g. timing and lags between outlets, burstiness and decay of attention, concentration (Gini, Herfindahl style), readability and wording of headlines, ranking and voting rules, queueing and delay, sampling and survey error, record linkage, citation and diffusion laws. Name the measure in the query, not only the field." : "Our library already holds the families above, so a new name from the same family is a twin and will be rejected. Beyond that, choose your own directions freely.",
    wild_cards: "Exactly 3 of the queries must be your own wild cards: any zone, any field (sociology, linguistics, engineering, ecology, law, music, anything), outside the lists above; say in why what made you think of it.",
    zones: zones.map((z) => ({ zone: z.zone, blind_spot: ZONE_TEXT[z.zone], working_bridges: z.working })),
    answer_format: { queries: [{ zone: "zone id", query: "search query", why: "what measure we hope to find, <= 15 words" }] },
  });
  return { system, user };
}

export function step2Prompt(queries, who = "gemini", era = false) {
  const system = "You are " + NAMES[who] + ", scout for Orb Studio. " + "Use " + (who === "gemini" ? "Google search" : "your web search tool") + " actively (about 8-12 searches, no more): Wikipedia in several languages, scholar pages, obituaries. " + "Answer in Russian, but write every name in its original Latin spelling (e.g. Harold Innis, not Гарольд Иннис) so duplicates can be found. Invent nothing: if you are not sure of a death date or a work title, leave the name out.";
  const user = [
    "Задача: по этим поисковым запросам (их составила другая модель команды) найди учёных, умерших в " + (era ? "1801–1900 годах (XIX век, «Машина времени»)" : "1900–2026 годах") + ", у которых есть названная мера или правило, считающееся на наших данных.",
    "Наши данные: " + OUR_DATA + ".",
    "Запросы:\n" + queries.map((q, i) => (i + 1) + ". [" + q.zone + "] " + q.query + (q.why ? " — " + q.why : "")).join("\n"),
    "Не предлагать имена из этого списка (фамилия и год рождения; тёзку с другим годом можно):\n" + KNOWN_NAMES,
    "Свободное окно: кроме этих запросов, можешь по собственной идее и своим поискам предложить ещё 2–3 имени из любой области (формат строки тот же, зону укажи по смыслу). Правила отбора ниже действуют и для них.",
    "Не предлагать близнецов — меры из семей, которые у нас уже есть: " + TWIN_FAMILIES.join("; ") + ".",
    "Не предлагать: военные и медицинские темы и работы, выросшие из военных задач; прогнозы и торговые сигналы; слова «первый» и «уникальный»; правило из поздней критики, а не из собственной работы; живых людей.",
    era ? "XIX век — строже (урок прогона 26): правило должно прямо следовать из его работы и считаться на наших данных без метафор («сопротивление канала», «инерция» не годятся). Не предлагать общую математику и физику, где мы лишь подставили свои слова (разность соседних значений, три сигмы, закон Ома, Кирхгоф, Джоуль). Нужны менее знаменитые учёные, чьё названное правило прямо про данные: повторы, пропуски, погрешность, выборка, рейтинг, учёт, насыщение." : "Не предлагать общих законов физики и математики со сменой слов.",
    "Сделай по каждому запросу отдельный поиск. Цель — 8–15 новых имён; если честно нашлось меньше, верни сколько есть.\nВерни до 15 строк строго в формате, без вступления:\nИмя Фамилия | годы жизни | зона | правило для агента ≤ 20 слов | подлинное название работы, год | число: что мерить из наших данных и как часто | ссылка на источник даты смерти",
    "После списка одна строка: в каких датах ты не уверена.",
  ].join("\n\n");
  return { system, user };
}

export function step3Prompt(gem, who = "deepseek", finder = "Gemini", era = false) {
  const system = "You are " + NAMES[who] + ", the reviewer in the Orb Studio scout relay. " + finder + " returned candidates. Check each one critically against the rules; you cannot search, so judge by consistency, the sources given and your knowledge, and say honestly when you are unsure. Write all text fields in Russian. Answer with JSON only.";
  const user = JSON.stringify({
    rules: [
      era ? "deceased 1801-1900 (nineteenth century), death date with a source; the work must be traceable to a primary publication, no apocryphal attributions" : "deceased 1900-2026, death date with a source",
      "the rule comes from the scientist's own named work (title + year), not from later critics",
      "no military or medical topics, no forecasts or trading signals, no 'first'/'unique'",
      "the rule must be computable on our data, with a concrete number (what, from which data, how often)",
      "names already in Orb Studio are excluded (the relay marks known=true for them)",
    ],
    our_data: OUR_DATA,
    gemini_answer: gem.text,
    gemini_sources: gem.sources,
    answer_format: {
      candidates: [{ name: "", years: "", zone: "", rule: "", work: "title, year", number: "", source: "url or empty", ...(era ? { century_bridge: "which of our cards or sensors this old rule connects to, and the rule for an agent today" } : {}), verdict: "take | check | drop", reason: "<= 25 words, Russian" }],
      gemini_errors: ["concrete mistakes or doubtful claims in the finder's answer, Russian"],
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
    zones: d.zones, era: d.era, roles: d.roles, keywords: d.keywords, gemini: d.gemini, review: d.review, errors: d.errors || [] };
}

export async function relayStatus(env) {
  if (!env.DB) return { status: "off", reason: "no D1" };
  await ensure(env);
  return { ...view(await latest(env)), paused: await isPaused(env, "scout") };
}

export async function relayRun(env, now = Date.now(), force = false) {
  if (env.SCOUT_RELAY === "0") return { status: "off" };
  if (env.DB && await isPaused(env, "scout")) return { status: "paused" };
  if (!env.DB || !(env.DEEPSEEK_API_KEY || env.GEMINI_API_KEY || env.XAI_API_KEY)) return { status: "off", reason: "needs DB and at least one model key" };
  await ensure(env);
  let run = await latest(env);
  if (run && run.busy && now - run.updated < STALE_LOCK_MS) return { ...view(run), busy: true, hint: "a step is running, try again in a minute" };
  const finished = !run || run.status === "done" || run.status === "error";
  if (finished) {
    if (run && !force && now - run.started < RELAY_COOLDOWN_MS) return { ...view(run), cooldown_until: new Date(run.started + RELAY_COOLDOWN_MS).toISOString() };
    const zones = weakZones(4);
    const ins = await env.DB.prepare("INSERT INTO scout_relay (started, updated, step, busy, status, data) VALUES (?,?,?,?,?,?)").bind(now, now, 0, 1, "running", JSON.stringify({ zones, ...(env.SCOUT_ERA === "1801-1900" ? { era: "1801-1900" } : {}) })).run();
    run = { id: ins.meta.last_row_id, started: now, updated: now, step: 0, busy: 1, status: "running", data: { zones, ...(env.SCOUT_ERA === "1801-1900" ? { era: "1801-1900" } : {}), roles: rolesFor(ins.meta.last_row_id) } };
  } else {
    run.busy = 1; await save(env, run);
  }
  try {
    const roles = run.data.roles || { planner: "deepseek", searcher: "gemini", reviewer: "deepseek" };
    if (run.step === 0) {
      const who = pick(env, roles.planner); const p = step1Prompt(run.data.zones, who, modeFor(run.id), !!run.data.era); run.data.mode = modeFor(run.id);
      const r = await callJSON(env, who, p.system, p.user, 1500);
      const qs = (r.data.queries || []).filter((q) => q && q.query).slice(0, 14).map((q) => ({ zone: String(q.zone || ""), query: String(q.query).slice(0, 200), why: String(q.why || "").slice(0, 160) }));
      if (!qs.length) throw new Error(who + " returned no queries");
      run.data.keywords = { by: r.who || who, fallback_from: r.fallback_from || null, fallback_reason: r.fallback_reason || null, model: r.model, queries: qs };
      run.step = 1;
    } else if (run.step === 1) {
      const who = pick(env, roles.searcher, SEARCHERS); const p = step2Prompt(run.data.keywords.queries, who, !!run.data.era);
      const g = await callText(env, who, p.system, p.user, 3000);
      run.data.gemini = { by: g.who || who, fallback_from: g.fallback_from || null, fallback_reason: g.fallback_reason || null, model: g.model, text: g.text.slice(0, 12000), sources: g.sources || [], search_queries: g.search_queries || [], web_search: !!g.web_search, searches: g.searches ?? null, search_error: g.search_error || null };
      run.step = 2;
    } else if (run.step === 2) {
      const who = pick(env, roles.reviewer); const p = step3Prompt(run.data.gemini, who, NAMES[run.data.gemini.by || "gemini"], !!run.data.era);
      const r = await callJSON(env, who, p.system, p.user, 4000);
      const cands = (r.data.candidates || []).map((c) => ({ ...c, known: isKnown(c.name, c.years) }));
      run.data.review = { by: r.who || who, fallback_from: r.fallback_from || null, fallback_reason: r.fallback_reason || null, model: r.model, candidates: cands, gemini_errors: r.data.gemini_errors || [], summary: r.data.summary || "" };
      run.step = 3; run.status = "done";
    }
  } catch (e) {
    run.data.errors = [...(run.data.errors || []), { step: run.step + 1, error: String(e?.message || e).slice(0, 300) }];
    if (run.data.errors.length >= 3) run.status = "error";
  }
  run.busy = 0; await save(env, run);
  return view(run);
}

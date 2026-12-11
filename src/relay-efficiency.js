// Журнал эффективности эстафет (просьба владельца 11.12.2026: «наша задача — эффективность»).
// Считается из истории прогонов (D1 scout_relay, discovery_runs) и из записей Клода о том, что реально встроено (D1 relay_integrated).
// Главная мера — сколько находок модели в роли поисковика дошло до сайта; дальше — сколько прошло проверку и фильтр, во что обошлось.
import { NAMES } from "./relay-models.js";

const MODELS = ["deepseek", "gemini", "grok"];
const blank = () => ({ runs_as: { planner: 0, searcher: 0, reviewer: 0 }, proposed: 0, verified: 0, approved: 0, integrated: 0, web_search_ok: 0, web_search_failed: 0, tokens_searcher: 0 });

// Учёные: поисковик предлагает имена, проверяющий ставит take/check/drop.
export function scoutScores(run) {
  const d = run.data || {}; const roles = d.roles || { planner: "deepseek", searcher: "gemini", reviewer: "deepseek" };
  const cands = d.review?.candidates || [];
  const by = d.gemini?.by || roles.searcher;
  return { relay: "scout", run_id: run.id, roles: { planner: d.keywords?.by || roles.planner, searchers: [by], reviewer: d.review?.by || roles.reviewer },
    per: { [by]: { proposed: cands.length, verified: cands.filter((c) => !c.known).length, approved: cands.filter((c) => c.verdict === "take" && !c.known).length,
      web_search: d.gemini ? (d.gemini.web_search === false ? false : true) : null } } };
}

// Открытия: каждый поисковик даёт строки SOURCE/BLIND/AGENT; воркер проверяет адреса; проверяющий одобряет.
export function discoveryScores(run) {
  const d = run.data || {}; const roles = d.roles || { planner: "deepseek", searchers: ["gemini", "grok"], reviewer: "deepseek" };
  const finds = d.finds || [d.gemini && { by: "gemini", web_search: true, text: d.gemini.text }, d.grok && { by: "grok", web_search: false, text: d.grok.text }].filter(Boolean);
  const urlBy = new Map(); for (const c of d.checks || []) if (c.from && c.url) urlBy.set(c.url, c.from);
  const per = {};
  for (const f of finds) {
    const mine = (d.checks || []).filter((c) => c.from === f.by);
    const approved = (d.report?.bridges || []).filter((b) => urlBy.get(b.data_url) === f.by).length;
    const lines = String(f.text || "").split("\n").filter((l) => /^\s*[-*\d.)\s]*\**(SOURCE|BLIND|AGENT)\b/i.test(l)).length;
    per[f.by] = { proposed: lines, verified: mine.filter((c) => c.verdict === "data").length, approved, web_search: f.web_search !== false, tokens: 0 };
  }
  return { relay: "discovery", run_id: run.id, roles: { planner: d.planner_used || roles.planner, searchers: finds.map((f) => f.by), reviewer: d.report?.by || roles.reviewer }, per };
}

// integrated: [{ relay, run_id, model, count }]
export function aggregate(scoreList, integrated = []) {
  const out = {}; for (const m of MODELS) out[m] = { all: blank(), scout: blank(), discovery: blank() };
  for (const s of scoreList) {
    for (const [role, who] of [["planner", s.roles.planner], ["reviewer", s.roles.reviewer]]) if (out[who]) { out[who].all.runs_as[role]++; out[who][s.relay].runs_as[role]++; }
    for (const who of s.roles.searchers) if (out[who]) { out[who].all.runs_as.searcher++; out[who][s.relay].runs_as.searcher++; }
    for (const [who, p] of Object.entries(s.per)) {
      if (!out[who]) continue;
      for (const b of [out[who].all, out[who][s.relay]]) {
        b.proposed += p.proposed || 0; b.verified += p.verified || 0; b.approved += p.approved || 0;
        if (p.web_search === true) b.web_search_ok++; else if (p.web_search === false) b.web_search_failed++;
      }
    }
  }
  for (const r of integrated) if (out[r.model]) { out[r.model].all.integrated += r.count; if (out[r.model][r.relay]) out[r.model][r.relay].integrated += r.count; }
  const rank = MODELS.map((m) => {
    const a = out[m].all, n = a.runs_as.searcher;
    return { model: m, name: NAMES[m], searcher_runs: n, integrated: a.integrated, approved: a.approved,
      integrated_per_search_run: n ? Math.round((100 * a.integrated) / n) / 100 : null,
      approved_share_pct: a.proposed ? Math.round((1000 * a.approved) / a.proposed) / 10 : null };
  }).sort((x, y) => (y.integrated_per_search_run ?? -1) - (x.integrated_per_search_run ?? -1) || y.integrated - x.integrated);
  return { models: out, ranking: rank };
}

export async function efficiencyReport(env) {
  if (!env.DB) return { status: "off" };
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS relay_integrated (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER NOT NULL, relay TEXT NOT NULL, run_id INTEGER NOT NULL, model TEXT NOT NULL, count INTEGER NOT NULL, note TEXT)").run();
  const q = async (t) => { try { return ((await env.DB.prepare("SELECT id, data FROM " + t + " WHERE status='done' ORDER BY id").all()).results || []).map((r) => ({ id: r.id, data: JSON.parse(r.data || "{}") })); } catch { return []; } };
  const scores = [...(await q("scout_relay")).map(scoutScores), ...(await q("discovery_runs")).map(discoveryScores)];
  const integ = ((await env.DB.prepare("SELECT relay, run_id, model, count, note FROM relay_integrated ORDER BY id").all()).results || []);
  return { as_of: new Date().toISOString(), runs: { scout: scores.filter((s) => s.relay === "scout").length, discovery: scores.filter((s) => s.relay === "discovery").length },
    note: "integrated = what Claude actually put on orbstudio.org, credited to the model that found it as searcher; approved = passed the reviewer's filter; verified = endpoint returned data (discovery) or not a duplicate (scout).",
    ...aggregate(scores, integ), integrated_log: integ, per_run: scores };
}

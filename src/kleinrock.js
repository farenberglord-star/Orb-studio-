// Датчик «Клейнрок» — в честь Леонарда Клейнрока (1934–): теория очередей в сетях связи (диссертация MIT, 1962):
// когда линия подходит к полной загрузке, задержка растёт как 1/(1−ρ). Здесь линия — наш сбор лент: бюджет 30 сетевых
// запросов на одно обновление радаров. Журнал feed_log (с 25.11.2026). Говорит о нашей кухне, а не о новостях.
export const KLEINROCK = {
  name: "Leonard Kleinrock", years: "1934–", living: true,
  idea: "Queueing in communication nets (1962): as a line nears full load, the delay grows like 1/(1 - load).",
  wiki: { en: "https://en.wikipedia.org/wiki/Leonard_Kleinrock" },
  note: "Named in his honour. Orb Studio is not connected with Leonard Kleinrock or UCLA.",
};
export const KR_BUDGET = 30, KR_NEAR = 0.8, KR_SKIP = 0.05;
const r3 = (x) => (x == null || !isFinite(x) ? null : Math.round(x * 1000) / 1000);
const q = (a, p) => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * (s.length - 1)))]; };
// per: [{ url, ok, timeout, http, empty, error, skipped }] за 3 дня — худшие ленты по доле неудач
export function worstFeeds(per, k = 8) {
  return (per || []).map((r) => { const bad = (r.timeout || 0) + (r.http || 0) + (r.empty || 0) + (r.error || 0), tries = bad + (r.ok || 0);
    return { feed: String(r.url || "").replace(/^https?:\/\//, "").slice(0, 120), tries, failed_share: tries ? r3(bad / tries) : null, timeout: r.timeout || 0, http: r.http || 0, empty: r.empty || 0, skipped_by_budget: r.skipped || 0 }; })
    .filter((x) => x.tries >= 5).sort((a, b) => b.failed_share - a.failed_share || b.tries - a.tries).slice(0, k);
}
export function kleinrockReport(rows, now = Date.now(), hours = 24, per = []) {
  const use = (rows || []).filter((r) => r && r.ts >= now - hours * 3600e3 && (r.runs || 0) > 0);
  const base = { sensor: "kleinrock", honour: KLEINROCK, generated_at: new Date(now).toISOString(), hours };
  if (use.length < 6) return { ...base, verdict: "collecting", slots: use.length };
  const slots = use.map((r) => { const rho = Math.min(0.99, (r.fetched || 0) / (r.runs * KR_BUDGET));
    return { rho, fail: (r.fetched || 0) ? ((r.timeout || 0) + (r.http || 0) + (r.empty || 0)) / r.fetched : 0, skip: (r.asked || 0) ? (r.skipped || 0) / r.asked : 0 }; });
  const rhos = slots.map((s) => s.rho), mean = rhos.reduce((a, b) => a + b, 0) / rhos.length, p90 = q(rhos, 0.9);
  const sum = (k) => use.reduce((a, r) => a + (r[k] || 0), 0), skipShare = sum("asked") ? sum("skipped") / sum("asked") : 0;
  const sorted = [...slots].sort((a, b) => a.rho - b.rho), t = Math.max(1, Math.floor(sorted.length / 3));
  const avg = (a, k) => a.reduce((x, s) => x + s[k], 0) / a.length, low = sorted.slice(0, t), high = sorted.slice(-t);
  const near = p90 >= KR_NEAR || skipShare >= KR_SKIP;
  return { ...base, question: "Is our own feed fetching near full load, so headlines may come late or be missing?",
    verdict: near ? "near_full_load" : "load_comfortable", slots: use.length, budget_calls_per_run: KR_BUDGET,
    load_mean: r3(mean), load_p90: r3(p90), waiting_factor_at_p90: r3(1 / (1 - p90)), waiting_factor_at_mean: r3(1 / (1 - mean)),
    skipped_share_of_requests: r3(skipShare), failed_share_of_network: r3(sum("fetched") ? (sum("timeout") + sum("http") + sum("empty")) / sum("fetched") : null),
    by_load: { low_third: { load: r3(avg(low, "rho")), failed: r3(avg(low, "fail")), skipped: r3(avg(low, "skip")) }, high_third: { load: r3(avg(high, "rho")), failed: r3(avg(high, "fail")), skipped: r3(avg(high, "skip")) } },
    worst_feeds_3d: worstFeeds(per),
    rule: `load = network calls per radar refresh / budget ${KR_BUDGET}, per 30-min slot of the feed journal. waiting_factor = 1/(1 - load) (Kleinrock, M/M/1). near_full_load when the 90th percentile of load is ${KR_NEAR}+ or ${KR_SKIP * 100}%+ of feed requests were skipped by the budget.`,
    how_to_use: "When near_full_load, say that our headlines may be late or missing before calling a radar quiet; compare by_load: if the high third fails or skips much more, the delay is ours, not the news.",
    limits: "Measures our own fetching, not the publishers or the news. A feed that timed out may be up again a minute later.",
    disclaimer: "Indicator, not advice." };
}

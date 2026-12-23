// Паспорт доверия сайта — одна короткая сводка для агентов, которые проверяют, можно ли сейчас доверять данным Orb Studio.
// Ничего нового не измеряет: берёт готовые выводы датчиков Кодд (источники), Бэрд (паспорт чисел), Клейнрок (загрузка сбора лент),
// Либерг (слепые зоны радаров), Гамильтон (что отложено) и Шён (как часто пересматривается первая оценка паспорта новости).
// Общий статус — худший из проверок (как в паспорте крипторынка). Непрочитанная проверка — yellow с unread: true, никогда не green
// («нет данных — не ноль», правило Кодда). Слепые зоны и отложенное — только green / yellow: это про полноту, а не про сбой.
export const TRUST_ORDER = ["green", "yellow", "red"];
export const TRUST_RED_SOURCES = 0.25; // не отвечает больше четверти источников — red (рабочее допущение, пересмотр ~23.01.2027)
const worse = (a, b) => (TRUST_ORDER.indexOf(a) >= TRUST_ORDER.indexOf(b) ? a : b);
const unread = (why) => ({ level: "yellow", unread: true, why });

export function trustSources(codd) {
  const s = codd && codd.summary; if (!s || !(s.sources > 0)) return unread("codd not read");
  const bad = (s.error || 0) + (s.timeout || 0) + (s.stale || 0);
  return { level: bad > s.sources * TRUST_RED_SOURCES ? "red" : bad || s.format_changed ? "yellow" : "green", sources: s.sources, not_answering: bad, format_changed: s.format_changed || 0 };
}
export function trustNumbers(baird) {
  if (!baird || !baird.verdict || baird.verdict === "no_data") return unread("baird not read");
  return { level: baird.verdict === "broken_chain" ? "red" : baird.verdict === "partly_traced" ? "yellow" : "green", traced: baird.traced, total: baird.total, failures: baird.failures || 0 };
}
export function trustFetch(kr) {
  if (!kr || !kr.verdict || kr.verdict === "collecting") return unread("kleinrock not read");
  return { level: kr.verdict === "near_full_load" ? "yellow" : "green", skipped_share: kr.skipped_share_of_requests ?? null, failed_share: kr.failed_share_of_network ?? null };
}
export function trustBlind(ly) {
  if (!ly || !ly.verdict || ly.verdict === "no_data") return unread("lyberg not read");
  const n = ly.nonresponse || {};
  return { level: ly.verdict === "covered" ? "green" : "yellow", feeds: n.feeds ?? null, silent: n.silent ?? null, regions_not_seen: ((ly.coverage && ly.coverage.regions_not_seen) || []).length };
}
export function trustPaused(h) {
  if (!h || !h.status) return unread("hamilton not read");
  const off = (h.components || []).filter((c) => c.state && c.state !== "full").map((c) => c.id || c.component).filter(Boolean);
  return { level: h.status === "full" ? "green" : "yellow", not_full: off.slice(0, 6) };
}

export function trustPassport(inp = {}, now = Date.now()) {
  const checks = { sources: trustSources(inp.codd), numbers: trustNumbers(inp.baird), fetch_load: trustFetch(inp.kleinrock), blind_spots: trustBlind(inp.lyberg), paused: trustPaused(inp.hamilton) };
  let status = "green", worst = null;
  for (const [k, c] of Object.entries(checks)) { if (TRUST_ORDER.indexOf(c.level) > TRUST_ORDER.indexOf(status)) worst = k; status = worse(status, c.level); }
  const s = inp.schon, first_look = s && s.revised_share != null ? { revised_share: s.revised_share, aged_share: s.aged_share, verdict: s.verdict } : null;
  const say = [];
  if (checks.sources.unread) say.push("Source health not read now."); else if (checks.sources.not_answering) say.push(`${checks.sources.not_answering} of ${checks.sources.sources} sources not answering: never turn their silence into 'nothing found'.`);
  if (checks.sources.format_changed) say.push(`${checks.sources.format_changed} source(s) changed format in the last 7 days.`);
  if (checks.numbers.level === "red") say.push("At least one number fails its trace or cross-check: name it before quoting."); else if (checks.numbers.unread) say.push("Number passports not read now.");
  if (checks.fetch_load.level === "yellow" && !checks.fetch_load.unread) say.push("Our feed fetching runs near full load: headlines may be late.");
  if (checks.blind_spots.level === "yellow" && !checks.blind_spots.unread) say.push("Radars have gaps (silent feeds or unseen regions): see /api/v1/lyberg.");
  if (status === "green") say.push("Sources answer, numbers trace to their sources, fetching has room.");
  return { sensor: "trust_passport", schema: "orb.trust.v1", generated_at: new Date(now).toISOString(), valid_minutes: 30,
    status, worst, checks, first_look, say: say.join(" "),
    rule: "status = worst check. red: more than a quarter of sources not answering, or a number fails its trace or cross-check. yellow: any other problem, or a check that could not be read (unread). blind_spots and paused are never red: they are about completeness. first_look is information only and never changes status.",
    details: { sources: "/api/v1/codd", numbers: "/api/v1/baird", fetch_load: "/api/v1/kleinrock", blind_spots: "/api/v1/lyberg", paused: "/api/v1/hamilton", first_look: "/api/v1/schon" },
    disclaimer: "Says whether Orb Studio's own data pipeline can be trusted right now, not whether any news is true." };
}

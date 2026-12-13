// Датчик «Хампель» — в честь Франка Хампеля (1941–2018): точка срыва (breakdown point, 1968/1971) — какую долю
// испорченных данных выдерживает оценка, прежде чем её можно увести куда угодно. Вместе с премией Гёделя 2026
// (Диаконикoлас, Камат, Кейн, Ли, Мойтра, Стюарт: обучение при доле враждебно испорченных данных) и датчиком «Дворк»
// (убираем одно издание): здесь убираем сразу ДОЛЮ изданий (10 % от тех, что в топ-12, не меньше двух) — тех,
// которые сильнее всего тянут индекс в одну сторону, — и смотрим, куда уходит индекс. Это «что если они действуют сообща».
// Не говорит, что кто-то действует сообща; показывает, насколько индекс уязвим к такой группе.
import { levelCore } from "./dwork.js";
export const HAMPEL = {
  name: "Frank Hampel", years: "1941–2018",
  idea: "Breakdown point (1968, 1971): the share of corrupted data an estimate can take before it can be pushed anywhere.",
  wiki: { de: "https://de.wikipedia.org/wiki/Frank_Hampel" },
  with: "Gödel Prize 2026: Diakonikolas, Kamath, Kane, Li, Moitra, Stewart — efficient learning when a fraction of the data is adversarially corrupted.",
  note: "Named in his honour. Orb Studio is not connected with the people named here or their institutions.",
};
export const HP_SHARE = 0.10, HP_MIN = 2, HP_FRAGILE = 15; // пунктов 0–100: группа может увести индекс на 15+ — индекс хрупкий
const key = (s) => String(s || "").toLowerCase().replace(/^(www\.|the\s+)/, "").replace(/\.(com|de|ru|org|net|co\.uk)$/, "").replace(/[^a-zа-яё0-9]+/gi, "").slice(0, 24);
// Убираем группу изданий, жадно: по одному добавляем то издание, чьё удаление сильнее всего толкает индекс в нужную сторону
export function groupShift(scored, factors, pick = (a) => a.slice(0, 12), mix = (l) => Math.max(0, Math.min(100, l)), share = HP_SHARE) {
  const lvl = (arr) => mix(levelCore(pick(arr), factors));
  const base = lvl(scored), all = [...new Set(scored.map((i) => key(i.source)).filter(Boolean))];
  const inTop = [...new Set(pick(scored).map((i) => key(i.source)).filter(Boolean))];
  const k = Math.min(inTop.length - 1, Math.max(HP_MIN, Math.ceil(share * inTop.length)));
  if (k < 1 || !scored.length) return { base, outlets_in_top: inTop.length, outlets_total: all.length, k: 0, down: null, up: null };
  const side = (dir) => {
    const out = new Set(); let cur = base;
    for (let step = 0; step < k; step++) {
      let best = null;
      for (const s of all) { if (out.has(s)) continue; const rest = scored.filter((i) => !out.has(key(i.source)) && key(i.source) !== s); if (!rest.length) continue;
        const v = lvl(rest); if (!best || (dir < 0 ? v < best.v : v > best.v)) best = { s, v }; }
      if (!best || (dir < 0 ? best.v >= cur : best.v <= cur)) break;
      out.add(best.s); cur = best.v;
    }
    return { level: cur, shift: cur - base, outlets: [...out] };
  };
  const down = side(-1), up = side(+1);
  return { base, outlets_in_top: inTop.length, outlets_total: all.length, k, down, up, range: [down.level, up.level], width: up.level - down.level };
}
// Пиз, Шостак, Лэмпорт (1980): согласие возможно, только если сбойных меньше трети — n ≥ 3f + 1
export const byzantine = (n) => Math.max(0, Math.floor(((n || 0) - 1) / 3));
export function hampelReport(radars, now = Date.now()) {
  const rows = (radars || []).filter((r) => r && r.hampel && r.hampel.k).map((r) => { const h = r.hampel;
    return { radar: r.id, level: r.lvl, group_size: h.k, outlets_in_top12: h.outlets_in_top, byzantine_tolerates: byzantine(h.outlets_in_top), range_if_group_removed: h.range, width: h.width,
      fragile: Math.max(Math.abs(h.down.shift), Math.abs(h.up.shift)) >= HP_FRAGILE, pull_down_group: h.down.outlets, pull_up_group: h.up.outlets }; });
  const base = { sensor: "hampel", honour: HAMPEL, generated_at: new Date(now).toISOString() };
  if (!rows.length) return { ...base, verdict: "collecting", note: "Group-removal data appears after the next radar rebuild (every 5 minutes)." };
  const fr = rows.filter((x) => x.fragile);
  return { ...base, question: "How far could a small group of outlets acting together move a radar index?",
    verdict: fr.length ? "some_radars_fragile" : "all_radars_hold", fragile_radars: fr.map((x) => x.radar), radars: rows.sort((a, b) => b.width - a.width),
    rule: `For each radar, about ${Math.round(HP_SHARE * 100)} % of the outlets in its top-12 (at least ${HP_MIN}) are removed together — the group that pulls the 0–100 index hardest down, then the one that pulls it hardest up (chosen one by one, greedy) — and the index is recomputed with the same formula. If either group moves it by ${HP_FRAGILE}+ points the index is fragile.`,
    byzantine_rule: "Agreement survives only if fewer than a third of the voices are faulty (Pease, Shostak, Lamport 1980: n >= 3f + 1). byzantine_tolerates = how many outlets in a radar's top-12 could be wrong or coordinated before its picture can no longer be trusted; 0 means one bad outlet is already too many.",
    how_to_use: "Quote a fragile radar's level as a range, not a point: 'between X and Y depending on a few outlets'. A wide range is a reason to look at those outlets' headlines, not proof they coordinate.",
    limits: "Greedy choice of the group (not an exhaustive search), current 72-hour headline pool, outlets matched by a normalised source name. Shows vulnerability, never intent.",
    disclaimer: "Indicator, not advice." };
}

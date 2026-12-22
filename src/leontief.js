// Датчик «Леонтьев» — в честь Василия Леонтьева (1906–1999): таблица «затраты—выпуск» (input–output): что одна отрасль отдаёт другой.
// Мостик «Перенос между радарами» (Леонтьев + Грейнджер): когда двигается один радар, идёт ли за ним другой с задержкой?
// Считаем на часовых изменениях восьми радаров: для каждой упорядоченной пары проверка Грейнджера (2 часа памяти).
import { hourlyDiffs, grangerTest, GRANGER_MIN_N } from "./granger.js";
export const LEONTIEF = {
  name: "Wassily Leontief", years: "1906–1999",
  idea: "Input–output tables (1936): a table of what each branch of an economy hands to every other, so a change in one can be followed through the rest.",
  wiki: { en: "https://en.wikipedia.org/wiki/Wassily_Leontief", ru: "https://en.wikipedia.org/wiki/Wassily_Leontief" },
  note: "Named in his honour (bridge with Clive Granger). Orb Studio is not connected with Wassily Leontief, his family or his universities.",
};
export const LEONTIEF_P = 0.001; // 56 пар: при 0,01 случайно прошло бы около полутора
export const LEONTIEF_RADARS = [["geo", "g"], ["crypto", "k"], ["budget", "b"], ["politics", "p"], ["economy", "e"], ["energy", "n"], ["justice", "j"], ["web", "w"]];
const r3 = (x) => (x == null || !Number.isFinite(x) ? null : Math.round(x * 1000) / 1000);
export function leontiefReport(rows, now = Date.now(), since = null) {
  const d = LEONTIEF_RADARS.map(([id, col]) => ({ id, m: hourlyDiffs(rows, col) }));
  // радар без движения (все приращения нулевые) в проверку не идёт: ему нечего передавать
  const moving = d.filter((s) => { let nz = 0; for (const v of s.m.values()) if (v !== 0) nz++; return nz >= 20; });
  const links = []; let tested = 0, collecting = false;
  for (const a of moving) for (const b of moving) {
    if (a.id === b.id) continue;
    const hs = [...a.m.keys()].filter((h) => b.m.has(h)).sort((x, y) => x - y);
    if (hs.length < GRANGER_MIN_N) { collecting = true; continue; }
    // часы должны идти подряд, иначе «прошлое» в проверке не прошлое: берём самый длинный подряд идущий кусок
    let best = [], cur = []; for (const h of hs) { if (cur.length && h !== cur[cur.length - 1] + 1) { if (cur.length > best.length) best = cur; cur = []; } cur.push(h); } if (cur.length > best.length) best = cur;
    const t = grangerTest(best.map((h) => a.m.get(h)), best.map((h) => b.m.get(h))); if (!t) continue;
    tested++; if (t.p < LEONTIEF_P) links.push({ from: a.id, to: b.id, F: t.F, p: r3(t.p), hours: t.n });
  }
  links.sort((x, y) => y.F - x.F);
  const count = (key) => { const m = {}; for (const l of links) m[l[key]] = (m[l[key]] || 0) + 1; return Object.entries(m).sort((x, y) => y[1] - x[1]).map(([id, n]) => ({ id, links: n })); };
  const pairsBoth = links.filter((l) => links.some((o) => o.from === l.to && o.to === l.from) && l.from < l.to).map((l) => [l.from, l.to]);
  return {
    sensor: "leontief", verdict: !tested ? "collecting" : links.length ? "spill_over_found" : "no_spill_over_found",
    links, sends: count("from"), receives: count("to"), both_ways: pairsBoth, pairs_tested: tested, radars_tested: moving.map((s) => s.id), radars_left_out: d.filter((s) => !moving.includes(s)).map((s) => s.id),
    question: "When one radar moves in an hour, does another radar move in the next two hours more than its own past explains?",
    method: `Hourly changes of the eight radars, last 30 days (the last reading of each hour against the previous hour). For every ordered pair the Granger test with two hours of memory (does the past of A help predict B beyond B's own past); a link is listed only at p below ${LEONTIEF_P} (a stricter bar than 0.01, because ${tested || 56} pairs are tested at once). Radars with fewer than 20 non-zero hourly changes are left out. Longest unbroken run of hours per pair. Links are sorted by F (strength).`,
    rule: "A link A → B means: in the last 30 days, after A moved, B tended to follow within two hours. If you quote a move of B, check A first. It is not a cause: the same news can move both, and the outlets of one story are shared between radars.",
    caveat: "Common causes are not removed (Salmon, Reichenbach: not done). Radar levels are whole numbers read at uneven moments. p is approximate (exp(-F)). One month; links can disappear. Not a forecast and never a trade signal.",
    bridge: "Crystal Library bridge 'spill-over between radars': Leontief (input–output table) + Granger (prediction from the past); Walras, Kahn and Quesnay (the multiplier, general balance) not yet.",
    thresholds: { p: LEONTIEF_P, min_hours: GRANGER_MIN_N, min_nonzero_changes: 20, note: "Working assumptions." },
    history_since: since ? new Date(+since).toISOString() : null, honour: LEONTIEF,
    similar: "Pairwise Granger matrices are standard in econometrics software; this applies one to the site's own radars, for agents.",
    generated_at: new Date(now).toISOString(),
  };
}

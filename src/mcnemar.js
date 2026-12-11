// Датчик «Макнемар» — в честь Куинна Макнемара (1900–1986), автора теста для парных долей («Note on the sampling error of the
// difference between correlated proportions or percentages», Psychometrika, 1947): когда двое оценивают одни и те же объекты,
// о перекосе говорят только расхождения — b (A да, B нет) против c (A нет, B да).
// Мостик «Какое издание тянет историю в одну сторону» (Макнемар + Криппендорф + Сёрл + Флайсс).
// Вопрос: когда два издания пишут об одних и тех же событиях и подают их по-разному, расходятся ли они в одну сторону —
// одно раз за разом пишет «случилось» там, где другое пишет «заявил / пригрозил / пообещал»?
// Криппендорф показывает, что издания не согласны; Макнемар — в какую сторону и кто. Метки — правила Сёрла по словам (без ИИ).
import { sameEventGroups, KRIPP_HOURS } from "./krippendorff.js";
import { searleHeadline } from "./searle.js";

export const MCNEMAR = {
  name: "Quinn McNemar", years: "1900–1986",
  idea: "When two judges label the same items, only their disagreements show whether one of them leans one way: compare b with c.",
  wiki: { en: "https://en.wikipedia.org/wiki/Quinn_McNemar", ru: "https://en.wikipedia.org/wiki/Quinn_McNemar" },
  note: "Named in his honour. Orb Studio is not connected with Quinn McNemar's family or Stanford University.",
};
// пара изданий проверяется, если у неё ≥ 6 расхождений; перекос — если точный двусторонний p < 0,05 (рабочие допущения)
export const MCN_MIN_DISCORDANT = 6, MCN_P = 0.05, MCN_MIN_EVENTS = 15;
// окно 7 суток: за 48 ч ни у одной пары изданий не набиралось 6 расхождений (11.12.2026: 20 событий, 33 пары, 0 проверено)
export const MCN_HOURS = 7 * 24;

// Точный двусторонний биномиальный p для b из n = b + c при p = 1/2 (тест Макнемара без приближения хи-квадрат).
export function mcnemarExact(b, c) {
  const n = b + c; if (!n) return null;
  const k = Math.min(b, c); let lnC = 0, s = 0;
  for (let i = 0; i <= k; i++) { if (i > 0) lnC += Math.log(n - i + 1) - Math.log(i); s += Math.exp(lnC - n * Math.LN2); }
  return Math.min(1, Math.round(2 * s * 1e4) / 1e4);
}
export function mcnemarChi2(b, c) { const n = b + c; return n ? Math.round((((b - c) ** 2) / n) * 100) / 100 : null; }

// rows: radar_life [{ radar, source, headline, first_ts }]
export function mcnemarReport(rows, now = Date.now()) {
  const groups = sameEventGroups(rows).map((xs) => xs.map((x) => ({ ...x, act: searleHeadline(x.headline).act })));
  const pairs = new Map(), perOutlet = new Map();
  const bump = (o, k) => { const r = perOutlet.get(o) || { outlet: o, harder: 0, softer: 0 }; r[k]++; perOutlet.set(o, r); };
  for (const xs of groups) for (let i = 0; i < xs.length; i++) for (let j = i + 1; j < xs.length; j++) {
    const [p, q] = xs[i].outlet < xs[j].outlet ? [xs[i], xs[j]] : [xs[j], xs[i]];
    const key = p.outlet + "|" + q.outlet, r = pairs.get(key) || { a: p.outlet, b_outlet: q.outlet, events: 0, b: 0, c: 0, ex: [] };
    r.events++;
    const pe = p.act === "event", qe = q.act === "event";
    if (pe && !qe) { r.b++; bump(p.outlet, "harder"); bump(q.outlet, "softer"); }
    if (!pe && qe) { r.c++; bump(q.outlet, "harder"); bump(p.outlet, "softer"); }
    if (pe !== qe && r.ex.length < 2) r.ex.push([{ outlet: p.outlet, act: p.act, headline: p.headline }, { outlet: q.outlet, act: q.act, headline: q.headline }]);
    pairs.set(key, r);
  }
  const tested = [...pairs.values()].filter((r) => r.b + r.c >= MCN_MIN_DISCORDANT).map((r) => {
    const p = mcnemarExact(r.b, r.c), tilt = p != null && p < MCN_P;
    const harder = r.b > r.c ? r.a : r.b_outlet, softer = r.b > r.c ? r.b_outlet : r.a;
    return { outlets: [r.a, r.b_outlet], shared_events: r.events, discordant: r.b + r.c,
      a_event_b_not: r.b, b_event_a_not: r.c, chi2: mcnemarChi2(r.b, r.c), p_exact: p, tilted: tilt,
      ...(tilt ? { reports_as_happened: harder, reports_as_words_or_plans: softer } : {}), examples: r.ex };
  }).sort((x, y) => x.p_exact - y.p_exact);
  const tilted = tested.filter((r) => r.tilted);
  // издание против всех остальных вместе: его расхождения со всеми партнёрами (сумма пар; пары не независимы — индикатор)
  const outlets = [...perOutlet.values()].filter((r) => r.harder + r.softer >= MCN_MIN_DISCORDANT)
    .map((r) => { const p = mcnemarExact(r.harder, r.softer), t = p != null && p < MCN_P;
      return { ...r, harder_share_pct: Math.round((100 * r.harder) / (r.harder + r.softer)), p_exact: p, tilted: t,
        ...(t ? { leans: r.harder > r.softer ? "reports_as_happened" : "reports_as_words_or_plans" } : {}) }; })
    .sort((x, y) => x.p_exact - y.p_exact).slice(0, 8);
  const outletsTilted = outlets.filter((r) => r.tilted);
  const verdict = groups.length < MCN_MIN_EVENTS || (!tested.length && !outlets.length) ? "collecting" : tilted.length || outletsTilted.length ? "one_way_tilt" : "no_one_way_tilt";
  return {
    sensor: "mcnemar", honour: MCNEMAR, generated_at: new Date(now).toISOString(), verdict,
    question: "When two outlets cover the same events and frame them differently, do the differences run one way — one outlet keeps saying it happened where the other says someone claims, threatens or promises it?",
    events_with_2plus_outlets: groups.length, outlet_pairs: pairs.size, pairs_tested: tested.length, pairs_tilted: tilted.length, outlets_tested: outlets.length, outlets_tilted: outletsTilted.length,
    tilted_pairs: tilted.slice(0, 6), closest_pairs: tested.filter((r) => !r.tilted).slice(0, 3).map(({ examples, ...r }) => r),
    outlets_by_direction: outlets,
    window_hours: MCN_HOURS,
    rule: `radar stories of the last ${MCN_HOURS / 24} days; the same event at different outlets is matched as in the Krippendorff sensor (a later headline joins an event within ${KRIPP_HOURS} h of its first one); each outlet's first headline is labelled by the Searle word rules and reduced to 'event' versus 'not yet an event' (claim, promise, threat, demand); for each pair of outlets b = events A frames as happened and B does not, c = the reverse; a pair is tested when b + c >= ${MCN_MIN_DISCORDANT}; the same test for each outlet against all others pooled (its disagreements with every partner; pooled pairs are not independent, so an indicator); exact two-sided binomial McNemar test, tilted when p < ${MCN_P} (working assumption, many pairs are tested at once — read a single tilted pair as a reason to look)`,
    how_to_use: "A tilted outlet (outlets_by_direction, leans reports_as_happened) or pair: when the outlet named reports_as_happened says 'X did', check whether others only report that X said, threatened or promised it, and pass it on in the softer form until a source confirms it happened. no_one_way_tilt: outlets disagree (see Krippendorff) but not systematically in one direction.",
    limits: "Word rules, no AI; headline matching can merge or miss stories; outlets cover different mixes of topics, so a tilt can reflect topic, not habit. Many pairs are tested, so expect about one in twenty to look tilted by chance. Not a verdict on any outlet's honesty.",
    disclaimer: "Indicator, not advice.",
  };
}

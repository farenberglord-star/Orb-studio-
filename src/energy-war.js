// «Энергия»: война дошла до поставок (теневой расчёт, 02.01.2027, «да» владельца). Рядом со старым индексом, сам индекс не меняет.
// Повод: 02.01.2027 QatarEnergy остановила порты, КСИР запретил танкерам стоять у причалов, а «Энергия» осталась на 62–63: закрытый порт
// весил 55, как любая новость о газе, а сами сообщения лежали в лентах Гео-радара, которые «Энергия» не читает.
// Две ступени: stop — поставки остановлены (порт, терминал, добыча, пролив); hit — удар по танкеру или объекту. Новых запросов нет: читаем копии лент.
const L = "(?<!\\p{L})", E = "(?!\\p{L})";
const rx = (s) => new RegExp(s, "iu");
// что остановилось: предмет поставки
const SUPPLY = rx(`${L}(ports?${E}|terminal|production|output|shipments?|shipping|exports?|operations|docks?${E}|tankers?|refiner|pipeline|hormu[zs]|strait|lng|gas field|oil field|порт[аыуов]{0,2}${E}|терминал|добыч|поставк|отгрузк|причал|танкер|ормуз|нпз|трубопровод|häfen|hafen|förderung|lieferung|tanker|pipeline|raffinerie)`);
const ENERGY = rx(`oil|gas|lng|energy|petro|crude|tanker|refiner|hormu[zs]|pipeline|adnoc|aramco|öl|energie|raffinerie|нефт|газ|танкер|ормуз|энерг|нпз`);
const STOP = rx(`${L}(halt(s|ed|ing)?${E}|suspend|shut(s|ting)?${E}|shutdown|clos(es|ed|ure|ing)${E}|force majeure|goes quiet|blocked${E}|prohibit|ban(s|ned)? (oil |lng )?tankers?|orders? (oil )?tankers? to|disruptions? across|cease(s|d)?${E}|evacuat|приостан|остан(ов|авл)|закры(л|т|в)|запре(т|щ)|форс-мажор|эвакуир|gestoppt|eingestellt|gesperrt|wieder dicht|höhere gewalt|geschlossen)`);
const HIT_OBJ = rx(`tanker|lng (carrier|vessel|ship)|refiner|pipeline|petrochem|oil (facilit|field|port|depot|terminal)|energy (facilit|site|port|infrastruct|outage)|gas (field|plant|facilit)|raffinerie|öltanker|танкер|нпз|нефтебаз|нефтехим|энергообъект|трубопровод`);
const HIT = rx(`${L}(hits?${E}|struck|strikes?${E}|attack|ablaze|projectile|mines?${E}|drones?|explo(de|sion)|damaged|sunk|bomb|on fire|getroffen|gesunken|beschuss|angriff|in brand|удар|атак|подорв|взрыв|горит|пожар|повре)`);
// не это: возобновление, рынок и цены, плановый запрет ЕС на российский газ, кибератаки, слияния, вопросы истории
const BACK = rx(`${L}(resum|restart|reopen|return|recover|lifts?${E}|eases?${E}|unlock|возобнов|восстанов|wieder aufgenommen)`);
const MARKET = rx(`^(crude |brent |wti |natural gas|oil |european gas |europe.s gas )?(oil |crude |gas )?(prices?|futures|falls|rises|slides|drops|jumps|surges|settles|set for|climbs|slips|steadies|wavers|drifts|extends|snaps|posts|ends)${E}|${L}(forecast|outlook|glut|shares?${E}|stocks?${E}|rig count|stockpile|inventor)|price(s)? (rise|fall|jump|slip|slide|surge|hold|rebound|near|edge|tumble)|closed 20\\d\\d`);
const OTHER = rx(`cyber|battery|lg energy|(eu|europe|ec|eu-)[^.]{0,40}(ban|import|verbot|sanktion)|(ban|verbot|запрет)[^.]{0,40}(russ|росс)|idled|contract|deal${E}|acqui|stake|risks of|what are|how (the|to)|inside |change course|suspend\\w* (security|sanction|talks|license|waiver)|war premium`);

// stop | hit | null. «Может остановить» и «грозит» — не остановка: threat = true, вес ниже
const MAYBE = rx(`${L}(could|may${E}|might|threatens?|warns?|fears?|plans?${E}|может|могут|угро|könnte|droht)`);
export function supplyClass(title) {
  const t = String(title || "").replace(/["“”«»„][^"“”«»„]*["“”«»„]|(?<!\p{L})['‘][^'’]{3,}['’](?!\p{L})/gu, " "); // слова в кавычках — чужая речь, не событие
  if (!ENERGY.test(t) || OTHER.test(t) || BACK.test(t)) return null;
  const market = MARKET.test(t);
  if (!market && SUPPLY.test(t) && STOP.test(t)) return { kind: "stop", maybe: MAYBE.test(t) };
  if (!market && HIT_OBJ.test(t) && HIT.test(t)) return { kind: "hit", maybe: MAYBE.test(t) };
  return null;
}
// где остановлено: одна остановка у трёх изданий — одно место, а не три
const PLACES = [["qatar", /qatar|ras laffan|катар|lng hub/i], ["iraq", /iraq|irak|kurdistan|ирак/i], ["iran", /irgc|iran|иран|ксир/i], ["hormuz", /hormu[zs]|ормуз/i], ["saudi", /saudi|aramco|ras tanura|саудов/i], ["uae", /uae|emirates|adnoc|fujairah|оаэ|эмират/i], ["kuwait", /kuwait|кувейт/i], ["bahrain", /bahrain|бахрейн/i], ["oman", /(?<!of )oman(?!\p{L})/iu], ["russia", /russia|novorossiysk|primorsk|росси|новоросс/i], ["ukraine", /ukrain|kyiv|odes|украин|одесс/i], ["libya", /libya|ливи/i], ["gulf", /gulf|залив/i]];
export const placeOf = (t) => (PLACES.find(([, re]) => re.test(t)) || ["other"])[0];
export const STOP_W = 95, HIT_W = 80, MAYBE_W = 70, EXTRA_FRESH_H = 24, PLACE_BONUS = 3, PLACE_MAX = 5;
export const SHADOW_RULE = `Shadow of the energy radar: the same formula (0.6 x mean of the 5 heaviest of 12 headlines + 0.4 x mean of word groups) with one more group. Supply stopped (port, terminal, output, strait) weighs ${STOP_W}, a strike on a tanker or energy site ${HIT_W}, a possible one ${MAYBE_W}. It also reads stopped-or-hit stories from the other radars' feeds (last ${EXTRA_FRESH_H} h). One stopped place counts once, however many outlets tell it, and each of up to ${PLACE_MAX} stopped places adds ${PLACE_BONUS} points, because the plain formula has a ceiling near 75. Weights and bonus are working assumptions. Never below the published index.`;

// own — заголовки энергорадара [{title, source, ts, weight, hits}] (уже оценённые старой формулой), extra — заголовки других лент [{title, source, ts}]
// same(a, b) — одна ли это история; old — действующий индекс; factors — его группы слов { имя: { w } }
export function energyShadow({ own = [], extra = [], old = null, factors = {}, same = () => false, now = Date.now() } = {}) {
  const items = [], have = new Set();
  const put = (x, from) => { const c = supplyClass(x.title), w = c ? (c.maybe ? MAYBE_W : c.kind === "stop" ? STOP_W : HIT_W) : 0; if (have.has(x.title) || (from === "extra" && !c)) return; have.add(x.title); items.push({ title: x.title, source: x.source, ts: x.ts, from, cls: c, hits: x.hits || [], weight: Math.max(x.weight || 0, w) }); };
  for (const x of own) put(x, "own");
  for (const x of extra) if (now - x.ts < EXTRA_FRESH_H * 3600e3 && x.ts <= now + 3600e3) put(x, "extra");
  items.sort((a, b) => b.weight - a.weight || b.ts - a.ts);
  const top = []; for (const x of items) { if (top.length >= 12) break; if (x.cls && top.some((y) => y.cls && (same(x.title, y.title) || (x.cls.kind === "stop" && y.cls.kind === "stop" && placeOf(x.title) !== "other" && placeOf(x.title) === placeOf(y.title))))) continue; top.push(x); }
  const n = Math.max(top.length, 1), f = Object.entries(factors).map(([name, d]) => Math.min(100, 20 + (top.filter((x) => x.hits.includes(name)).length / n) * d.w * 1.6));
  const sup = top.filter((x) => x.cls && !x.cls.maybe), stops = sup.filter((x) => x.cls.kind === "stop"), hit = sup.filter((x) => x.cls.kind === "hit");
  f.push(Math.min(100, 20 + ((stops.length * STOP_W + hit.length * HIT_W) / n) * 1.6));
  const t5 = top.slice(0, 5).map((x) => x.weight), bonus = PLACE_BONUS * Math.min(PLACE_MAX, stops.length), raw = top.length ? Math.round(0.6 * (t5.reduce((a, b) => a + b, 0) / t5.length) + 0.4 * (f.reduce((a, b) => a + b, 0) / f.length)) + bonus : null;
  return { old, shadow: raw == null ? old : Math.min(100, Math.max(raw, old ?? 0)), stops: stops.length, places: stops.map((x) => placeOf(x.title)), hits: hit.length, from_other_feeds: top.filter((x) => x.from === "extra").length,
    top: top.filter((x) => x.cls).slice(0, 8).map((x) => ({ kind: x.cls.kind, ...(x.cls.maybe ? { maybe: true } : {}), title: x.title, source: x.source, from: x.from })) };
}

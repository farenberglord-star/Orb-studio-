// Решения ЕС: акты Совета ЕС (в том числе вместе с Европарламентом), опубликованные в Official Journal. Открытая база Cellar
// (Publications Office of the EU, SPARQL, без ключа). «Да» владельца 27.12.2026 вместо пресс-релизов Совета (задача #34: robots.txt закрывает их для нашего робота).
// Отвечает на вопрос «ЕС это уже решил или пока только говорит?». Только метаданные и ссылка на EUR-Lex.
export const CELLAR = "https://publications.europa.eu/webapi/rdf/sparql";
export const ATTRIBUTION = "Publications Office of the European Union, Cellar / EUR-Lex (© European Union, eur-lex.europa.eu). Metadata and links only.";
export const WINDOW_DAYS = 180;
const DAY = 864e5, iso = (t) => new Date(t).toISOString().slice(0, 10);
// Один и тот же запрос к базе даёт то полный, то неполный список (27.12.2026: 416 или 431 акт, не хватало самых свежих) — похоже, за адресом несколько серверов и часть отстаёт.
// Поэтому спрашиваем до четырёх раз, складываем ответы (вместе с прошлой копией) и сверяем с самым большим числом. Даты сравниваем как текст.
const base = (since) => `?w cdm:work_created_by_agent <http://publications.europa.eu/resource/authority/corporate-body/CONSIL>; cdm:resource_legal_id_celex ?celex; cdm:official-journal-act_date_publication ?oj.
FILTER(REGEX(STR(?celex),"^3[0-9]{4}[RLD][0-9]+$") && STR(?oj)>="${since}")`;
const PFX = "PREFIX cdm:<http://publications.europa.eu/ontology/cdm#>";
export function cellarQuery(since) {
  const lang = (v, l) => `OPTIONAL{?${v}x cdm:expression_belongs_to_work ?w; cdm:expression_uses_language <http://publications.europa.eu/resource/authority/language/${l}>; cdm:expression_title ?${v}}`;
  return `${PFX} SELECT ?celex ?date ?type ?eif ?oj ?en ?de WHERE { ${base(since)}
OPTIONAL{?w cdm:work_date_document ?date} OPTIONAL{?w cdm:work_has_resource-type ?type} OPTIONAL{?w cdm:resource_legal_date_entry-into-force ?eif} ${lang("en", "ENG")} ${lang("de", "DEU")} } LIMIT 5000`;
}
// Предохранитель: сколько актов должно быть. Пришло заметно меньше — «не найдено» говорить нельзя.
export const countQuery = (since) => `${PFX} SELECT (COUNT(DISTINCT ?celex) AS ?n) WHERE { ${base(since)} }`;
export const expectedCount = (j) => { const v = j && j.results && j.results.bindings && j.results.bindings[0] && j.results.bindings[0].n; return v && /^\d+$/.test(v.value) ? +v.value : null; };
export const isComplete = (got, expected) => expected != null && expected > 0 && got >= expected; // строго: пропадают именно свежие, о них и спрашивают
// Складываем ответы: акт из более позднего списка заменяет прежний, старше окна — выпадает
export function mergeActs(lists, since) {
  const by = new Map(); for (const l of lists) for (const x of l || []) if (x && x.celex && x.published >= since) by.set(x.celex, x);
  return [...by.values()].sort((a, b) => (a.published < b.published ? 1 : a.published > b.published ? -1 : a.celex < b.celex ? 1 : -1));
}
const KIND = { R: "regulation", L: "directive", D: "decision" };
// заглушки базы (1001-01-01, 9999-12-31) — это «нет даты», а не дата
const day = (s) => (/^20\d\d-\d\d-\d\d/.test(s || "") ? s.slice(0, 10) : null);
export function parseCellar(j) {
  const by = new Map();
  for (const b of (j && j.results && j.results.bindings) || []) {
    const v = (k) => (b[k] && b[k].value) || "", celex = v("celex"), m = celex.match(/^3\d{4}([RLD])\d+$/);
    if (!m) continue;
    const x = by.get(celex) || { celex, kind: KIND[m[1]], implementing: false, signed: day(v("date")), published: null, dates: new Set(), title: "", title_de: "" };
    if (/_IMPL$/.test(v("type"))) x.implementing = true;
    const oj = day(v("oj")), e = day(v("eif"));
    if (oj && (!x.published || oj < x.published)) x.published = oj;
    if (e) x.dates.add(e);
    x.title ||= v("en").replace(/\s+/g, " ").trim().slice(0, 600); x.title_de ||= v("de").replace(/\s+/g, " ").trim().slice(0, 600);
    by.set(celex, x);
  }
  return [...by.values()].filter((x) => x.published).map(({ dates, ...x }) => {
    const d = [...dates].sort();
    return { ...x, with_parliament: /of the European Parliament and of the Council/i.test(x.title), entry_into_force: d[0] || null, further_dates: d.slice(1),
      url: `https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:${x.celex}` };
  }).sort((a, b) => (a.published < b.published ? 1 : a.published > b.published ? -1 : a.celex < b.celex ? 1 : -1));
}
export const forceState = (x, now = Date.now()) => (!x.entry_into_force ? "unknown" : x.entry_into_force <= iso(now) ? "in_force" : "not_yet");
const live = (now) => (x) => ({ ...x, force: forceState(x, now) });
export function summarize(all, now = Date.now()) {
  if (!all || !all.length) return { ok: false, reason: "no acts in the Cellar answer" };
  const since = iso(now - 30 * DAY), m = all.filter((x) => x.published >= since);
  return { ok: true, newest: all[0].published, searched_from: all[all.length - 1].published, acts_searched: all.length,
    acts_30d: m.length, sanctions_30d: m.filter((x) => /restrictive measures/i.test(x.title)).length };
}
// Списки и «вступило ли в силу» считаются при ответе, а не в кэше: в полночь статус меняется
export const lists = (all, now = Date.now()) => ({ latest: all.slice(0, 12).map(live(now)), coming_into_force: all.filter((x) => forceState(x, now) === "not_yet").sort((a, b) => (a.entry_into_force < b.entry_into_force ? -1 : 1)).slice(0, 8).map(live(now)) });
const fold = (s) => String(s || "").toLowerCase().replace(/ä|ae/g, "a").replace(/ö|oe/g, "o").replace(/ü|ue/g, "u").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, " ").trim();
// В названиях актов нет слова «санкции»: там «restrictive measures» / «restriktive Maßnahmen»
const SYN = [[/^(sanctions?|sanktion(en)?)$/, "restrictive measures"], [/^(ru|russian|russland|russlands|russische?)$/, "russia"], [/^(ukraine|ukrainian|ukrainische?)$/, "ukrain"], [/^(belarussian|belarusian)$/, "belarus"]];
const RU = [[/^санкци/, "restrictive measures"], [/^росси/, "russia"], [/^украин/, "ukrain"], [/^бел[ао]рус/, "belarus"], [/^иран/, "iran"], [/^сири/, "syria"], [/^венесуэл/, "venezuela"], [/^кита/, "china"], [/^молдов|^молдав/, "moldova"], [/^грузи/, "georgia"], [/^упаков/, "packaging"], [/^рыб/, "fish"], [/^бюджет/, "budget"], [/^тамож/, "customs"], [/^энерг/, "energy"], [/^климат/, "climate"], [/^тариф|^пошлин/, "dut"]];
export function searchActs(all, q, now = Date.now(), complete = true) {
  const query = String(q || "").replace(/\s+/g, " ").trim().slice(0, 120), words = [];
  for (const w of query.toLowerCase().split(/[^a-zäöüß0-9а-яё]+/i).filter(Boolean)) {
    if (/^(против|для|что|или|если|евросоюз[а-я]*|новы[а-я]*|решени[а-я]*)$/.test(w)) continue;
    if (/[а-яё]/.test(w)) { const r = RU.find(([re]) => re.test(w)); if (r) words.push(r[1]); else if (w.length > 3) return { query, result: "language_not_supported", note: "Titles are searched in English and German. Give an English or German word, for example packaging or Verpackung." }; continue; }
    const s = SYN.find(([re]) => re.test(w)); if (s) words.push(s[1]); else if (fold(w).length > 2) words.push(fold(w));
  }
  if (!words.length) return { query, result: "query_too_short", note: "Give an English or German word from the subject, for example packaging, Venezuela or Verpackung." };
  const use = [...new Set(words)].slice(0, 8), hits = all.filter((x) => { const h = fold(x.title + " " + x.title_de); return use.every((w) => h.includes(w)); }), from = all.length ? all[all.length - 1].published : null;
  return hits.length
    ? { query, searched_as: use, result: "published", count: hits.length, matches: hits.slice(0, 10).map(live(now)), note: "Adopted and published in the Official Journal. Check that the title is the decision you mean: a match on words is not a match on the news. force tells whether the first entry-into-force date has passed; parts may apply later." }
    : !complete ? { query, searched_as: use, result: "no_signal", note: "The source returned an incomplete list just now, so nothing can be said about this decision. Try again later." }
    : { query, searched_as: use, result: "not_found", count: 0, matches: [], searched_from: from, note: `No Council act published since ${from} matches these words. It may be only agreed politically, still in negotiation, adopted by the Commission alone, older, or titled differently. This is not proof that nothing was decided.` };
}

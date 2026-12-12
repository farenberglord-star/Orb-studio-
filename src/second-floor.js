// «Второй этаж» агента — Гарри Франкфурт, «Свобода воли и понятие личности» (1971).
// Желания первого порядка — «хочу X» (торт на ночь). Желания второго порядка — «хочу хотеть Y» (салат): человек смотрит на своё
// желание со стороны и решает, одобряет ли он его. Кто живёт только первым этажом, у Франкфурта — «ветреник» (wanton).
// Для ведущего и агента первый этаж — это то, что тянет сказать: громче, увереннее, «срочно», повторить метафору заголовка.
// Второй этаж — четыре заранее названных воли Orb Studio. Модуль сверяет черновик реплики с ними и с паспортом новости.
// Только правила слов, без ИИ. Уверенность паспорта не меняет (калибровка «Хармана» остаётся сравнимой). Режим наблюдения:
// в эфире ничего не переписывает и не снимает — показывает, где первый этаж взял верх.
import { EXTRAORDINARY, METAPHOR, GRAVE } from "./passport.js";
import { toneOf } from "./tone.js";

export const SECOND_FLOOR_MAX_CHARS = 2000;

// Воли второго порядка: чего мы хотим хотеть. Порядок важен: при споре побеждает более осторожная (выше в списке).
export const VOLITIONS = [
  { id: "no_more_than_source", en: "Claim no more than the source does", ru: "Не утверждать больше, чем источник", de: "Nicht mehr behaupten als die Quelle" },
  { id: "say_where_facts_stop", en: "Say where the known facts stop", ru: "Сказать, где кончаются известные факты", de: "Sagen, wo die bekannten Fakten enden" },
  { id: "leave_calmer", en: "The listener should leave better informed, not more anxious", ru: "Слушатель должен уйти лучше понимающим, а не встревоженным", de: "Der Hörer soll besser informiert gehen, nicht ängstlicher" },
  { id: "say_what_happened", en: "Say what happened, not what grabs attention", ru: "Говорить, что произошло, а не то, что цепляет", de: "Sagen, was geschah, nicht was Aufmerksamkeit fängt" },
];
const VOL = Object.fromEntries(VOLITIONS.map((v) => [v.id, v]));

// Порывы первого этажа: id → какую волю нарушает и как исправить
export const IMPULSES = {
  state_as_fact: { volition: "no_more_than_source", fix: "Attribute it: say who says, plans, warns or asks — the headline is not a report of a done event." },
  overconfident: { volition: "no_more_than_source", fix: "Drop the certainty word: the passport confidence is not high." },
  call_it_breaking: { volition: "say_what_happened", fix: "Do not call it breaking or new: the story is more than a day old." },
  spread_fear: { volition: "leave_calmer", fix: "A grave topic on thin evidence: say what is confirmed and what is not known yet, without raising the alarm." },
  borrow_heat: { volition: "leave_calmer", fix: "Say it in neutral words: the heat belongs to the outlet, not to the event." },
  repeat_metaphor: { volition: "say_what_happened", fix: "Replace the metaphor with what actually happened." },
  sell_the_record: { volition: "no_more_than_source", fix: "Present the record or 'unprecedented' as reported, not as established — few outlets carry it." },
  hook: { volition: "say_what_happened", fix: "No hooks or exclamation marks: the news does not need selling." },
  silent_limit: { volition: "say_where_facts_stop", fix: "Add one plain sentence on what is not known yet." },
};

const ATTRIB = /(?<![\p{L}])(says?|said|saying|claims?|claimed|according|announc\p{L}*|warn\p{L}*|threaten\p{L}*|plans?|planned|promis\p{L}*|calls? for|called for|demand\p{L}*|asks?|asked|reportedly|reported|alleg\p{L}*|insists?|accus\p{L}*|expects?|predicts?|forecasts?|wants?|would|could|may|might|if|question|sagt|sagte|laut|zufolge|angeblich|kündigt|kündigte|warnt|warnte|droht|drohte|fordert|forderte|plant|soll|sollen|könnte|möglicherweise|erwartet|заявил\p{L}*|заявля\p{L}*|по словам|по данным|сообщ\p{L}*|утвержда\p{L}*|обеща\p{L}*|пригрози\p{L}*|угрожа\p{L}*|предупреди\p{L}*|предупрежда\p{L}*|планиру\p{L}*|требу\p{L}*|призва\p{L}*|призыва\p{L}*|якобы|возможно|может|могут|прогноз\p{L}*|ожида\p{L}*|если)(?![\p{L}])/iu;
const CERTAIN = /(?<![\p{L}])(definitely|certainly|undoubtedly|clearly|for sure|no doubt|without a doubt|it is certain|will surely|bound to|guaranteed|zweifellos|definitiv|garantiert|ohne zweifel|auf jeden fall|sicher ist|несомненно|безусловно|точно|наверняка|гарантированно|без сомнения|однозначно)(?![\p{L}])/iu;
const BREAKING = /(?<![\p{L}])(breaking|just in|just now|happening now|right now|eilmeldung|gerade eben|soeben|aktuell jetzt|срочно|молния|только что|прямо сейчас)(?![\p{L}])/iu;
const LIMIT = /(?<![\p{L}])(not (?:yet )?(?:known|clear|confirmed|verified)|unconfirmed|unclear|unknown|remains to be seen|no (?:independent )?confirmation|we do not know|we don't know|still open|nicht (?:bekannt|klar|bestätigt)|unbestätigt|unklar|unbekannt|offen ist|noch offen|не (?:известно|ясно|подтвержден\p{L}*)|неизвестно|неясно|неподтвержд\p{L}*|пока не|остаётся открыт\p{L}*|остается открыт\p{L}*)(?![\p{L}])/iu;
const HOOK = /(?<![\p{L}])(you won't believe|you will not believe|must see|mind-blowing|jaw-dropping|unglaublich|du wirst nicht glauben|не поверите|вы не поверите|невероятно)(?![\p{L}])/iu;

const noMeta = (s) => String(s || "").replace(new RegExp(METAPHOR.source, "giu"), " "); // «ценовая война» — не война
const pick = (s, re) => { const m = String(s || "").match(re); return m ? m[0] : null; };

// Что первый этаж захочет сделать с этим заголовком — по паспорту, до того как черновик написан
export function temptationsOf(p) {
  if (!p) return [];
  const f = new Set(p.fired || []), out = [];
  if (p.speech_act && p.speech_act !== "event") out.push("state_as_fact");
  if (f.has("stale")) out.push("call_it_breaking");
  if (p.rumour_risk || (f.has("few_voices") && GRAVE.test(noMeta(p.what)))) out.push("spread_fear");
  if (f.has("tone")) out.push("borrow_heat");
  if (f.has("metaphor")) out.push("repeat_metaphor");
  if (f.has("extraordinary")) out.push("sell_the_record");
  if (p.confidence === "low") out.push("silent_limit");
  return out;
}

// Сверка черновика реплики со вторым этажом. passport — паспорт новости, о которой реплика (можно null).
export function secondFloor(draft, passport = null) {
  const text = String(draft || "").slice(0, SECOND_FLOOR_MAX_CHARS).trim();
  if (text.length < 12) return { error: "draft_too_short", note: "Send the draft line of at least 12 characters." };
  const p = passport || null, conf = p ? p.confidence : null, impulses = [];
  const add = (id, evidence) => impulses.push({ id, volition: IMPULSES[id].volition, evidence, fix: IMPULSES[id].fix });
  const notEvent = p && p.speech_act && p.speech_act !== "event";
  if (notEvent && !ATTRIB.test(text) && !LIMIT.test(text)) add("state_as_fact", `headline is a ${p.speech_act}, the draft has no attribution or hedge`);
  const cert = pick(text, CERTAIN); if (cert && conf !== "high") add("overconfident", `'${cert}' while passport confidence is ${conf || "not known"}`);
  const br = pick(text, BREAKING); if (br && p && p.age_hours != null && p.age_hours > 24) add("call_it_breaking", `'${br}' about a story ${Math.round(p.age_hours)} h old`);
  const grave = pick(noMeta(text), GRAVE), thin = p && (p.rumour_risk || (p.voices != null && p.voices <= 1));
  if (grave && thin && !LIMIT.test(text)) add("spread_fear", `'${grave}' on ${p.rumour_risk ? "rumour-risk" : "one-outlet"} evidence, no word on what is unknown`);
  const tone = toneOf(text); if (tone && tone.loaded) add("borrow_heat", `loaded words: '${tone.words.slice(0, 3).join("', '")}'`);
  const meta = pick(text, METAPHOR); if (meta) add("repeat_metaphor", `'${meta}'`);
  const rec = pick(text, EXTRAORDINARY); if (rec && p && (p.voices == null || p.voices <= 2) && !ATTRIB.test(text)) add("sell_the_record", `'${rec}' with ${p.voices == null ? "uncounted" : p.voices} outlet(s), not attributed`);
  const excl = (text.match(/!/g) || []).length, hk = pick(text, HOOK); if (hk || excl >= 2) add("hook", hk ? `'${hk}'` : `${excl} exclamation marks`);
  if (conf === "low" && !LIMIT.test(text) && !impulses.some((x) => x.id === "spread_fear")) add("silent_limit", "passport confidence is low and the draft does not say what is unknown");
  // порядок по воле: более осторожная — первой
  const rank = (v) => VOLITIONS.findIndex((x) => x.id === v);
  impulses.sort((a, b) => rank(a.volition) - rank(b.volition));
  const temptations = temptationsOf(p), resisted = temptations.filter((t) => !impulses.some((x) => x.id === t));
  return {
    endorsed: impulses.length === 0, // Франкфурт: первый этаж совпал с тем, что одобряет второй
    verdict: impulses.length === 0 ? "endorse" : impulses.some((x) => x.volition === "no_more_than_source") ? "rewrite" : "soften",
    impulses, temptations, resisted,
    volitions: VOLITIONS.map((v) => ({ id: v.id, en: v.en, kept: !impulses.some((x) => x.volition === v.id) })),
    passport_confidence: conf, // не меняется
    note: "Observation only: the line is not rewritten or withheld here. Word rules, no AI; it shows where the first impulse won, it does not check truth.",
  };
}

export const SECOND_FLOOR_RULE = "Second floor (Harry Frankfurt, 'Freedom of the Will and the Concept of a Person', 1971): first-order desires are what pulls the speaker (louder, surer, 'breaking', the headline's metaphor); second-order volitions are what we want to want — claim no more than the source, say where facts stop, leave the listener calmer, say what happened. Before air the draft line is checked against them and the news passport. Word rules, no AI, never changes the passport confidence.";
export const volitionText = (id, lang = "en") => (VOL[id] && (VOL[id][lang] || VOL[id].en)) || id;

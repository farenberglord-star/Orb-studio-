// Датчик «Остин» — в честь Джона Лэнгшо Остина (1911–1960), «Как совершать действия при помощи слов» (лекции 1955,
// изд. 1962): «обещаю» — не описание, а само действие, и оно может оказаться «неудачным» (infelicitous), если за ним
// ничего не следует. Мостик «Обещание без срока» (Остин + Сёрл + Кендалл): обещание в заголовке без даты, за которым
// за 14 дней не вышло ни одного заголовка-события о том же, — «застряло». Агент говорит не «обещали», а
// «обещали N дней назад, с тех пор о выполнении не сообщалось».
// Чистые функции: строки radar_life (30 дней) → отчёт. Правила по словам, без ИИ.
import { searleHeadline } from "./searle.js";
import { storyStems, commonStems } from "./duo.js";

export const AUSTIN = {
  name: "J. L. Austin", years: "1911–1960",
  idea: "How to Do Things with Words (lectures 1955, published 1962): 'I promise' does not describe an act, it is the act — and a performative can be 'unhappy' when nothing follows it.",
  wiki: { en: "https://en.wikipedia.org/wiki/J._L._Austin", ru: "https://ru.wikipedia.org/wiki/Остин,_Джон_Лэнгшо" },
  note: "Named in his honour. Orb Studio is not connected with J. L. Austin's family or the University of Oxford.",
};
export const AUSTIN_STALL_DAYS = 14, AUSTIN_MIN_OUTLETS = 2, AUSTIN_MIN = 10, AUSTIN_GRACE_DAYS = 1;
const D = 864e5, H = 3600e3;

// Прогноз и вопрос — не обещание: «could», «expected to», «könnte», «может» говорят о вероятности, а не о чьём-то слове.
// Отказ, отрицание, раскрытие чужих планов и уже сделанный шаг («shelves plans», «denies plans», «confirms … who will») —
// тоже не обещание: проверка на живых заголовках 24.12.2026 нашла такие ложные срабатывания среди «застрявших».
const DONE_OR_DENIED = /(?<![\p{L}])(denies|denied|deny|rejects?|rejected|shelves|shelved|scraps?|scrapped|drops?|dropped|abandons?|abandoned|halts?|halted|revealed|reveals|confirms?|confirmed|forces?|forced|who will|which will|that will|bestreitet|dementiert|weist zurück|stoppt|gestoppt|lanciert|verworfen|отрицает|опроверг\p{L}*|отказал\p{L}*|отменил\p{L}*|раскрыл\p{L}*)(?![\p{L}])/iu;
const NOT_PROMISE = /\?\s*$|(?<![\p{L}])soll(?:en|te|ten)?(?![\p{L}]).{0,80}(?<![\p{L}])(?:haben|sein)(?![\p{L}])|(?<![\p{L}])set to (?:soar|surge|rise|jump|climb|fall|drop|slump)|(?<![\p{L}])(poised|no choice but|could|may|might|likely|unlikely|expected to|forecasts?|predict\p{L}*|könnte\p{L}*|dürfte\p{L}*|voraussichtlich|prognos\p{L}*|может|могут|мог\p{L}* бы|вероятно|ожида\p{L}*|прогноз\p{L}*)(?![\p{L}])/iu;

// Полные названия месяцев (en/de) и основы (ru); «may», «mar» и т. п. без года не берём: это скорее слово, чем месяц.
const MONTHS = [
  "january|januar|январ\\p{L}*", "february|februar|феврал\\p{L}*", "march(?=\\s+\\d)|märz|maerz|март\\p{L}*", "april|апрел\\p{L}*",
  "mai|мая|май", "june|juni|июн\\p{L}*", "july|juli|июл\\p{L}*", "august|август\\p{L}*",
  "september|сентябр\\p{L}*", "october|oktober|октябр\\p{L}*", "november|ноябр\\p{L}*", "december|dezember|декабр\\p{L}*",
];
const W = (s) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${s})(?![\\p{L}])`, "iu");
const REL = [
  [W("today|tonight|heute|сегодня"), 0, 1],
  [W("tomorrow|morgen|завтра"), 1, 2],
  [W("this week|diese woche|на этой неделе"), 0, 7],
  [W("next week|nächste\\p{L}* woche|kommende\\p{L}* woche|на следующей неделе|на будущей неделе"), 7, 14],
  [W("within (?:a|one|two|three|\\d+) (?:days?|weeks?)|innerhalb (?:von )?\\p{L}+ (?:tag\\p{L}*|woche\\p{L}*)|в течение \\p{L}+ (?:дн\\p{L}*|недел\\p{L}*)"), 0, 30],
  [W("monday|tuesday|wednesday|thursday|friday|saturday|sunday|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|понедельник|вторник|сред[уа]|четверг|пятниц[уа]|суббот[уа]|воскресень[ея]"), 0, 7],
  [W("this month|diesen monat|в этом месяце"), 0, 31],
  [W("next month|nächste\\p{L}* monat|в следующем месяце"), 28, 62],
  [W("this year|dieses jahr|in diesem jahr|в этом году"), 0, 366],
  [W("next year|nächste\\p{L}* jahr|im kommenden jahr|в следующем году"), 365, 731],
  [W("this summer|this autumn|this fall|this winter|this spring|diesen sommer|diesen herbst|diesen winter|im frühjahr|этим летом|этой осенью|этой зимой|весной"), 0, 183],
];

// Есть ли в заголовке срок; если его можно перевести в дату — крайний день (мс) от даты первого заголовка.
export function deadlineOf(headline, firstTs) {
  const t = String(headline || ""), base = new Date(firstTs), y0 = base.getUTCFullYear();
  let m = t.match(/(?<!\d)(\d{1,2})\.(\d{1,2})\.(\d{4}|\d{2})?(?!\d)/);
  if (m) {
    const d = +m[1], mo = +m[2] - 1; let y = m[3] ? +m[3] : y0; if (y < 100) y += 2000;
    if (d >= 1 && d <= 31 && mo >= 0 && mo <= 11) { let ts = Date.UTC(y, mo, d, 23, 59); if (!m[3] && ts < firstTs - 30 * D) ts = Date.UTC(y + 1, mo, d, 23, 59); return { has_date: true, kind: "date", deadline_ts: ts, text: m[0] }; }
  }
  for (let i = 0; i < 12; i++) {
    const mm = t.match(new RegExp(`(?<![\\p{L}])(?:${MONTHS[i]})(?![\\p{L}])(?:\\s+(\\d{4}))?`, "iu"));
    if (!mm) continue;
    const y = mm[1] ? +mm[1] : y0; let ts = Date.UTC(y, i + 1, 0, 23, 59); if (!mm[1] && ts < firstTs - 15 * D) ts = Date.UTC(y + 1, i + 1, 0, 23, 59);
    return { has_date: true, kind: "month", deadline_ts: ts, text: mm[0] };
  }
  for (const [re, , to] of REL) { const r = t.match(re); if (r) return { has_date: true, kind: "relative", deadline_ts: firstTs + to * D, text: r[0] }; }
  const yy = t.match(/(?<![\d.,])(20[2-4]\d)(?![\d.,%])/);
  if (yy) return { has_date: true, kind: "year", deadline_ts: Date.UTC(+yy[1], 11, 31, 23, 59), text: yy[1] };
  if (W("by (?:the )?end of|until|deadline|bis (?:ende|zum|spätestens)|ab (?:dem|sofort)|frist|к концу|до конца|не позднее|срок\\p{L}*").test(t)) return { has_date: true, kind: "unparsed", deadline_ts: null, text: null };
  return { has_date: false, kind: null, deadline_ts: null, text: null };
}

const outletsOf = (r) => {
  let j = r && r.joins; if (typeof j === "string") { try { j = JSON.parse(j); } catch { j = null; } }
  const s = new Set((Array.isArray(j) ? j : []).map((x) => (Array.isArray(x) ? String(x[0] || "") : "")).filter(Boolean));
  if (r && r.source) s.add(String(r.source));
  return Math.max(s.size, +r.n_max || 0);
};
export function isPromise(headline) {
  const t = String(headline || ""); if (!t || NOT_PROMISE.test(t) || DONE_OR_DENIED.test(t)) return false;
  return searleHeadline(t).act === "promise";
}

// Для каждой истории-обещания: случилось ли потом событие о том же (тот же предмет по общим основам, речевой акт «событие»).
export function austinStories(rows, now = Date.now()) {
  const all = (rows || []).filter((r) => r && r.headline && Number.isFinite(+r.first_ts)).map((r) => ({ ...r, first_ts: +r.first_ts, stems: storyStems(r.headline) }));
  const common = commonStems(all.map((r) => r.headline), 0.01, 3);
  const index = new Map(); all.forEach((r, i) => { for (const w of r.stems) { if (!index.has(w)) index.set(w, []); index.get(w).push(i); } });
  const out = [];
  for (const p of all) {
    if (now - p.first_ts < AUSTIN_GRACE_DAYS * D || outletsOf(p) < AUSTIN_MIN_OUTLETS || !isPromise(p.headline)) continue;
    const score = new Map();
    for (const w of p.stems) for (const i of index.get(w) || []) { const o = all[i]; if (o === p || o.first_ts <= p.first_ts + H) continue; score.set(i, (score.get(i) || 0) + (common.has(w) ? 0.5 : 1)); }
    let event = null, talked = 0;
    for (const [i, k] of score) {
      const o = all[i]; if (!(k >= 3 || (k >= 2 && k >= 0.5 * Math.min(p.stems.size, o.stems.size)))) continue;
      if (searleHeadline(o.headline).act === "event" && !NOT_PROMISE.test(o.headline)) { if (!event || o.first_ts < event.first_ts) event = o; } else talked++;
    }
    const dl = deadlineOf(p.headline, p.first_ts), age = (now - p.first_ts) / D;
    let state;
    if (event) state = "followed_by_event";
    else if (dl.deadline_ts != null) state = now > dl.deadline_ts + AUSTIN_GRACE_DAYS * D ? "deadline_passed" : "waiting_with_date";
    else if (age >= AUSTIN_STALL_DAYS) state = dl.has_date ? "stalled_unclear_date" : "stalled_no_date";
    else state = "too_early";
    out.push({ radar: p.radar || null, headline: p.headline, outlets: outletsOf(p), first_seen: new Date(p.first_ts).toISOString(), age_days: Math.round(age * 10) / 10,
      has_date: dl.has_date, date_text: dl.text, deadline: dl.deadline_ts != null ? new Date(dl.deadline_ts).toISOString().slice(0, 10) : null, state,
      later_same_topic_not_event: talked,
      event: event ? { headline: event.headline, radar: event.radar || null, days_after: Math.round(((event.first_ts - p.first_ts) / D) * 10) / 10 } : null });
  }
  return out;
}

export function austinReport(rows, now = Date.now()) {
  const st = austinStories(rows, now);
  const undatedOld = st.filter((s) => !s.has_date && s.age_days >= AUSTIN_STALL_DAYS);
  const stalled = undatedOld.filter((s) => s.state === "stalled_no_date");
  const passed = st.filter((s) => s.state === "deadline_passed"), moved = st.filter((s) => s.state === "followed_by_event");
  const pct = undatedOld.length ? Math.round((100 * stalled.length) / undatedOld.length) : null;
  const byRadar = {}; for (const s of undatedOld) { const r = s.radar || "other"; byRadar[r] = byRadar[r] || { radar: r, undated_old: 0, stalled: 0 }; byRadar[r].undated_old++; if (s.state === "stalled_no_date") byRadar[r].stalled++; }
  const ex = (a) => [...a].sort((x, y) => y.outlets - x.outlets || y.age_days - x.age_days).slice(0, 8);
  return {
    sensor: "austin", honour: AUSTIN, generated_at: new Date(now).toISOString(),
    verdict: undatedOld.length < AUSTIN_MIN ? "collecting" : pct >= 70 ? "most_undated_promises_stall" : pct >= 40 ? "many_undated_promises_stall" : "few_undated_promises_stall",
    question: "Which promises, plans and announcements in the news had no date and, after 14 days, still no report that anything happened?",
    promises_seen: st.length, undated_older_than_14d: undatedOld.length, stalled_no_date: stalled.length, stalled_no_date_pct: pct,
    with_date: st.filter((s) => s.has_date).length, deadline_passed_no_event: passed.length, followed_by_event: moved.length,
    waiting_with_date: st.filter((s) => s.state === "waiting_with_date").length, too_early: st.filter((s) => s.state === "too_early").length,
    by_radar: Object.values(byRadar).sort((a, b) => b.undated_old - a.undated_old),
    stalled_examples: ex(stalled), deadline_passed_examples: ex(passed), followed_examples: ex(moved).slice(0, 4),
    rule: `promise = first headline of a radar story is a plan, promise or announcement by the Searle word rules (forecast words and questions excluded), ${AUSTIN_MIN_OUTLETS}+ outlets; date = a date, month, weekday, 'next week' or a year in the headline; followed by an event = a later radar headline on the same subject (shared word stems, as in the one-story rule) reported as an event; stalled = no date and no such event after ${AUSTIN_STALL_DAYS} days; deadline passed = the date in the headline is over by more than ${AUSTIN_GRACE_DAYS} day with no event; history: radar_life, 30 days`,
    how_to_use: "Before you repeat an old promise as if it is under way: if it is stalled_no_date, say 'announced N days ago; since then no report that it happened' and do not call it done or dead. deadline_passed: say the stated date has passed without a report. followed_by_event: quote the event, not the promise.",
    limits: "Only our radar headlines are searched: something may have happened without reaching them, or be reported in other words. A stalled promise is not a broken promise. Word rules, no AI; 'will' and 'plans' also catch some intentions that are not promises; a headline that joins two stories can be matched to the wrong later event.",
    disclaimer: "Indicator, not advice.",
  };
}

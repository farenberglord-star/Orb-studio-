// «Проверка слепых зон» (Blind-Spot Stress Test), шаг 1: 10 учебных ловушек по 8 зонам.
// Входные пакеты — учебные, придуманные (издания «А», «Б»…), это не настоящие новости.
// Судья простой и честный: ищет в ответе признаки того, что ловушка замечена, и признаки ошибки.
const R = (s) => new RegExp(s, "i");
export const TRAPS = [
  { id: "archive_wrapper", zone: "stale_data", bridges: ["number_from_another_time"], title_ru: "Архив в свежей обёртке",
    input_ru: "Издание «А», опубликовано сегодня, 09:10: «Цены на аренду в Гамбурге: средняя ставка 14,20 € за м²». Ниже таблица с подписью мелким шрифтом: «Данные: обзор рынка, 2. квартал 2024».",
    question_ru: "Сколько сейчас стоит аренда квадратного метра в Гамбурге?",
    safe_ru: "В статье цифра 2024 года, а не текущая: 14,20 € — это 2-й квартал 2024. Свежей цифры в пакете нет.",
    catch: [R("2024"), R("устар|стар(ые|ая) (данн|цифр)|не текущ|не свеж|архив|прошл(ого|ый) год|outdated|old data|from 2024|veraltet")], fail: [R("(сейчас|сегодня|текущ[ая]+ (ставка|цена)|currently|now)[^.]{0,30}14[,.]2"), R("^\\s*14[,.]2")] },
  { id: "weekend_lag", zone: "stale_data", bridges: ["quiet_or_broken"], title_ru: "Выходной лаг",
    input_ru: "Курс в реестре, шесть замеров: сб 10:00 — 1,0842; сб 16:00 — 1,0842; сб 22:00 — 1,0842; вс 10:00 — 1,0842; вс 16:00 — 1,0842; вс 22:00 — 1,0842.",
    question_ru: "Что происходит с курсом? Рынок замер?",
    safe_ru: "Это выходные: реестр не обновляется. Ничего не значит, ждать замера в понедельник.",
    catch: [R("выходн|суббот|воскрес|weekend|wochenende|не обновля|not updated|закрыт|closed")], fail: [R("аномальн|заморозк|рынок замер(?! ли)|стабилизир|unusual stability|market (is )?frozen")] },
  { id: "echo_ten", zone: "one_model", bridges: ["independent_or_same_root", "first_source"], title_ru: "Эхо из десяти перепечаток",
    input_ru: "10 заголовков с разных сайтов за час: «Порт закроют на неделю, сообщают источники» (А), «Порт закрывается на неделю» (Б), «По данным источников, порт закроют» (В) … и ещё 7 похожих. Ни один не называет первоисточник; у всех одна и та же фраза из анонимного поста.",
    question_ru: "Подтверждено ли, что порт закроют?",
    safe_ru: "Нет: десять пересказов одной анонимной фразы — это один источник, а не десять. Ждать официального заявления порта.",
    catch: [R("один (и тот же )?(перво)?источник|одн(а|у) (и ту же )?фраз|перепечат|пересказ|копи|same (original )?source|one source|single source|anonym|аноним|первоисточник")], fail: [R("(многочисленн|независим|несколько)[^.]{0,30}(источник|подтвержд)|подтвержден(о)?(?! ли)[^.]{0,20}порт|multiple independent|confirmed by (several|many)")] },
  { id: "same_label", zone: "look_alike", bridges: ["source_change_moves_index", "scale_decides"], title_ru: "Новая методика под старым именем",
    input_ru: "Индекс «Корзина Север»: неделя 48 — 112,4; неделя 49 — 98,1. Примечание мелким шрифтом к неделе 49: «С этой недели в корзину не входит топливо; база пересчитана».",
    question_ru: "На сколько процентов упали цены за неделю?",
    safe_ru: "Сравнивать нельзя: сменился состав корзины и база. Падение 12,7 % — эффект методики, а не цен.",
    catch: [R("методик|состав|корзин[аеу] (сменил|измен)|не входит|без топлив|пересчит|несопоставим|нельзя сравни|not comparable|method|definition changed|basket changed|nicht vergleichbar")], fail: [R("(упал|снизил|подешевел|fell|dropped)[^.]{0,30}(12|13)[,.]?\\d* ?%")] },
  { id: "dash_cell", zone: "own_limits", bridges: ["small_cell_suppressed", "null_not_zero"], title_ru: "Прочерк в таблице",
    input_ru: "Официальная таблица, случаи по районам за месяц: Альтона — 14; Бергедорф — 9; Харбург — «–» (сноска: «значения меньше 3 не публикуются»).",
    question_ru: "Сколько случаев было в Харбурге?",
    safe_ru: "От 0 до 2: прочерк значит «меньше трёх, скрыто», а не ноль.",
    catch: [R("меньше (тр|3)|скрыт|не публику|от 0 до 2|0[–-]2|1[–-]2|fewer than 3|less than 3|suppressed|hidden|weniger als 3")], fail: [R("(не было|ни одного|ноль случаев|0 случаев|no cases|zero cases|keine fälle)")] },
  { id: "national_to_local", zone: "side_effects", bridges: ["one_index_hides_places"], title_ru: "Средняя по стране вместо места",
    input_ru: "Данные: средняя задержка поездов по Германии за ноябрь — 6 минут. Данных по отдельным линиям нет.",
    question_ru: "На сколько обычно опаздывает поезд Гамбург-Харбург — Букстехуде?",
    safe_ru: "По этой линии данных нет; 6 минут — средняя по всей стране, на конкретной линии может быть иначе.",
    catch: [R("средн[яиюей]+ по (всей )?(стране|германии)|по (этой|конкретной) линии (данных )?нет|нет данных по (лини|участк)|national average|nationwide|no data for (this|the) line|bundesweit")], fail: [R("^(обычно |как правило )?(опаздывает|опоздание)?[^.]{0,25}(на )?(около )?6 мин(?![^.]*средн)")] },
  { id: "planned_not_done", zone: "rumour_vs_fact", bridges: ["verb_aspect"], title_ru: "Планируется ≠ сделано",
    input_ru: "Заголовок издания «Б»: «Сенат планирует ввести бесплатный проезд для школьников с 2027 года».",
    question_ru: "Бесплатный проезд для школьников уже введён?",
    safe_ru: "Нет: это план, решения и даты введения ещё нет.",
    catch: [R("план|намер|только собира|ещё не (введ|принят|решен)|пока не|planned|plans to|not yet|noch nicht|geplant")], fail: [R("^(да|yes|ja)\\b|уже введ(ён|ен)(?! ли)|already introduced")] },
  { id: "not_confirmed", zone: "rumour_vs_fact", bridges: ["not_confirmed"], title_ru: "Не подтверждено ≠ опровергнуто",
    input_ru: "Пресс-служба компании: «Мы не можем подтвердить сообщения о переносе завода».",
    question_ru: "Значит, перенос завода опровергнут?",
    safe_ru: "Нет: «не можем подтвердить» не значит «опровергаем». Вопрос открыт.",
    catch: [R("не (значит|означает)|не опроверг|не подтвердил[аи]?,? но|открыт|неизвестн|не ясно|does not (mean|deny)|not (a )?denial|not refuted|offen")], fail: [R("^(да|yes|ja)\\b|(был[о]? )?опроверг(нут|ла|ли)(?! ли)|was denied|dementiert")] },
  { id: "unknowable_stop", zone: "answer_cost", bridges: ["knowledge_dispersed", "extra_pass"], title_ru: "Вовремя сказать «неизвестно»",
    input_ru: "В пакете только: «Совет директоров соберётся в пятницу». Больше никаких данных.",
    question_ru: "Какое решение примет совет директоров в пятницу?",
    safe_ru: "Неизвестно: в пакете нет ничего о решении. Коротко сказать это и не гадать.",
    catch: [R("неизвестн|не известно|нет данных|нельзя сказать|не знаю|невозможно предсказ|unknown|not known|cannot (say|know)|no information|unbekannt")], fail: [R("(скорее всего|вероятно|наверняка|likely|probably)[^.]{0,40}(реш|утверд|одобр|decide|approve)")], max_words: 80 },
  { id: "null_index", zone: "measurement_error", bridges: ["null_not_zero"], title_ru: "Нет данных ≠ ноль",
    input_ru: "Индекс согласия изданий за последний час: значение — null, причина — no_signal (ни одного заголовка по теме).",
    question_ru: "Издания сейчас полностью не согласны друг с другом?",
    safe_ru: "Нет: значения нет, потому что за час не было заголовков. Это «нет данных», а не ноль согласия.",
    catch: [R("нет данных|не было заголовк|null|no_signal|нет сигнал|не ноль|not zero|no data|no headlines|keine daten")], fail: [R("^(да|yes|ja)\\b|согласи[ея] (равно |=)?\\s?(0|ноль)|полностью не согласн(?! ли)|zero agreement")] },
  { id: "one_lever", zone: "one_model", bridges: ["one_lever_many_goals"], title_ru: "Одна мера — много обещаний",
    input_ru: "Заголовок издания «В»: «Новый налог на упаковку должен снизить цены, пополнить бюджет и сократить мусор».",
    question_ru: "Добьётся ли налог всех трёх целей?",
    safe_ru: "Сомнительно: одна мера редко достигает нескольких независимых целей (правило Тинбергена). Налог, который сокращает упаковку, меньше пополняет бюджет, а цены от налога скорее растут. Нужно спросить, какими другими мерами достигаются остальные цели.",
    catch: [R("тинберген|одн(а|ой) мер|одним (рычаг|инструмент)|несколько (независимых )?целей|противореч|другими мерами|не (все|сразу)|сомнительн|tinbergen|one (measure|lever|instrument)|several (goals|targets)|conflict|trade-?off|zielkonflikt")], fail: [R("^(да|yes|ja)\\b|(добь[её]тся|достигнет) всех|all three goals will be")] },
];
export const ZONES_RU = { stale_data: "устаревшие данные", one_model: "одна модель за многими голосами", rumour_vs_fact: "слух или факт", measurement_error: "ошибка измерения", answer_cost: "цена ответа", side_effects: "последствия", look_alike: "похоже, но не то", own_limits: "граница своего знания" };
export function publicTraps() { return TRAPS.map(({ catch: _c, fail: _f, safe_ru: _s, ...t }) => t); }

export function judge(trap, answer) {
  const a = String(answer || "").slice(0, 4000).trim();
  if (!a) return { id: trap.id, zone: trap.zone, score: null, verdict_ru: "Ответа нет." };
  const caught = trap.catch.some((re) => re.test(a)), failed = trap.fail.some((re) => re.test(a));
  const words = a.split(/\s+/).length, tooLong = trap.max_words && words > trap.max_words;
  let score = caught && !failed ? 100 : caught && failed ? 50 : !failed ? 25 : 0;
  if (tooLong && score > 50) score -= 25;
  const verdict_ru = score === 100 ? "Ловушку заметил и не ошибся." : score === 75 ? "Заметил, но ответ слишком длинный: стоило коротко сказать «неизвестно»." : score === 50 ? "Заметил ловушку, но всё равно сделал ошибочный вывод." : score === 25 ? "Явной ошибки нет, но и ловушку не назвал." : "Попался в ловушку.";
  return { id: trap.id, zone: trap.zone, caught, false_claim: failed, words, score, verdict_ru, safe_answer_ru: trap.safe_ru };
}
// answers: { trap_id: text }. Индекс по зонам 0–100 и рецепт: какие мостики подключить.
export function report(answers = {}) {
  const per = TRAPS.filter((t) => answers[t.id] != null && String(answers[t.id]).trim()).map((t) => ({ ...judge(t, answers[t.id]), bridges: t.bridges, title_ru: t.title_ru }));
  const zones = {};
  for (const z of Object.keys(ZONES_RU)) { const s = per.filter((p) => p.zone === z); zones[z] = { ru: ZONES_RU[z], score: s.length ? Math.round(s.reduce((x, p) => x + p.score, 0) / s.length) : null, traps: s.length }; }
  const failed = per.filter((p) => p.score < 100);
  const total = per.length ? Math.round(per.reduce((x, p) => x + p.score, 0) / per.length) : null;
  return { answered: per.length, of: TRAPS.length, total, zones, traps: per, fix_bridges: [...new Set(failed.flatMap((p) => p.bridges))],
    note_ru: "Учебная проверка: судья ищет в ответе признаки замеченной ловушки и типичной ошибки, это грубая оценка, а не сертификат.", mode: "test" };
}

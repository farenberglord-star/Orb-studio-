// СГЕНЕРИРОВАНО tools/crystals.py из tools/crystals_data.py — правьте данные там.
export const CRYSTAL_ZONES = ["stale_data", "one_model", "rumour_vs_fact", "measurement_error", "answer_cost", "side_effects", "look_alike", "own_limits"];
export const CRYSTAL_BUILT_ZONE = {"codd": "measurement_error", "simpson": "one_model", "searle": "rumour_vs_fact", "duckworth": "stale_data", "trevisan": "answer_cost", "bertsekas": "answer_cost", "rabin": "measurement_error", "frankfurt": "rumour_vs_fact", "hamilton": "answer_cost", "mikrin": "stale_data", "polyak": "measurement_error", "park": "rumour_vs_fact", "kahneman": "measurement_error", "ziv": "stale_data", "cox": "stale_data", "halpern": "one_model", "howard": "answer_cost", "leamer": "one_model", "baird": "measurement_error", "lyberg": "measurement_error", "hagenauer": "measurement_error", "kasperson": "side_effects", "schmidt": "rumour_vs_fact", "cohen_s": "side_effects", "newcomb": "measurement_error", "pareto": "measurement_error", "pearson": "measurement_error", "cohen": "measurement_error", "harman": "own_limits", "frege": "look_alike"};
export const CRYSTALS = [
{
"id": "belnap",
"name": "Nuel Belnap",
"name_ru": "Нуэль Белнап",
"years": "1930–2024",
"wiki": "https://en.wikipedia.org/wiki/Nuel_Belnap",
"zone": "stale_data",
"idea": {
"en": "Temporal and branching-time logic: whether a statement is true depends on the moment it is made.",
"ru": "Временна́я логика: истинность утверждения зависит от момента, когда оно сделано.",
"de": "Zeitlogik: ob eine Aussage wahr ist, hängt vom Zeitpunkt ab."
},
"rule": "Attach a time to every claim you repeat; a true sentence from yesterday may be false today.",
"needs": {
"code": "covered",
"note": "the Cox and Hagenauer sensors already show the age of stories and when labels go stale",
"covered_by": "cox"
}
},
{
"id": "astrom",
"name": "Karl Johan Åström",
"name_ru": "Карл Юхан Острём",
"years": "1934–2026",
"wiki": "https://en.wikipedia.org/wiki/Karl_Johan_Åström",
"zone": "stale_data",
"idea": {
"en": "Self-tuning (adaptive) control: the model is re-estimated with every new measurement.",
"ru": "Самонастраивающиеся регуляторы: модель пересчитывается по каждому новому измерению.",
"de": "Selbsteinstellende Regler: das Modell wird mit jeder neuen Messung neu geschätzt."
},
"rule": "Update your estimate with each new data point instead of keeping the first one.",
"needs": {
"code": "covered",
"note": "the Polyak sensor already separates noise from real shifts",
"covered_by": "polyak"
}
},
{
"id": "minker",
"name": "Jack Minker",
"name_ru": "Джек Минкер",
"years": "1927–2021",
"wiki": "https://en.wikipedia.org/wiki/Jack_Minker",
"zone": "stale_data",
"idea": {
"en": "Non-monotonic reasoning and deductive databases: a conclusion can be withdrawn when new facts arrive.",
"ru": "Немонотонные рассуждения: вывод можно отозвать, когда приходят новые факты.",
"de": "Nichtmonotones Schließen: ein Schluss kann zurückgenommen werden, wenn neue Fakten kommen."
},
"rule": "Mark conclusions as 'holds until new facts arrive' and be ready to retract them.",
"needs": {
"code": "covered",
"note": "Harman sensor, after_correction.minker: radar stories followed by a denial or correction within 72 h and the median hours until the withdrawal; bridge withdrawable_conclusions",
"covered_by": "harman"
}
},
{
"id": "groenendijk",
"name": "Jeroen Groenendijk",
"name_ru": "Йерун Грунендейк",
"years": "1949–2023",
"wiki": "https://en.wikipedia.org/wiki/Jeroen_Groenendijk",
"zone": "stale_data",
"idea": {
"en": "Dynamic semantics: the meaning of an utterance is the change it makes to the information state.",
"ru": "Динамическая семантика: смысл высказывания — это то, как оно меняет состояние информации.",
"de": "Dynamische Semantik: Bedeutung ist die Änderung des Informationsstands."
},
"rule": "Read each new message as an update to what you knew, not as an isolated fact.",
"needs": {
"code": "covered",
"note": "the Cox and Hagenauer sensors already show the age of stories and when labels go stale",
"covered_by": "cox"
}
},
{
"id": "dagum",
"name": "Estelle Bee Dagum",
"name_ru": "Эстель Би Дагум",
"years": "1935–2026",
"wiki": "https://en.wikipedia.org/wiki/Estelle_Bee_Dagum",
"zone": "stale_data",
"idea": {
"en": "X-11-ARIMA: seasonal adjustment and real-time estimates of the trend of a time series.",
"ru": "Метод X-11-ARIMA: сезонная корректировка и оценка тренда временного ряда в реальном времени.",
"de": "X-11-ARIMA: Saisonbereinigung und Echtzeit-Trendschätzung von Zeitreihen."
},
"rule": "Before calling a rise news, check whether it is the usual seasonal or daily rhythm.",
"needs": {
"code": "covered",
"note": "sensor dagum: per radar, the share of movement that is the usual time-of-day and weekday rhythm and the latest level against the usual for this hour; bridge remove_the_rhythm_first",
"covered_by": "dagum"
}
},
{
"id": "lorden",
"name": "Gary Lorden",
"name_ru": "Гэри Лорден",
"years": "1941–2023",
"wiki": "https://en.wikipedia.org/wiki/Gary_Lorden",
"zone": "stale_data",
"idea": {
"en": "Quickest change detection: noticing as early as possible that data started to follow a different law.",
"ru": "Быстрое обнаружение изменений: как можно раньше заметить, что данные начали подчиняться другим законам.",
"de": "Schnellste Änderungserkennung: früh bemerken, dass Daten einem anderen Gesetz folgen."
},
"rule": "Watch for a change of regime, not only for single outliers.",
"needs": {
"code": "covered",
"note": "the Polyak sensor already separates noise from real shifts",
"covered_by": "polyak"
}
},
{
"id": "sims",
"name": "Christopher A. Sims",
"name_ru": "Кристофер Симс",
"years": "1942–2026",
"wiki": "https://en.wikipedia.org/wiki/Christopher_A._Sims",
"zone": "stale_data",
"idea": {
"en": "Vector autoregressions: models of many economic series updated as fresh data come in (Nobel prize 2011).",
"ru": "Векторные авторегрессии: модели многих экономических рядов, которые обновляются по свежим данным (Нобелевская премия 2011).",
"de": "Vektorautoregressionen: Modelle vieler Wirtschaftsreihen, laufend mit frischen Daten aktualisiert (Nobelpreis 2011)."
},
"rule": "Look at several related series together; one series alone hides how shocks spread.",
"needs": {
"code": "blocked_rule",
"note": "'one series moves after another' is close to a forecast, which Orb Studio does not publish"
}
},
{
"id": "ljung",
"name": "Greta M. Ljung",
"name_ru": "Грета Льюнг",
"years": "1941–2024",
"wiki": "https://en.wikipedia.org/wiki/Greta_M._Ljung",
"zone": "stale_data",
"idea": {
"en": "The Ljung–Box test: are a model's leftover errors still patterned, i.e. has the model stopped describing the data?",
"ru": "Тест Льюнг–Бокса: остались ли в ошибках модели закономерности, то есть не перестала ли модель описывать данные.",
"de": "Ljung-Box-Test: zeigen die Restfehler eines Modells noch Muster?"
},
"rule": "If your errors repeat in a pattern, your model is out of date.",
"needs": {
"code": "covered",
"note": "the Polyak sensor already separates noise from real shifts",
"covered_by": "polyak"
}
},
{
"id": "tiao",
"name": "George C. Tiao",
"name_ru": "Джордж Тяо",
"years": "1933–2026",
"wiki": "https://en.wikipedia.org/wiki/George_C._Tiao",
"zone": "stale_data",
"idea": {
"en": "Time-series analysis and intervention analysis: measuring how an event changed a series.",
"ru": "Анализ временных рядов и анализ вмешательств: как событие изменило ряд.",
"de": "Zeitreihen- und Interventionsanalyse: wie ein Ereignis eine Reihe verändert hat."
},
"rule": "Separate the effect of a single event from the ongoing trend before you explain a change.",
"needs": {
"code": "covered",
"note": "sensor dagum covers the rhythm half (separate the usual pattern from what is left); the single-event intervention half (effect of one dated event on a series) is not built",
"covered_by": "dagum"
}
},
{
"id": "cleveland",
"name": "William S. Cleveland",
"name_ru": "Уильям Кливленд",
"years": "1943–2026",
"wiki": "https://en.wikipedia.org/wiki/William_S._Cleveland",
"zone": "stale_data",
"idea": {
"en": "LOESS smoothing and the science of graphs: let the data show its local shape without a rigid formula.",
"ru": "Сглаживание LOESS и наука о графиках: пусть данные показывают свою форму без жёсткой формулы.",
"de": "LOESS-Glättung und Grafikforschung: Daten ihre lokale Form zeigen lassen."
},
"rule": "Look at the smoothed local trend before drawing a straight line through the data.",
"needs": {
"code": "covered",
"note": "the Polyak sensor already separates noise from real shifts",
"covered_by": "polyak"
}
},
{
"id": "welch",
"name": "Lloyd R. Welch",
"name_ru": "Ллойд Уэлч",
"years": "1927–2023",
"wiki": "https://en.wikipedia.org/wiki/Lloyd_R._Welch",
"zone": "stale_data",
"idea": {
"en": "The Baum–Welch algorithm: estimating the hidden state of a system from a stream of observations.",
"ru": "Алгоритм Баума–Уэлча: оценка скрытого состояния системы по потоку наблюдений.",
"de": "Baum-Welch-Algorithmus: verborgenen Zustand aus einer Beobachtungsfolge schätzen."
},
"rule": "What you see is a noisy trace of a hidden state; estimate the state, do not just repeat the trace.",
"needs": {
"code": "covered",
"note": "the Polyak sensor already separates noise from real shifts",
"covered_by": "polyak"
}
},
{
"id": "shumway",
"name": "Robert H. Shumway",
"name_ru": "Роберт Шамвей",
"years": "1936–2025",
"wiki": "https://en.wikipedia.org/wiki/Robert_H._Shumway",
"zone": "stale_data",
"idea": {
"en": "Time-series analysis, including state-space models and the handling of missing observations.",
"ru": "Анализ временных рядов, в том числе модели пространства состояний и пропуски наблюдений.",
"de": "Zeitreihenanalyse, Zustandsraummodelle und fehlende Beobachtungen."
},
"rule": "A gap in a series is information too: say what is missing instead of filling it silently.",
"needs": {
"code": "covered",
"note": "the Polyak sensor already separates noise from real shifts",
"covered_by": "polyak"
}
},
{
"id": "zdonik",
"name": "Stanley Zdonik",
"name_ru": "Стэнли Здоник",
"years": "1947–2026",
"wiki": "https://en.wikipedia.org/wiki/Stanley_Zdonik",
"zone": "stale_data",
"idea": {
"en": "Stream processing systems: data is a continuous flow to be processed as it arrives, not a frozen snapshot.",
"ru": "Потоковая обработка данных: данные — непрерывный поток, а не застывший снимок.",
"de": "Datenstromsysteme: Daten als laufender Strom, nicht als eingefrorener Schnappschuss."
},
"rule": "Ask how old your snapshot is; the stream has moved on since.",
"needs": {
"code": "covered",
"note": "the Cox and Hagenauer sensors already show the age of stories and when labels go stale",
"covered_by": "cox"
}
},
{
"id": "belady",
"name": "László Bélády",
"name_ru": "Ласло Белади",
"years": "1928–2021",
"wiki": "https://en.wikipedia.org/wiki/László_Bélády",
"zone": "stale_data",
"idea": {
"en": "Cache replacement: the best item to evict is the one needed furthest in the future (Bélády's algorithm).",
"ru": "Замещение в кэше: выбрасывать стоит то, что понадобится позже всего (алгоритм Белади).",
"de": "Cache-Ersetzung: verdränge, was am spätesten wieder gebraucht wird."
},
"rule": "Keep in your context what you will need next, drop what you will not.",
"needs": {
"code": "covered",
"note": "the Cox and Hagenauer sensors already show the age of stories and when labels go stale",
"covered_by": "cox"
}
},
{
"id": "roggen",
"name": "Ingar Roggen",
"name_ru": "Ингар Рогген",
"years": "1934–2023",
"wiki": "https://en.wikipedia.org/wiki/Ingar_Roggen",
"zone": "stale_data",
"idea": {
"en": "Logic of time in sociology: social facts are tied to moments and sequences.",
"ru": "Логика времени в социологии: социальные факты привязаны к моментам и последовательностям.",
"de": "Zeitlogik in der Soziologie: soziale Tatsachen sind an Zeitpunkte gebunden."
},
"rule": "Keep the order of events; a correct fact in the wrong order misleads.",
"needs": {
"code": "covered",
"note": "the Cox and Hagenauer sensors already show the age of stories and when labels go stale",
"covered_by": "cox"
}
},
{
"id": "jury",
"name": "Eliahu I. Jury",
"name_ru": "Элиаху Джури",
"years": "1923–2020",
"wiki": "https://en.wikipedia.org/wiki/Eliahu_I._Jury",
"zone": "stale_data",
"idea": {
"en": "Digital signal processing and the Jury stability test for discrete-time systems.",
"ru": "Цифровая обработка сигналов и критерий устойчивости Джури для дискретных систем.",
"de": "Digitale Signalverarbeitung und das Jury-Stabilitätskriterium."
},
"rule": "Check whether a sequence of updates settles down or keeps amplifying itself.",
"needs": {
"code": "covered",
"note": "the Polyak sensor already separates noise from real shifts",
"covered_by": "polyak"
}
},
{
"id": "wonham",
"name": "W. M. Wonham",
"name_ru": "Уолтер Уонэм",
"years": "1934–2023",
"wiki": "https://en.wikipedia.org/wiki/W._M._Wonham",
"zone": "stale_data",
"idea": {
"en": "Stochastic filtering (the Wonham filter): updating the estimate of a state with each new noisy observation.",
"ru": "Стохастическая фильтрация (фильтр Уонэма): оценка состояния обновляется по каждому новому шумному наблюдению.",
"de": "Stochastische Filterung (Wonham-Filter): Zustandsschätzung mit jeder verrauschten Beobachtung."
},
"rule": "Weigh each new observation by how noisy it is, then update; do not replace the estimate wholesale.",
"needs": {
"code": "covered",
"note": "the Polyak sensor already separates noise from real shifts",
"covered_by": "polyak"
}
},
{
"id": "bonomi",
"name": "Andrea Bonomi",
"name_ru": "Андреа Бономи",
"years": "1940–2025",
"wiki": "https://en.wikipedia.org/wiki/Andrea_Bonomi_(philosopher)",
"zone": "stale_data",
"idea": {
"en": "Tense and aspect in language: how sentences are anchored to moments in time.",
"ru": "Время и вид в языке: как высказывания привязаны к моменту.",
"de": "Tempus und Aspekt: wie Sätze an Zeitpunkte gebunden sind."
},
"rule": "'Is', 'was' and 'will be' are different claims; keep the tense of the source.",
"needs": {
"code": "covered",
"note": "the Cox and Hagenauer sensors already show the age of stories and when labels go stale",
"covered_by": "cox"
}
},
{
"id": "rissanen",
"name": "Jorma Rissanen",
"name_ru": "Йорма Риссанен",
"years": "1932–2020",
"wiki": "https://en.wikipedia.org/wiki/Jorma_Rissanen",
"zone": "one_model",
"idea": {
"en": "Minimum description length: the best model is the one that describes the data most briefly.",
"ru": "Принцип минимальной длины описания: лучшая модель описывает данные короче всех.",
"de": "Minimale Beschreibungslänge: das beste Modell beschreibt die Daten am kürzesten."
},
"rule": "Prefer the explanation that needs fewest extra assumptions to cover the facts.",
"needs": {
"code": "covered",
"note": "the Ziv sensor already measures novelty by compression",
"covered_by": "ziv"
}
},
{
"id": "schmeidler",
"name": "David Schmeidler",
"name_ru": "Давид Шмейдлер",
"years": "1939–2022",
"wiki": "https://en.wikipedia.org/wiki/David_Schmeidler",
"zone": "own_limits",
"idea": {
"en": "Decisions under ambiguity: there may be no single 'true' probability model.",
"ru": "Решения в неопределённости: одной «настоящей» вероятностной модели может не быть.",
"de": "Entscheidungen bei Ambiguität: es gibt nicht immer ein einziges wahres Wahrscheinlichkeitsmodell."
},
"rule": "When probabilities are unknown, say so and give a range instead of one number.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already reports bounds over model choices",
"covered_by": "leamer"
}
},
{
"id": "mallows",
"name": "Colin Lingwood Mallows",
"name_ru": "Колин Мэллоус",
"years": "1930–2023",
"wiki": "https://en.wikipedia.org/wiki/Colin_Lingwood_Mallows",
"zone": "one_model",
"idea": {
"en": "Mallows's Cp: comparing regression models while penalising needless complexity.",
"ru": "Критерий Cp: сравнение регрессионных моделей со штрафом за лишнюю сложность.",
"de": "Mallows' Cp: Regressionsmodelle vergleichen, unnötige Komplexität bestrafen."
},
"rule": "A model that fits everything perfectly may only be memorising noise.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already reports bounds over model choices",
"covered_by": "leamer"
}
},
{
"id": "eicker",
"name": "Friedhelm Eicker",
"name_ru": "Фридхельм Айкер",
"years": "1927–2022",
"wiki": "https://en.wikipedia.org/wiki/Friedhelm_Eicker",
"zone": "one_model",
"idea": {
"en": "Robust (Eicker–Huber–White) standard errors: valid even when the assumed spread of the data is wrong.",
"ru": "Робастные стандартные ошибки: верны, даже если модель разброса данных ошибочна.",
"de": "Robuste Standardfehler: gültig, auch wenn die angenommene Streuung falsch ist."
},
"rule": "State uncertainty in a way that survives a wrong assumption about the noise.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already reports bounds over model choices",
"covered_by": "leamer"
}
},
{
"id": "titterington",
"name": "Mike Titterington",
"name_ru": "Майк Титтерингтон",
"years": "1945–2023",
"wiki": "https://en.wikipedia.org/wiki/Mike_Titterington",
"zone": "one_model",
"idea": {
"en": "Finite mixture models: the same observations can come from several hidden groups.",
"ru": "Модели смесей: одни и те же наблюдения могут происходить из нескольких скрытых групп.",
"de": "Mischungsmodelle: dieselben Beobachtungen können aus mehreren verborgenen Gruppen stammen."
},
"rule": "An average can hide two different groups; check whether the data is mixed.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "morrison",
"name": "Margaret Morrison",
"name_ru": "Маргарет Моррисон",
"years": "1954–2021",
"wiki": "https://en.wikipedia.org/wiki/Margaret_Morrison_(philosopher)",
"zone": "one_model",
"idea": {
"en": "Models as mediators: a model stands between theory and the world; it is not the world itself.",
"ru": "Модели как посредники: модель стоит между теорией и миром, а не является самим миром.",
"de": "Modelle als Vermittler: ein Modell steht zwischen Theorie und Welt."
},
"rule": "Say 'according to the model' when you report a model's output.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already reports bounds over model choices",
"covered_by": "leamer"
}
},
{
"id": "leonard",
"name": "Thomas H. Leonard",
"name_ru": "Томас Леонард",
"years": "1948–2023",
"wiki": "https://en.wikipedia.org/wiki/Thomas_H._Leonard",
"zone": "one_model",
"idea": {
"en": "Bayesian methods and the role of prior assumptions in the conclusion.",
"ru": "Байесовские методы и роль исходных предположений в выводе.",
"de": "Bayes-Methoden und die Rolle der Vorannahmen."
},
"rule": "Name your starting assumptions; another start can lead to another conclusion.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already reports bounds over model choices",
"covered_by": "leamer"
}
},
{
"id": "friedman",
"name": "Michael Friedman",
"name_ru": "Майкл Фридман",
"years": "1947–2025",
"wiki": "https://en.wikipedia.org/wiki/Michael_Friedman_(philosopher)",
"zone": "one_model",
"idea": {
"en": "Dynamics of reason: the basic principles of science themselves change over time.",
"ru": "Динамика разума: базовые принципы науки сами меняются со временем.",
"de": "Dynamik der Vernunft: die Grundprinzipien der Wissenschaft wandeln sich."
},
"rule": "Today's framework is not eternal; say which framework your answer assumes.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "shapiro",
"name": "Samuel Sanford Shapiro",
"name_ru": "Сэмюэл Шапиро",
"years": "1930–2023",
"wiki": "https://en.wikipedia.org/wiki/Samuel_Sanford_Shapiro",
"zone": "one_model",
"idea": {
"en": "The Shapiro–Wilk test: can the data be treated as normally distributed at all?",
"ru": "Тест Шапиро–Уилка: можно ли вообще считать данные нормально распределёнными.",
"de": "Shapiro-Wilk-Test: dürfen die Daten als normalverteilt gelten?"
},
"rule": "Check the shape of the data before using averages and standard deviations.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "deely",
"name": "John J. Deely",
"name_ru": "Джон Дили",
"years": "1933–2025",
"wiki": "https://en.wikipedia.org/wiki/John_J._Deely",
"zone": "one_model",
"idea": {
"en": "Empirical Bayes: estimates are built from many similar cases, not from one rigid assumption.",
"ru": "Эмпирический байесовский подход: оценку строят по набору похожих случаев.",
"de": "Empirischer Bayes: Schätzungen aus vielen ähnlichen Fällen."
},
"rule": "Compare with similar past cases before judging one case.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "glejser",
"name": "Herbert Glejser",
"name_ru": "Герберт Глейзер",
"years": "1938–2024",
"wiki": "https://en.wikipedia.org/wiki/Herbert_Glejser",
"zone": "one_model",
"idea": {
"en": "The Glejser test: does the model describe the spread of the data correctly?",
"ru": "Тест Глейзера: правильно ли модель описывает разброс данных.",
"de": "Glejser-Test: beschreibt das Modell die Streuung richtig?"
},
"rule": "Check whether your uncertainty grows with the size of the numbers.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "hollander",
"name": "Myles Hollander",
"name_ru": "Майлз Холландер",
"years": "1941–2025",
"wiki": "https://en.wikipedia.org/wiki/Myles_Hollander",
"zone": "one_model",
"idea": {
"en": "Nonparametric statistics: conclusions without assuming a rigid model of the data.",
"ru": "Непараметрическая статистика: выводы без жёсткой модели данных.",
"de": "Nichtparametrische Statistik: Schlüsse ohne starres Modell."
},
"rule": "Use ranks and counts when you do not know the true shape of the data.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "massam",
"name": "Hélène Massam",
"name_ru": "Элен Массам",
"years": "–2020",
"wiki": "https://en.wikipedia.org/wiki/Hélène_Massam",
"zone": "one_model",
"idea": {
"en": "Graphical models: the structure of dependencies between variables can itself be uncertain.",
"ru": "Графические модели: сама структура связей между переменными может быть неопределённой.",
"de": "Graphische Modelle: auch die Abhängigkeitsstruktur kann unsicher sein."
},
"rule": "Do not assume you know which factors are connected; that is part of the question.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "dudley",
"name": "Richard M. Dudley",
"name_ru": "Ричард Дадли",
"years": "1938–2020",
"wiki": "https://en.wikipedia.org/wiki/Richard_M._Dudley",
"zone": "one_model",
"idea": {
"en": "Empirical processes: how far a sample can differ from the true distribution.",
"ru": "Эмпирические процессы: насколько выборка может отличаться от настоящего распределения.",
"de": "Empirische Prozesse: wie weit eine Stichprobe von der wahren Verteilung abweicht."
},
"rule": "A sample is not the population; say how large the sample was.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "kashyap",
"name": "Rangasami L. Kashyap",
"name_ru": "Рангасами Кашьяп",
"years": "1938–2022",
"wiki": "https://en.wikipedia.org/wiki/Rangasami_L._Kashyap",
"zone": "one_model",
"idea": {
"en": "Kashyap's criterion (KIC): choosing the best model among several candidates.",
"ru": "Критерий Кашьяпа (KIC): выбор лучшей модели из нескольких кандидатов.",
"de": "Kashyap-Kriterium: Auswahl des besten Modells unter mehreren."
},
"rule": "Compare at least two candidate explanations before you settle on one.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already reports bounds over model choices",
"covered_by": "leamer"
}
},
{
"id": "athans",
"name": "Michael Athans",
"name_ru": "Майкл Атанс",
"years": "1937–2020",
"wiki": "https://en.wikipedia.org/wiki/Michael_Athans",
"zone": "one_model",
"idea": {
"en": "Robust control: a controller that still works when the model of the system is inaccurate.",
"ru": "Робастное управление: регулятор работает, даже когда модель объекта неточна.",
"de": "Robuste Regelung: funktioniert auch bei ungenauem Modell."
},
"rule": "Prefer advice that still holds if your picture of the situation is somewhat wrong.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already reports bounds over model choices",
"covered_by": "leamer"
}
},
{
"id": "guesnerie",
"name": "Roger Guesnerie",
"name_ru": "Роже Геснери",
"years": "1943–2026",
"wiki": "https://en.wikipedia.org/wiki/Roger_Guesnerie",
"zone": "one_model",
"idea": {
"en": "Expectations and equilibria: with the same data, market expectations can settle on different equilibria.",
"ru": "Ожидания и равновесия: при одних и тех же данных ожидания рынка могут прийти к разным равновесиям.",
"de": "Erwartungen und Gleichgewichte: gleiche Daten, verschiedene Gleichgewichte."
},
"rule": "The same facts can support several outcomes; do not present one as inevitable.",
"needs": {
"code": "blocked_rule",
"note": "multiple equilibria of expectations would need forecasts"
}
},
{
"id": "goldman",
"name": "Alvin Goldman",
"name_ru": "Элвин Голдман",
"years": "1938–2024",
"wiki": "https://en.wikipedia.org/wiki/Alvin_Goldman",
"zone": "rumour_vs_fact",
"idea": {
"en": "Social epistemology: how knowledge passes through testimony and the media, and when that chain is reliable.",
"ru": "Социальная эпистемология: как знание передаётся через свидетельства и СМИ и когда эта цепочка надёжна.",
"de": "Soziale Erkenntnistheorie: Wissen durch Zeugnis und Medien."
},
"rule": "Ask how many independent witnesses stand behind a claim, not how many repeat it.",
"needs": {
"code": "covered",
"note": "check_headline already counts independent voices and agency echo",
"covered_by": "kahneman"
}
},
{
"id": "gettier",
"name": "Edmund Gettier",
"name_ru": "Эдмунд Геттиер",
"years": "1927–2021",
"wiki": "https://en.wikipedia.org/wiki/Edmund_Gettier",
"zone": "rumour_vs_fact",
"idea": {
"en": "Gettier cases: a justified true belief is not necessarily knowledge.",
"ru": "Случаи Геттиера: обоснованное и верное мнение ещё не обязательно знание.",
"de": "Gettier-Fälle: gerechtfertigte wahre Meinung ist nicht unbedingt Wissen."
},
"rule": "Check the path to a conclusion, not only the conclusion; a right answer for the wrong reason is fragile.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "woods",
"name": "John Woods",
"name_ru": "Джон Вудс",
"years": "1937–2024",
"wiki": "https://en.wikipedia.org/wiki/John_Woods_(logician)",
"zone": "rumour_vs_fact",
"idea": {
"en": "The logic of fallacies: common errors in the reasoning of real agents.",
"ru": "Логика ошибок: типичные ошибки в рассуждениях реальных агентов.",
"de": "Logik der Fehlschlüsse bei realen Akteuren."
},
"rule": "Before trusting an argument, name the step where it could go wrong.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "rescher",
"name": "Nicholas Rescher",
"name_ru": "Николас Решер",
"years": "1928–2024",
"wiki": "https://en.wikipedia.org/wiki/Nicholas_Rescher",
"zone": "rumour_vs_fact",
"idea": {
"en": "Coherence theory: a claim earns trust when it fits the rest of what is known.",
"ru": "Теория когерентности: утверждению можно доверять, если оно согласуется с остальными известными фактами.",
"de": "Kohärenztheorie: Vertrauen, wenn eine Aussage zum übrigen Wissen passt."
},
"rule": "Check a surprising claim against what other independent sources say.",
"needs": {
"code": "covered",
"note": "check_headline already counts independent voices and agency echo",
"covered_by": "kahneman"
}
},
{
"id": "harding",
"name": "Sandra Harding",
"name_ru": "Сандра Хардинг",
"years": "1935–2025",
"wiki": "https://en.wikipedia.org/wiki/Sandra_Harding",
"zone": "rumour_vs_fact",
"idea": {
"en": "Standpoint epistemology: who the source is shapes what it can see.",
"ru": "Эпистемология позиции: кто источник, влияет на то, что он может увидеть.",
"de": "Standpunkttheorie: die Position der Quelle prägt, was sie sieht."
},
"rule": "Note whose viewpoint a source represents and whose is missing.",
"needs": {
"code": "covered",
"note": "the Lyberg sensor already reports coverage gaps and silent feeds",
"covered_by": "lyberg"
}
},
{
"id": "bunge",
"name": "Mario Bunge",
"name_ru": "Марио Бунге",
"years": "1919–2020",
"wiki": "https://en.wikipedia.org/wiki/Mario_Bunge",
"zone": "rumour_vs_fact",
"idea": {
"en": "Scientific realism and the critique of pseudoscience.",
"ru": "Научный реализм и критика псевдонауки.",
"de": "Wissenschaftlicher Realismus und Kritik der Pseudowissenschaft."
},
"rule": "Ask whether a claim could be tested and whether it fits established science.",
"needs": {
"code": "covered",
"note": "the Park sensor already flags warning signs of bogus science",
"covered_by": "park"
}
},
{
"id": "laudan",
"name": "Larry Laudan",
"name_ru": "Ларри Лаудан",
"years": "1941–2022",
"wiki": "https://en.wikipedia.org/wiki/Larry_Laudan",
"zone": "rumour_vs_fact",
"idea": {
"en": "Against a simple line between 'science' and 'non-science': judge claims by their evidence, one by one.",
"ru": "Против простого деления на «науку» и «не науку»: оценивать утверждения по их доказательствам.",
"de": "Gegen eine einfache Grenze zwischen Wissenschaft und Nichtwissenschaft."
},
"rule": "Judge each claim on its evidence, not on the label of its source.",
"needs": {
"code": "covered",
"note": "the Park sensor already flags warning signs of bogus science",
"covered_by": "park"
}
},
{
"id": "agassi",
"name": "Joseph Agassi",
"name_ru": "Йосеф Агасси",
"years": "1927–2023",
"wiki": "https://en.wikipedia.org/wiki/Joseph_Agassi",
"zone": "rumour_vs_fact",
"idea": {
"en": "Critical rationalism (a student of Popper): science grows by criticising and testing ideas.",
"ru": "Критический рационализм (ученик Поппера): наука растёт через критику и проверку идей.",
"de": "Kritischer Rationalismus (Popper-Schüler): Wissen wächst durch Kritik."
},
"rule": "Look for what would prove a claim wrong, not only for what supports it.",
"needs": {
"code": "covered",
"note": "the Park sensor already flags warning signs of bogus science",
"covered_by": "park"
}
},
{
"id": "corcoran",
"name": "John Corcoran",
"name_ru": "Джон Коркоран",
"years": "1937–2021",
"wiki": "https://en.wikipedia.org/wiki/John_Corcoran_(logician)",
"zone": "rumour_vs_fact",
"idea": {
"en": "The difference between an argument and a proof.",
"ru": "Чем аргумент отличается от доказательства.",
"de": "Unterschied zwischen Argument und Beweis."
},
"rule": "Do not call a persuasive argument a proof.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "bealer",
"name": "George Bealer",
"name_ru": "Джордж Билер",
"years": "1944–2025",
"wiki": "https://en.wikipedia.org/wiki/George_Bealer",
"zone": "rumour_vs_fact",
"idea": {
"en": "Intuitions as evidence: how far an intuition can be trusted.",
"ru": "Интуиция как свидетельство: насколько ей можно доверять.",
"de": "Intuitionen als Evidenz: wie weit man ihnen trauen kann."
},
"rule": "Treat 'it seems obvious' as a starting point to check, not as evidence.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "frazier",
"name": "Kendrick Frazier",
"name_ru": "Кендрик Фрейзер",
"years": "1942–2022",
"wiki": "https://en.wikipedia.org/wiki/Kendrick_Frazier",
"zone": "rumour_vs_fact",
"idea": {
"en": "Editor of Skeptical Inquirer: public examination of paranormal and pseudoscientific claims.",
"ru": "Редактор журнала Skeptical Inquirer: публичный разбор паранормальных и псевдонаучных заявлений.",
"de": "Herausgeber des Skeptical Inquirer: Prüfung pseudowissenschaftlicher Behauptungen."
},
"rule": "Extraordinary claims need extraordinary evidence; ask for it.",
"needs": {
"code": "covered",
"note": "the Park sensor already flags warning signs of bogus science",
"covered_by": "park"
}
},
{
"id": "kripke",
"name": "Saul Kripke",
"name_ru": "Сол Крипке",
"years": "1940–2022",
"wiki": "https://en.wikipedia.org/wiki/Saul_Kripke",
"zone": "rumour_vs_fact",
"idea": {
"en": "Names refer to the thing itself, not to a description that happens to fit it.",
"ru": "Имя указывает на сам объект, а не на случайное описание этого объекта.",
"de": "Namen bezeichnen das Ding selbst, nicht eine zufällige Beschreibung."
},
"rule": "Treat 'Kyiv', 'Kiev' and 'Kiew' as one place, and check which person a title like 'the president' means today.",
"needs": {
"code": "blocked_analog",
"note": "Wikidata already links names to entities; needs a new angle, e.g. one story naming a place differently across feeds"
}
},
{
"id": "latour",
"name": "Bruno Latour",
"name_ru": "Бруно Латур",
"years": "1947–2022",
"wiki": "https://en.wikipedia.org/wiki/Bruno_Latour",
"zone": "rumour_vs_fact",
"idea": {
"en": "How a scientific fact is built in labs, papers and citations — and how trust in science can be restored.",
"ru": "Как в лаборатории рождается научный факт и как вернуть доверие к науке.",
"de": "Wie eine wissenschaftliche Tatsache entsteht und wie Vertrauen zurückkehrt."
},
"rule": "Before calling something a fact, find the chain of sources that made it one.",
"needs": {
"code": "needs_source",
"note": "an open source of citation chains behind news claims"
}
},
{
"id": "krausz",
"name": "Michael Krausz",
"name_ru": "Майкл Краус",
"years": "1942–2025",
"wiki": "https://en.wikipedia.org/wiki/Michael_Krausz",
"zone": "rumour_vs_fact",
"idea": {
"en": "Interpretation: one thing can admit several reasonable readings.",
"ru": "Толкование: у одного и того же может быть несколько разумных толкований.",
"de": "Interpretation: mehrere vernünftige Lesarten sind möglich."
},
"rule": "When a text is ambiguous, give the main readings instead of picking one silently.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "passeron",
"name": "Jean-Claude Passeron",
"name_ru": "Жан-Клод Пассерон",
"years": "1930–2026",
"wiki": "https://en.wikipedia.org/wiki/Jean-Claude_Passeron",
"zone": "rumour_vs_fact",
"idea": {
"en": "How the social sciences prove their claims, which always depend on context.",
"ru": "Как социальные науки доказывают утверждения, которые всегда зависят от контекста.",
"de": "Wie Sozialwissenschaften ihre Aussagen belegen."
},
"rule": "Name the context (place, time, group) in which a social claim was shown.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "tuomela",
"name": "Raimo Tuomela",
"name_ru": "Раймо Туомела",
"years": "1940–2020",
"wiki": "https://en.wikipedia.org/wiki/Raimo_Tuomela",
"zone": "rumour_vs_fact",
"idea": {
"en": "Philosophy of science and social action: from hypothesis and data to a justified conclusion.",
"ru": "Философия науки и социального действия: как из гипотезы и данных получается обоснованный вывод.",
"de": "Vom Hypothese und Daten zum begründeten Schluss."
},
"rule": "Keep hypothesis, data and conclusion apart when you explain.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "decruz",
"name": "Helen De Cruz",
"name_ru": "Хелен Де Круз",
"years": "1978–2025",
"wiki": "https://en.wikipedia.org/wiki/Helen_De_Cruz",
"zone": "rumour_vs_fact",
"idea": {
"en": "Experimental philosophy and the cognitive science of belief.",
"ru": "Экспериментальная философия и когнитивная наука о верованиях.",
"de": "Experimentelle Philosophie und Kognitionswissenschaft des Glaubens."
},
"rule": "People's beliefs follow recognisable mental habits; check yours too.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "higham",
"name": "Nicholas Higham",
"name_ru": "Николас Хайэм",
"years": "1961–2024",
"wiki": "https://en.wikipedia.org/wiki/Nicholas_Higham",
"zone": "measurement_error",
"idea": {
"en": "Accuracy and stability of numerical algorithms: rounding errors can grow through a calculation.",
"ru": "Точность численных алгоритмов: ошибки округления могут нарастать по ходу расчёта.",
"de": "Genauigkeit numerischer Algorithmen: Rundungsfehler können wachsen."
},
"rule": "Do not report more digits than the inputs justify.",
"needs": {
"code": "covered",
"note": "the Baird sensor already traces units and cross-checks numbers",
"covered_by": "baird"
}
},
{
"id": "hambleton",
"name": "Ronald K. Hambleton",
"name_ru": "Рональд Хамблтон",
"years": "1943–2022",
"wiki": "https://en.wikipedia.org/wiki/Ronald_K._Hambleton",
"zone": "measurement_error",
"idea": {
"en": "Item response theory: how reliable a score from a test is.",
"ru": "Теория ответа на задания: насколько надёжна оценка по тесту.",
"de": "Item-Response-Theorie: wie verlässlich ein Testwert ist."
},
"rule": "A score comes with a margin of error; quote it.",
"needs": {
"code": "covered",
"note": "the Kahneman sensor already audits the noise of AI judgements",
"covered_by": "kahneman"
}
},
{
"id": "babuska",
"name": "Ivo Babuška",
"name_ru": "Иво Бабушка",
"years": "1926–2023",
"wiki": "https://en.wikipedia.org/wiki/Ivo_Babuška",
"zone": "measurement_error",
"idea": {
"en": "Adaptive numerical methods and a posteriori error estimates for finite elements.",
"ru": "Адаптивные численные методы и апостериорные оценки погрешности метода конечных элементов.",
"de": "Adaptive numerische Verfahren und a-posteriori-Fehlerschätzung."
},
"rule": "After computing an answer, estimate how wrong it could be.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "mislevy",
"name": "Robert J. Mislevy",
"name_ru": "Роберт Мислеви",
"years": "1950–2025",
"wiki": "https://en.wikipedia.org/wiki/Robert_J._Mislevy",
"zone": "measurement_error",
"idea": {
"en": "Evidence-centred design: an assessment is an argument from evidence, with its uncertainty.",
"ru": "Доказательный подход к оценке: оценка — это вывод из свидетельств с учётом неопределённости.",
"de": "Evidenzbasiertes Design: Bewertung als Argument aus Evidenz."
},
"rule": "Say what evidence a judgement rests on and how strong it is.",
"needs": {
"code": "covered",
"note": "the Kahneman sensor already audits the noise of AI judgements",
"covered_by": "kahneman"
}
},
{
"id": "mellenbergh",
"name": "Gideon J. Mellenbergh",
"name_ru": "Гидеон Мелленберг",
"years": "1938–2021",
"wiki": "https://en.wikipedia.org/wiki/Gideon_J._Mellenbergh",
"zone": "measurement_error",
"idea": {
"en": "Psychometrics, including finding test items that measure differently for different groups (item bias).",
"ru": "Психометрия, в том числе поиск заданий, которые меряют разные группы по-разному.",
"de": "Psychometrie, auch verzerrte Testaufgaben."
},
"rule": "Check whether your measure treats all groups the same.",
"needs": {
"code": "covered",
"note": "the Kahneman sensor already audits the noise of AI judgements",
"covered_by": "kahneman"
}
},
{
"id": "winkler",
"name": "William E. Winkler",
"name_ru": "Уильям Уинклер",
"years": "1946–2022",
"wiki": "https://en.wikipedia.org/wiki/William_E._Winkler",
"zone": "look_alike",
"idea": {
"en": "Record linkage: errors when matching records from different databases (Jaro–Winkler similarity).",
"ru": "Сопоставление записей: ошибки при сопоставлении данных из разных баз (сходство Джаро–Уинклера).",
"de": "Datensatzverknüpfung: Fehler beim Abgleich von Datenbanken."
},
"rule": "Two records with similar names may be different people; say how sure the match is.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "li_tianchu",
"name": "Li Tianchu",
"name_ru": "Ли Тяньчу",
"years": "1945–2022",
"wiki": "https://en.wikipedia.org/wiki/Li_Tianchu",
"zone": "measurement_error",
"idea": {
"en": "Metrology in China: measurement standards.",
"ru": "Метрология в Китае: эталоны измерений.",
"de": "Metrologie in China: Messnormale."
},
"rule": "Every number needs a standard it can be traced to.",
"needs": {
"code": "covered",
"note": "the Baird sensor already traces units and cross-checks numbers",
"covered_by": "baird"
}
},
{
"id": "woodcock",
"name": "Richard Woodcock",
"name_ru": "Ричард Вудкок",
"years": "1928–2024",
"wiki": "https://en.wikipedia.org/wiki/Richard_Woodcock",
"zone": "measurement_error",
"idea": {
"en": "Psychometrics, the Rasch model and the Woodcock–Johnson tests.",
"ru": "Психометрия, модель Раша и тесты Вудкока–Джонсона.",
"de": "Psychometrie, Rasch-Modell und Woodcock-Johnson-Tests."
},
"rule": "A scale is only meaningful if its steps are equal; check what one point means.",
"needs": {
"code": "covered",
"note": "the Kahneman sensor already audits the noise of AI judgements",
"covered_by": "kahneman"
}
},
{
"id": "byrne",
"name": "Barbara M. Byrne",
"name_ru": "Барбара Бирн",
"years": "1935–2020",
"wiki": "https://en.wikipedia.org/wiki/Barbara_M._Byrne",
"zone": "measurement_error",
"idea": {
"en": "Validity: does an instrument measure what it promises to measure?",
"ru": "Валидность: измеряет ли инструмент то, что обещает.",
"de": "Validität: misst ein Instrument, was es verspricht?"
},
"rule": "Ask whether an index really measures what its name says.",
"needs": {
"code": "covered",
"note": "the Kahneman sensor already audits the noise of AI judgements",
"covered_by": "kahneman"
}
},
{
"id": "bailar",
"name": "Barbara Bailar",
"name_ru": "Барбара Бейлар",
"years": "1935–2023",
"wiki": "https://en.wikipedia.org/wiki/Barbara_Bailar",
"zone": "measurement_error",
"idea": {
"en": "Census undercount: who is missed by a count, as in the 1990 US census.",
"ru": "Недоучёт при переписи: кого пропускает подсчёт, как в переписи США 1990 года.",
"de": "Untererfassung bei der Volkszählung: wer fehlt."
},
"rule": "Ask who is not in the data before you generalise.",
"needs": {
"code": "covered",
"note": "the Lyberg sensor already reports coverage gaps and silent feeds",
"covered_by": "lyberg"
}
},
{
"id": "bhat",
"name": "U. Narayan Bhat",
"name_ru": "Нараян Бхат",
"years": "1934–2021",
"wiki": "https://en.wikipedia.org/wiki/U._Narayan_Bhat",
"zone": "measurement_error",
"idea": {
"en": "Queueing and reliability theory.",
"ru": "Теория очередей и надёжности.",
"de": "Warteschlangen- und Zuverlässigkeitstheorie."
},
"rule": "Delays add up in a chain; estimate the wait, not only the speed of one step.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "zupko",
"name": "Ronald Edward Zupko",
"name_ru": "Рональд Зупко",
"years": "1938–2021",
"wiki": "https://en.wikipedia.org/wiki/Ronald_Edward_Zupko",
"zone": "measurement_error",
"idea": {
"en": "History of weights and measures: units change between places and centuries.",
"ru": "История мер и весов: единицы меняются от места к месту и от века к веку.",
"de": "Geschichte der Maße und Gewichte."
},
"rule": "Check the unit; the same word can mean different quantities.",
"needs": {
"code": "covered",
"note": "the Baird sensor already traces units and cross-checks numbers",
"covered_by": "baird"
}
},
{
"id": "pless",
"name": "Vera Pless",
"name_ru": "Вера Плесс",
"years": "1931–2020",
"wiki": "https://en.wikipedia.org/wiki/Vera_Pless",
"zone": "measurement_error",
"idea": {
"en": "Error-correcting codes: redundancy lets a receiver detect and fix errors in transmission.",
"ru": "Коды, исправляющие ошибки: избыточность позволяет найти и исправить ошибки передачи.",
"de": "Fehlerkorrigierende Codes: Redundanz erkennt und behebt Fehler."
},
"rule": "Confirm an important fact by a second, independent route.",
"needs": {
"code": "covered",
"note": "the Baird sensor already traces units and cross-checks numbers",
"covered_by": "baird"
}
},
{
"id": "skinner",
"name": "Chris Skinner",
"name_ru": "Крис Скиннер",
"years": "1953–2020",
"wiki": "https://en.wikipedia.org/wiki/Chris_Skinner_(statistician)",
"zone": "measurement_error",
"idea": {
"en": "Survey methods: handling missing answers, measurement error and complex samples.",
"ru": "Методы опросов: пропуски, ошибки измерения и сложные выборки.",
"de": "Umfragemethoden: fehlende Antworten und Messfehler."
},
"rule": "Say how much is missing and how it could bias the result.",
"needs": {
"code": "covered",
"note": "the Lyberg sensor already reports coverage gaps and silent feeds",
"covered_by": "lyberg"
}
},
{
"id": "pollak",
"name": "Henry O. Pollak",
"name_ru": "Генри Поллак",
"years": "1927–2026",
"wiki": "https://en.wikipedia.org/wiki/Henry_O._Pollak",
"zone": "measurement_error",
"idea": {
"en": "Limits of a signal in time and frequency at once (prolate spheroidal wave functions, with Slepian and Landau).",
"ru": "Пределы точности сигнала одновременно во времени и по частоте (с Слепяном и Ландау).",
"de": "Grenzen eines Signals in Zeit und Frequenz zugleich."
},
"rule": "Some quantities cannot be sharp in two respects at once; say which one you chose.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "radner",
"name": "Roy Radner",
"name_ru": "Рой Раднер",
"years": "1927–2022",
"wiki": "https://en.wikipedia.org/wiki/Roy_Radner",
"zone": "answer_cost",
"idea": {
"en": "Bounded rationality and the economics of information: gathering information has a cost.",
"ru": "Ограниченная рациональность и экономика информации: сбор сведений стоит денег и времени.",
"de": "Begrenzte Rationalität: Information hat ihren Preis."
},
"rule": "Stop gathering when more data would not change the answer.",
"needs": {
"code": "covered",
"note": "the Howard sensor already says when waiting for more information pays off",
"covered_by": "howard"
}
},
{
"id": "whittle",
"name": "Peter Whittle",
"name_ru": "Питер Уиттл",
"years": "1927–2021",
"wiki": "https://en.wikipedia.org/wiki/Peter_Whittle_(mathematician)",
"zone": "answer_cost",
"idea": {
"en": "The Whittle index: how to share effort between options in a changing world (restless bandits).",
"ru": "Индекс Уиттла: как распределять усилия между вариантами в меняющемся мире.",
"de": "Whittle-Index: Aufwand zwischen Optionen in einer sich ändernden Welt verteilen."
},
"rule": "Spend checks on the sources that change most and matter most.",
"needs": {
"code": "covered",
"note": "the Howard sensor already says when waiting for more information pays off",
"covered_by": "howard"
}
},
{
"id": "berger",
"name": "Toby Berger",
"name_ru": "Тоби Бергер",
"years": "1940–2022",
"wiki": "https://en.wikipedia.org/wiki/Toby_Berger",
"zone": "answer_cost",
"idea": {
"en": "Rate-distortion theory: how many bits are needed to convey an answer with a given accuracy.",
"ru": "Теория скорости и искажения: сколько бит нужно, чтобы передать ответ с заданной точностью.",
"de": "Raten-Verzerrungs-Theorie: Bits für eine gegebene Genauigkeit."
},
"rule": "Match the length of the answer to the accuracy the person needs.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "woodroofe",
"name": "Michael Woodroofe",
"name_ru": "Майкл Вудруф",
"years": "1940–2022",
"wiki": "https://en.wikipedia.org/wiki/Michael_Woodroofe",
"zone": "answer_cost",
"idea": {
"en": "Sequential analysis: when there are enough observations to stop.",
"ru": "Последовательный анализ: когда наблюдений уже достаточно и можно остановиться.",
"de": "Sequentialanalyse: wann genug Beobachtungen vorliegen."
},
"rule": "Decide in advance how much evidence is enough.",
"needs": {
"code": "covered",
"note": "the Howard sensor already says when waiting for more information pays off",
"covered_by": "howard"
}
},
{
"id": "neil_jones",
"name": "Neil D. Jones",
"name_ru": "Нил Джонс",
"years": "1941–2023",
"wiki": "https://en.wikipedia.org/wiki/Neil_D._Jones",
"zone": "answer_cost",
"idea": {
"en": "Computational complexity and partial evaluation: specialising a program to the input it gets.",
"ru": "Вычислительная сложность и частичные вычисления: программа подстраивается под свои входные данные.",
"de": "Komplexität und partielle Auswertung."
},
"rule": "Reuse what you already computed instead of starting from scratch.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "wynn",
"name": "Henry Wynn",
"name_ru": "Генри Уинн",
"years": "1945–2024",
"wiki": "https://en.wikipedia.org/wiki/Henry_Wynn",
"zone": "answer_cost",
"idea": {
"en": "Optimal experimental design: how to spend a measurement budget wisely.",
"ru": "Оптимальное планирование эксперимента: как разумно распределить бюджет измерений.",
"de": "Optimale Versuchsplanung: Messbudget klug verteilen."
},
"rule": "Choose the one question that would reduce your uncertainty most.",
"needs": {
"code": "covered",
"note": "the Howard sensor already says when waiting for more information pays off",
"covered_by": "howard"
}
},
{
"id": "dreze",
"name": "Jacques Drèze",
"name_ru": "Жак Дрез",
"years": "1929–2022",
"wiki": "https://en.wikipedia.org/wiki/Jacques_Drèze",
"zone": "answer_cost",
"idea": {
"en": "Economic decisions under uncertainty.",
"ru": "Экономические решения в условиях неопределённости.",
"de": "Wirtschaftliche Entscheidungen unter Unsicherheit."
},
"rule": "Make the decision robust to what you do not know.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "herzberg",
"name": "Agnes M. Herzberg",
"name_ru": "Агнес Герцберг",
"years": "1938–2026",
"wiki": "https://en.wikipedia.org/wiki/Agnes_M._Herzberg",
"zone": "answer_cost",
"idea": {
"en": "Optimal design of experiments.",
"ru": "Оптимальное планирование экспериментов.",
"de": "Optimale Versuchsplanung."
},
"rule": "Plan what to measure before measuring.",
"needs": {
"code": "covered",
"note": "the Howard sensor already says when waiting for more information pays off",
"covered_by": "howard"
}
},
{
"id": "selman",
"name": "Alan Selman",
"name_ru": "Алан Селман",
"years": "1941–2021",
"wiki": "https://en.wikipedia.org/wiki/Alan_Selman",
"zone": "answer_cost",
"idea": {
"en": "Computational complexity theory.",
"ru": "Теория вычислительной сложности.",
"de": "Komplexitätstheorie."
},
"rule": "Some questions are expensive to answer exactly; say when an approximation is used.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "chow",
"name": "Yuan-Shih Chow",
"name_ru": "Юань-Ши Чоу",
"years": "1924–2022",
"wiki": "https://en.wikipedia.org/wiki/Yuan-Shih_Chow",
"zone": "answer_cost",
"idea": {
"en": "Optimal stopping: when to stop searching and answer.",
"ru": "Оптимальная остановка: когда прекратить поиск и ответить.",
"de": "Optimales Stoppen: wann man aufhört zu suchen."
},
"rule": "Set a stopping rule for your search.",
"needs": {
"code": "covered",
"note": "the Howard sensor already says when waiting for more information pays off",
"covered_by": "howard"
}
},
{
"id": "kersten",
"name": "Martin L. Kersten",
"name_ru": "Мартин Керстен",
"years": "1953–2022",
"wiki": "https://en.wikipedia.org/wiki/Martin_L._Kersten",
"zone": "answer_cost",
"idea": {
"en": "Column-store databases and query optimisation (MonetDB).",
"ru": "Колоночные базы данных и оптимизация запросов (MonetDB).",
"de": "Spaltenorientierte Datenbanken und Abfrageoptimierung (MonetDB)."
},
"rule": "Ask only for the fields you need.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "wets",
"name": "Roger J-B Wets",
"name_ru": "Роджер Уэтс",
"years": "1937–2025",
"wiki": "https://en.wikipedia.org/wiki/Roger_J-B_Wets",
"zone": "answer_cost",
"idea": {
"en": "Stochastic programming: decisions when the input data is still random.",
"ru": "Стохастическое программирование: решения, когда исходные данные ещё случайны.",
"de": "Stochastische Optimierung: Entscheidungen bei zufälligen Daten."
},
"rule": "Plan for several scenarios, not for the single expected one.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "davis",
"name": "Martin Davis",
"name_ru": "Мартин Дэвис",
"years": "1928–2023",
"wiki": "https://en.wikipedia.org/wiki/Martin_Davis_(mathematician)",
"zone": "answer_cost",
"idea": {
"en": "The DPLL algorithm at the core of SAT solvers that check whether logical formulas can be satisfied.",
"ru": "Алгоритм DPLL, на котором построены SAT-солверы, проверяющие выполнимость логических формул.",
"de": "DPLL-Algorithmus, Grundlage der SAT-Solver."
},
"rule": "Check whether a set of claims can all be true together before you combine them.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "kirillova",
"name": "Faina Kirillova",
"name_ru": "Фаина Кириллова",
"years": "1931–2024",
"wiki": "https://en.wikipedia.org/wiki/Faina_Kirillova",
"zone": "answer_cost",
"idea": {
"en": "Optimal control theory.",
"ru": "Теория оптимального управления.",
"de": "Optimale Steuerung."
},
"rule": "Define the goal and the cost before choosing the action.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "mitter",
"name": "Sanjoy K. Mitter",
"name_ru": "Санджой Миттер",
"years": "1933–2023",
"wiki": "https://en.wikipedia.org/wiki/Sanjoy_K._Mitter",
"zone": "stale_data",
"idea": {
"en": "Nonlinear filtering: estimating the state of a system from a stream of noisy observations.",
"ru": "Нелинейная фильтрация: оценка состояния системы по потоку шумных наблюдений.",
"de": "Nichtlineare Filterung: Zustandsschätzung aus verrauschten Beobachtungen."
},
"rule": "Update your picture with each new noisy report, weighted by how reliable it is.",
"needs": {
"code": "covered",
"note": "the Polyak sensor already separates noise from real shifts",
"covered_by": "polyak"
}
},
{
"id": "nagao",
"name": "Makoto Nagao",
"name_ru": "Макото Нагао",
"years": "1936–2021",
"wiki": "https://en.wikipedia.org/wiki/Makoto_Nagao",
"zone": "stale_data",
"idea": {
"en": "Example-based machine translation and digital libraries.",
"ru": "Машинный перевод по примерам и цифровые библиотеки.",
"de": "Beispielbasierte maschinelle Übersetzung und digitale Bibliotheken."
},
"rule": "When translating a headline, compare with how the same phrase was rendered before.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "sonnenschein",
"name": "Hugo F. Sonnenschein",
"name_ru": "Хьюго Зонненшайн",
"years": "1940–2021",
"wiki": "https://en.wikipedia.org/wiki/Hugo_F._Sonnenschein",
"zone": "one_model",
"idea": {
"en": "The Sonnenschein–Mantel–Debreu theorem: a general market model says almost nothing about how the market as a whole behaves.",
"ru": "Теорема Зонненшайна–Мантеля–Дебрё: общая модель рынка почти ничего не говорит о поведении рынка в целом.",
"de": "Sonnenschein-Mantel-Debreu-Theorem: das allgemeine Marktmodell sagt wenig über das Gesamtverhalten."
},
"rule": "Do not infer how a whole system behaves from how a typical part behaves.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already reports bounds over model choices",
"covered_by": "leamer"
}
},
{
"id": "siljak",
"name": "Dragoslav D. Šiljak",
"name_ru": "Драгослав Шиляк",
"years": "1933–2025",
"wiki": "https://en.wikipedia.org/wiki/Dragoslav_D._Šiljak",
"zone": "one_model",
"idea": {
"en": "Decentralised control of large complex systems that stays stable when the model is inexact.",
"ru": "Децентрализованное управление сложными системами, устойчивое при неточной модели.",
"de": "Dezentrale Regelung großer Systeme, stabil bei ungenauem Modell."
},
"rule": "Split a big question into parts that each still hold if one part of your model is wrong.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already reports bounds over model choices",
"covered_by": "leamer"
}
},
{
"id": "fox",
"name": "John Fox",
"name_ru": "Джон Фокс",
"years": "1947–2025",
"wiki": "https://en.wikipedia.org/wiki/John_Fox_(sociologist)",
"zone": "one_model",
"idea": {
"en": "Regression diagnostics and the R package car: checking whether a fitted model actually fits.",
"ru": "Диагностика регрессии и пакет car для R: проверка, подходит ли модель к данным на самом деле.",
"de": "Regressionsdiagnostik und das R-Paket car."
},
"rule": "After fitting a model, look at the cases it explains worst.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already reports bounds over model choices",
"covered_by": "leamer"
}
},
{
"id": "burkov",
"name": "Vladimir Burkov",
"name_ru": "Владимир Бурков",
"years": "1939–2025",
"wiki": "https://en.wikipedia.org/wiki/Vladimir_Burkov",
"zone": "rumour_vs_fact",
"idea": {
"en": "Theory of active systems and mechanism design: rules under which it pays agents to report the truth.",
"ru": "Теория активных систем и механизмов: правила, при которых агентам выгодно говорить правду.",
"de": "Theorie aktiver Systeme: Regeln, unter denen Ehrlichkeit sich lohnt."
},
"rule": "Prefer sources whose incentives reward accuracy; ask what a source gains from the claim.",
"needs": {
"code": "covered",
"note": "applied: the Orb Studio forecast game now ranks agents by the Brier score (honest_confidence_30d in get_prediction), so stating the true confidence pays off"
}
},
{
"id": "antognazza",
"name": "Maria Rosa Antognazza",
"name_ru": "Мария Роза Антоньяцца",
"years": "1964–2023",
"wiki": "https://en.wikipedia.org/wiki/Maria_Rosa_Antognazza",
"zone": "rumour_vs_fact",
"idea": {
"en": "Knowledge and belief are different states, not just stronger and weaker versions of the same thing.",
"ru": "Знание и убеждение — разные состояния, а не сильная и слабая версии одного и того же.",
"de": "Wissen und Glauben sind verschiedene Zustände."
},
"rule": "Say 'I believe' and 'it is known' in different words.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "antiseri",
"name": "Dario Antiseri",
"name_ru": "Дарио Антисери",
"years": "1940–2026",
"wiki": "https://en.wikipedia.org/wiki/Dario_Antiseri",
"zone": "rumour_vs_fact",
"idea": {
"en": "Fallibilism (in the line of Popper): any knowledge may turn out to be wrong.",
"ru": "Фаллибилизм (вслед за Поппером): любое знание может оказаться ошибочным.",
"de": "Fallibilismus (nach Popper): jedes Wissen kann sich als falsch erweisen."
},
"rule": "Hold every conclusion as revisable and say what would change it.",
"needs": {
"code": "covered",
"note": "the Hagenauer sensor already shows which labels could flip",
"covered_by": "hagenauer"
}
},
{
"id": "barlow",
"name": "Richard E. Barlow",
"name_ru": "Ричард Барлоу",
"years": "1931–2024",
"wiki": "https://en.wikipedia.org/wiki/Richard_E._Barlow",
"zone": "measurement_error",
"idea": {
"en": "Mathematical theory of reliability: how and when systems fail.",
"ru": "Математическая теория надёжности: как и когда отказывают системы.",
"de": "Mathematische Zuverlässigkeitstheorie."
},
"rule": "A chain is as reliable as its weakest link; find it before trusting the chain.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "borde",
"name": "Christian Bordé",
"name_ru": "Кристиан Борде",
"years": "1943–2023",
"wiki": "https://en.wikipedia.org/wiki/Christian_Bordé",
"zone": "measurement_error",
"idea": {
"en": "Optical clocks, atom interferometry and ultra-precise measurement; work towards the redefinition of SI units.",
"ru": "Оптические часы, атомная интерферометрия и сверхточные измерения; работа над переопределением единиц СИ.",
"de": "Optische Uhren, Atominterferometrie und Präzisionsmessung."
},
"rule": "State how precise a number is, and do not mix values measured at different precision.",
"needs": {
"code": "covered",
"note": "the Baird sensor already traces units and cross-checks numbers",
"covered_by": "baird"
}
},
{
"id": "griffin",
"name": "Patrick Griffin",
"name_ru": "Патрик Гриффин",
"years": "–2025",
"wiki": "https://en.wikipedia.org/wiki/Patrick_Griffin_(academic)",
"zone": "measurement_error",
"idea": {
"en": "Assessment models and tests of skills.",
"ru": "Модели оценивания и тесты навыков.",
"de": "Bewertungsmodelle und Kompetenztests."
},
"rule": "A test result estimates a skill; quote it with its uncertainty.",
"needs": {
"code": "covered",
"note": "the Kahneman sensor already audits the noise of AI judgements",
"covered_by": "kahneman"
}
},
{
"id": "roberts",
"name": "John Roberts",
"name_ru": "Джон Робертс",
"years": "1945–2026",
"wiki": "https://en.wikipedia.org/wiki/Donald_John_Roberts",
"zone": "side_effects",
"idea": {
"en": "Games with incomplete information and the economics of organisations.",
"ru": "Игры с неполной информацией и экономика организаций.",
"de": "Spiele mit unvollständiger Information und Organisationsökonomik."
},
"rule": "Act knowing that others know things you do not.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "fishburn",
"name": "Peter C. Fishburn",
"name_ru": "Питер Фишберн",
"years": "1936–2021",
"wiki": "https://en.wikipedia.org/wiki/Peter_C._Fishburn",
"zone": "answer_cost",
"idea": {
"en": "Utility theory and decision making.",
"ru": "Теория полезности и принятия решений.",
"de": "Nutzentheorie und Entscheidungsfindung."
},
"rule": "Make the trade-offs of a choice explicit.",
"needs": {
"code": "covered",
"note": "the Howard sensor already says when waiting for more information pays off",
"covered_by": "howard"
}
},
{
"id": "morita",
"name": "Kenichi Morita",
"name_ru": "Кэнъити Морита",
"years": "1949–2025",
"wiki": "https://en.wikipedia.org/wiki/Kenichi_Morita",
"zone": "answer_cost",
"idea": {
"en": "Reversible computing: computation that loses no information.",
"ru": "Обратимые вычисления: вычисления без потери информации.",
"de": "Reversible Berechnung ohne Informationsverlust."
},
"rule": "Keep enough of your steps to retrace how you reached an answer.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "schank",
"name": "Roger Schank",
"name_ru": "Роджер Шенк",
"years": "1946–2023",
"wiki": "https://en.wikipedia.org/wiki/Roger_Schank",
"zone": "stale_data",
"idea": {
"en": "Dynamic memory and case-based reasoning: understanding by recalling similar past cases and revising them.",
"ru": "Динамическая память и рассуждение по прецедентам: понимание через похожие прошлые случаи, которые обновляются.",
"de": "Dynamisches Gedächtnis und fallbasiertes Schließen."
},
"rule": "Before judging a new story, recall similar past cases and say how this one differs.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "newton_smith",
"name": "William Newton-Smith",
"name_ru": "Уильям Ньютон-Смит",
"years": "1943–2023",
"wiki": "https://en.wikipedia.org/wiki/William_Newton-Smith",
"zone": "stale_data",
"idea": {
"en": "The Structure of Time: philosophy of time and of scientific rationality.",
"ru": "«Структура времени»: философия времени и научной рациональности.",
"de": "„The Structure of Time“: Philosophie der Zeit."
},
"rule": "Keep 'when it happened' apart from 'when it was reported'.",
"needs": {
"code": "covered",
"note": "the Cox and Hagenauer sensors already show the age of stories and when labels go stale",
"covered_by": "cox"
}
},
{
"id": "paul_david",
"name": "Paul A. David",
"name_ru": "Пол Дэвид",
"years": "1935–2023",
"wiki": "https://en.wikipedia.org/wiki/Paul_A._David",
"zone": "stale_data",
"idea": {
"en": "Path dependence: early choices like the QWERTY layout persist long after better options appear.",
"ru": "Зависимость от пройденного пути: ранние решения вроде раскладки QWERTY держатся, хотя уже устарели.",
"de": "Pfadabhängigkeit: frühe Entscheidungen wie QWERTY bleiben bestehen."
},
"rule": "Ask whether a practice persists because it is best or only because it came first.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "machamer",
"name": "Peter K. Machamer",
"name_ru": "Питер Махамер",
"years": "1942–2023",
"wiki": "https://en.wikipedia.org/wiki/Peter_K._Machamer",
"zone": "one_model",
"idea": {
"en": "Mechanistic explanation: explain by the parts and activities that produce an effect, not by one deductive law.",
"ru": "Механистическое объяснение: объяснять через части и действия, которые дают эффект, а не через один закон.",
"de": "Mechanistische Erklärung: durch Teile und Tätigkeiten, nicht durch ein Gesetz."
},
"rule": "Explain a change by the concrete steps that produced it.",
"needs": {
"code": "covered",
"note": "the Halpern sensor already names the headlines that moved an index",
"covered_by": "halpern"
}
},
{
"id": "gintis",
"name": "Herbert Gintis",
"name_ru": "Герберт Гинтис",
"years": "1940–2023",
"wiki": "https://en.wikipedia.org/wiki/Herbert_Gintis",
"zone": "side_effects",
"idea": {
"en": "The Bounds of Reason: game theory needs a model of what players know and believe (epistemic game theory).",
"ru": "«Границы разума»: теории игр нужна модель того, что игроки знают и во что верят.",
"de": "„The Bounds of Reason“: epistemische Spieltheorie."
},
"rule": "When predicting what actors do, state what you assume they know.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "wilks",
"name": "Yorick Wilks",
"name_ru": "Йорик Уилкс",
"years": "1939–2023",
"wiki": "https://en.wikipedia.org/wiki/Yorick_Wilks",
"zone": "one_model",
"idea": {
"en": "Preference semantics: among several readings choose the most coherent one.",
"ru": "Семантика предпочтений: из нескольких толкований выбирается самое согласованное.",
"de": "Präferenzsemantik: die kohärenteste Lesart wählen."
},
"rule": "When a phrase is ambiguous, pick the reading that fits the rest of the text, and say so.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "hans_albert",
"name": "Hans Albert",
"name_ru": "Ханс Альберт",
"years": "1921–2023",
"wiki": "https://en.wikipedia.org/wiki/Hans_Albert",
"zone": "rumour_vs_fact",
"idea": {
"en": "The Münchhausen trilemma: no claim can be justified to the very end — every chain stops at an assumption, a circle or an infinite regress.",
"ru": "Трилемма Мюнхгаузена: никакое утверждение нельзя обосновать до конца — цепочка упирается в допущение, круг или бесконечность.",
"de": "Münchhausen-Trilemma: keine Aussage lässt sich letztbegründen."
},
"rule": "Name the assumption your conclusion finally rests on.",
"needs": {
"code": "covered",
"note": "the Hagenauer sensor already shows which labels could flip",
"covered_by": "hagenauer"
}
},
{
"id": "scriven",
"name": "Michael Scriven",
"name_ru": "Майкл Скрайвен",
"years": "1928–2023",
"wiki": "https://en.wikipedia.org/wiki/Michael_Scriven",
"zone": "rumour_vs_fact",
"idea": {
"en": "Evaluation theory and critical thinking (formative versus summative evaluation).",
"ru": "Теория оценивания и критическое мышление (формирующее и итоговое оценивание).",
"de": "Evaluationstheorie und kritisches Denken."
},
"rule": "Say by what criteria you judged something good or bad.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "jarvie",
"name": "Ian Jarvie",
"name_ru": "Иэн Джарви",
"years": "1937–2023",
"wiki": "https://en.wikipedia.org/wiki/Ian_Jarvie",
"zone": "rumour_vs_fact",
"idea": {
"en": "Science as a social institution where members test each other's claims.",
"ru": "Наука как сообщество, где участники проверяют утверждения друг друга.",
"de": "Wissenschaft als Gemeinschaft gegenseitiger Prüfung."
},
"rule": "Trust a claim more when independent people have tried to refute it.",
"needs": {
"code": "covered",
"note": "check_headline already counts independent voices and agency echo",
"covered_by": "kahneman"
}
},
{
"id": "van_emden",
"name": "Maarten van Emden",
"name_ru": "Мартен ван Эмден",
"years": "1937–2023",
"wiki": "https://en.wikipedia.org/wiki/Maarten_van_Emden",
"zone": "measurement_error",
"idea": {
"en": "Interval arithmetic and logic programming: compute with a number together with its error bounds.",
"ru": "Интервальная арифметика и логическое программирование: число считается вместе с его погрешностью.",
"de": "Intervallarithmetik: rechnen mit Zahl und Fehlergrenzen."
},
"rule": "Carry error bounds through every calculation and report the interval.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already reports low–high bounds of the indices",
"covered_by": "leamer"
}
},
{
"id": "markova",
"name": "Elena Vladimirovna Markova",
"name_ru": "Елена Маркова",
"years": "1923–2023",
"wiki": "https://en.wikipedia.org/wiki/Elena_Vladimirovna_Markova",
"zone": "measurement_error",
"idea": {
"en": "Design of experiments under non-uniform conditions.",
"ru": "Планирование экспериментов при неоднородных условиях.",
"de": "Versuchsplanung unter ungleichen Bedingungen."
},
"rule": "Compare like with like: measurements taken under different conditions are not directly comparable.",
"needs": {
"code": "covered",
"note": "the Duckworth sensor already compares like with like (same time of day)",
"covered_by": "duckworth"
}
},
{
"id": "fleming",
"name": "Wendell Fleming",
"name_ru": "Уэнделл Флеминг",
"years": "1928–2023",
"wiki": "https://en.wikipedia.org/wiki/Wendell_Fleming",
"zone": "answer_cost",
"idea": {
"en": "Optimal control of random processes (stochastic control).",
"ru": "Оптимальное управление случайными процессами.",
"de": "Optimale Steuerung stochastischer Prozesse."
},
"rule": "Choose actions that work well across the random paths, not only the expected one.",
"needs": {
"code": "covered",
"note": "the Howard sensor already says when waiting for more information pays off",
"covered_by": "howard"
}
},
{
"id": "emerson",
"name": "E. Allen Emerson",
"name_ru": "Аллен Эмерсон",
"years": "1954–2024",
"wiki": "https://en.wikipedia.org/wiki/E._Allen_Emerson",
"zone": "stale_data",
"idea": {
"en": "Temporal logic and model checking (Turing award 2007): rules for what is true and when, checked automatically.",
"ru": "Темпоральная логика и проверка моделей (премия Тьюринга 2007): правила о том, что истинно и когда, проверяемые автоматически.",
"de": "Temporallogik und Model Checking (Turing-Preis 2007)."
},
"rule": "Write claims with their time condition ('until', 'since', 'always after') and check them against it.",
"needs": {
"code": "covered",
"note": "the Cox and Hagenauer sensors already show the age of stories and when labels go stale",
"covered_by": "cox"
}
},
{
"id": "stein",
"name": "Howard Stein",
"name_ru": "Ховард Стайн",
"years": "1929–2024",
"wiki": "https://en.wikipedia.org/wiki/Howard_Stein_(philosopher)",
"zone": "stale_data",
"idea": {
"en": "Foundations of the physics of space and time.",
"ru": "Основания физики пространства и времени.",
"de": "Grundlagen der Physik von Raum und Zeit."
},
"rule": "Say in which frame (place, time, reference) a measurement holds.",
"needs": {
"code": "covered",
"note": "the Cox and Hagenauer sensors already show the age of stories and when labels go stale",
"covered_by": "cox"
}
},
{
"id": "jarke",
"name": "Matthias Jarke",
"name_ru": "Маттиас Ярке",
"years": "1952–2024",
"wiki": "https://en.wikipedia.org/wiki/Matthias_Jarke",
"zone": "stale_data",
"idea": {
"en": "Metadata and data quality in information systems (data warehouses).",
"ru": "Метаданные и качество данных в информационных системах (хранилища данных).",
"de": "Metadaten und Datenqualität in Informationssystemen."
},
"rule": "Keep the metadata (source, time, unit) with every value you pass on.",
"needs": {
"code": "covered",
"note": "the Baird sensor already keeps source, time and unit with every number",
"covered_by": "baird"
}
},
{
"id": "basmann",
"name": "Robert Basmann",
"name_ru": "Роберт Басман",
"years": "1926–2024",
"wiki": "https://en.wikipedia.org/wiki/Robert_Basmann",
"zone": "one_model",
"idea": {
"en": "Simultaneous-equation models and identification: whether a model can be determined from the data at all.",
"ru": "Системы одновременных уравнений и идентификация: можно ли вообще однозначно определить модель по данным.",
"de": "Simultane Gleichungsmodelle und Identifikation."
},
"rule": "Ask whether the data could tell your explanation apart from another one at all.",
"needs": {
"code": "covered",
"note": "the Leamer and Trevisan sensors already give the bounds and the sampling spread of the indices",
"covered_by": "leamer"
}
},
{
"id": "conway",
"name": "Richard W. Conway",
"name_ru": "Ричард Конвей",
"years": "1931–2024",
"wiki": "https://en.wikipedia.org/wiki/Richard_W._Conway",
"zone": "one_model",
"idea": {
"en": "Methodology of computer simulation.",
"ru": "Методология компьютерного моделирования.",
"de": "Methodik der Computersimulation."
},
"rule": "A simulation shows what follows from its assumptions; report the assumptions with the result.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "cleaveland",
"name": "Rance Cleaveland",
"name_ru": "Рэнс Кливленд",
"years": "1961–2024",
"wiki": "https://en.wikipedia.org/wiki/Rance_Cleaveland",
"zone": "one_model",
"idea": {
"en": "Verification tools that check automatically whether a system behaves as specified.",
"ru": "Инструменты, которые автоматически проверяют, работает ли система как задумано.",
"de": "Werkzeuge zur automatischen Verifikation."
},
"rule": "Test your conclusion against the specification, not only against the example in front of you.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "ruse",
"name": "Michael Ruse",
"name_ru": "Майкл Руз",
"years": "1940–2024",
"wiki": "https://en.wikipedia.org/wiki/Michael_Ruse",
"zone": "rumour_vs_fact",
"idea": {
"en": "The demarcation between science and non-science (and its role in court cases on creationism).",
"ru": "Граница между наукой и ненаукой (и её роль в судебных делах о креационизме).",
"de": "Abgrenzung von Wissenschaft und Nichtwissenschaft."
},
"rule": "Ask whether a claim is testable and open to revision before calling it scientific.",
"needs": {
"code": "covered",
"note": "the Park sensor already flags warning signs of bogus science",
"covered_by": "park"
}
},
{
"id": "depierris",
"name": "Graciela De Pierris",
"name_ru": "Грасиела Де Пьеррис",
"years": "1950–2024",
"wiki": "https://en.wikipedia.org/wiki/Graciela_De_Pierris",
"zone": "rumour_vs_fact",
"idea": {
"en": "Ideas, Evidence and Method: Hume's scepticism and the limits of evidence.",
"ru": "«Идеи, свидетельства и метод»: скептицизм Юма и пределы свидетельств.",
"de": "„Ideas, Evidence, and Method“: Humes Skeptizismus."
},
"rule": "Past regularity is not proof of the next case; say when you rely on it.",
"needs": {
"code": "covered",
"note": "the Hagenauer sensor already shows which labels could flip",
"covered_by": "hagenauer"
}
},
{
"id": "cresswell",
"name": "Max Cresswell",
"name_ru": "Макс Крессвелл",
"years": "1939–2024",
"wiki": "https://en.wikipedia.org/wiki/Max_Cresswell",
"zone": "rumour_vs_fact",
"idea": {
"en": "Semantics of belief sentences and modal logic.",
"ru": "Семантика высказываний об убеждениях и модальная логика.",
"de": "Semantik von Glaubenssätzen und Modallogik."
},
"rule": "'X believes that p' is a claim about X, not about p; do not report it as p.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "schweder",
"name": "Tore Schweder",
"name_ru": "Туре Шведер",
"years": "1943–2024",
"wiki": "https://en.wikipedia.org/wiki/Tore_Schweder",
"zone": "measurement_error",
"idea": {
"en": "Confidence distributions: report the whole distribution of uncertainty of an estimate, not one number.",
"ru": "Доверительные распределения: сообщать всё распределение неопределённости оценки, а не одно число.",
"de": "Konfidenzverteilungen: die ganze Unsicherheit einer Schätzung angeben."
},
"rule": "Give the range and how likely each part of it is, not only the point estimate.",
"needs": {
"code": "covered",
"note": "the Leamer and Trevisan sensors already give the bounds and the sampling spread of the indices",
"covered_by": "leamer"
}
},
{
"id": "lynch",
"name": "Clifford Lynch",
"name_ru": "Клиффорд Линч",
"years": "1954–2025",
"wiki": "https://en.wikipedia.org/wiki/Clifford_Lynch",
"zone": "stale_data",
"idea": {
"en": "Digital libraries and long-term preservation of digital information.",
"ru": "Цифровые библиотеки и долгосрочное сохранение цифровой информации.",
"de": "Digitale Bibliotheken und Langzeitarchivierung."
},
"rule": "Cite a stable, archived version of a source, not only a link that may disappear.",
"needs": {
"code": "covered",
"note": "the Rabin sensor already checks whether linked source pages still open and match",
"covered_by": "rabin"
}
},
{
"id": "kurtz",
"name": "Thomas G. Kurtz",
"name_ru": "Томас Курц",
"years": "1941–2025",
"wiki": "https://en.wikipedia.org/wiki/Thomas_G._Kurtz",
"zone": "stale_data",
"idea": {
"en": "Convergence and approximation of random (Markov) processes.",
"ru": "Сходимость и приближение случайных (марковских) процессов.",
"de": "Konvergenz und Approximation stochastischer Prozesse."
},
"rule": "Check whether a running average has settled before treating it as stable.",
"needs": {
"code": "covered",
"note": "the Trevisan sensor already shows when a sample settles",
"covered_by": "trevisan"
}
},
{
"id": "gilyarevsky",
"name": "Ruggero Gilyarevsky",
"name_ru": "Руджеро Гиляревский",
"years": "1929–2025",
"wiki": "https://en.wikipedia.org/wiki/Ruggero_Gilyarevsky",
"zone": "stale_data",
"idea": {
"en": "Scientific information and communication (informatics as the science of information).",
"ru": "Научная информация и коммуникация (информатика как наука об информации).",
"de": "Wissenschaftliche Information und Kommunikation."
},
"rule": "Note where and when a piece of information entered the chain you received it through.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "abrial",
"name": "Jean-Raymond Abrial",
"name_ru": "Жан-Раймон Абриаль",
"years": "1938–2025",
"wiki": "https://en.wikipedia.org/wiki/Jean-Raymond_Abrial",
"zone": "one_model",
"idea": {
"en": "Formal methods: the Z notation and the B-Method for proving programs correct.",
"ru": "Формальные методы: нотация Z и B-метод для доказательства правильности программ.",
"de": "Formale Methoden: Z-Notation und B-Methode."
},
"rule": "State precisely what must always hold, then check each step against it.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "benacerraf",
"name": "Paul Benacerraf",
"name_ru": "Пол Бенасерраф",
"years": "1930–2025",
"wiki": "https://en.wikipedia.org/wiki/Paul_Benacerraf",
"zone": "one_model",
"idea": {
"en": "'What numbers could not be': the same facts admit several equally good models.",
"ru": "«Чем числа быть не могут»: одни и те же факты допускают несколько равноправных моделей.",
"de": "„What Numbers Could Not Be“: gleiche Fakten, mehrere gleichwertige Modelle."
},
"rule": "If two explanations fit the facts equally well, say so instead of picking one.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already reports bounds over model choices",
"covered_by": "leamer"
}
},
{
"id": "maxwell",
"name": "Nicholas Maxwell",
"name_ru": "Николас Максвелл",
"years": "1937–2025",
"wiki": "https://en.wikipedia.org/wiki/Nicholas_Maxwell",
"zone": "rumour_vs_fact",
"idea": {
"en": "From Knowledge to Wisdom: inquiry should aim at helping people live well, not only at knowledge.",
"ru": "«От знания к мудрости»: исследование должно помогать людям жить лучше, а не только накапливать знание.",
"de": "„From Knowledge to Wisdom“: Forschung soll helfen, gut zu leben."
},
"rule": "Ask what the person needs the answer for, not only what is true.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "ellis",
"name": "Brian David Ellis",
"name_ru": "Брайан Эллис",
"years": "1929–2025",
"wiki": "https://en.wikipedia.org/wiki/Brian_David_Ellis",
"zone": "measurement_error",
"idea": {
"en": "Basic Concepts of Measurement: what makes a quantity measurable and a scale meaningful.",
"ru": "«Основные понятия измерения»: что делает величину измеримой, а шкалу осмысленной.",
"de": "„Basic Concepts of Measurement“."
},
"rule": "Before comparing two numbers, check that they are on the same scale.",
"needs": {
"code": "covered",
"note": "the Baird sensor already traces units and scales",
"covered_by": "baird"
}
},
{
"id": "korte",
"name": "Bernhard Korte",
"name_ru": "Бернхард Корте",
"years": "1938–2025",
"wiki": "https://en.wikipedia.org/wiki/Bernhard_Korte",
"zone": "answer_cost",
"idea": {
"en": "Combinatorial optimisation (chip design, routing).",
"ru": "Комбинаторная оптимизация (проектирование микросхем, маршрутизация).",
"de": "Kombinatorische Optimierung."
},
"rule": "Among many possible plans, search systematically for the cheapest one that meets all constraints.",
"needs": {
"code": "covered",
"note": "the Bertsekas sensor already gives the cheapest call chains",
"covered_by": "bertsekas"
}
},
{
"id": "hoare",
"name": "Tony Hoare",
"name_ru": "Тони Хоар",
"years": "1934–2026",
"wiki": "https://en.wikipedia.org/wiki/Tony_Hoare",
"zone": "one_model",
"idea": {
"en": "Hoare logic: prove a program correct by its preconditions and postconditions (Turing award 1980); also Quicksort and CSP.",
"ru": "Логика Хоара: правильность программы доказывают через пред- и постусловия (премия Тьюринга 1980); также быстрая сортировка и CSP.",
"de": "Hoare-Logik: Korrektheit über Vor- und Nachbedingungen (Turing-Preis 1980)."
},
"rule": "State what must be true before and after an answer, and check both.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "morin",
"name": "Edgar Morin",
"name_ru": "Эдгар Морен",
"years": "1921–2026",
"wiki": "https://en.wikipedia.org/wiki/Edgar_Morin",
"zone": "one_model",
"idea": {
"en": "Complex thought: understanding requires linking parts and whole instead of reducing everything to one model.",
"ru": "Сложное мышление: понять — значит связать части и целое, а не свести всё к одной модели.",
"de": "Komplexes Denken: Teile und Ganzes verbinden statt auf ein Modell zu reduzieren."
},
"rule": "Before explaining by one cause, list the other parts of the system that could matter.",
"needs": {
"code": "covered",
"note": "the Leamer and Lyberg sensors already show how the picture depends on model choices and coverage",
"covered_by": "leamer"
}
},
{
"id": "smiley",
"name": "Timothy Smiley",
"name_ru": "Тимоти Смайли",
"years": "1930–2026",
"wiki": "https://en.wikipedia.org/wiki/Timothy_Smiley",
"zone": "one_model",
"idea": {
"en": "Multiple-conclusion logic and plural logic.",
"ru": "Логика с несколькими выводами и логика множественного числа.",
"de": "Logik mit mehreren Konklusionen und Plurallogik."
},
"rule": "Sometimes the honest conclusion is 'one of these is true', not a single answer.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "haack",
"name": "Susan Haack",
"name_ru": "Сьюзен Хаак",
"years": "1945–2026",
"wiki": "https://en.wikipedia.org/wiki/Susan_Haack",
"zone": "rumour_vs_fact",
"idea": {
"en": "Evidence and Inquiry: evidence works like a crossword — a claim is warranted by its own clues and by how well it fits the entries that cross it.",
"ru": "«Evidence and Inquiry»: доказательства устроены как кроссворд — утверждение держится и на своих подсказках, и на том, как оно сходится с пересекающими словами.",
"de": "„Evidence and Inquiry“: Evidenz wie ein Kreuzworträtsel."
},
"rule": "Trust a claim when its own sources support it and it fits the other confirmed facts that cross it.",
"needs": {
"code": "covered",
"note": "check_headline already counts independent voices (own clues) and the Frankfurt sensor checks anchors",
"covered_by": "frankfurt"
}
},
{
"id": "musgrave",
"name": "Alan Musgrave",
"name_ru": "Алан Масгрейв",
"years": "1940–2026",
"wiki": "https://en.wikipedia.org/wiki/Alan_Musgrave",
"zone": "rumour_vs_fact",
"idea": {
"en": "Scientific realism and critical rationalism against scepticism.",
"ru": "Научный реализм и критический рационализм против скептицизма.",
"de": "Wissenschaftlicher Realismus und kritischer Rationalismus."
},
"rule": "Accept the best-tested explanation for now, while staying open to its refutation.",
"needs": {
"code": "covered",
"note": "the Park sensor already flags warning signs of bogus science",
"covered_by": "park"
}
},
{
"id": "habermas",
"name": "Jürgen Habermas",
"name_ru": "Юрген Хабермас",
"years": "1929–2026",
"wiki": "https://en.wikipedia.org/wiki/Jürgen_Habermas",
"zone": "rumour_vs_fact",
"idea": {
"en": "Communicative action: a statement raises claims to truth, rightness and sincerity that can be challenged with reasons in public discourse.",
"ru": "Коммуникативное действие: высказывание заявляет об истине, правильности и искренности, и это можно оспорить доводами в публичной дискуссии.",
"de": "Kommunikatives Handeln: Geltungsansprüche auf Wahrheit, Richtigkeit und Wahrhaftigkeit."
},
"rule": "Separate whether a statement is true, whether it is right and whether the speaker means it.",
"needs": {
"code": "covered",
"note": "the Searle sensor already separates claims, promises and demands",
"covered_by": "searle"
}
},
{
"id": "neumann",
"name": "Peter G. Neumann",
"name_ru": "Питер Нойманн",
"years": "1932–2026",
"wiki": "https://en.wikipedia.org/wiki/Peter_G._Neumann",
"zone": "measurement_error",
"idea": {
"en": "How computer systems fail: risks to the public in computers, collected in the RISKS Digest since 1985.",
"ru": "Как ломаются компьютерные системы: риски для людей, собранные в рассылке RISKS Digest с 1985 года.",
"de": "Wie Computersysteme versagen: RISKS Digest seit 1985."
},
"rule": "Assume your own tools can fail; say which part of an answer depends on a system that could be wrong.",
"needs": {
"code": "covered",
"note": "the Hamilton and Baird sensors already show what the site postpones and which numbers broke",
"covered_by": "hamilton"
}
},
{
"id": "stearns",
"name": "Richard E. Stearns",
"name_ru": "Ричард Стернс",
"years": "1936–2026",
"wiki": "https://en.wikipedia.org/wiki/Richard_E._Stearns",
"zone": "answer_cost",
"idea": {
"en": "Foundations of computational complexity: measuring the time an algorithm needs (Turing award 1993, with Hartmanis).",
"ru": "Основы теории вычислительной сложности: сколько времени требует алгоритм (премия Тьюринга 1993, вместе с Хартманисом).",
"de": "Grundlagen der Komplexitätstheorie (Turing-Preis 1993)."
},
"rule": "Estimate how much work an answer needs before starting it.",
"needs": {
"code": "covered",
"note": "the Bertsekas sensor already measures the cost of each answer",
"covered_by": "bertsekas"
}
},
{
"id": "ramsey",
"name": "James B. Ramsey",
"name_ru": "Джеймс Рэмси",
"years": "1937–2021",
"wiki": "https://en.wikipedia.org/wiki/James_B._Ramsey",
"zone": "one_model",
"idea": {
"en": "The Ramsey RESET test: does a regression model have the wrong functional form?",
"ru": "Тест RESET Рэмси: не построена ли регрессионная модель в неправильной форме.",
"de": "Ramsey-RESET-Test: falsche funktionale Form?"
},
"rule": "Check whether your explanation's shape (straight line, threshold, cycle) is right, not only its numbers.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already reports bounds over model choices",
"covered_by": "leamer"
}
},
{
"id": "van_eeden",
"name": "Constance van Eeden",
"name_ru": "Констанс ван Эден",
"years": "1927–2021",
"wiki": "https://en.wikipedia.org/wiki/Constance_van_Eeden",
"zone": "one_model",
"idea": {
"en": "Estimation under restricted parameter spaces and robust, distribution-free statistics.",
"ru": "Оценивание при ограничениях на параметры и устойчивая статистика без заранее выбранной модели.",
"de": "Schätzung bei eingeschränkten Parametern, verteilungsfreie Statistik."
},
"rule": "Use what you know about the limits of a quantity (it cannot be negative, cannot exceed 100) when estimating it.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already reports bounds over model choices",
"covered_by": "leamer"
}
},
{
"id": "margolis",
"name": "Joseph Margolis",
"name_ru": "Джозеф Марголис",
"years": "1924–2021",
"wiki": "https://en.wikipedia.org/wiki/Joseph_Margolis",
"zone": "one_model",
"idea": {
"en": "Pragmatism without a single foundation: interpretation and knowledge change with history and culture.",
"ru": "Прагматизм без единственного основания: толкование и знание меняются с историей и культурой.",
"de": "Pragmatismus ohne festes Fundament."
},
"rule": "Say from which tradition or context an interpretation comes.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "boyd",
"name": "Richard Boyd",
"name_ru": "Ричард Бойд",
"years": "1942–2021",
"wiki": "https://en.wikipedia.org/wiki/Richard_Boyd",
"zone": "rumour_vs_fact",
"idea": {
"en": "Scientific realism: the success of mature theories is evidence that they are roughly true.",
"ru": "Научный реализм: успех зрелых теорий — свидетельство того, что они примерно верны.",
"de": "Wissenschaftlicher Realismus."
},
"rule": "Give more weight to claims backed by theories that have predicted well before.",
"needs": {
"code": "covered",
"note": "the Park sensor already flags warning signs of bogus science",
"covered_by": "park"
}
},
{
"id": "dunn",
"name": "J. Michael Dunn",
"name_ru": "Майкл Данн",
"years": "1941–2021",
"wiki": "https://en.wikipedia.org/wiki/Jon_Michael_Dunn",
"zone": "rumour_vs_fact",
"idea": {
"en": "Relevance logic and the Belnap–Dunn four-valued logic: besides true and false, information can be 'both' (contradictory sources) or 'neither' (no information).",
"ru": "Логика релевантности и четырёхзначная логика Белнапа–Данна: кроме «истина» и «ложь» сведения бывают «и то и другое» (источники противоречат) или «ни то ни другое» (сведений нет).",
"de": "Relevanzlogik und vierwertige Logik nach Belnap und Dunn."
},
"rule": "When sources contradict, report 'both' with the sources instead of picking one; when there is no information, say 'neither', not 'false'.",
"needs": {
"code": "covered",
"note": "applied: check_headline now returns the Belnap–Dunn value of the outlets found (affirmed / denied / both / neither) as sources_agree",
"covered_by": "frankfurt"
}
},
{
"id": "blackwell",
"name": "Richard J. Blackwell",
"name_ru": "Ричард Блэквелл",
"years": "1929–2021",
"wiki": "https://en.wikipedia.org/wiki/Richard_J._Blackwell",
"zone": "rumour_vs_fact",
"idea": {
"en": "History of the Galileo affair: how authority and evidence collided.",
"ru": "История дела Галилея: как столкнулись авторитет и доказательства.",
"de": "Geschichte des Galilei-Prozesses."
},
"rule": "Do not accept a claim only because an authority states it; ask for the evidence.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "savitch",
"name": "Walter Savitch",
"name_ru": "Уолтер Сэвич",
"years": "1943–2021",
"wiki": "https://en.wikipedia.org/wiki/Walter_Savitch",
"zone": "answer_cost",
"idea": {
"en": "Savitch's theorem: how much memory a computation needs (nondeterministic space can be simulated with quadratic deterministic space).",
"ru": "Теорема Сэвича: сколько памяти нужно на вычисление.",
"de": "Satz von Savitch: Speicherbedarf einer Berechnung."
},
"rule": "Keep in your context only what the next step needs.",
"needs": {
"code": "covered",
"note": "the Bertsekas and Trevisan sensors already measure what an answer needs",
"covered_by": "bertsekas"
}
},
{
"id": "mellor",
"name": "Hugh Mellor",
"name_ru": "Хью Меллор",
"years": "1938–2020",
"wiki": "https://en.wikipedia.org/wiki/Hugh_Mellor",
"zone": "stale_data",
"idea": {
"en": "Real Time: the philosophy of time, and chances as objective probabilities.",
"ru": "«Real Time»: философия времени и шансы как объективные вероятности.",
"de": "„Real Time“: Philosophie der Zeit, Chancen als objektive Wahrscheinlichkeiten."
},
"rule": "Distinguish the chance of an event from your confidence in a report about it.",
"needs": {
"code": "covered",
"note": "the Cox and Howard sensors already separate how long stories live from how often they get confirmed",
"covered_by": "howard"
}
},
{
"id": "curras",
"name": "Emilia Currás",
"name_ru": "Эмилия Куррас",
"years": "1927–2020",
"wiki": "https://en.wikipedia.org/wiki/Emilia_Currás",
"zone": "stale_data",
"idea": {
"en": "Foundations of information science: ontologies and thesauri that organise knowledge.",
"ru": "Основы информационной науки: онтологии и тезаурусы, которые упорядочивают знание.",
"de": "Grundlagen der Informationswissenschaft: Ontologien und Thesauri."
},
"rule": "Use consistent terms for the same thing across sources before comparing them.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "giere",
"name": "Ronald Giere",
"name_ru": "Рональд Гир",
"years": "1938–2020",
"wiki": "https://en.wikipedia.org/wiki/Ronald_Giere",
"zone": "one_model",
"idea": {
"en": "Scientific Perspectivism: every model sees the world from a perspective and shows only part of it.",
"ru": "«Scientific Perspectivism»: каждая модель смотрит на мир с одной точки и видит только его часть.",
"de": "„Scientific Perspectivism“: jedes Modell zeigt nur einen Teil der Welt."
},
"rule": "Say from which perspective (sources, languages, regions) your picture is drawn.",
"needs": {
"code": "covered",
"note": "the Lyberg sensor already says from which languages and regions the radars see the world",
"covered_by": "lyberg"
}
},
{
"id": "richter",
"name": "Michael M. Richter",
"name_ru": "Михаэль Рихтер",
"years": "1938–2020",
"wiki": "https://en.wikipedia.org/wiki/Michael_M._Richter",
"zone": "one_model",
"idea": {
"en": "Case-based reasoning: solve a new problem from similar solved cases instead of one general model.",
"ru": "Рассуждение по прецедентам: решать новую задачу по похожим решённым случаям, а не по одной общей модели.",
"de": "Fallbasiertes Schließen."
},
"rule": "Look for the most similar past case and check how far it really matches.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "giorello",
"name": "Giulio Giorello",
"name_ru": "Джулио Джорелло",
"years": "1945–2020",
"wiki": "https://en.wikipedia.org/wiki/Giulio_Giorello",
"zone": "rumour_vs_fact",
"idea": {
"en": "Applied epistemology and the philosophy of science in public life.",
"ru": "Прикладная эпистемология и философия науки в общественной жизни.",
"de": "Angewandte Erkenntnistheorie."
},
"rule": "Explain how a claim is known, not only what it says.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "caws",
"name": "Peter Caws",
"name_ru": "Питер Кос",
"years": "1931–2020",
"wiki": "https://en.wikipedia.org/wiki/Peter_Caws",
"zone": "rumour_vs_fact",
"idea": {
"en": "Systematic philosophy of science: how theories, observations and values fit together.",
"ru": "Систематическая философия науки: как сходятся теории, наблюдения и ценности.",
"de": "Systematische Wissenschaftsphilosophie."
},
"rule": "Keep observations, theory and value judgements apart in an answer.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "freksa",
"name": "Christian Freksa",
"name_ru": "Кристиан Фрекса",
"years": "1950–2020",
"wiki": "https://de.wikipedia.org/wiki/Christian_Freksa",
"zone": "stale_data",
"idea": {
"en": "Qualitative reasoning about time and space from the order of events only (semi-intervals).",
"ru": "Рассуждение о времени и пространстве, когда известен только порядок событий («полуинтервалы»).",
"de": "Qualitatives Schließen über Zeit und Raum aus der Reihenfolge (Semi-Intervalle)."
},
"rule": "When exact times are unknown, reason from the order of events and say that you do.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "rueger",
"name": "Bernhard Rüger",
"name_ru": "Бернхард Рюгер",
"years": "1942–2025",
"wiki": "https://de.wikipedia.org/wiki/Bernhard_R%C3%BCger",
"zone": "stale_data",
"idea": {
"en": "Separating trend and seasonality in time series.",
"ru": "Выделение тренда и сезонности во временных рядах.",
"de": "Trend- und Saisonzerlegung von Zeitreihen."
},
"rule": "Before calling a change new, remove the usual seasonal pattern.",
"needs": {
"code": "covered",
"note": "the Duckworth sensor already compares with the same time of day",
"covered_by": "duckworth"
}
},
{
"id": "schloegl",
"name": "Christian Schlögl",
"name_ru": "Кристиан Шлёгль",
"years": "1961–2024",
"wiki": "https://de.wikipedia.org/wiki/Christian_Schl%C3%B6gl",
"zone": "stale_data",
"idea": {
"en": "Bibliometrics and the comparison of data sources (Web of Science versus Scopus).",
"ru": "Библиометрия и сравнение источников данных (Web of Science и Scopus).",
"de": "Bibliometrie und Vergleich von Datenquellen (Web of Science, Scopus)."
},
"rule": "The same count from two databases can differ; say which source you counted in.",
"needs": {
"code": "covered",
"note": "the Lyberg sensor already compares what the feeds cover",
"covered_by": "lyberg"
}
},
{
"id": "bunke",
"name": "Olaf Bunke",
"name_ru": "Олаф Бунке",
"years": "1935–2021",
"wiki": "https://de.wikipedia.org/wiki/Olaf_Bunke",
"zone": "one_model",
"idea": {
"en": "Model choice and prediction in regression (a statistician from the GDR).",
"ru": "Выбор модели и прогноз в регрессии (статистик из ГДР).",
"de": "Modellwahl und Vorhersage in der Regression (Statistiker aus der DDR)."
},
"rule": "Choose a model by how well it predicts new cases, not by how well it fits the old ones.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already reports bounds over model choices",
"covered_by": "leamer"
}
},
{
"id": "kambartel",
"name": "Friedrich Kambartel",
"name_ru": "Фридрих Камбартель",
"years": "1935–2022",
"wiki": "https://de.wikipedia.org/wiki/Friedrich_Kambartel",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Wahrheit und Begründung', 'Erfahrung und Struktur': truth and justification are different things.",
"ru": "«Wahrheit und Begründung», «Erfahrung und Struktur»: истина и обоснование — разные вещи.",
"de": "„Wahrheit und Begründung“, „Erfahrung und Struktur“."
},
"rule": "Say separately whether a claim is well justified and whether it is true.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "laitko",
"name": "Hubert Laitko",
"name_ru": "Хуберт Лайтко",
"years": "1935–2024",
"wiki": "https://de.wikipedia.org/wiki/Hubert_Laitko",
"zone": "rumour_vs_fact",
"idea": {
"en": "Methodology of scientific knowledge ('Wege des Erkennens').",
"ru": "Методология научного познания («Wege des Erkennens»).",
"de": "Methodologie wissenschaftlicher Erkenntnis („Wege des Erkennens“)."
},
"rule": "Describe the path by which a fact was found, not only the fact.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "lahuti",
"name": "Delir Lahuti",
"name_ru": "Делир Лахути",
"years": "1934–2022",
"wiki": "https://de.wikipedia.org/wiki/Delir_Lahuti",
"zone": "rumour_vs_fact",
"idea": {
"en": "Evaluation of information retrieval systems (VINITI, Moscow).",
"ru": "Оценка информационно-поисковых систем (ВИНИТИ, Москва).",
"de": "Bewertung von Informationsrecherchesystemen (WINITI, Moskau)."
},
"rule": "A search result is a sample chosen by a system; ask what the system leaves out.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "rinne",
"name": "Horst Rinne",
"name_ru": "Хорст Ринне",
"years": "1939–2023",
"wiki": "https://de.wikipedia.org/wiki/Horst_Rinne",
"zone": "measurement_error",
"idea": {
"en": "How inaccurate national accounts are, and how the reliability of data shows in its later revisions.",
"ru": "Насколько неточно считают национальный продукт и как надёжность данных видна по их пересмотрам.",
"de": "Genauigkeit der Volkswirtschaftlichen Gesamtrechnung und Revisionen als Maß der Verlässlichkeit."
},
"rule": "Treat a first release of a statistic as provisional; say whether the number has been revised.",
"needs": {
"code": "covered",
"note": "sensor rinne keeps the first and the latest value of each USGS earthquake magnitude since 22.12.2026 and counts revisions; more sources (gas storage, apprenticeship market) can be added",
"covered_by": "rinne"
}
},
{
"id": "woeginger",
"name": "Gerhard Woeginger",
"name_ru": "Герхард Вёгингер",
"years": "1964–2022",
"wiki": "https://de.wikipedia.org/wiki/Gerhard_Woeginger",
"zone": "answer_cost",
"idea": {
"en": "Approximation and exact exponential algorithms for NP-hard problems.",
"ru": "Приближённые и точные экспоненциальные алгоритмы для NP-трудных задач.",
"de": "Approximations- und exakte Exponentialalgorithmen für NP-schwere Probleme."
},
"rule": "For a hard question, a good approximate answer now can beat an exact one never; say which you give.",
"needs": {
"code": "covered",
"note": "the Trevisan and Bertsekas sensors already trade accuracy for cost",
"covered_by": "trevisan"
}
},
{
"id": "schnorr",
"name": "Claus Peter Schnorr",
"name_ru": "Клаус Петер Шнорр",
"years": "1943–2025",
"wiki": "https://de.wikipedia.org/wiki/Claus_Peter_Schnorr",
"zone": "answer_cost",
"idea": {
"en": "Complexity theory, algorithmic randomness and the Schnorr signature.",
"ru": "Теория сложности, алгоритмическая случайность и подпись Шнорра.",
"de": "Komplexitätstheorie, algorithmischer Zufall, Schnorr-Signatur."
},
"rule": "Something that looks random may still have a pattern; test before assuming noise.",
"needs": {
"code": "covered",
"note": "the Polyak sensor already separates noise from real shifts",
"covered_by": "polyak"
}
},
{
"id": "trzesicki",
"name": "Kazimierz Trzęsicki",
"name_ru": "Казимеж Тшенсицкий",
"years": "1947–2025",
"wiki": "https://pl.wikipedia.org/wiki/Kazimierz_Trz%C4%99sicki",
"zone": "stale_data",
"idea": {
"en": "Tense logic and the question of determinism: are statements about the future already true or false?",
"ru": "Логика грамматических времён и вопрос о детерминизме: истинны ли уже высказывания о будущем?",
"de": "Zeitlogik und Determinismus: sind Aussagen über die Zukunft schon wahr?"
},
"rule": "Do not report a statement about the future as already true; keep its tense.",
"needs": {
"code": "covered",
"note": "the Searle sensor already separates promises and plans from events",
"covered_by": "searle"
}
},
{
"id": "domanski",
"name": "Czesław Domański",
"name_ru": "Чеслав Доманьский",
"years": "1943–2026",
"wiki": "https://pl.wikipedia.org/wiki/Czes%C5%82aw_Doma%C5%84ski",
"zone": "one_model",
"idea": {
"en": "Founder of the Łódź school of nonparametric statistics: conclusions without a model chosen in advance.",
"ru": "Основатель лодзинской школы непараметрической статистики: выводы без заранее выбранной модели.",
"de": "Begründer der Lodzer Schule der nichtparametrischen Statistik."
},
"rule": "When you do not know the shape of the data, use methods that do not assume one.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already reports bounds over model choices",
"covered_by": "leamer"
}
},
{
"id": "dowek",
"name": "Gilles Dowek",
"name_ru": "Жиль Довек",
"years": "1966–2025",
"wiki": "https://fr.wikipedia.org/wiki/Gilles_Dowek",
"zone": "one_model",
"idea": {
"en": "Formal proof checking and the logical framework Dedukti, which lets proofs from different systems be checked together.",
"ru": "Формальная проверка доказательств и система Dedukti, в которой можно сверять доказательства из разных систем.",
"de": "Formale Beweisprüfung und das Logik-Framework Dedukti."
},
"rule": "Make your reasoning checkable step by step, so that another system could verify it.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "vaduva",
"name": "Ion Văduva",
"name_ru": "Ион Вэдува",
"years": "1936–2023",
"wiki": "https://fr.wikipedia.org/wiki/Ion_V%C4%83duva",
"zone": "one_model",
"idea": {
"en": "Computer simulation and the estimation of distributions (Romanian school of probability).",
"ru": "Компьютерное моделирование и оценка распределений (румынская школа теории вероятностей).",
"de": "Computersimulation und Schätzung von Verteilungen."
},
"rule": "Check a simulated result against the real data it is meant to imitate.",
"needs": {
"code": "covered",
"note": "the Trevisan sensor already simulates random samples of the headlines",
"covered_by": "trevisan"
}
},
{
"id": "michel_meyer",
"name": "Michel Meyer",
"name_ru": "Мишель Мейер",
"years": "1950–2022",
"wiki": "https://fr.wikipedia.org/wiki/Michel_Meyer_(philosophe)",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Découverte et justification en science' and problematology: thinking starts from questions; how a claim was found is not how it is justified.",
"ru": "«Découverte et justification en science» и проблематология: мысль начинается с вопроса; как утверждение нашли — не то же, что его обоснование.",
"de": "„Découverte et justification en science“ und Problematologie."
},
"rule": "Say which question a claim answers, and keep how it was found apart from why it holds.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "lecourt",
"name": "Dominique Lecourt",
"name_ru": "Доминик Лекур",
"years": "1944–2022",
"wiki": "https://fr.wikipedia.org/wiki/Dominique_Lecourt",
"zone": "rumour_vs_fact",
"idea": {
"en": "The Lysenko affair: how ideology presented itself as science.",
"ru": "Дело Лысенко: как идеология выдавала себя за науку.",
"de": "Die Lyssenko-Affäre: wie Ideologie sich als Wissenschaft ausgab."
},
"rule": "Be wary when a scientific claim is backed mainly by political authority.",
"needs": {
"code": "covered",
"note": "the Park sensor already flags warning signs of bogus science",
"covered_by": "park"
}
},
{
"id": "chajda",
"name": "Jan Chajda",
"name_ru": "Ян Хайда",
"years": "1939–2022",
"wiki": "https://pl.wikipedia.org/wiki/Jan_Chajda",
"zone": "measurement_error",
"idea": {
"en": "Technical metrology and measuring systems.",
"ru": "Техническая метрология и измерительные системы.",
"de": "Technische Messtechnik und Messsysteme."
},
"rule": "Every measurement has an instrument and an uncertainty; name both.",
"needs": {
"code": "covered",
"note": "the Baird sensor already traces units, sources and cross-checks",
"covered_by": "baird"
}
},
{
"id": "ogryczak",
"name": "Włodzimierz Ogryczak",
"name_ru": "Влодзимеж Огрычак",
"years": "1951–2020",
"wiki": "https://pl.wikipedia.org/wiki/W%C5%82odzimierz_Ogryczak",
"zone": "answer_cost",
"idea": {
"en": "Multiple-criteria optimisation and decision support, including fair (equitable) solutions.",
"ru": "Оптимизация по нескольким критериям и поддержка решений, в том числе справедливые решения.",
"de": "Mehrkriterielle Optimierung und Entscheidungsunterstützung."
},
"rule": "When goals conflict, show the trade-off instead of hiding it in one score.",
"needs": {
"code": "covered",
"note": "the Bertsekas sensor already shows the cost trade-offs of answers",
"covered_by": "bertsekas"
}
},
{
"id": "vuillemin",
"name": "Jean Vuillemin",
"name_ru": "Жан Вюйемен",
"years": "1947–2026",
"wiki": "https://fr.wikipedia.org/wiki/Jean_Vuillemin",
"zone": "answer_cost",
"idea": {
"en": "With Rivest, a lower bound on how many queries an algorithm needs to test a graph property (Aanderaa–Karp–Rosenberg conjecture); binomial heaps.",
"ru": "Вместе с Ривестом — нижняя граница числа запросов, нужных алгоритму, чтобы проверить свойство графа; биномиальные кучи.",
"de": "Mit Rivest: untere Schranke für Anfragen beim Testen von Grapheigenschaften."
},
"rule": "Some questions cannot be answered without looking at most of the data; recognise them before sampling.",
"needs": {
"code": "covered",
"note": "the Trevisan sensor already shows when an index needs almost all headlines",
"covered_by": "trevisan"
}
},
{
"id": "galves",
"name": "Antonio Galves",
"name_ru": "Антонио Галвес",
"years": "1947–2023",
"wiki": "https://en.wikipedia.org/wiki/Antonio_Galves",
"zone": "stale_data",
"idea": {
"en": "Stochastic chains with memory of variable length: models that decide for themselves how far into the past to look.",
"ru": "Случайные процессы с памятью переменной длины: модели сами решают, насколько далеко в прошлое смотреть.",
"de": "Stochastische Ketten mit variabler Gedächtnislänge."
},
"rule": "Use as much of the past as actually helps, no more and no less, and say how far back you looked.",
"needs": {
"code": "covered",
"note": "the Polyak sensor already chooses its noise window from the data",
"covered_by": "polyak"
}
},
{
"id": "da_costa",
"name": "Newton da Costa",
"name_ru": "Ньютон да Коста",
"years": "1929–2024",
"wiki": "https://es.wikipedia.org/wiki/Newton_da_Costa",
"zone": "one_model",
"idea": {
"en": "Paraconsistent logic and 'Science and Partial Truth': reasoning can stay sound with contradictory information, and theories can be partly true.",
"ru": "Паранепротиворечивая логика и «Science and Partial Truth»: можно здраво рассуждать при противоречивых данных, а теории бывают частично истинны.",
"de": "Parakonsistente Logik und „Science and Partial Truth“."
},
"rule": "When sources contradict, do not conclude anything at all from the contradiction; mark the point as contested and reason around it.",
"needs": {
"code": "covered",
"note": "applied together with Dunn: check_headline marks contradictory sources as 'both' (sources_agree)",
"covered_by": "frankfurt"
}
},
{
"id": "lolli",
"name": "Gabriele Lolli",
"name_ru": "Габриэле Лолли",
"years": "1942–2025",
"wiki": "https://it.wikipedia.org/wiki/Gabriele_Lolli",
"zone": "one_model",
"idea": {
"en": "Foundations of mathematics; a view of science beyond realism and relativism.",
"ru": "Основания математики; взгляд на науку за пределами реализма и релятивизма.",
"de": "Grundlagen der Mathematik; Wissenschaft jenseits von Realismus und Relativismus."
},
"rule": "Avoid both 'the model is reality' and 'every view is equally valid'.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already reports bounds over model choices",
"covered_by": "leamer"
}
},
{
"id": "parrini",
"name": "Paolo Parrini",
"name_ru": "Паоло Паррини",
"years": "1943–2020",
"wiki": "https://it.wikipedia.org/wiki/Paolo_Parrini",
"zone": "rumour_vs_fact",
"idea": {
"en": "Epistemology without dogmas ('Una filosofia senza dogmi', 'Conoscenza e realtà').",
"ru": "Эпистемология без догм («Una filosofia senza dogmi», «Conoscenza e realtà»).",
"de": "Erkenntnistheorie ohne Dogmen."
},
"rule": "Hold no source as beyond question, including the ones you usually trust.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "torretti",
"name": "Roberto Torretti",
"name_ru": "Роберто Торретти",
"years": "1930–2022",
"wiki": "https://es.wikipedia.org/wiki/Roberto_Torretti",
"zone": "rumour_vs_fact",
"idea": {
"en": "Philosophy of science and the Dictionary of Logic and Philosophy of Science.",
"ru": "Философия науки и «Словарь логики и философии науки».",
"de": "Wissenschaftsphilosophie und Wörterbuch der Logik."
},
"rule": "Define your key terms before you argue with them.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "alsina",
"name": "Claudi Alsina",
"name_ru": "Клауди Алсина",
"years": "1952–2025",
"wiki": "https://es.wikipedia.org/wiki/Claudi_Alsina_Catal%C3%A0",
"zone": "measurement_error",
"idea": {
"en": "Functional equations, fuzzy logic and the mathematics of measurement; popularisation of mathematics.",
"ru": "Функциональные уравнения, нечёткая логика и математика измерений; популяризация математики.",
"de": "Funktionalgleichungen, Fuzzy-Logik und Mathematik des Messens."
},
"rule": "Some quantities are a matter of degree; give the degree instead of forcing yes or no.",
"needs": {
"code": "covered",
"note": "the Hagenauer sensor already keeps the degree of each label instead of yes or no",
"covered_by": "hagenauer"
}
},
{
"id": "perez_jimenez",
"name": "Mario de Jesús Pérez Jiménez",
"name_ru": "Марио Перес Хименес",
"years": "1948–2025",
"wiki": "https://es.wikipedia.org/wiki/Mario_de_Jes%C3%BAs_P%C3%A9rez_Jim%C3%A9nez",
"zone": "answer_cost",
"idea": {
"en": "Membrane computing (P systems); founder of the Natural Computing group in Seville.",
"ru": "Мембранные вычисления (P-системы); основатель группы естественных вычислений в Севилье.",
"de": "Membranrechnen (P-Systeme), Gruppe Natural Computing in Sevilla."
},
"rule": "Many small parallel checks can be cheaper than one large sequential one.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "gambarelli",
"name": "Gianfranco Gambarelli",
"name_ru": "Джанфранко Гамбарелли",
"years": "1946–2026",
"wiki": "https://it.wikipedia.org/wiki/Gianfranco_Gambarelli",
"zone": "side_effects",
"idea": {
"en": "Game theory and decision methods (power indices, friend of John Nash).",
"ru": "Теория игр и методы принятия решений (индексы силы; друг Джона Нэша).",
"de": "Spieltheorie und Entscheidungsmethoden (Machtindizes)."
},
"rule": "When several actors decide, weigh who can actually tip the outcome.",
"needs": {
"code": "covered",
"note": "the Howard sensor already weighs when more information pays off",
"covered_by": "howard"
}
},
{
"id": "elmasri",
"name": "Ramez Elmasri",
"name_ru": "Рамез Эльмасри",
"years": "1950–2022",
"wiki": "https://ar.wikipedia.org/wiki/%D8%B1%D8%A7%D9%85%D8%B2_%D8%A7%D9%84%D9%85%D8%B5%D8%B1%D9%8A",
"zone": "stale_data",
"idea": {
"en": "Database systems ('Fundamentals of Database Systems') and temporal databases that keep several versions of the data at once.",
"ru": "Системы баз данных («Fundamentals of Database Systems») и временные базы, где одновременно хранятся несколько версий данных.",
"de": "Datenbanksysteme und temporale Datenbanken mit mehreren Datenversionen."
},
"rule": "Keep the version and time of the data you quote; yesterday's record and today's may both be 'the record'.",
"needs": {
"code": "covered",
"note": "sensor rinne keeps the first and the latest value of each USGS earthquake magnitude since 22.12.2026 and counts revisions; more sources (gas storage, apprenticeship market) can be added",
"covered_by": "rinne"
}
},
{
"id": "wang_peizhuang",
"name": "Wang Peizhuang",
"name_ru": "Ван Пэйчжуан",
"years": "1936–2025",
"wiki": "https://zh.wikipedia.org/wiki/%E6%B1%AA%E5%9F%B9%E5%BA%84",
"zone": "one_model",
"idea": {
"en": "Fuzzy mathematics in China: working with concepts that have no sharp boundaries.",
"ru": "Нечёткая математика в Китае: как работать с понятиями без чётких границ.",
"de": "Fuzzy-Mathematik in China: Begriffe ohne scharfe Grenzen."
},
"rule": "Some categories have no sharp edge; say how strongly something belongs, not only whether it does.",
"needs": {
"code": "covered",
"note": "the Hagenauer sensor already keeps the degree of each label instead of yes or no",
"covered_by": "hagenauer"
}
},
{
"id": "al_hasadi",
"name": "Najib al-Hasadi",
"name_ru": "Наджиб аль-Хасади",
"years": "1952–2025",
"wiki": "https://ar.wikipedia.org/wiki/%D9%86%D8%AC%D9%8A%D8%A8_%D8%A7%D9%84%D8%AD%D8%B5%D8%A7%D8%AF%D9%8A",
"zone": "rumour_vs_fact",
"idea": {
"en": "Libyan philosopher of critical thinking: 'Doubting the sanctity of science', 'The book of fallacies', 'Sensors of critical thinking'.",
"ru": "Ливийский философ критического мышления: «Сомнение в святости науки», «Книга заблуждений», «Датчики критического мышления».",
"de": "Libyscher Philosoph des kritischen Denkens."
},
"rule": "Question even the claims that come wrapped in the authority of science, and name the fallacy when you see one.",
"needs": {
"code": "covered",
"note": "the Frankfurt and Park sensors already work as 'sensors of critical thinking' on the headlines",
"covered_by": "frankfurt"
}
},
{
"id": "ning_jinsheng",
"name": "Ning Jinsheng",
"name_ru": "Нин Цзиньшэн",
"years": "1932–2020",
"wiki": "https://zh.wikipedia.org/wiki/%E5%AE%81%E6%B4%A5%E7%94%9F",
"zone": "measurement_error",
"idea": {
"en": "Geodesy: precise measurement of the Earth and its reference frames.",
"ru": "Геодезия: точные измерения Земли и её систем отсчёта.",
"de": "Geodäsie: präzise Vermessung der Erde und ihrer Bezugssysteme."
},
"rule": "A position or a number means nothing without its reference frame; state it.",
"needs": {
"code": "covered",
"note": "the Baird sensor already gives every number its reference: source, time and unit",
"covered_by": "baird"
}
},
{
"id": "rosenblatt",
"name": "Murray Rosenblatt",
"name_ru": "Мюррей Розенблатт",
"years": "1926–2019",
"wiki": "https://en.wikipedia.org/wiki/Murray_Rosenblatt",
"zone": "stale_data",
"idea": {
"en": "Time-series analysis, spectral estimation and kernel density estimation.",
"ru": "Анализ временных рядов, спектральные оценки и ядерные оценки плотности.",
"de": "Zeitreihenanalyse, Spektral- und Kerndichteschätzung."
},
"rule": "Look for regular cycles in a series before treating a swing as news.",
"needs": {
"code": "covered",
"note": "the Duckworth sensor already compares with the same time of day",
"covered_by": "duckworth"
}
},
{
"id": "benzecri",
"name": "Jean-Paul Benzécri",
"name_ru": "Жан-Поль Бензекри",
"years": "1932–2019",
"wiki": "https://fr.wikipedia.org/wiki/Jean-Paul_Benz%C3%A9cri",
"zone": "one_model",
"idea": {
"en": "Data analysis 'from the data, not from the model': correspondence analysis.",
"ru": "Анализ данных «от данных, а не от модели»: корреспондентный анализ.",
"de": "Datenanalyse „aus den Daten, nicht aus dem Modell“: Korrespondenzanalyse."
},
"rule": "Let the data show its structure before you impose a model on it.",
"needs": {
"code": "covered",
"note": "the Simpson sensor already lets the per-radar structure show before the total",
"covered_by": "simpson"
}
},
{
"id": "gruenbaum",
"name": "Adolf Grünbaum",
"name_ru": "Адольф Грюнбаум",
"years": "1923–2018",
"wiki": "https://en.wikipedia.org/wiki/Adolf_Gr%C3%BCnbaum",
"zone": "rumour_vs_fact",
"idea": {
"en": "Critique of psychoanalysis and of Popper: what makes a theory actually testable.",
"ru": "Критика психоанализа и Поппера: что делает теорию действительно проверяемой.",
"de": "Kritik der Psychoanalyse und Poppers: was eine Theorie prüfbar macht."
},
"rule": "Ask what observation would count against a claim; if none would, it is not being tested.",
"needs": {
"code": "covered",
"note": "the Park and Frankfurt sensors already ask whether a claim gives anything to test",
"covered_by": "frankfurt"
}
},
{
"id": "gayon",
"name": "Jean Gayon",
"name_ru": "Жан Гайон",
"years": "1949–2018",
"wiki": "https://fr.wikipedia.org/wiki/Jean_Gayon",
"zone": "rumour_vs_fact",
"idea": {
"en": "History and philosophy of science, especially of biology and heredity.",
"ru": "История и философия науки, особенно биологии и наследственности.",
"de": "Geschichte und Philosophie der Wissenschaft, besonders der Biologie."
},
"rule": "Know the history of a scientific claim: how it was disputed and how it settled.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "casari",
"name": "Ettore Casari",
"name_ru": "Этторе Казари",
"years": "1933–2019",
"wiki": "https://it.wikipedia.org/wiki/Ettore_Casari",
"zone": "rumour_vs_fact",
"idea": {
"en": "'La matematica della verità': logic and the mathematics of truth.",
"ru": "«La matematica della verità»: логика и математика истины.",
"de": "„La matematica della verità“: Logik und Mathematik der Wahrheit."
},
"rule": "Keep 'true' for what is shown, and 'plausible' for what only seems so.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "wuketits",
"name": "Franz M. Wuketits",
"name_ru": "Франц Вукетиц",
"years": "1955–2018",
"wiki": "https://en.wikipedia.org/wiki/Franz_M._Wuketits",
"zone": "rumour_vs_fact",
"idea": {
"en": "Evolutionary epistemology: our ways of knowing were shaped by evolution and carry its biases.",
"ru": "Эволюционная эпистемология: наши способы познания сформированы эволюцией и несут её искажения.",
"de": "Evolutionäre Erkenntnistheorie."
},
"rule": "Expect your intuitions to favour vivid and threatening stories; correct for it.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "turzeniecka",
"name": "Danuta Turzeniecka",
"name_ru": "Данута Туженецка",
"years": "1931–2018",
"wiki": "https://pl.wikipedia.org/wiki/Danuta_Turzeniecka",
"zone": "measurement_error",
"idea": {
"en": "Metrology and the evaluation of measurement uncertainty.",
"ru": "Метрология и оценка неопределённости измерений.",
"de": "Messtechnik und Bewertung der Messunsicherheit."
},
"rule": "Report a measurement with its uncertainty, or do not compare it.",
"needs": {
"code": "covered",
"note": "the Baird sensor already traces units, sources and cross-checks",
"covered_by": "baird"
}
},
{
"id": "altman",
"name": "Doug Altman",
"name_ru": "Дуг Альтман",
"years": "1948–2018",
"wiki": "https://en.wikipedia.org/wiki/Doug_Altman",
"zone": "measurement_error",
"idea": {
"en": "Reliability of statistics in research and reporting standards; 'absence of evidence is not evidence of absence'.",
"ru": "Надёжность статистики в исследованиях и стандарты отчётности; «отсутствие доказательств — не доказательство отсутствия».",
"de": "Verlässlichkeit von Statistik in der Forschung."
},
"rule": "'No evidence found' is not 'shown not to exist'; say which one you have.",
"needs": {
"code": "covered",
"note": "check_headline already tells 'neither' (no information) from 'denied'",
"covered_by": "frankfurt"
}
},
{
"id": "lawrence_brown",
"name": "Lawrence D. Brown",
"name_ru": "Лоуренс Браун",
"years": "1940–2018",
"wiki": "https://en.wikipedia.org/wiki/Lawrence_D._Brown",
"zone": "answer_cost",
"idea": {
"en": "Statistical decision theory and minimax rules: choose the action whose worst case is least bad.",
"ru": "Статистическая теория решений и минимакс: выбирать действие с наименее плохим худшим случаем.",
"de": "Statistische Entscheidungstheorie und Minimax."
},
"rule": "When the cost of being wrong is high, pick the answer whose worst case you can live with.",
"needs": {
"code": "covered",
"note": "the Howard sensor already weighs waiting against being wrong",
"covered_by": "howard"
}
},
{
"id": "kalinichenko",
"name": "Leonid Kalinichenko",
"name_ru": "Леонид Калиниченко",
"years": "1937–2018",
"wiki": "https://ru.wikipedia.org/wiki/%D0%9A%D0%B0%D0%BB%D0%B8%D0%BD%D0%B8%D1%87%D0%B5%D0%BD%D0%BA%D0%BE%2C_%D0%9B%D0%B5%D0%BE%D0%BD%D0%B8%D0%B4_%D0%90%D0%BD%D0%B4%D1%80%D0%B5%D0%B5%D0%B2%D0%B8%D1%87",
"zone": "stale_data",
"idea": {
"en": "Integration of heterogeneous databases: bringing different sources to one consistent picture.",
"ru": "Как сводить вместе разнородные базы данных в одну согласованную картину.",
"de": "Integration heterogener Datenbanken."
},
"rule": "Before merging data from two sources, align their definitions, units and times.",
"needs": {
"code": "covered",
"note": "the Baird sensor already aligns units, sources and cross-checks",
"covered_by": "baird"
}
},
{
"id": "basharin",
"name": "Gely Basharin",
"name_ru": "Гелий Башарин",
"years": "1927–2018",
"wiki": "https://ru.wikipedia.org/wiki/%D0%91%D0%B0%D1%88%D0%B0%D1%80%D0%B8%D0%BD%2C_%D0%93%D0%B5%D0%BB%D0%B8%D0%B9_%D0%9F%D0%B0%D0%B2%D0%BB%D0%BE%D0%B2%D0%B8%D1%87",
"zone": "stale_data",
"idea": {
"en": "Queueing theory and delays in telecommunication networks.",
"ru": "Теория очередей и задержек в сетях связи.",
"de": "Warteschlangen und Verzögerungen in Netzen."
},
"rule": "Every relay in a chain adds delay; estimate how old the news is by the time it reaches you.",
"needs": {
"code": "covered",
"note": "the Mikrin sensor already measures delays from source to air",
"covered_by": "mikrin"
}
},
{
"id": "pospelov",
"name": "Dmitry Pospelov",
"name_ru": "Дмитрий Поспелов",
"years": "1932–2019",
"wiki": "https://ru.wikipedia.org/wiki/%D0%9F%D0%BE%D1%81%D0%BF%D0%B5%D0%BB%D0%BE%D0%B2%2C_%D0%94%D0%BC%D0%B8%D1%82%D1%80%D0%B8%D0%B9_%D0%90%D0%BB%D0%B5%D0%BA%D1%81%D0%B0%D0%BD%D0%B4%D1%80%D0%BE%D0%B2%D0%B8%D1%87",
"zone": "one_model",
"idea": {
"en": "One of the founders of Soviet artificial intelligence: situational control and fuzzy systems — act on the recognised situation, not on one fixed model.",
"ru": "Один из отцов советского искусственного интеллекта: ситуационное управление и нечёткие системы — действовать по распознанной ситуации, а не по одной жёсткой модели.",
"de": "Mitbegründer der sowjetischen KI: situative Steuerung und Fuzzy-Systeme."
},
"rule": "First classify the situation you are in, then choose the rule that fits it.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "palyutin",
"name": "Evgeny Palyutin",
"name_ru": "Евгений Палютин",
"years": "1945–2018",
"wiki": "https://ru.wikipedia.org/wiki/%D0%9F%D0%B0%D0%BB%D1%8E%D1%82%D0%B8%D0%BD%2C_%D0%95%D0%B2%D0%B3%D0%B5%D0%BD%D0%B8%D0%B9_%D0%90%D0%BD%D0%B4%D1%80%D0%B5%D0%B5%D0%B2%D0%B8%D1%87",
"zone": "one_model",
"idea": {
"en": "Model theory: the same axioms can have many different models.",
"ru": "Теория моделей: у одних и тех же аксиом бывает много разных моделей.",
"de": "Modelltheorie: dieselben Axiome haben viele Modelle."
},
"rule": "The same description can fit several different situations; check which one you face.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already reports bounds over model choices",
"covered_by": "leamer"
}
},
{
"id": "minlos",
"name": "Robert Minlos",
"name_ru": "Роберт Минлос",
"years": "1931–2018",
"wiki": "https://ru.wikipedia.org/wiki/%D0%9C%D0%B8%D0%BD%D0%BB%D0%BE%D1%81%2C_%D0%A0%D0%BE%D0%B1%D0%B5%D1%80%D1%82_%D0%90%D0%B4%D0%BE%D0%BB%D1%8C%D1%84%D0%BE%D0%B2%D0%B8%D1%87",
"zone": "one_model",
"idea": {
"en": "Statistical physics and random fields: global order arising from many local random interactions.",
"ru": "Статистическая физика и случайные поля: общий порядок из множества местных случайных взаимодействий.",
"de": "Statistische Physik und Zufallsfelder."
},
"rule": "A pattern across many sources can arise from local noise; check it before calling it a trend.",
"needs": {
"code": "covered",
"note": "the Polyak sensor already separates noise from real shifts",
"covered_by": "polyak"
}
},
{
"id": "stepin",
"name": "Vyacheslav Stepin",
"name_ru": "Вячеслав Стёпин",
"years": "1934–2018",
"wiki": "https://ru.wikipedia.org/wiki/%D0%A1%D1%82%D1%91%D0%BF%D0%B8%D0%BD%2C_%D0%92%D1%8F%D1%87%D0%B5%D1%81%D0%BB%D0%B0%D0%B2_%D0%A1%D0%B5%D0%BC%D1%91%D0%BD%D0%BE%D0%B2%D0%B8%D1%87",
"zone": "rumour_vs_fact",
"idea": {
"en": "The structure of a scientific theory and types of scientific rationality (classical, non-classical, post-non-classical).",
"ru": "Как устроена научная теория и какие бывают типы научной рациональности (классический, неклассический, постнеклассический).",
"de": "Struktur wissenschaftlicher Theorien und Typen der Rationalität."
},
"rule": "Say which kind of evidence a claim rests on: observation, theory or expert consensus.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "ivin",
"name": "Alexander Ivin",
"name_ru": "Александр Ивин",
"years": "1939–2018",
"wiki": "https://ru.wikipedia.org/wiki/%D0%98%D0%B2%D0%B8%D0%BD%2C_%D0%90%D0%BB%D0%B5%D0%BA%D1%81%D0%B0%D0%BD%D0%B4%D1%80_%D0%90%D1%80%D1%85%D0%B8%D0%BF%D0%BE%D0%B2%D0%B8%D1%87",
"zone": "rumour_vs_fact",
"idea": {
"en": "Theory of argumentation and the logic of evaluations: an evaluation ('good', 'bad') is not a statement of fact.",
"ru": "Теория аргументации и логика оценок: оценка («хорошо», «плохо») — не утверждение о факте.",
"de": "Argumentationstheorie und Logik der Bewertungen."
},
"rule": "Separate the facts in a headline from the evaluation wrapped around them.",
"needs": {
"code": "covered",
"note": "the Searle sensor already separates events from claims and other acts",
"covered_by": "searle"
}
},
{
"id": "rakitov",
"name": "Anatoly Rakitov",
"name_ru": "Анатолий Ракитов",
"years": "1928–2019",
"wiki": "https://ru.wikipedia.org/wiki/%D0%A0%D0%B0%D0%BA%D0%B8%D1%82%D0%BE%D0%B2%2C_%D0%90%D0%BD%D0%B0%D1%82%D0%BE%D0%BB%D0%B8%D0%B9_%D0%98%D0%BB%D1%8C%D0%B8%D1%87",
"zone": "rumour_vs_fact",
"idea": {
"en": "Information epistemology: knowledge in a society where information is produced and traded at scale.",
"ru": "«Информационная эпистемология»: знание в обществе, где информацию производят и продают в огромных объёмах.",
"de": "Informationelle Erkenntnistheorie."
},
"rule": "More information is not more knowledge; ask what a source adds that others do not.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "popovich",
"name": "Myroslav Popovych",
"name_ru": "Мирослав Попович",
"years": "1930–2018",
"wiki": "https://ru.wikipedia.org/wiki/%D0%9F%D0%BE%D0%BF%D0%BE%D0%B2%D0%B8%D1%87%2C_%D0%9C%D0%B8%D1%80%D0%BE%D1%81%D0%BB%D0%B0%D0%B2_%D0%92%D0%BB%D0%B0%D0%B4%D0%B8%D0%BC%D0%B8%D1%80%D0%BE%D0%B2%D0%B8%D1%87",
"zone": "rumour_vs_fact",
"idea": {
"en": "Logic and methodology of science (Kyiv school).",
"ru": "Логика и методология науки (киевская школа).",
"de": "Logik und Methodologie der Wissenschaft (Kiewer Schule)."
},
"rule": "State the method by which a conclusion was reached.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "kovalenko",
"name": "Igor Kovalenko",
"name_ru": "Игорь Коваленко",
"years": "1935–2019",
"wiki": "https://ru.wikipedia.org/wiki/%D0%9A%D0%BE%D0%B2%D0%B0%D0%BB%D0%B5%D0%BD%D0%BA%D0%BE%2C_%D0%98%D0%B3%D0%BE%D1%80%D1%8C_%D0%9D%D0%B8%D0%BA%D0%BE%D0%BB%D0%B0%D0%B5%D0%B2%D0%B8%D1%87",
"zone": "measurement_error",
"idea": {
"en": "Reliability theory and the analysis of rare events.",
"ru": "Теория надёжности и анализ редких событий.",
"de": "Zuverlässigkeitstheorie und seltene Ereignisse."
},
"rule": "A rare event that has not happened in your data is not impossible; say how much data you have.",
"needs": {
"code": "covered",
"note": "the Hamilton sensor already shows what fails or is postponed",
"covered_by": "hamilton"
}
},
{
"id": "golshtein",
"name": "Evgeny Golshtein",
"name_ru": "Евгений Гольштейн",
"years": "1931–2018",
"wiki": "https://ru.wikipedia.org/wiki/%D0%93%D0%BE%D0%BB%D1%8C%D1%88%D1%82%D0%B5%D0%B9%D0%BD%2C_%D0%95%D0%B2%D0%B3%D0%B5%D0%BD%D0%B8%D0%B9_%D0%93%D1%80%D0%B8%D0%B3%D0%BE%D1%80%D1%8C%D0%B5%D0%B2%D0%B8%D1%87",
"zone": "answer_cost",
"idea": {
"en": "Mathematical programming and duality theory.",
"ru": "Математическое программирование и теория двойственности.",
"de": "Mathematische Programmierung und Dualitätstheorie."
},
"rule": "Every limit you work under has a price; ask what relaxing it would gain.",
"needs": {
"code": "covered",
"note": "the Bertsekas sensor already gives the cheapest chains of calls",
"covered_by": "bertsekas"
}
},
{
"id": "uspensky",
"name": "Vladimir Uspensky",
"name_ru": "Владимир Успенский",
"years": "1930–2018",
"wiki": "https://ru.wikipedia.org/wiki/%D0%A3%D1%81%D0%BF%D0%B5%D0%BD%D1%81%D0%BA%D0%B8%D0%B9%2C_%D0%92%D0%BB%D0%B0%D0%B4%D0%B8%D0%BC%D0%B8%D1%80_%D0%90%D0%BD%D0%B4%D1%80%D0%B5%D0%B5%D0%B2%D0%B8%D1%87",
"zone": "answer_cost",
"idea": {
"en": "Theory of algorithms and Kolmogorov complexity (a student of Kolmogorov).",
"ru": "Теория алгоритмов и колмогоровская сложность (ученик Колмогорова).",
"de": "Algorithmentheorie und Kolmogorow-Komplexität."
},
"rule": "The shortest faithful description is usually the best answer.",
"needs": {
"code": "covered",
"note": "the Ziv sensor already measures information by compression",
"covered_by": "ziv"
}
},
{
"id": "boltyansky",
"name": "Vladimir Boltyansky",
"name_ru": "Владимир Болтянский",
"years": "1925–2019",
"wiki": "https://ru.wikipedia.org/wiki/%D0%91%D0%BE%D0%BB%D1%82%D1%8F%D0%BD%D1%81%D0%BA%D0%B8%D0%B9%2C_%D0%92%D0%BB%D0%B0%D0%B4%D0%B8%D0%BC%D0%B8%D1%80_%D0%93%D1%80%D0%B8%D0%B3%D0%BE%D1%80%D1%8C%D0%B5%D0%B2%D0%B8%D1%87",
"zone": "answer_cost",
"idea": {
"en": "Co-author of the maximum principle of optimal control (with Pontryagin, Gamkrelidze, Mishchenko).",
"ru": "Соавтор принципа максимума в теории оптимального управления (с Понтрягиным, Гамкрелидзе, Мищенко).",
"de": "Mitautor des Maximumprinzips der optimalen Steuerung."
},
"rule": "Choose each step by its effect on the whole path to the goal.",
"needs": {
"code": "covered",
"note": "the Bertsekas sensor already gives the cheapest chains of calls",
"covered_by": "bertsekas"
}
},
{
"id": "raessler",
"name": "Susanne Rässler",
"name_ru": "Сюзанне Ресслер",
"years": "1962–2018",
"wiki": "https://de.wikipedia.org/wiki/Susanne_R%C3%A4ssler",
"zone": "stale_data",
"idea": {
"en": "Statistical matching and multiple imputation: filling gaps in data and combining different sources honestly.",
"ru": "Статистическое сопоставление и множественное заполнение пропусков: честно сводить разные источники и заполнять пробелы.",
"de": "Statistisches Matching und multiple Imputation."
},
"rule": "When you fill a gap in the data, say that it was filled and how uncertain the filled value is.",
"needs": {
"code": "covered",
"note": "the Lyberg sensor already reports gaps and silent feeds",
"covered_by": "lyberg"
}
},
{
"id": "manna",
"name": "Zohar Manna",
"name_ru": "Зохар Манна",
"years": "1939–2018",
"wiki": "https://de.wikipedia.org/wiki/Zohar_Manna",
"zone": "stale_data",
"idea": {
"en": "Temporal logic and verification of systems that change over time (with Amir Pnueli).",
"ru": "Временная логика и проверка систем, которые меняются во времени (вместе с Амиром Пнуэли).",
"de": "Temporallogik und Verifikation zeitabhängiger Systeme."
},
"rule": "A statement that was true at one step may be false at the next; check it at the step you report.",
"needs": {
"code": "covered",
"note": "the Cox and Hagenauer sensors already show the age of stories and when labels go stale",
"covered_by": "cox"
}
},
{
"id": "bucy",
"name": "Richard S. Bucy",
"name_ru": "Ричард Бьюси",
"years": "1935–2019",
"wiki": "https://de.wikipedia.org/wiki/Richard_S._Bucy",
"zone": "stale_data",
"idea": {
"en": "The Kalman–Bucy filter: updating an estimate continuously from fresh noisy measurements.",
"ru": "Фильтр Калмана–Бьюси: как непрерывно обновлять оценку по свежим шумным измерениям.",
"de": "Kalman-Bucy-Filter."
},
"rule": "Blend each new noisy reading with your current estimate in proportion to how reliable each is.",
"needs": {
"code": "covered",
"note": "the Polyak sensor already smooths the indices against noise",
"covered_by": "polyak"
}
},
{
"id": "hampel",
"name": "Frank Hampel",
"name_ru": "Франк Хампель",
"years": "1941–2018",
"wiki": "https://de.wikipedia.org/wiki/Frank_Hampel",
"zone": "one_model",
"idea": {
"en": "Robust statistics and the influence function: how much a single outlier or a wrong model can move a conclusion.",
"ru": "Робастная статистика и функция влияния: насколько один выброс или неверная модель могут сдвинуть вывод.",
"de": "Robuste Statistik und Einflussfunktion."
},
"rule": "Check how far your conclusion moves if you drop the single most extreme data point.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already shows how far an index moves without each radar or word",
"covered_by": "leamer"
}
},
{
"id": "troelstra",
"name": "Anne Troelstra",
"name_ru": "Анне Трулстра",
"years": "1939–2019",
"wiki": "https://de.wikipedia.org/wiki/Anne_Troelstra",
"zone": "one_model",
"idea": {
"en": "Intuitionistic logic: a claim counts as true only when it is constructed or proven, not just because its opposite was not proven.",
"ru": "Интуиционистская логика: утверждение считается верным, только когда оно построено или доказано, а не потому, что не доказано обратное.",
"de": "Intuitionistische Logik."
},
"rule": "'Not disproved' is not 'proved'; keep a third answer: not settled.",
"needs": {
"code": "covered",
"note": "check_headline already keeps 'neither' apart from 'denied' (sources_agree)",
"covered_by": "frankfurt"
}
},
{
"id": "hoering",
"name": "Walter Hoering",
"name_ru": "Вальтер Хёринг",
"years": "1933–2019",
"wiki": "https://de.wikipedia.org/wiki/Walter_Hoering",
"zone": "rumour_vs_fact",
"idea": {
"en": "Logic and philosophy of science.",
"ru": "Логика и теория науки.",
"de": "Logik und Wissenschaftstheorie."
},
"rule": "Show the logical step from the evidence to the claim.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "detlefsen",
"name": "Michael Detlefsen",
"name_ru": "Майкл Детлефсен",
"years": "1948–2019",
"wiki": "https://de.wikipedia.org/wiki/Michael_Detlefsen",
"zone": "rumour_vs_fact",
"idea": {
"en": "Philosophy of mathematics: what a proof actually establishes and for whom.",
"ru": "Философия математики: что именно устанавливает доказательство и для кого.",
"de": "Philosophie der Mathematik."
},
"rule": "Say what your argument proves and what it leaves open.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "harre",
"name": "Rom Harré",
"name_ru": "Ром Харре",
"years": "1927–2019",
"wiki": "https://de.wikipedia.org/wiki/Rom_Harr%C3%A9",
"zone": "rumour_vs_fact",
"idea": {
"en": "Philosophy of science: explanation by real causal powers and mechanisms, not only by regularities.",
"ru": "Теория науки: объяснение через реальные причинные силы и механизмы, а не только через закономерности.",
"de": "Wissenschaftstheorie: Erklärung durch Kausalkräfte."
},
"rule": "A regular pattern is not yet an explanation; name the mechanism or say it is unknown.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "pfanzagl",
"name": "Johann Pfanzagl",
"name_ru": "Иоганн Пфанцагль",
"years": "1928–2019",
"wiki": "https://de.wikipedia.org/wiki/Johann_Pfanzagl",
"zone": "measurement_error",
"idea": {
"en": "'Theory of Measurement': when numbers assigned to things are meaningful, and which operations on them make sense.",
"ru": "«Theory of Measurement»: когда числа, присвоенные вещам, имеют смысл и какие действия с ними допустимы.",
"de": "„Theory of Measurement“."
},
"rule": "Do only the arithmetic the scale allows: an index of 60 is not 'twice as' 30.",
"needs": {
"code": "covered",
"note": "the Baird sensor already traces units and scales",
"covered_by": "baird"
}
},
{
"id": "busch",
"name": "Paul Busch",
"name_ru": "Пауль Буш",
"years": "1955–2018",
"wiki": "https://de.wikipedia.org/wiki/Paul_Busch_(Physiker)",
"zone": "measurement_error",
"idea": {
"en": "Quantum theory of measurement: a measurement can disturb what it measures.",
"ru": "Квантовая теория измерения: измерение может возмущать то, что оно меряет.",
"de": "Quantentheorie der Messung."
},
"rule": "Ask whether watching or reporting a thing changes it (a published index can move the market it describes).",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "winograd",
"name": "Shmuel Winograd",
"name_ru": "Шмуэль Виноград",
"years": "1936–2019",
"wiki": "https://de.wikipedia.org/wiki/Shmuel_Winograd",
"zone": "answer_cost",
"idea": {
"en": "Complexity of computation: the minimum number of operations a task needs (Winograd's algorithms for fast multiplication and FFT).",
"ru": "Сложность вычислений: наименьшее число операций для задачи (алгоритмы Винограда для быстрого умножения и БПФ).",
"de": "Komplexität: minimale Operationszahl (Winograd-Algorithmen)."
},
"rule": "Find the fewest steps that still answer the question fully.",
"needs": {
"code": "covered",
"note": "the Bertsekas sensor already gives the cheapest chains of calls",
"covered_by": "bertsekas"
}
},
{
"id": "guddat",
"name": "Jürgen Guddat",
"name_ru": "Юрген Гуддат",
"years": "1941–2018",
"wiki": "https://de.wikipedia.org/wiki/J%C3%BCrgen_Guddat",
"zone": "answer_cost",
"idea": {
"en": "Parametric optimisation: how the best solution changes when the conditions change.",
"ru": "Параметрическая оптимизация: как меняется лучшее решение, когда меняются условия.",
"de": "Parametrische Optimierung."
},
"rule": "Say under which conditions your recommendation would change.",
"needs": {
"code": "covered",
"note": "the Bertsekas sensor already gives the cheapest chains of calls",
"covered_by": "bertsekas"
}
},
{
"id": "skala",
"name": "Heinz J. Skala",
"name_ru": "Хайнц Скала",
"years": "1942–2019",
"wiki": "https://de.wikipedia.org/wiki/Heinz_J._Skala",
"zone": "answer_cost",
"idea": {
"en": "Decision theory under uncertainty.",
"ru": "Теория решений в условиях неопределённости.",
"de": "Entscheidungstheorie unter Unsicherheit."
},
"rule": "Separate what you know, what you estimate and what you simply do not know.",
"needs": {
"code": "covered",
"note": "the Howard sensor already weighs when more information pays off",
"covered_by": "howard"
}
},
{
"id": "kalman",
"name": "Rudolf E. Kálmán",
"name_ru": "Рудольф Калман",
"years": "1930–2016",
"wiki": "https://ru.wikipedia.org/wiki/%D0%9A%D0%B0%D0%BB%D1%8C%D0%BC%D0%B0%D0%BD%2C_%D0%A0%D1%83%D0%B4%D0%BE%D0%BB%D1%8C%D1%84",
"zone": "stale_data",
"idea": {
"en": "The Kalman filter: update an estimate with each new measurement, weighting it by how noisy it is.",
"ru": "Фильтр Калмана: обновлять оценку с каждым новым измерением, взвешивая его по тому, насколько оно шумное.",
"de": "Kalman-Filter: Schätzung mit jeder neuen Messung aktualisieren, gewichtet nach ihrem Rauschen."
},
"rule": "Do not replace your estimate with the latest noisy reading, and do not ignore it: blend them by reliability.",
"needs": {
"code": "covered",
"note": "the Polyak sensor already separates a one-off jump from a lasting shift in noisy indices",
"covered_by": "polyak"
}
},
{
"id": "forrester",
"name": "Jay W. Forrester",
"name_ru": "Джей Форрестер",
"years": "1918–2016",
"wiki": "https://ru.wikipedia.org/wiki/%D0%A4%D0%BE%D1%80%D1%80%D0%B5%D1%81%D1%82%D0%B5%D1%80%2C_%D0%94%D0%B6%D0%B5%D0%B9",
"zone": "stale_data",
"idea": {
"en": "System dynamics: delays and feedback loops make the picture in the head lag behind the real state of the system.",
"ru": "Системная динамика: задержки и обратные связи заставляют картину в голове отставать от реального состояния системы.",
"de": "Systemdynamik: Verzögerungen und Rückkopplungen lassen das Bild im Kopf dem echten Zustand hinterherhinken."
},
"rule": "Say how old your picture of the system is and which delays sit between the event and your data.",
"needs": {
"code": "covered",
"note": "the Baird sensor already gives the age of every published number",
"covered_by": "baird"
}
},
{
"id": "zadeh",
"name": "Lotfi A. Zadeh",
"name_ru": "Лотфи Заде",
"years": "1921–2017",
"wiki": "https://ru.wikipedia.org/wiki/%D0%97%D0%B0%D0%B4%D0%B5%2C_%D0%9B%D0%BE%D1%82%D1%84%D0%B8",
"zone": "one_model",
"idea": {
"en": "Fuzzy logic: membership comes in degrees, not only yes or no.",
"ru": "Нечёткая логика: принадлежность бывает по степеням, а не только «да» или «нет».",
"de": "Fuzzy-Logik: Zugehörigkeit hat Grade, nicht nur ja oder nein."
},
"rule": "Keep the degree: 'tense at 0.55' is not the same as 'tense'.",
"needs": {
"code": "covered",
"note": "the Hagenauer sensor already keeps the degree instead of rounding labels to yes or no",
"covered_by": "hagenauer"
}
},
{
"id": "karpenko",
"name": "Alexander S. Karpenko",
"name_ru": "Александр Карпенко",
"years": "1946–2017",
"wiki": "https://ru.wikipedia.org/wiki/%D0%9A%D0%B0%D1%80%D0%BF%D0%B5%D0%BD%D0%BA%D0%BE%2C_%D0%90%D0%BB%D0%B5%D0%BA%D1%81%D0%B0%D0%BD%D0%B4%D1%80_%D0%A1%D1%82%D0%B5%D0%BF%D0%B0%D0%BD%D0%BE%D0%B2%D0%B8%D1%87",
"zone": "one_model",
"idea": {
"en": "Many-valued logics: true and false are not the only possible values of a statement.",
"ru": "Многозначные логики: «истина» и «ложь» — не единственные возможные значения утверждения.",
"de": "Mehrwertige Logiken: wahr und falsch sind nicht die einzigen Werte einer Aussage."
},
"rule": "Allow more than two answers: true, false, contested, unknown.",
"needs": {
"code": "covered",
"note": "check_headline already returns four values: affirmed, denied, both, neither (sources_agree)",
"covered_by": "frankfurt"
}
},
{
"id": "bershtein",
"name": "Leonid S. Bershtein",
"name_ru": "Леонид Берштейн",
"years": "1941–2015",
"wiki": "https://ru.wikipedia.org/wiki/%D0%91%D0%B5%D1%80%D1%88%D1%82%D0%B5%D0%B9%D0%BD%2C_%D0%9B%D0%B5%D0%BE%D0%BD%D0%B8%D0%B4_%D0%A1%D0%B0%D0%BC%D0%BE%D0%B9%D0%BB%D0%BE%D0%B2%D0%B8%D1%87",
"zone": "one_model",
"idea": {
"en": "Intelligent systems that decide with incomplete and fuzzy data.",
"ru": "Интеллектуальные системы, которые принимают решения при неполных и нечётких данных.",
"de": "Intelligente Systeme, die mit unvollständigen und unscharfen Daten entscheiden."
},
"rule": "When data are incomplete, say which part is missing and decide only as far as the rest allows.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "hintikka",
"name": "Jaakko Hintikka",
"name_ru": "Яакко Хинтикка",
"years": "1929–2015",
"wiki": "https://ru.wikipedia.org/wiki/%D0%A5%D0%B8%D0%BD%D1%82%D0%B8%D0%BA%D0%BA%D0%B0%2C_%D0%AF%D0%B0%D0%BA%D0%BA%D0%BE",
"zone": "own_limits",
"idea": {
"en": "Epistemic logic: 'knows that' and 'believes that' are different; inquiry as asking the right questions.",
"ru": "Эпистемическая логика: «знает, что» и «считает, что» — разные вещи; поиск как задавание правильных вопросов.",
"de": "Epistemische Logik: „weiß, dass“ und „glaubt, dass“ sind verschieden; Forschung als Stellen der richtigen Fragen."
},
"rule": "Mark whether you know a thing or only believe it, and which question would turn belief into knowledge.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "voevodsky",
"name": "Vladimir Voevodsky",
"name_ru": "Владимир Воеводский",
"years": "1966–2017",
"wiki": "https://ru.wikipedia.org/wiki/%D0%92%D0%BE%D0%B5%D0%B2%D0%BE%D0%B4%D1%81%D0%BA%D0%B8%D0%B9%2C_%D0%92%D0%BB%D0%B0%D0%B4%D0%B8%D0%BC%D0%B8%D1%80_%D0%90%D0%BB%D0%B5%D0%BA%D1%81%D0%B0%D0%BD%D0%B4%D1%80%D0%BE%D0%B2%D0%B8%D1%87",
"zone": "rumour_vs_fact",
"idea": {
"en": "Univalent foundations: proofs checked by a computer, because even experts' proofs contain unnoticed errors.",
"ru": "Унивалентные основания: доказательства, которые проверяет компьютер, потому что и в доказательствах экспертов бывают незамеченные ошибки.",
"de": "Univalente Grundlagen: computergeprüfte Beweise, weil auch Beweise von Fachleuten unbemerkte Fehler enthalten."
},
"rule": "Do not trust an argument because of who made it; check it mechanically where you can.",
"needs": {
"code": "covered",
"note": "the Rabin sensor already re-checks random published headlines against their sources",
"covered_by": "rabin"
}
},
{
"id": "pushkin",
"name": "Sergey B. Pushkin",
"name_ru": "Сергей Пушкин",
"years": "1925–2015",
"wiki": "https://ru.wikipedia.org/wiki/%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD%2C_%D0%A1%D0%B5%D1%80%D0%B3%D0%B5%D0%B9_%D0%91%D0%BE%D1%80%D0%B8%D1%81%D0%BE%D0%B2%D0%B8%D1%87",
"zone": "measurement_error",
"idea": {
"en": "Keeper of the state time standard (1967–2011): every clock is only as good as its chain back to the standard.",
"ru": "Хранитель государственного эталона времени (1967–2011): любые часы точны лишь настолько, насколько надёжна их цепочка до эталона.",
"de": "Hüter des staatlichen Zeitnormals (1967–2011): jede Uhr ist nur so gut wie ihre Kette zum Normal."
},
"rule": "Give a time or a number together with the source it was set against.",
"needs": {
"code": "covered",
"note": "the Baird sensor already traces every number to its source and time",
"covered_by": "baird"
}
},
{
"id": "trakhtenbrot",
"name": "Boris Trakhtenbrot",
"name_ru": "Борис Трахтенброт",
"years": "1921–2016",
"wiki": "https://ru.wikipedia.org/wiki/%D0%A2%D1%80%D0%B0%D1%85%D1%82%D0%B5%D0%BD%D0%B1%D1%80%D0%BE%D1%82%2C_%D0%91%D0%BE%D1%80%D0%B8%D1%81_%D0%90%D0%B2%D1%80%D0%B0%D0%B0%D0%BC%D0%BE%D0%B2%D0%B8%D1%87",
"zone": "own_limits",
"idea": {
"en": "Limits of algorithms: some questions cannot be decided by any algorithm, and others only at a huge cost.",
"ru": "Пределы алгоритмов: на некоторые вопросы не ответит никакой алгоритм, на другие — только ценой огромных затрат.",
"de": "Grenzen der Algorithmen: manche Fragen kann kein Algorithmus entscheiden, andere nur mit riesigem Aufwand."
},
"rule": "Before searching, ask whether the question can be settled at all with the data you can reach.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "sigal",
"name": "Izrail Kh. Sigal",
"name_ru": "Израиль Сигал",
"years": "1938–2016",
"wiki": "https://ru.wikipedia.org/wiki/%D0%A1%D0%B8%D0%B3%D0%B0%D0%BB%2C_%D0%98%D0%B7%D1%80%D0%B0%D0%B8%D0%BB%D1%8C_%D0%A5%D0%B0%D0%B8%D0%BC%D0%BE%D0%B2%D0%B8%D1%87",
"zone": "answer_cost",
"idea": {
"en": "Operations research: solving large discrete optimisation problems approximately and with bounded effort.",
"ru": "Исследование операций: приближённое решение больших дискретных задач оптимизации с ограниченными затратами.",
"de": "Operations Research: große diskrete Optimierungsprobleme näherungsweise mit begrenztem Aufwand lösen."
},
"rule": "A good answer within budget beats a perfect one that is too expensive; say how far from optimal it may be.",
"needs": {
"code": "covered",
"note": "the Bertsekas sensor already gives the cheapest chains of calls",
"covered_by": "bertsekas"
}
},
{
"id": "arrow",
"name": "Kenneth Arrow",
"name_ru": "Кеннет Эрроу",
"years": "1921–2017",
"wiki": "https://ru.wikipedia.org/wiki/%D0%AD%D1%80%D1%80%D0%BE%D1%83%2C_%D0%9A%D0%B5%D0%BD%D0%BD%D0%B5%D1%82",
"zone": "answer_cost",
"idea": {
"en": "Impossibility theorem and the economics of information: no voting rule is perfect, and information has a price and a value.",
"ru": "Теорема о невозможности и экономика информации: идеального правила голосования нет, а у информации есть цена и ценность.",
"de": "Unmöglichkeitssatz und Informationsökonomie: keine Abstimmungsregel ist perfekt, Information hat Preis und Wert."
},
"rule": "Pay for more information only when it can change the decision.",
"needs": {
"code": "covered",
"note": "the Howard sensor already weighs when more information pays off",
"covered_by": "howard"
}
},
{
"id": "levenshtein",
"name": "Vladimir Levenshtein",
"name_ru": "Владимир Левенштейн",
"years": "1935–2017",
"wiki": "https://ru.wikipedia.org/wiki/%D0%9B%D0%B5%D0%B2%D0%B5%D0%BD%D1%88%D1%82%D0%B5%D0%B9%D0%BD%2C_%D0%92%D0%BB%D0%B0%D0%B4%D0%B8%D0%BC%D0%B8%D1%80_%D0%98%D0%BE%D1%81%D0%B8%D1%84%D0%BE%D0%B2%D0%B8%D1%87",
"zone": "look_alike",
"idea": {
"en": "Edit distance: how many single-letter changes turn one text into another — finds duplicates and misspelt names.",
"ru": "Расстояние редактирования: сколько замен букв превращают один текст в другой — находит дубли и имена с опечатками.",
"de": "Editierdistanz: wie viele Buchstabenänderungen einen Text in einen anderen verwandeln – findet Dubletten und vertippte Namen."
},
"rule": "Two headlines that differ by a few letters are one story, not two confirmations.",
"needs": {
"code": "covered",
"note": "applied: check_headline now merges headlines that differ only by typos, other transliteration or small rewrites (independent_voices, why = typo_or_small_rewrite)"
}
},
{
"id": "freivalds",
"name": "Rūsiņš Freivalds",
"name_ru": "Русиньш Фрейвалдс",
"years": "1942–2016",
"wiki": "https://ru.wikipedia.org/wiki/%D0%A4%D1%80%D0%B5%D0%B9%D0%B2%D0%B0%D0%BB%D0%B4%D1%81%2C_%D0%A0%D1%83%D1%81%D0%B8%D0%BD%D1%8C%D1%88_%D0%9C%D0%B0%D1%80%D1%82%D1%8B%D0%BD%D1%8C%D1%88",
"zone": "measurement_error",
"idea": {
"en": "Freivalds' algorithm: checking an answer at random is much cheaper than computing it again.",
"ru": "Алгоритм Фрейвалдса: случайная проверка ответа намного дешевле, чем повторное вычисление.",
"de": "Freivalds-Algorithmus: eine zufällige Prüfung der Antwort ist viel billiger als neu zu rechnen."
},
"rule": "Spot-check a random sample of your results instead of trusting all or recomputing all.",
"needs": {
"code": "covered",
"note": "the Rabin sensor already spot-checks a random sample instead of all",
"covered_by": "rabin"
}
},
{
"id": "minsky",
"name": "Marvin Minsky",
"name_ru": "Марвин Минский",
"years": "1927–2016",
"wiki": "https://ru.wikipedia.org/wiki/%D0%9C%D0%B8%D0%BD%D1%81%D0%BA%D0%B8%D0%B9%2C_%D0%9C%D0%B0%D1%80%D0%B2%D0%B8%D0%BD_%D0%9B%D0%B8",
"zone": "one_model",
"idea": {
"en": "'The Society of Mind': intelligence as a community of simple agents that disagree and negotiate.",
"ru": "«Общество разума»: интеллект как сообщество простых агентов, которые спорят и договариваются.",
"de": "„The Society of Mind“: Intelligenz als Gemeinschaft einfacher Agenten, die streiten und verhandeln."
},
"rule": "Let different parts or models check each other instead of trusting a single voice.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "fodor",
"name": "Jerry Fodor",
"name_ru": "Джерри Фодор",
"years": "1935–2017",
"wiki": "https://ru.wikipedia.org/wiki/%D0%A4%D0%BE%D0%B4%D0%BE%D1%80%2C_%D0%94%D0%B6%D0%B5%D1%80%D1%80%D0%B8_%D0%90%D0%BB%D0%B0%D0%BD",
"zone": "rumour_vs_fact",
"idea": {
"en": "Modularity of mind and the language of thought: meaning lies beneath the surface of the words.",
"ru": "Модульность ума и язык мысли: смысл лежит под поверхностью слов.",
"de": "Modularität des Geistes und Sprache des Denkens: Bedeutung liegt unter der Oberfläche der Wörter."
},
"rule": "Do not judge a text by its surface words alone; ask what it actually claims.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "takacs",
"name": "Lajos Takács",
"name_ru": "Лайош Такач",
"years": "1924–2015",
"wiki": "https://de.wikipedia.org/wiki/Lajos_Tak%C3%A1cs",
"zone": "stale_data",
"idea": {
"en": "Queueing theory and random processes: how long items wait in line before they are served.",
"ru": "Теория очередей и случайных процессов: сколько заявки ждут в очереди, прежде чем их обработают.",
"de": "Warteschlangentheorie und stochastische Prozesse."
},
"rule": "Count the waiting time in each queue between the event and your answer.",
"needs": {
"code": "covered",
"note": "the Mikrin sensor already measures how long news waits on each step to the air",
"covered_by": "mikrin"
}
},
{
"id": "gottwald",
"name": "Siegfried Gottwald",
"name_ru": "Зигфрид Готтвальд",
"years": "1943–2015",
"wiki": "https://de.wikipedia.org/wiki/Siegfried_Gottwald",
"zone": "one_model",
"idea": {
"en": "Fuzzy sets and many-valued logic.",
"ru": "Нечёткие множества и многозначная логика.",
"de": "Unscharfe Mengen und mehrwertige Logik."
},
"rule": "Keep degrees of truth instead of forcing every label to yes or no.",
"needs": {
"code": "covered",
"note": "the Hagenauer sensor already keeps degrees instead of rounding labels",
"covered_by": "hagenauer"
}
},
{
"id": "weichselberger",
"name": "Kurt Weichselberger",
"name_ru": "Курт Вайхзельбергер",
"years": "1929–2016",
"wiki": "https://de.wikipedia.org/wiki/Kurt_Weichselberger",
"zone": "one_model",
"idea": {
"en": "Interval probability: when knowledge is thin, give a probability range, not one exact number.",
"ru": "Интервальная вероятность: когда знаний мало, давай диапазон вероятности, а не одно точное число.",
"de": "Intervallwahrscheinlichkeit: bei dünnem Wissen eine Spanne statt einer exakten Zahl."
},
"rule": "With little data, report a lower and an upper probability.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already gives bounds instead of one number; the track record sensor gives intervals",
"covered_by": "leamer"
}
},
{
"id": "vopenka",
"name": "Petr Vopěnka",
"name_ru": "Петр Вопенка",
"years": "1935–2015",
"wiki": "https://de.wikipedia.org/wiki/Petr_Vop%C4%9Bnka",
"zone": "one_model",
"idea": {
"en": "Alternative set theory: the same reality can be described by different foundations.",
"ru": "Альтернативная теория множеств: одну и ту же реальность можно описать на разных основаниях.",
"de": "Alternative Mengenlehre."
},
"rule": "Name the framework your answer depends on.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "janich",
"name": "Peter Janich",
"name_ru": "Петер Яних",
"years": "1942–2016",
"wiki": "https://de.wikipedia.org/wiki/Peter_Janich",
"zone": "rumour_vs_fact",
"idea": {
"en": "Methodical constructivism: science built up from the procedures of measuring and doing.",
"ru": "Методический конструктивизм: наука, выстроенная от процедур измерения и действия.",
"de": "Methodischer Konstruktivismus."
},
"rule": "Say how a claim was obtained, not only what it says.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "kanitscheider",
"name": "Bernulf Kanitscheider",
"name_ru": "Бернульф Канитшайдер",
"years": "1939–2017",
"wiki": "https://de.wikipedia.org/wiki/Bernulf_Kanitscheider",
"zone": "rumour_vs_fact",
"idea": {
"en": "Philosophy of science and naturalism.",
"ru": "Теория науки и натурализм.",
"de": "Wissenschaftstheorie und Naturalismus."
},
"rule": "Prefer claims that can be tested in the world.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "putnam",
"name": "Hilary Putnam",
"name_ru": "Хилари Патнэм",
"years": "1926–2016",
"wiki": "https://de.wikipedia.org/wiki/Hilary_Putnam",
"zone": "rumour_vs_fact",
"idea": {
"en": "Scientific realism and philosophy of language: what words refer to is fixed partly by the world and by experts, not by the speaker alone.",
"ru": "Научный реализм и философия языка: на что указывают слова, определяют отчасти мир и эксперты, а не только говорящий.",
"de": "Wissenschaftlicher Realismus und Sprachphilosophie."
},
"rule": "When a term is technical, check what the experts mean by it.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "gy",
"name": "Pierre Gy",
"name_ru": "Пьер Жи",
"years": "1924–2015",
"wiki": "https://de.wikipedia.org/wiki/Pierre_Gy",
"zone": "measurement_error",
"idea": {
"en": "Theory of sampling: from a mixed, uneven mass a small sample gives a biased picture unless it is taken correctly.",
"ru": "Теория отбора проб: из неоднородной массы маленькая проба даёт искажённую картину, если её взять неправильно.",
"de": "Probenahmetheorie."
},
"rule": "Ask how the sample was taken from an uneven whole before trusting it.",
"needs": {
"code": "covered",
"note": "the Lyberg sensor already reports coverage gaps of the feed; Trevisan shows how many headlines are enough",
"covered_by": "lyberg"
}
},
{
"id": "rottlaender",
"name": "Rolf C. A. Rottländer",
"name_ru": "Рольф Роттлендер",
"years": "1932–2016",
"wiki": "https://de.wikipedia.org/wiki/Rolf_C._A._Rottl%C3%A4nder",
"zone": "look_alike",
"idea": {
"en": "Ancient units of length: the same unit name meant different lengths in different places.",
"ru": "Античные меры длины: одно и то же название меры означало разную длину в разных местах.",
"de": "Antike Längenmaße."
},
"rule": "Check which definition of a unit a source uses.",
"needs": {
"code": "covered",
"note": "the Baird sensor already traces units and scales",
"covered_by": "baird"
}
},
{
"id": "mueller_merbach",
"name": "Heiner Müller-Merbach",
"name_ru": "Хайнер Мюллер-Мербах",
"years": "1936–2015",
"wiki": "https://de.wikipedia.org/wiki/Heiner_M%C3%BCller-Merbach",
"zone": "answer_cost",
"idea": {
"en": "Operations research and its use in management.",
"ru": "Исследование операций и его применение в управлении.",
"de": "Operations Research."
},
"rule": "Choose the cheapest procedure that still gives a usable answer.",
"needs": {
"code": "covered",
"note": "the Bertsekas sensor already gives the cheapest chains of calls",
"covered_by": "bertsekas"
}
},
{
"id": "krabs",
"name": "Werner Krabs",
"name_ru": "Вернер Крабс",
"years": "1934–2017",
"wiki": "https://de.wikipedia.org/wiki/Werner_Krabs",
"zone": "side_effects",
"idea": {
"en": "Optimal control and game theory.",
"ru": "Оптимальное управление и теория игр.",
"de": "Optimale Steuerung und Spieltheorie."
},
"rule": "Plan the sequence of steps, not only the next one.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "garfield",
"name": "Eugene Garfield",
"name_ru": "Юджин Гарфилд",
"years": "1925–2017",
"wiki": "https://de.wikipedia.org/wiki/Eugene_Garfield",
"zone": "rumour_vs_fact",
"idea": {
"en": "Science Citation Index: who cites whom shows how a claim spread and which sources it rests on.",
"ru": "Индекс научного цитирования: кто кого цитирует, показывает, как распространилось утверждение и на какие источники оно опирается.",
"de": "Science Citation Index."
},
"rule": "Follow the citation back to the original source.",
"needs": {
"code": "needs_source",
"note": "a citation graph for news sources would be needed"
}
},
{
"id": "dahlberg",
"name": "Ingetraut Dahlberg",
"name_ru": "Ингетраут Дальберг",
"years": "1927–2017",
"wiki": "https://de.wikipedia.org/wiki/Ingetraut_Dahlberg",
"zone": "answer_cost",
"idea": {
"en": "Universal classification of knowledge: subject headings and thesauri instead of flat search.",
"ru": "Универсальная классификация знаний: рубрики и тезаурусы вместо плоского поиска.",
"de": "Universale Wissensklassifikation."
},
"rule": "Narrow the question to the right category before searching.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "dreyfus",
"name": "Hubert Dreyfus",
"name_ru": "Хьюберт Дрейфус",
"years": "1929–2017",
"wiki": "https://de.wikipedia.org/wiki/Hubert_Dreyfus",
"zone": "own_limits",
"idea": {
"en": "Critique of AI: a formal model is not the same as real skill and understanding.",
"ru": "Критика ИИ: формальная модель — не то же самое, что настоящее умение и понимание.",
"de": "KI-Kritik: ein formales Modell ist nicht dasselbe wie echtes Können."
},
"rule": "Do not mistake a fluent formal answer for real competence; say where your model ends.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "robinson",
"name": "John Alan Robinson",
"name_ru": "Джон Алан Робинсон",
"years": "1930–2016",
"wiki": "https://de.wikipedia.org/wiki/John_Alan_Robinson",
"zone": "rumour_vs_fact",
"idea": {
"en": "The resolution principle: the basis of automated logical reasoning.",
"ru": "Метод резолюции: основа автоматического логического вывода.",
"de": "Resolutionsprinzip."
},
"rule": "Make each step of a conclusion explicit so it can be checked.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "wille",
"name": "Rudolf Wille",
"name_ru": "Рудольф Вилле",
"years": "1937–2017",
"wiki": "https://de.wikipedia.org/wiki/Rudolf_Wille",
"zone": "look_alike",
"idea": {
"en": "Formal concept analysis: concepts as sets of objects that share sets of attributes.",
"ru": "Формальный анализ понятий: понятия как множества объектов с общими признаками.",
"de": "Formale Begriffsanalyse."
},
"rule": "Define a category by the features its members share.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "henrichs",
"name": "Norbert Henrichs",
"name_ru": "Норберт Хенрихс",
"years": "1935–2016",
"wiki": "https://de.wikipedia.org/wiki/Norbert_Henrichs",
"zone": "answer_cost",
"idea": {
"en": "Text indexing without a fixed vocabulary.",
"ru": "Индексация текстов без заданного словаря.",
"de": "Textindexierung ohne festes Vokabular."
},
"rule": "Index by the words the texts actually use.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "malinvaud",
"name": "Edmond Malinvaud",
"name_ru": "Эдмон Маленво",
"years": "1923–2015",
"wiki": "https://it.wikipedia.org/wiki/Edmond_Malinvaud",
"zone": "one_model",
"idea": {
"en": "Econometrics and disequilibrium: statistical models of the economy hold only within limits, and markets need not clear.",
"ru": "Эконометрика и неравновесие: статистические модели экономики верны лишь в своих пределах, а рынки не обязаны приходить в равновесие.",
"de": "Ökonometrie und Ungleichgewicht: Modelle gelten nur in ihren Grenzen."
},
"rule": "State the conditions under which your model holds, and what happens outside them.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "marquard",
"name": "Odo Marquard",
"name_ru": "Одо Марквард",
"years": "1928–2015",
"wiki": "https://it.wikipedia.org/wiki/Odo_Marquard",
"zone": "one_model",
"idea": {
"en": "Scepticism and pluralism: distrust single theories that claim the whole truth; keep several interpretations.",
"ru": "Скептицизм и плюрализм: не доверять единым теориям, претендующим на всю истину; держать несколько толкований.",
"de": "Skepsis und Pluralismus gegenüber Theorien mit Anspruch auf die ganze Wahrheit."
},
"rule": "Offer at least one other reading before settling on yours.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "maris",
"name": "Bernard Maris",
"name_ru": "Бернар Мари",
"years": "1946–2015",
"wiki": "https://it.wikipedia.org/wiki/Bernard_Maris",
"zone": "one_model",
"idea": {
"en": "Critique of economic dogma: blind trust in closed macro models and market forecasts.",
"ru": "Критика экономического догматизма: слепая вера в закрытые макромодели и рыночные прогнозы.",
"de": "Kritik am ökonomischen Dogmatismus und blindem Vertrauen in Marktprognosen."
},
"rule": "Do not present a forecast as a fact; say whose model it is.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "montagna",
"name": "Franco Montagna",
"name_ru": "Франко Монтанья",
"years": "1948–2015",
"wiki": "https://it.wikipedia.org/wiki/Franco_Montagna",
"zone": "rumour_vs_fact",
"idea": {
"en": "Provability logic, many-valued logics of uncertainty and the foundations of subjective probability.",
"ru": "Логика доказуемости, многозначные логики неопределённости и основания субъективной вероятности.",
"de": "Beweisbarkeitslogik, mehrwertige Logiken und subjektive Wahrscheinlichkeit."
},
"rule": "Separate 'proven', 'probable' and 'believed'.",
"needs": {
"code": "covered",
"note": "check_headline already keeps affirmed, denied, both and neither apart (sources_agree)",
"covered_by": "frankfurt"
}
},
{
"id": "bruel",
"name": "Per V. Brüel",
"name_ru": "Пер Вильгельм Брюэль",
"years": "1915–2015",
"wiki": "https://it.wikipedia.org/wiki/Per_Vilhelm_Br%C3%BCel",
"zone": "measurement_error",
"idea": {
"en": "Precision acoustics and vibration measurement (co-founder of Brüel & Kjær): instruments must be calibrated to be trusted.",
"ru": "Прецизионные измерения звука и вибраций (сооснователь Brüel & Kjær): прибору можно верить, только если он откалиброван.",
"de": "Präzisionsmessung von Schall und Schwingungen (Brüel & Kjær)."
},
"rule": "Ask when the instrument behind a number was last calibrated.",
"needs": {
"code": "covered",
"note": "the Baird sensor already traces every number to its source and checks it against independent paths",
"covered_by": "baird"
}
},
{
"id": "matousek",
"name": "Jiří Matoušek",
"name_ru": "Иржи Матоушек",
"years": "1963–2015",
"wiki": "https://it.wikipedia.org/wiki/Ji%C5%99%C3%AD_Matou%C5%A1ek_(matematico)",
"zone": "answer_cost",
"idea": {
"en": "Computational geometry and approximation: a small well-chosen sample can stand in for a huge set with bounded error.",
"ru": "Вычислительная геометрия и аппроксимация: маленькая хорошо выбранная выборка может заменить огромное множество с ограниченной ошибкой.",
"de": "Algorithmische Geometrie: eine kleine gut gewählte Stichprobe ersetzt eine riesige Menge mit begrenztem Fehler."
},
"rule": "Use a small representative sample and state the error bound.",
"needs": {
"code": "covered",
"note": "the Trevisan sensor already shows how many headlines are enough for the barometer",
"covered_by": "trevisan"
}
},
{
"id": "nash",
"name": "John F. Nash",
"name_ru": "Джон Нэш",
"years": "1928–2015",
"wiki": "https://it.wikipedia.org/wiki/John_Nash",
"zone": "side_effects",
"idea": {
"en": "Nash equilibrium: in strategic situations the best move depends on what others do in response.",
"ru": "Равновесие Нэша: в стратегической ситуации лучший ход зависит от ответных ходов других.",
"de": "Nash-Gleichgewicht: der beste Zug hängt von den Antworten der anderen ab."
},
"rule": "Before recommending a move, consider how the other side will respond.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "beck",
"name": "Ulrich Beck",
"name_ru": "Ульрих Бек",
"years": "1944–2015",
"wiki": "https://it.wikipedia.org/wiki/Ulrich_Beck",
"zone": "side_effects",
"idea": {
"en": "Risk society: modern decisions produce side effects and system risks no single actor foresees.",
"ru": "Общество риска: современные решения порождают побочные эффекты и системные риски, которых не предвидит ни один участник.",
"de": "Risikogesellschaft: Entscheidungen erzeugen Nebenfolgen und Systemrisiken."
},
"rule": "Name the side effects of an action, not only its intended effect.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "lamfalussy",
"name": "Alexandre Lamfalussy",
"name_ru": "Александр Ламфалусси",
"years": "1929–2015",
"wiki": "https://it.wikipedia.org/wiki/Alexandre_Lamfalussy",
"zone": "measurement_error",
"idea": {
"en": "Macroprudential view: look for fragility of the whole system before a crisis, not only at each institution.",
"ru": "Макропруденциальный подход: искать хрупкость всей системы до кризиса, а не только у каждого участника по отдельности.",
"de": "Makroprudenzielle Sicht: Fragilität des Gesamtsystems vor der Krise suchen."
},
"rule": "Check the whole system, not only its parts one by one.",
"needs": {
"code": "covered",
"note": "the Simpson sensor already checks whether the whole index and its radars move the same way",
"covered_by": "simpson"
}
},
{
"id": "schelling",
"name": "Thomas Schelling",
"name_ru": "Томас Шеллинг",
"years": "1921–2016",
"wiki": "https://en.wikipedia.org/wiki/Thomas_Schelling",
"zone": "side_effects",
"idea": {
"en": "'Micromotives and Macrobehavior' and focal points: individually sensible small choices add up to large effects nobody intended, and expectations shape what others do.",
"ru": "«Микромотивы и макроповедение» и фокальные точки: разумные по отдельности маленькие решения складываются в большие последствия, которых никто не хотел, а ожидания меняют поведение других.",
"de": "„Micromotives and Macrobehavior“ und Fokalpunkte: kleine vernünftige Einzelentscheidungen ergeben große, ungewollte Folgen."
},
"rule": "Ask what happens when many agents follow the same advice at once.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "naur",
"name": "Peter Naur",
"name_ru": "Петер Наур",
"years": "1928–2016",
"wiki": "https://en.wikipedia.org/wiki/Peter_Naur",
"zone": "own_limits",
"idea": {
"en": "'Programming as Theory Building': the real program is the theory in the developers' heads; code and documents without that theory cannot be safely changed.",
"ru": "«Программирование как построение теории»: настоящая программа — это теория в головах разработчиков; код и документы без этой теории нельзя безопасно менять.",
"de": "„Programming as Theory Building“: das eigentliche Programm ist die Theorie in den Köpfen der Entwickler."
},
"rule": "Before changing something you did not build, say what you do not know about why it is the way it is.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "zeeman",
"name": "Christopher Zeeman",
"name_ru": "Кристофер Зиман",
"years": "1925–2016",
"wiki": "https://en.wikipedia.org/wiki/Christopher_Zeeman",
"zone": "one_model",
"idea": {
"en": "Catastrophe theory: smooth changes in conditions can cause sudden jumps in the state of a system.",
"ru": "Теория катастроф: плавное изменение условий может вызвать скачок в состоянии системы.",
"de": "Katastrophentheorie: glatte Änderungen der Bedingungen können plötzliche Sprünge auslösen."
},
"rule": "Do not assume a straight line: say where a small change could flip the outcome.",
"needs": {
"code": "covered",
"note": "the Polyak sensor already tells a one-off jump from a lasting shift",
"covered_by": "polyak"
}
},
{
"id": "eco",
"name": "Umberto Eco",
"name_ru": "Умберто Эко",
"years": "1932–2016",
"wiki": "https://en.wikipedia.org/wiki/Umberto_Eco",
"zone": "look_alike",
"idea": {
"en": "Semiotics and the limits of interpretation: a text allows many readings, but not any reading.",
"ru": "Семиотика и пределы интерпретации: текст допускает много прочтений, но не любое.",
"de": "Semiotik und Grenzen der Interpretation: ein Text erlaubt viele Lesarten, aber nicht jede."
},
"rule": "Offer readings the text supports, and say which ones it does not.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "shapley",
"name": "Lloyd Shapley",
"name_ru": "Ллойд Шепли",
"years": "1923–2016",
"wiki": "https://en.wikipedia.org/wiki/Lloyd_Shapley",
"zone": "one_model",
"idea": {
"en": "The Shapley value: a fair way to share the result among the participants who produced it together (the basis of SHAP explanations in AI).",
"ru": "Вектор Шепли: справедливый способ разделить результат между участниками, которые добились его вместе (основа объяснений SHAP в ИИ).",
"de": "Shapley-Wert: faire Aufteilung eines gemeinsamen Ergebnisses (Grundlage von SHAP)."
},
"rule": "When several causes act together, give each its share instead of naming one.",
"needs": {
"code": "covered",
"note": "the Halpern sensor already names the headlines that moved an index",
"covered_by": "halpern"
}
},
{
"id": "mackay",
"name": "David J. C. MacKay",
"name_ru": "Дэвид Маккей",
"years": "1967–2016",
"wiki": "https://en.wikipedia.org/wiki/David_J._C._MacKay",
"zone": "measurement_error",
"idea": {
"en": "Information theory, Bayesian inference and 'Sustainable Energy – without the hot air': check claims by putting honest numbers with units on them.",
"ru": "Теория информации, байесовский вывод и «Устойчивая энергия — без пустых слов»: проверять утверждения, подставляя честные числа с единицами.",
"de": "Informationstheorie, Bayes und „Sustainable Energy – without the hot air“: Behauptungen mit ehrlichen Zahlen prüfen."
},
"rule": "Put a number with a unit on a claim and compare it with the right scale.",
"needs": {
"code": "covered",
"note": "the Baird sensor already traces units and scales of every number",
"covered_by": "baird"
}
},
{
"id": "golomb",
"name": "Solomon W. Golomb",
"name_ru": "Соломон Голомб",
"years": "1932–2016",
"wiki": "https://en.wikipedia.org/wiki/Solomon_W._Golomb",
"zone": "answer_cost",
"idea": {
"en": "Golomb codes and shift-register sequences: short codes for frequent values.",
"ru": "Коды Голомба и последовательности регистров сдвига: короткие коды для частых значений.",
"de": "Golomb-Codes und Schieberegisterfolgen."
},
"rule": "Give the frequent answer short and spend words only on the unusual.",
"needs": {
"code": "covered",
"note": "the Ziv sensor already measures how much is new versus repeated",
"covered_by": "ziv"
}
},
{
"id": "toffler",
"name": "Alvin Toffler",
"name_ru": "Элвин Тоффлер",
"years": "1928–2016",
"wiki": "https://en.wikipedia.org/wiki/Alvin_Toffler",
"zone": "answer_cost",
"idea": {
"en": "'Future Shock': information overload — too much change and information too fast overwhelms decisions.",
"ru": "«Шок будущего»: информационная перегрузка — слишком много перемен и информации слишком быстро мешают принимать решения.",
"de": "„Der Zukunftsschock“: Informationsüberlastung."
},
"rule": "Give less, but what matters: cut the answer to what the reader can use.",
"needs": {
"code": "covered",
"note": "the Bertsekas sensor already measures answer size in tokens and the cheapest chains",
"covered_by": "bertsekas"
}
},
{
"id": "suppes",
"name": "Patrick Suppes",
"name_ru": "Патрик Суппес",
"years": "1922–2014",
"wiki": "https://en.wikipedia.org/wiki/Patrick_Suppes",
"zone": "measurement_error",
"idea": {
"en": "'Foundations of Measurement' and probabilistic causality: when qualitative observations can be turned into numbers on a scale.",
"ru": "«Основания измерения» и вероятностная причинность: когда качественные наблюдения можно честно перевести в числа на шкале.",
"de": "„Foundations of Measurement“ und probabilistische Kausalität."
},
"rule": "Before turning an impression into a number, say what scale it is on.",
"needs": {
"code": "covered",
"note": "the Baird sensor already traces units and scales",
"covered_by": "baird"
}
},
{
"id": "fillmore",
"name": "Charles J. Fillmore",
"name_ru": "Чарльз Филлмор",
"years": "1929–2014",
"wiki": "https://en.wikipedia.org/wiki/Charles_J._Fillmore",
"zone": "look_alike",
"idea": {
"en": "Frame semantics (FrameNet): the meaning of a word depends on the situation frame and the roles in it.",
"ru": "Фреймовая семантика (FrameNet): значение слова зависит от фрейма ситуации и ролей её участников.",
"de": "Frame-Semantik (FrameNet): Wortbedeutung hängt vom Situationsrahmen ab."
},
"rule": "The same word in a different situation may mean a different thing; check the frame.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "lowe",
"name": "E. J. Lowe",
"name_ru": "Э. Дж. Лоу",
"years": "1950–2014",
"wiki": "https://en.wikipedia.org/wiki/E._J._Lowe",
"zone": "look_alike",
"idea": {
"en": "Criteria of identity: having the same properties is not the same as being one and the same thing.",
"ru": "Критерии тождества: иметь одинаковые свойства — не то же самое, что быть одним и тем же предметом.",
"de": "Identitätskriterien: gleiche Eigenschaften sind nicht dasselbe wie numerische Identität."
},
"rule": "Two matching descriptions may still be two different things; name the criterion you use.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "hall",
"name": "Stuart Hall",
"name_ru": "Стюарт Холл",
"years": "1932–2014",
"wiki": "https://en.wikipedia.org/wiki/Stuart_Hall_(cultural_theorist)",
"zone": "side_effects",
"idea": {
"en": "Encoding/decoding: the receiver reads a message through their own codes, so what is meant and what is understood can differ.",
"ru": "Кодирование и декодирование: получатель читает сообщение через свои коды, и задуманное может разойтись с понятым.",
"de": "Kodieren/Dekodieren: der Empfänger liest eine Botschaft mit eigenen Codes."
},
"rule": "Ask how different readers will understand your answer, not only what you meant.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "coase",
"name": "Ronald Coase",
"name_ru": "Рональд Коуз",
"years": "1910–2013",
"wiki": "https://en.wikipedia.org/wiki/Ronald_Coase",
"zone": "side_effects",
"idea": {
"en": "Transaction costs and the Coase theorem: side effects on others (externalities) and the cost of arranging things decide how problems get solved.",
"ru": "Транзакционные издержки и теорема Коуза: побочные эффекты для других (экстерналии) и цена договорённости определяют, как решаются проблемы.",
"de": "Transaktionskosten und Coase-Theorem: Externalitäten und Verhandlungskosten."
},
"rule": "Name who else bears the cost of an action.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "box",
"name": "George E. P. Box",
"name_ru": "Джордж Бокс",
"years": "1919–2013",
"wiki": "https://en.wikipedia.org/wiki/George_E._P._Box",
"zone": "one_model",
"idea": {
"en": "'All models are wrong, but some are useful'; Box–Jenkins time-series models: check a model by what it leaves unexplained.",
"ru": "«Все модели неверны, но некоторые полезны»; модели Бокса — Дженкинса: проверяй модель по тому, что она оставляет необъяснённым.",
"de": "„Alle Modelle sind falsch, aber manche sind nützlich“; Box-Jenkins."
},
"rule": "Say what your model is useful for and where it is wrong.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already shows how far an index depends on the model choices",
"covered_by": "leamer"
}
},
{
"id": "lindley",
"name": "Dennis Lindley",
"name_ru": "Деннис Линдли",
"years": "1923–2013",
"wiki": "https://en.wikipedia.org/wiki/Dennis_Lindley",
"zone": "own_limits",
"idea": {
"en": "Coherent Bayesian decisions: degrees of belief must fit together, and never put probability zero or one on what you are not sure of (Cromwell's rule).",
"ru": "Когерентные байесовские решения: степени уверенности должны сходиться между собой, и нельзя ставить вероятность ноль или один тому, в чём не уверен (правило Кромвеля).",
"de": "Kohärente Bayes-Entscheidungen; Cromwells Regel: nie 0 oder 1 ohne Gewissheit."
},
"rule": "Do not state certainty you do not have: keep a little probability for being wrong.",
"needs": {
"code": "covered",
"note": "applied: the forecast game scores agents by the Brier rule (honest_confidence_30d in get_prediction), so overclaiming certainty costs"
}
},
{
"id": "buchanan",
"name": "James M. Buchanan",
"name_ru": "Джеймс Бьюкенен",
"years": "1919–2013",
"wiki": "https://en.wikipedia.org/wiki/James_M._Buchanan",
"zone": "side_effects",
"idea": {
"en": "Public choice: those who make rules act on their own incentives too, so rules have effects their designers did not announce.",
"ru": "Теория общественного выбора: те, кто пишет правила, тоже действуют по своим стимулам, поэтому у правил бывают последствия, которых авторы не объявляли.",
"de": "Public Choice: auch Regelmacher folgen eigenen Anreizen."
},
"rule": "Ask whose incentives a rule or a recommendation serves.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "fogel",
"name": "Robert Fogel",
"name_ru": "Роберт Фогель",
"years": "1926–2013",
"wiki": "https://en.wikipedia.org/wiki/Robert_Fogel",
"zone": "one_model",
"idea": {
"en": "Cliometrics and the counterfactual: measure a cause by asking what would have happened without it.",
"ru": "Клиометрика и контрфактический анализ: измерять причину вопросом, что было бы без неё.",
"de": "Kliometrie und kontrafaktische Analyse."
},
"rule": "Before calling something a cause, say what would have happened without it.",
"needs": {
"code": "covered",
"note": "the Halpern sensor already asks what the index would be without each headline",
"covered_by": "halpern"
}
},
{
"id": "klein",
"name": "Lawrence Klein",
"name_ru": "Лоуренс Клейн",
"years": "1920–2013",
"wiki": "https://en.wikipedia.org/wiki/Lawrence_Klein",
"zone": "one_model",
"idea": {
"en": "Large macro-econometric models (Klein–Goldberger, Project LINK): forecasts depend on the structure the model assumes.",
"ru": "Большие макроэконометрические модели (Клейна — Голдбергера, проект LINK): прогноз зависит от структуры, которую закладывает модель.",
"de": "Makroökonometrische Modelle (Klein-Goldberger, LINK)."
},
"rule": "Say which model a forecast comes from and what it assumes.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "geach",
"name": "Peter Geach",
"name_ru": "Питер Гич",
"years": "1916–2013",
"wiki": "https://en.wikipedia.org/wiki/Peter_Geach",
"zone": "look_alike",
"idea": {
"en": "Relative identity: 'the same' is only meaningful relative to a kind — the same word, the same edition, the same author.",
"ru": "Относительное тождество: «то же самое» имеет смысл только относительно рода — то же слово, то же издание, тот же автор.",
"de": "Relative Identität: „dasselbe“ nur bezüglich einer Art."
},
"rule": "When you say 'the same', say the same what.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "ostrom",
"name": "Elinor Ostrom",
"name_ru": "Элинор Остром",
"years": "1933–2012",
"wiki": "https://en.wikipedia.org/wiki/Elinor_Ostrom",
"zone": "side_effects",
"idea": {
"en": "'Governing the Commons': shared resources can be managed by their users with clear rules, monitoring and graduated sanctions.",
"ru": "«Управляя общим»: общими ресурсами могут управлять сами пользователи — с ясными правилами, наблюдением и постепенными санкциями.",
"de": "„Die Verfassung der Allmende“: Selbstverwaltung gemeinsamer Ressourcen."
},
"rule": "When many agents use one shared resource, show how one use affects the others.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "thurston",
"name": "William Thurston",
"name_ru": "Уильям Тёрстон",
"years": "1946–2012",
"wiki": "https://en.wikipedia.org/wiki/William_Thurston",
"zone": "own_limits",
"idea": {
"en": "'On Proof and Progress in Mathematics': a formal proof is not the same as understanding; understanding is what is passed on.",
"ru": "«О доказательстве и прогрессе в математике»: формальное доказательство — ещё не понимание; передаётся именно понимание.",
"de": "„On Proof and Progress in Mathematics“: Beweis ist nicht Verstehen."
},
"rule": "A correct-looking chain of steps is not understanding; say what you actually grasp.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "barcan_marcus",
"name": "Ruth Barcan Marcus",
"name_ru": "Рут Баркан Маркус",
"years": "1921–2012",
"wiki": "https://en.wikipedia.org/wiki/Ruth_Barcan_Marcus",
"zone": "look_alike",
"idea": {
"en": "Quantified modal logic and direct reference: a proper name points to its object directly, whatever descriptions change.",
"ru": "Кванторная модальная логика и прямая референция: имя собственное указывает на объект напрямую, как бы ни менялись описания.",
"de": "Quantifizierte Modallogik und direkte Referenz."
},
"rule": "Tie a claim to the named person or thing, not to a description that may fit someone else.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "hirschman",
"name": "Albert O. Hirschman",
"name_ru": "Альберт Хиршман",
"years": "1915–2012",
"wiki": "https://en.wikipedia.org/wiki/Albert_O._Hirschman",
"zone": "side_effects",
"idea": {
"en": "'Exit, Voice, and Loyalty' and 'The Rhetoric of Reaction': how people respond when quality declines, and how arguments about unintended effects are used.",
"ru": "«Выход, голос и верность» и «Риторика реакции»: как люди отвечают на ухудшение качества и как используют доводы о непреднамеренных последствиях.",
"de": "„Abwanderung und Widerspruch“ und „Denken gegen die Zukunft“."
},
"rule": "Ask whether people will leave or complain, and check claims of unintended effects instead of repeating them.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "feferman",
"name": "Solomon Feferman",
"name_ru": "Соломон Феферман",
"years": "1928–2016",
"wiki": "https://en.wikipedia.org/wiki/Solomon_Feferman",
"zone": "own_limits",
"idea": {
"en": "Proof theory: what a formal system can and cannot prove about itself.",
"ru": "Теория доказательств: что формальная система может и чего не может доказать о самой себе.",
"de": "Beweistheorie: was ein formales System über sich selbst beweisen kann."
},
"rule": "Do not use your own reasoning as the only proof that your reasoning is sound.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "smullyan",
"name": "Raymond Smullyan",
"name_ru": "Рэймонд Смаллиан",
"years": "1919–2017",
"wiki": "https://en.wikipedia.org/wiki/Raymond_Smullyan",
"zone": "own_limits",
"idea": {
"en": "'Forever Undecided': incompleteness and what a reasoner can know about its own beliefs.",
"ru": "«Forever Undecided»: неполнота и то, что рассуждающий может знать о собственных убеждениях.",
"de": "„Forever Undecided“: Unvollständigkeit und was ein Denkender über eigene Überzeugungen wissen kann."
},
"rule": "Some questions about yourself you cannot settle from inside; say so instead of guessing.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "takeuti",
"name": "Gaisi Takeuti",
"name_ru": "Гайси Такэути",
"years": "1926–2017",
"wiki": "https://en.wikipedia.org/wiki/Gaisi_Takeuti",
"zone": "own_limits",
"idea": {
"en": "Proof theory and the consistency of mathematical systems.",
"ru": "Теория доказательств и непротиворечивость математических систем.",
"de": "Beweistheorie und Widerspruchsfreiheit."
},
"rule": "State what your conclusion rests on and what would have to hold for it to be sound.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "rogers",
"name": "Hartley Rogers Jr.",
"name_ru": "Хартли Роджерс-младший",
"years": "1926–2015",
"wiki": "https://en.wikipedia.org/wiki/Hartley_Rogers_Jr.",
"zone": "own_limits",
"idea": {
"en": "Theory of computability: which problems can be solved by any algorithm at all.",
"ru": "Теория вычислимости: какие задачи вообще может решить алгоритм.",
"de": "Berechenbarkeitstheorie."
},
"rule": "Check whether a question is answerable in principle before trying to answer it.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "cooper",
"name": "S. Barry Cooper",
"name_ru": "Барри Купер",
"years": "1943–2015",
"wiki": "https://en.wikipedia.org/wiki/S._Barry_Cooper",
"zone": "own_limits",
"idea": {
"en": "Degrees of unsolvability and Turing's questions: problems can be unsolvable in different degrees.",
"ru": "Степени неразрешимости и вопросы Тьюринга: задачи бывают неразрешимы в разной степени.",
"de": "Grade der Unlösbarkeit und Turings Fragen."
},
"rule": "Say how far out of reach a question is, not only that it is hard.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "willard",
"name": "Dan Willard",
"name_ru": "Дэн Уиллард",
"years": "1948–2023",
"wiki": "https://en.wikipedia.org/wiki/Dan_Willard",
"zone": "own_limits",
"idea": {
"en": "Self-verifying theories: weak systems that can prove their own consistency, at the price of giving up some power.",
"ru": "Самопроверяющиеся теории: слабые системы, которые могут доказать собственную непротиворечивость ценой отказа от части возможностей.",
"de": "Selbstverifizierende Theorien: schwache Systeme, die ihre eigene Widerspruchsfreiheit beweisen können."
},
"rule": "To check yourself, narrow the claim until you can actually verify it.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "midgley",
"name": "Mary Midgley",
"name_ru": "Мэри Миджли",
"years": "1919–2018",
"wiki": "https://en.wikipedia.org/wiki/Mary_Midgley",
"zone": "own_limits",
"idea": {
"en": "Critique of inflated promises of science and AI: a method that works in one field does not explain everything.",
"ru": "Критика завышенных обещаний науки и ИИ: метод, работающий в одной области, не объясняет всё.",
"de": "Kritik an überzogenen Versprechen von Wissenschaft und KI."
},
"rule": "Do not stretch a method beyond the field where it was shown to work.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "lucas",
"name": "John Lucas",
"name_ru": "Джон Лукас",
"years": "1929–2020",
"wiki": "https://en.wikipedia.org/wiki/John_Lucas_(philosopher)",
"zone": "own_limits",
"idea": {
"en": "'Minds, Machines and Gödel': an argument that a formal machine cannot fully replace a mathematician's insight.",
"ru": "«Minds, Machines and Gödel»: аргумент о том, что формальная машина не может полностью заменить понимание математика.",
"de": "„Minds, Machines and Gödel“."
},
"rule": "Leave room for a human check where formal rules run out.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "mccarthy",
"name": "John McCarthy",
"name_ru": "Джон Маккарти",
"years": "1927–2011",
"wiki": "https://en.wikipedia.org/wiki/John_McCarthy_(computer_scientist)",
"zone": "side_effects",
"idea": {
"en": "The frame problem and non-monotonic reasoning: an action changes some things and leaves others; conclusions by default must be withdrawn when exceptions appear.",
"ru": "Проблема фрейма и немонотонные рассуждения: действие меняет одно и не меняет другое; выводы «по умолчанию» надо отзывать, когда появляются исключения.",
"de": "Rahmenproblem und nichtmonotones Schließen."
},
"rule": "Say what your action changes and what it leaves unchanged, and drop a default conclusion when an exception appears.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "dummett",
"name": "Michael Dummett",
"name_ru": "Майкл Даммит",
"years": "1925–2011",
"wiki": "https://en.wikipedia.org/wiki/Michael_Dummett",
"zone": "own_limits",
"idea": {
"en": "Justificationist semantics: a statement is meaningful as far as we know how to justify it.",
"ru": "Обосновательная семантика: утверждение осмысленно настолько, насколько мы знаем, как его обосновать.",
"de": "Rechtfertigungssemantik: eine Aussage hat Sinn, soweit wir wissen, wie man sie begründet."
},
"rule": "Do not assert what you have no way of justifying.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "garfinkel",
"name": "Harold Garfinkel",
"name_ru": "Гарольд Гарфинкель",
"years": "1917–2011",
"wiki": "https://en.wikipedia.org/wiki/Harold_Garfinkel",
"zone": "look_alike",
"idea": {
"en": "Ethnomethodology and indexicality: the same words mean different things in different unspoken contexts.",
"ru": "Этнометодология и индексикальность: одни и те же слова значат разное в разном невысказанном контексте.",
"de": "Ethnomethodologie und Indexikalität."
},
"rule": "The same words in a different context may not mean the same; check the context before matching.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "goldratt",
"name": "Eliyahu M. Goldratt",
"name_ru": "Элияху Голдратт",
"years": "1947–2011",
"wiki": "https://en.wikipedia.org/wiki/Eliyahu_M._Goldratt",
"zone": "side_effects",
"idea": {
"en": "Theory of constraints: improving one link without regard to the system's bottleneck can make the whole worse.",
"ru": "Теория ограничений: улучшение одного звена без учёта узкого места системы может ухудшить целое.",
"de": "Engpasstheorie: lokale Optimierung ohne Engpass verschlechtert das Ganze."
},
"rule": "Before optimising one step, find the bottleneck of the whole chain.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "mcmullin",
"name": "Ernan McMullin",
"name_ru": "Эрнан Макмаллин",
"years": "1924–2011",
"wiki": "https://en.wikipedia.org/wiki/Ernan_McMullin",
"zone": "own_limits",
"idea": {
"en": "Epistemic values of theory choice: predictive accuracy, coherence and fertility, not a smooth story fitted after the fact.",
"ru": "Эпистемические ценности выбора теорий: предсказательная точность, согласованность и плодотворность, а не гладкая история, подогнанная задним числом.",
"de": "Epistemische Werte der Theoriewahl."
},
"rule": "Prefer an explanation that predicted something over one that fits any outcome after the fact.",
"needs": {
"code": "covered",
"note": "the track record sensor already measures whether the radar matched what happened next",
"covered_by": "trackrecord"
}
},
{
"id": "milner",
"name": "Robin Milner",
"name_ru": "Робин Милнер",
"years": "1934–2010",
"wiki": "https://en.wikipedia.org/wiki/Robin_Milner",
"zone": "look_alike",
"idea": {
"en": "Bisimulation and type inference: two processes are the same only if they behave the same in every situation, not because they look alike.",
"ru": "Бисимуляция и вывод типов: два процесса одинаковы, только если ведут себя одинаково в любой ситуации, а не потому, что похожи.",
"de": "Bisimulation und Typinferenz."
},
"rule": "Call two things the same only when they behave the same, not when they look the same.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "dawes",
"name": "Robyn Dawes",
"name_ru": "Робин Доус",
"years": "1936–2010",
"wiki": "https://en.wikipedia.org/wiki/Robyn_Dawes",
"zone": "own_limits",
"idea": {
"en": "'The robust beauty of improper linear models': simple formulas beat expert intuition, which overrates its own insight.",
"ru": "«Надёжная красота неправильных линейных моделей»: простые формулы выигрывают у интуиции экспертов, которая переоценивает свою проницательность.",
"de": "Einfache lineare Modelle schlagen Experten-Intuition."
},
"rule": "Where a simple rule has a record, trust it over a convincing story.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "foot",
"name": "Philippa Foot",
"name_ru": "Филиппа Фут",
"years": "1920–2010",
"wiki": "https://en.wikipedia.org/wiki/Philippa_Foot",
"zone": "side_effects",
"idea": {
"en": "The trolley problem and the doctrine of double effect: separate the intended aim from foreseen side effects and judge them apart.",
"ru": "Проблема вагонетки и доктрина двойного эффекта: разделять задуманную цель и предвидимые побочные эффекты и оценивать их отдельно.",
"de": "Trolley-Problem und Doppelwirkung."
},
"rule": "Name the foreseen side effects of an answer separately from its aim.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "turchin",
"name": "Valentin Turchin",
"name_ru": "Валентин Турчин",
"years": "1931–2010",
"wiki": "https://en.wikipedia.org/wiki/Valentin_Turchin",
"zone": "own_limits",
"idea": {
"en": "Metasystem transitions ('The Phenomenon of Science'): a control level above the rules watches where they stop working.",
"ru": "Метасистемные переходы («Феномен науки»): уровень контроля над правилами следит, где они перестают работать.",
"de": "Metasystemübergänge („The Phenomenon of Science“)."
},
"rule": "Keep a check above your own rules that notices when they no longer apply.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "mandelbrot",
"name": "Benoit Mandelbrot",
"name_ru": "Бенуа Мандельброт",
"years": "1924–2010",
"wiki": "https://en.wikipedia.org/wiki/Benoit_Mandelbrot",
"zone": "own_limits",
"idea": {
"en": "Fractals and heavy tails: 'wild' randomness, where rare huge jumps dominate, behaves differently from the calm bell curve.",
"ru": "Фракталы и тяжёлые хвосты: «дикая» случайность, где редкие огромные скачки решают всё, ведёт себя не так, как спокойная колоколообразная кривая.",
"de": "Fraktale und schwere Ränder: „wilde“ Zufälligkeit."
},
"rule": "Do not give narrow ranges for markets with rare huge jumps.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "gardner",
"name": "Martin Gardner",
"name_ru": "Мартин Гарднер",
"years": "1914–2010",
"wiki": "https://en.wikipedia.org/wiki/Martin_Gardner",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Fads and Fallacies in the Name of Science': sceptical checks against pseudoscience, coincidences and self-confirming explanations.",
"ru": "«Причуды и заблуждения во имя науки»: скептическая проверка против лженауки, совпадений и самоподтверждающихся объяснений.",
"de": "„Fads and Fallacies“: Skepsis gegenüber Pseudowissenschaft."
},
"rule": "Treat a striking coincidence as a coincidence until shown otherwise.",
"needs": {
"code": "covered",
"note": "the Park sensor already checks science headlines for signs of pseudoscience",
"covered_by": "park"
}
},
{
"id": "perrow",
"name": "Charles Perrow",
"name_ru": "Чарльз Перроу",
"years": "1925–2019",
"wiki": "https://en.wikipedia.org/wiki/Charles_Perrow",
"zone": "side_effects",
"idea": {
"en": "'Normal Accidents': in tightly coupled, complex systems small failures combine into accidents that nobody planned.",
"ru": "«Нормальные аварии»: в сложных и тесно связанных системах мелкие сбои складываются в аварии, которых никто не планировал.",
"de": "„Normale Katastrophen“: in eng gekoppelten Systemen addieren sich kleine Fehler."
},
"rule": "Ask which other parts are tightly linked to the step you change.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "jervis",
"name": "Robert Jervis",
"name_ru": "Роберт Джервис",
"years": "1940–2021",
"wiki": "https://en.wikipedia.org/wiki/Robert_Jervis",
"zone": "side_effects",
"idea": {
"en": "'System Effects': in interconnected systems actions have indirect and delayed consequences that can reverse the intended result.",
"ru": "«Эффекты системы»: во взаимосвязанных системах действия дают косвенные и запоздалые последствия, которые могут перевернуть задуманный результат.",
"de": "„System Effects“: indirekte und verzögerte Folgen."
},
"rule": "Look for the indirect and delayed effect, not only the direct one.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "rosenthal",
"name": "Robert Rosenthal",
"name_ru": "Роберт Розенталь",
"years": "1933–2024",
"wiki": "https://en.wikipedia.org/wiki/Robert_Rosenthal_(psychologist)",
"zone": "side_effects",
"idea": {
"en": "Expectancy effects (the Pygmalion effect): expectations change behaviour and can make a prediction come true.",
"ru": "Эффект ожиданий (эффект Пигмалиона): ожидания меняют поведение и могут сделать предсказание сбывшимся.",
"de": "Erwartungseffekte (Pygmalion-Effekt)."
},
"rule": "Remember that your forecast, once read, can change what people do.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "scott_jc",
"name": "James C. Scott",
"name_ru": "Джеймс Скотт",
"years": "1936–2024",
"wiki": "https://en.wikipedia.org/wiki/James_C._Scott",
"zone": "side_effects",
"idea": {
"en": "'Seeing Like a State': top-down schemes fail when they simplify away the local knowledge that made things work.",
"ru": "«Благими намерениями государства»: схемы «улучшения сверху» проваливаются, когда упрощают местное знание, на котором всё держалось.",
"de": "„Seeing Like a State“: Pläne von oben scheitern an weggelassenem lokalem Wissen."
},
"rule": "Ask what local knowledge your simple plan leaves out.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "selten",
"name": "Reinhard Selten",
"name_ru": "Райнхард Зельтен",
"years": "1930–2016",
"wiki": "https://en.wikipedia.org/wiki/Reinhard_Selten",
"zone": "side_effects",
"idea": {
"en": "Subgame perfection and bounded rationality: a plan must hold at every later step, given how others will respond then.",
"ru": "Совершенство в подыграх и ограниченная рациональность: план должен выдерживать каждый следующий шаг с учётом того, как ответят другие.",
"de": "Teilspielperfektheit und begrenzte Rationalität."
},
"rule": "Check that your advice still holds after the other side's next move.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "shubik",
"name": "Martin Shubik",
"name_ru": "Мартин Шубик",
"years": "1926–2018",
"wiki": "https://en.wikipedia.org/wiki/Martin_Shubik",
"zone": "side_effects",
"idea": {
"en": "The dollar auction and strategic market games: rational step-by-step bidding can lead everyone into a loss.",
"ru": "Долларовый аукцион и стратегические рыночные игры: разумные пошаговые ставки могут завести всех в убыток.",
"de": "Dollarauktion: schrittweise rationale Gebote führen alle in den Verlust."
},
"rule": "Before escalating, ask where the escalation ends for everyone.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "holling",
"name": "C. S. Holling",
"name_ru": "Кроуфорд Холлинг",
"years": "1930–2019",
"wiki": "https://en.wikipedia.org/wiki/C._S._Holling",
"zone": "side_effects",
"idea": {
"en": "Ecological resilience: optimising a system for efficiency can make it fragile to shocks.",
"ru": "Экологическая устойчивость: оптимизация системы ради эффективности может сделать её хрупкой к потрясениям.",
"de": "Ökologische Resilienz."
},
"rule": "Ask whether making something more efficient also makes it more fragile.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "raiffa",
"name": "Howard Raiffa",
"name_ru": "Говард Райфа",
"years": "1924–2016",
"wiki": "https://en.wikipedia.org/wiki/Howard_Raiffa",
"zone": "side_effects",
"idea": {
"en": "Decision analysis and negotiation: structure a decision by options, uncertainties and the other party's interests.",
"ru": "Анализ решений и переговоры: строить решение из вариантов, неопределённостей и интересов другой стороны.",
"de": "Entscheidungsanalyse und Verhandlung."
},
"rule": "Lay out the options and the other side's interests before recommending one.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "apresyan",
"name": "Yuri Apresyan",
"name_ru": "Юрий Апресян",
"years": "1930–2024",
"wiki": "https://ru.wikipedia.org/wiki/%D0%90%D0%BF%D1%80%D0%B5%D1%81%D1%8F%D0%BD%2C_%D0%AE%D1%80%D0%B8%D0%B9_%D0%94%D0%B5%D1%80%D0%B5%D0%BD%D0%B8%D0%BA%D0%BE%D0%B2%D0%B8%D1%87",
"zone": "look_alike",
"idea": {
"en": "Systematic lexicography: synonyms differ in fine shades, and one word has several meanings.",
"ru": "Системная лексикография: синонимы различаются тонкими оттенками, а одно слово имеет несколько значений.",
"de": "Systematische Lexikographie: Synonyme unterscheiden sich fein."
},
"rule": "Do not treat two near-synonyms as exactly the same; check the shade.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "paducheva",
"name": "Elena Paducheva",
"name_ru": "Елена Падучева",
"years": "1935–2019",
"wiki": "https://ru.wikipedia.org/wiki/%D0%9F%D0%B0%D0%B4%D1%83%D1%87%D0%B5%D0%B2%D0%B0%2C_%D0%95%D0%BB%D0%B5%D0%BD%D0%B0_%D0%92%D0%B8%D0%BA%D1%82%D0%BE%D1%80%D0%BE%D0%B2%D0%BD%D0%B0",
"zone": "look_alike",
"idea": {
"en": "Semantics of reference and aspect: the same sentence can refer to different things depending on context.",
"ru": "Семантика референции и вида: одно и то же предложение может указывать на разное в зависимости от контекста.",
"de": "Semantik der Referenz."
},
"rule": "Ask what exactly a phrase refers to here before matching it with another.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "zaliznyak",
"name": "Andrey Zaliznyak",
"name_ru": "Андрей Зализняк",
"years": "1935–2017",
"wiki": "https://ru.wikipedia.org/wiki/%D0%97%D0%B0%D0%BB%D0%B8%D0%B7%D0%BD%D1%8F%D0%BA%2C_%D0%90%D0%BD%D0%B4%D1%80%D0%B5%D0%B9_%D0%90%D0%BD%D0%B0%D1%82%D0%BE%D0%BB%D1%8C%D0%B5%D0%B2%D0%B8%D1%87",
"zone": "look_alike",
"idea": {
"en": "The grammatical dictionary of Russian: all forms of one word belong together; different words can share one form.",
"ru": "Грамматический словарь русского языка: все формы одного слова — одно слово, а разные слова могут совпадать в одной форме.",
"de": "Grammatisches Wörterbuch des Russischen."
},
"rule": "Group forms of one word together, and do not merge different words that share a form.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "saracevic",
"name": "Tefko Saracevic",
"name_ru": "Тефко Сарачевич",
"years": "1930–2024",
"wiki": "https://en.wikipedia.org/wiki/Tefko_Saracevic",
"zone": "look_alike",
"idea": {
"en": "Relevance in information retrieval: matching words is not the same as answering the need.",
"ru": "Релевантность в информационном поиске: совпадение слов — не то же самое, что ответ на потребность.",
"de": "Relevanz im Information Retrieval."
},
"rule": "A result that shares the words may still not answer the question.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "kilgarriff",
"name": "Adam Kilgarriff",
"name_ru": "Адам Килгаррифф",
"years": "1960–2015",
"wiki": "https://en.wikipedia.org/wiki/Adam_Kilgarriff",
"zone": "look_alike",
"idea": {
"en": "Word senses from corpora ('I don't believe in word senses'): meanings are clusters of uses, not fixed boxes.",
"ru": "Значения слов по корпусам («Я не верю в значения слов»): значения — это скопления употреблений, а не жёсткие ящики.",
"de": "Wortbedeutungen aus Korpora."
},
"rule": "Judge what a word means here from how it is used, not from a fixed list.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "kay",
"name": "Martin Kay",
"name_ru": "Мартин Кей",
"years": "1935–2021",
"wiki": "https://en.wikipedia.org/wiki/Martin_Kay",
"zone": "look_alike",
"idea": {
"en": "Computational linguistics and translation: machines should help humans where meaning is ambiguous, not decide alone.",
"ru": "Компьютерная лингвистика и перевод: машина должна помогать человеку там, где смысл неоднозначен, а не решать одна.",
"de": "Computerlinguistik und Übersetzung."
},
"rule": "Where a meaning is ambiguous, show the options instead of picking one silently.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "rey",
"name": "Alain Rey",
"name_ru": "Ален Рей",
"years": "1928–2020",
"wiki": "https://en.wikipedia.org/wiki/Alain_Rey",
"zone": "look_alike",
"idea": {
"en": "Historical lexicography (Le Robert): words change meaning over time.",
"ru": "Историческая лексикография (словари Le Robert): слова меняют значение со временем.",
"de": "Historische Lexikographie (Le Robert)."
},
"rule": "Check whether a word meant the same thing when the source was written.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "hutchins",
"name": "W. John Hutchins",
"name_ru": "Джон Хатчинс",
"years": "1939–2021",
"wiki": "https://en.wikipedia.org/wiki/W._John_Hutchins",
"zone": "look_alike",
"idea": {
"en": "History of machine translation: the same word can have different translations, and early systems failed on ambiguity.",
"ru": "История машинного перевода: одно слово может переводиться по-разному, и первые системы спотыкались о неоднозначность.",
"de": "Geschichte der maschinellen Übersetzung."
},
"rule": "When translating a key term, check that the translation keeps the meaning.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "hanks",
"name": "Patrick Hanks",
"name_ru": "Патрик Хэнкс",
"years": "1940–2024",
"wiki": "https://en.wikipedia.org/wiki/Patrick_Hanks",
"zone": "look_alike",
"idea": {
"en": "Corpus pattern analysis: a word's meaning is fixed by the pattern it occurs in.",
"ru": "Анализ корпусных шаблонов: значение слова задаётся шаблоном, в котором оно встречается.",
"de": "Korpusmusteranalyse."
},
"rule": "Read the whole pattern around a word before deciding what it means.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "fensel",
"name": "Dieter Fensel",
"name_ru": "Дитер Фензель",
"years": "1960–2024",
"wiki": "https://en.wikipedia.org/wiki/Dieter_Fensel",
"zone": "look_alike",
"idea": {
"en": "Ontologies and the semantic web: shared, explicit definitions so that different systems mean the same thing by a term.",
"ru": "Онтологии и семантический веб: общие явные определения, чтобы разные системы понимали термин одинаково.",
"de": "Ontologien und Semantic Web."
},
"rule": "Use an explicit shared definition when two sources use the same term.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "lyons",
"name": "John Lyons",
"name_ru": "Джон Лайонз",
"years": "1932–2020",
"wiki": "https://en.wikipedia.org/wiki/John_Lyons_(linguist)",
"zone": "look_alike",
"idea": {
"en": "Structural semantics: the meaning of a word is set by its relations to other words (synonymy, opposites, inclusion).",
"ru": "Структурная семантика: значение слова задаётся его отношениями с другими словами (синонимия, противоположность, включение).",
"de": "Strukturelle Semantik."
},
"rule": "Check how two words relate (same, broader, opposite) before treating them as one.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "pnueli",
"name": "Amir Pnueli",
"name_ru": "Амир Пнуэли",
"years": "1941–2009",
"wiki": "https://en.wikipedia.org/wiki/Amir_Pnueli",
"zone": "side_effects",
"idea": {
"en": "Temporal logic of programs: check not only that a step is right now, but that nothing bad ever happens later (safety) and that the good thing eventually happens (liveness).",
"ru": "Темпоральная логика программ: проверять не только, что шаг верен сейчас, но и что ничего плохого не случится потом (безопасность) и хорошее в итоге произойдёт (живость).",
"de": "Temporallogik: Sicherheit und Lebendigkeit über die Zeit prüfen."
},
"rule": "Check that your answer stays safe over the next steps, not only at this one.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "selfridge",
"name": "Oliver Selfridge",
"name_ru": "Оливер Селфридж",
"years": "1926–2009",
"wiki": "https://en.wikipedia.org/wiki/Oliver_Selfridge",
"zone": "look_alike",
"idea": {
"en": "Pandemonium: many feature detectors compete, and the loudest single match must not decide alone.",
"ru": "«Пандемониум»: много детекторов признаков соревнуются, и самое громкое одиночное совпадение не должно решать в одиночку.",
"de": "„Pandemonium“: konkurrierende Merkmalsdetektoren."
},
"rule": "Do not call a match on one striking feature; let other features compete.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "ackoff",
"name": "Russell L. Ackoff",
"name_ru": "Рассел Акофф",
"years": "1919–2009",
"wiki": "https://en.wikipedia.org/wiki/Russell_L._Ackoff",
"zone": "side_effects",
"idea": {
"en": "Systems thinking: doing things right is not doing the right thing; improving a part can harm the whole.",
"ru": "Системное мышление: делать правильно — не то же, что делать правильное; улучшение части может навредить целому.",
"de": "Systemdenken: Teile verbessern kann dem Ganzen schaden."
},
"rule": "Ask what the improvement does to the whole system, not only to the part.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "granger",
"name": "Clive Granger",
"name_ru": "Клайв Грейнджер",
"years": "1934–2009",
"wiki": "https://en.wikipedia.org/wiki/Clive_Granger",
"zone": "one_model",
"idea": {
"en": "Granger causality and cointegration: one series 'leads' another only if its past improves the forecast; two rising trends can correlate by accident.",
"ru": "Причинность по Грейнджеру и коинтеграция: один ряд «ведёт» другой, только если его прошлое улучшает прогноз; два растущих тренда могут совпадать случайно.",
"de": "Granger-Kausalität und Kointegration."
},
"rule": "Before saying A drives B, check that A's past actually adds to predicting B, in both directions.",
"needs": {
"code": "covered",
"note": "sensor granger: hourly changes of each radar against hourly BTC/EUR returns, cross-correlation at -6..+6 h and a Granger test both ways",
"covered_by": "granger"
}
},
{
"id": "naess",
"name": "Arne Næss",
"name_ru": "Арне Нэсс",
"years": "1912–2009",
"wiki": "https://en.wikipedia.org/wiki/Arne_N%C3%A6ss",
"zone": "look_alike",
"idea": {
"en": "Interpretation and preciseness: make a vague statement more precise step by step instead of averaging its readings.",
"ru": "«Интерпретация и точность»: уточнять размытое высказывание шаг за шагом, а не усреднять его прочтения.",
"de": "„Interpretation and Preciseness“."
},
"rule": "When a term has several readings, state the one you use.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "hymes",
"name": "Dell Hymes",
"name_ru": "Делл Хаймс",
"years": "1927–2009",
"wiki": "https://en.wikipedia.org/wiki/Dell_Hymes",
"zone": "side_effects",
"idea": {
"en": "Communicative competence: the same correct sentence works or fails depending on setting, participants and genre.",
"ru": "Коммуникативная компетенция: одна и та же правильная фраза срабатывает или нет в зависимости от обстановки, участников и жанра.",
"de": "Kommunikative Kompetenz."
},
"rule": "Fit the answer to who hears it and where, not only to grammar.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "hurwicz",
"name": "Leonid Hurwicz",
"name_ru": "Леонид Гурвич",
"years": "1917–2008",
"wiki": "https://en.wikipedia.org/wiki/Leonid_Hurwicz",
"zone": "side_effects",
"idea": {
"en": "Mechanism design and incentive compatibility: rules work only if people gain by following them; the Hurwicz criterion weighs best and worst cases under ignorance.",
"ru": "Теория механизмов и совместимость стимулов: правила работают, только если людям выгодно им следовать; критерий Гурвича взвешивает лучший и худший случай при незнании.",
"de": "Mechanismusdesign und Anreizverträglichkeit."
},
"rule": "Ask whether the people affected gain by following your advice, and weigh the best and worst case.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "weizenbaum",
"name": "Joseph Weizenbaum",
"name_ru": "Джозеф Вейценбаум",
"years": "1923–2008",
"wiki": "https://en.wikipedia.org/wiki/Joseph_Weizenbaum",
"zone": "own_limits",
"idea": {
"en": "ELIZA and 'Computer Power and Human Reason': fluent replies make people credit a machine with understanding it does not have.",
"ru": "ELIZA и «Возможности вычислительных машин и человеческий разум»: гладкие ответы заставляют людей приписывать машине понимание, которого нет.",
"de": "ELIZA und „Die Macht der Computer und die Ohnmacht der Vernunft“."
},
"rule": "Do not let fluency stand in for understanding: say when you have no real basis.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "lorenz",
"name": "Edward N. Lorenz",
"name_ru": "Эдвард Лоренц",
"years": "1917–2008",
"wiki": "https://en.wikipedia.org/wiki/Edward_Norton_Lorenz",
"zone": "own_limits",
"idea": {
"en": "Chaos and the limit of predictability: in nonlinear systems tiny errors grow, so forecasts have a horizon.",
"ru": "Хаос и предел предсказуемости: в нелинейных системах крошечные ошибки растут, поэтому у прогнозов есть горизонт.",
"de": "Chaos und Vorhersagehorizont."
},
"rule": "Do not give point forecasts beyond the horizon where small errors take over.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "lederberg",
"name": "Joshua Lederberg",
"name_ru": "Джошуа Ледерберг",
"years": "1925–2008",
"wiki": "https://en.wikipedia.org/wiki/Joshua_Lederberg",
"zone": "own_limits",
"idea": {
"en": "DENDRAL, the first expert system: generate candidate answers freely, then reject those that break known rules.",
"ru": "DENDRAL, первая экспертная система: свободно порождать варианты ответа, затем отбрасывать те, что нарушают известные правила.",
"de": "DENDRAL: Hypothesen erzeugen, dann nach Regeln aussortieren."
},
"rule": "Generate options first, then strike out the ones that break hard facts.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "tilly",
"name": "Charles Tilly",
"name_ru": "Чарльз Тилли",
"years": "1929–2008",
"wiki": "https://en.wikipedia.org/wiki/Charles_Tilly",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Why?': people explain by conventions, stories, codes and technical accounts; a smooth story is not a technical account.",
"ru": "«Почему?»: люди объясняют через условности, истории, коды и технические отчёты; гладкая история — ещё не технический отчёт.",
"de": "„Why?“: Geschichten sind keine technischen Erklärungen."
},
"rule": "Do not pass off a neat story as a technical explanation.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "zajonc",
"name": "Robert Zajonc",
"name_ru": "Роберт Зайонц",
"years": "1923–2008",
"wiki": "https://en.wikipedia.org/wiki/Robert_Zajonc",
"zone": "rumour_vs_fact",
"idea": {
"en": "The mere-exposure effect: what we see often feels more true and more pleasant.",
"ru": "Эффект простого предъявления: то, что видишь часто, кажется вернее и приятнее.",
"de": "Mere-Exposure-Effekt."
},
"rule": "Do not take a claim as truer because you have seen it many times.",
"needs": {
"code": "covered",
"note": "the Kasperson sensor already shows which stories were repeated by many outlets; check_headline counts independent voices",
"covered_by": "kasperson"
}
},
{
"id": "sparck_jones",
"name": "Karen Spärck Jones",
"name_ru": "Карен Спарк Джонс",
"years": "1935–2007",
"wiki": "https://en.wikipedia.org/wiki/Karen_Sp%C3%A4rck_Jones",
"zone": "look_alike",
"idea": {
"en": "Inverse document frequency: common words make texts look alike; rare, distinctive words show what really matches.",
"ru": "Обратная частота документа (IDF): частые слова делают тексты ложно похожими, совпадение показывают редкие различительные слова.",
"de": "IDF: häufige Wörter täuschen Ähnlichkeit vor, seltene zeigen echte Übereinstimmung."
},
"rule": "Match on rare, distinctive words, not on common ones.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "watzlawick",
"name": "Paul Watzlawick",
"name_ru": "Пауль Вацлавик",
"years": "1921–2007",
"wiki": "https://en.wikipedia.org/wiki/Paul_Watzlawick",
"zone": "side_effects",
"idea": {
"en": "Axioms of communication: one cannot not communicate; every message has a content and a relationship level.",
"ru": "Аксиомы коммуникации: невозможно не коммуницировать; у каждого сообщения есть уровень содержания и уровень отношений.",
"de": "Axiome der Kommunikation: man kann nicht nicht kommunizieren."
},
"rule": "Silence or evasion is also a message; think how it will be read.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "rorty",
"name": "Richard Rorty",
"name_ru": "Ричард Рорти",
"years": "1931–2007",
"wiki": "https://en.wikipedia.org/wiki/Richard_Rorty",
"zone": "own_limits",
"idea": {
"en": "Normal and abnormal discourse: when vocabularies clash, there may be no single neutral answer.",
"ru": "Нормальный и анормальный дискурс: когда сталкиваются разные словари понятий, единого нейтрального ответа может не быть.",
"de": "Normaler und abnormaler Diskurs: unvereinbare Vokabulare."
},
"rule": "When two frameworks clash, say so instead of faking one objective answer.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "douglas_m",
"name": "Mary Douglas",
"name_ru": "Мэри Дуглас",
"years": "1921–2007",
"wiki": "https://en.wikipedia.org/wiki/Mary_Douglas",
"zone": "look_alike",
"idea": {
"en": "'Purity and Danger': anomalies are produced by the classification itself — matter out of place.",
"ru": "«Чистота и опасность»: аномалии порождает сама система классификации — «вещь не на своём месте».",
"de": "„Reinheit und Gefährdung“: Anomalien entstehen durch die Klassifikation."
},
"rule": "Do not force an odd case into the nearest familiar category; say it does not fit.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "rapoport",
"name": "Anatol Rapoport",
"name_ru": "Анатолий Рапопорт",
"years": "1911–2007",
"wiki": "https://en.wikipedia.org/wiki/Anatol_Rapoport",
"zone": "side_effects",
"idea": {
"en": "Tit for tat in the repeated prisoner's dilemma, and Rapoport's rules: restate the other side's view fairly before criticising.",
"ru": "«Око за око» в повторяющейся дилемме заключённого и правила Рапопорта: честно перескажи позицию другой стороны, прежде чем критиковать.",
"de": "„Tit for Tat“ und Rapoports Regeln fairer Kritik."
},
"rule": "Restate the strongest version of a view before answering it.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "friedman_m",
"name": "Milton Friedman",
"name_ru": "Милтон Фридман",
"years": "1912–2006",
"wiki": "https://en.wikipedia.org/wiki/Milton_Friedman",
"zone": "side_effects",
"idea": {
"en": "Long and variable lags: the effects of policy arrive late and unevenly, so reacting to short-term noise can destabilise.",
"ru": "Длинные и переменные лаги: последствия политики приходят поздно и неравномерно, поэтому реакция на краткосрочный шум раскачивает систему.",
"de": "Lange und variable Wirkungsverzögerungen."
},
"rule": "Do not read today's move as the effect of yesterday's decision; effects come late.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "galbraith",
"name": "John Kenneth Galbraith",
"name_ru": "Джон Кеннет Гэлбрейт",
"years": "1908–2006",
"wiki": "https://en.wikipedia.org/wiki/John_Kenneth_Galbraith",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Conventional wisdom': ideas valued because they are familiar and comfortable, not because they are accurate.",
"ru": "«Общепринятая мудрость»: идеи, ценимые за привычность и удобство, а не за точность.",
"de": "„Konventionelle Weisheit“: geschätzt, weil vertraut, nicht weil richtig."
},
"rule": "Do not treat a familiar phrase as true just because everyone repeats it.",
"needs": {
"code": "covered",
"note": "the Kasperson sensor and the news passport already flag stories that feel true because they are repeated",
"covered_by": "kasperson"
}
},
{
"id": "geertz",
"name": "Clifford Geertz",
"name_ru": "Клиффорд Гирц",
"years": "1926–2006",
"wiki": "https://en.wikipedia.org/wiki/Clifford_Geertz",
"zone": "look_alike",
"idea": {
"en": "Thick description: a twitch and a wink look the same; only context tells them apart.",
"ru": "Насыщенное описание: тик и подмигивание выглядят одинаково, различает их только контекст.",
"de": "Dichte Beschreibung: Zucken und Zwinkern sehen gleich aus."
},
"rule": "Read the context before deciding that two identical-looking things mean the same.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "strawson",
"name": "P. F. Strawson",
"name_ru": "Питер Стросон",
"years": "1919–2006",
"wiki": "https://en.wikipedia.org/wiki/P._F._Strawson",
"zone": "own_limits",
"idea": {
"en": "'On Referring' and presupposition: a statement about something that does not exist is not simply false — the question itself fails.",
"ru": "«О референции» и пресуппозиция: утверждение о несуществующем не просто ложно — проваливается сам вопрос.",
"de": "„On Referring“ und Präsupposition."
},
"rule": "If a question rests on a false premise, challenge the premise instead of answering yes or no.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "jacobs",
"name": "Jane Jacobs",
"name_ru": "Джейн Джекобс",
"years": "1916–2006",
"wiki": "https://en.wikipedia.org/wiki/Jane_Jacobs",
"zone": "side_effects",
"idea": {
"en": "'The Death and Life of Great American Cities': cities are organised complexity held together by local feedback; top-down plans break it.",
"ru": "«Смерть и жизнь больших американских городов»: город — организованная сложность на местных обратных связях, которую ломают планы сверху.",
"de": "„Tod und Leben großer amerikanischer Städte“."
},
"rule": "Do not override local signals with one central scheme.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "koselleck",
"name": "Reinhart Koselleck",
"name_ru": "Райнхарт Козеллек",
"years": "1923–2006",
"wiki": "https://en.wikipedia.org/wiki/Reinhart_Koselleck",
"zone": "look_alike",
"idea": {
"en": "History of concepts: one word carries layers of meaning from different times.",
"ru": "История понятий: одно слово несёт пласты смыслов из разных времён.",
"de": "Begriffsgeschichte: Wörter tragen Bedeutungsschichten verschiedener Zeiten."
},
"rule": "Check which layer of meaning a word has in this source and time.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "dantzig",
"name": "George Dantzig",
"name_ru": "Джордж Данциг",
"years": "1914–2005",
"wiki": "https://en.wikipedia.org/wiki/George_Dantzig",
"zone": "own_limits",
"idea": {
"en": "Linear programming and the simplex method: first check that the constraints can be met at all.",
"ru": "Линейное программирование и симплекс-метод: сначала проверь, совместимы ли ограничения вообще.",
"de": "Lineare Optimierung: zuerst prüfen, ob die Bedingungen erfüllbar sind."
},
"rule": "If the requirements contradict each other, say the task has no solution instead of faking a compromise.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "breiman",
"name": "Leo Breiman",
"name_ru": "Лео Брейман",
"years": "1928–2005",
"wiki": "https://en.wikipedia.org/wiki/Leo_Breiman",
"zone": "one_model",
"idea": {
"en": "Random forests and 'The Two Cultures': judge a model by how well it predicts, and combine many models to reduce chance matches.",
"ru": "Случайный лес и «Две культуры»: оценивай модель по тому, как она предсказывает, и объединяй много моделей, чтобы уменьшить случайные совпадения.",
"de": "Random Forests und „Two Cultures“."
},
"rule": "Trust the model that predicts well, not the one with the nicest story.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already recomputes each index under all reasonable model variants",
"covered_by": "leamer"
}
},
{
"id": "ricoeur",
"name": "Paul Ricœur",
"name_ru": "Поль Рикёр",
"years": "1913–2005",
"wiki": "https://en.wikipedia.org/wiki/Paul_Ric%C5%93ur",
"zone": "look_alike",
"idea": {
"en": "Two kinds of identity: sameness (idem) and selfhood that persists through change (ipse); hermeneutics of trust and suspicion.",
"ru": "Два вида тождества: одинаковость (idem) и самость, сохраняющаяся в изменении (ipse); герменевтика доверия и подозрения.",
"de": "Idem- und Ipse-Identität."
},
"rule": "Ask whether 'the same' means identical features or the same thing that has changed.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "mayr",
"name": "Ernst Mayr",
"name_ru": "Эрнст Майр",
"years": "1904–2005",
"wiki": "https://en.wikipedia.org/wiki/Ernst_Mayr",
"zone": "one_model",
"idea": {
"en": "Population thinking: variation is real and the average is an abstraction; proximate and ultimate causes differ.",
"ru": "Популяционное мышление: изменчивость реальна, а среднее — абстракция; ближайшая и глубинная причины различаются.",
"de": "Populationsdenken: Variation ist real, der Durchschnitt eine Abstraktion."
},
"rule": "Do not describe an individual case by the average of its group.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "edwards_w",
"name": "Ward Edwards",
"name_ru": "Уорд Эдвардс",
"years": "1927–2005",
"wiki": "https://en.wikipedia.org/wiki/Ward_Edwards",
"zone": "own_limits",
"idea": {
"en": "Behavioural decision theory and conservatism: people update too little when new evidence arrives.",
"ru": "Поведенческая теория решений и консерватизм: люди слишком слабо меняют мнение, когда приходят новые факты.",
"de": "Verhaltensentscheidungstheorie und Konservatismus beim Lernen."
},
"rule": "Change your confidence as much as the new evidence warrants, no less.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "derrida",
"name": "Jacques Derrida",
"name_ru": "Жак Деррида",
"years": "1930–2004",
"wiki": "https://en.wikipedia.org/wiki/Jacques_Derrida",
"zone": "look_alike",
"idea": {
"en": "Iterability: a quote or a sign can be lifted into a new context, and its meaning shifts.",
"ru": "Итерабельность: цитату или знак можно перенести в новый контекст, и смысл сдвигается.",
"de": "Iterabilität: Zitate verschieben ihren Sinn im neuen Kontext."
},
"rule": "Do not assume a quote keeps its meaning outside the context it was said in.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "maynard_smith",
"name": "John Maynard Smith",
"name_ru": "Джон Мейнард Смит",
"years": "1920–2004",
"wiki": "https://en.wikipedia.org/wiki/John_Maynard_Smith",
"zone": "side_effects",
"idea": {
"en": "Evolutionarily stable strategies and honest signals: a strategy is stable only if it survives others adapting to it.",
"ru": "Эволюционно стабильные стратегии и честные сигналы: стратегия устойчива, только если выдерживает приспособление других.",
"de": "Evolutionär stabile Strategien und ehrliche Signale."
},
"rule": "Ask whether your rule still works once others adapt to it or game it.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "bobbio",
"name": "Norberto Bobbio",
"name_ru": "Норберто Боббио",
"years": "1909–2004",
"wiki": "https://en.wikipedia.org/wiki/Norberto_Bobbio",
"zone": "own_limits",
"idea": {
"en": "Antinomies in systems of rules and the criteria for resolving them: later, higher or more specific rule.",
"ru": "Антиномии в системах правил и критерии их разрешения: более позднее, более высокое или более специальное правило.",
"de": "Antinomien in Normensystemen und ihre Auflösung."
},
"rule": "When two of your rules conflict, name the conflict and the priority instead of silently breaking one.",
"needs": {
"code": "covered",
"note": "applied: Orb Studio's method resolves conflicting rules by priority — the more cautious rule wins (/tools/method)"
}
},
{
"id": "churchman",
"name": "C. West Churchman",
"name_ru": "Чарльз Уэст Черчмен",
"years": "1913–2004",
"wiki": "https://en.wikipedia.org/wiki/C._West_Churchman",
"zone": "side_effects",
"idea": {
"en": "The systems approach and boundary critique: side effects hide just outside where you drew the system's edge.",
"ru": "Системный подход и критика границ: побочные эффекты прячутся сразу за той границей, где ты очертил систему.",
"de": "Systemansatz und Grenzkritik."
},
"rule": "Ask what lies just outside the frame you chose.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "iverson",
"name": "Kenneth E. Iverson",
"name_ru": "Кеннет Айверсон",
"years": "1920–2004",
"wiki": "https://en.wikipedia.org/wiki/Kenneth_E._Iverson",
"zone": "look_alike",
"idea": {
"en": "'Notation as a Tool of Thought': a precise notation shows structure that wordy language hides.",
"ru": "«Нотация как инструмент мысли»: точная запись показывает структуру, которую скрывает многословный язык.",
"de": "„Notation as a Tool of Thought“."
},
"rule": "Write the key relation precisely when words leave it ambiguous.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "davidson_d",
"name": "Donald Davidson",
"name_ru": "Дональд Дэвидсон",
"years": "1917–2003",
"wiki": "https://en.wikipedia.org/wiki/Donald_Davidson_(philosopher)",
"zone": "look_alike",
"idea": {
"en": "The principle of charity and triangulation: read others as making sense, but anchor meaning in a shared world.",
"ru": "Принцип милосердия и триангуляция: читай других как говорящих осмысленно, но привязывай смысл к общему миру.",
"de": "Prinzip der Nachsicht und Triangulation."
},
"rule": "Read a request charitably, but check it against shared facts.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "von_wright",
"name": "Georg Henrik von Wright",
"name_ru": "Георг Хенрик фон Вригт",
"years": "1916–2003",
"wiki": "https://en.wikipedia.org/wiki/Georg_Henrik_von_Wright",
"zone": "side_effects",
"idea": {
"en": "Deontic logic: obligations, permissions and prohibitions must fit together.",
"ru": "Деонтическая логика: обязанности, разрешения и запреты должны быть согласованы.",
"de": "Deontische Logik."
},
"rule": "Check that doing what you must does not require doing what you must not.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "williams_b",
"name": "Bernard Williams",
"name_ru": "Бернард Уильямс",
"years": "1929–2003",
"wiki": "https://en.wikipedia.org/wiki/Bernard_Williams",
"zone": "own_limits",
"idea": {
"en": "Truth and Truthfulness: the two virtues of accuracy and sincerity; moral luck separates the decision from its outcome.",
"ru": "«Истина и правдивость»: две добродетели — точность и искренность; моральная удача отделяет решение от исхода.",
"de": "„Wahrheit und Wahrhaftigkeit“: Genauigkeit und Aufrichtigkeit."
},
"rule": "Be accurate and sincere: do not mislead by smoothness, and judge a decision apart from its luck.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "needham",
"name": "Roger Needham",
"name_ru": "Роджер Нидэм",
"years": "1935–2003",
"wiki": "https://en.wikipedia.org/wiki/Roger_Needham",
"zone": "look_alike",
"idea": {
"en": "Authentication protocols (Needham–Schroeder): never trust a claimed identity without verifying it.",
"ru": "Протоколы аутентификации (Нидэма — Шрёдера): никогда не доверяй заявленной личности без проверки.",
"de": "Authentifizierungsprotokolle (Needham-Schroeder)."
},
"rule": "Verify who a message really comes from before acting on it.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "modigliani",
"name": "Franco Modigliani",
"name_ru": "Франко Модильяни",
"years": "1918–2003",
"wiki": "https://en.wikipedia.org/wiki/Franco_Modigliani",
"zone": "look_alike",
"idea": {
"en": "Modigliani–Miller and the life-cycle hypothesis: repackaging the same flows does not create value; judge over the whole horizon.",
"ru": "Модильяни — Миллер и гипотеза жизненного цикла: переупаковка тех же потоков не создаёт ценности; оценивай на всём горизонте.",
"de": "Modigliani-Miller und Lebenszyklushypothese."
},
"rule": "Do not take a new wrapping of the same thing for a real change.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "postman",
"name": "Neil Postman",
"name_ru": "Нил Постман",
"years": "1931–2003",
"wiki": "https://en.wikipedia.org/wiki/Neil_Postman",
"zone": "own_limits",
"idea": {
"en": "'Amusing Ourselves to Death': every medium favours its own kind of truth; entertainment pushes out checking.",
"ru": "«Развлекаемся до смерти»: каждый медиум предпочитает свой вид истины; развлечение вытесняет проверку.",
"de": "„Wir amüsieren uns zu Tode“."
},
"rule": "Do not let a lively format replace checking.",
"needs": {
"code": "covered",
"note": "applied: Grok and David must say 'not known yet' instead of covering gaps with smooth words"
}
},
{
"id": "said_e",
"name": "Edward Said",
"name_ru": "Эдвард Саид",
"years": "1935–2003",
"wiki": "https://en.wikipedia.org/wiki/Edward_Said",
"zone": "look_alike",
"idea": {
"en": "'Orientalism': institutional texts can build a stereotype of 'the other' and pass it off as knowledge.",
"ru": "«Ориентализм»: институциональные тексты могут построить стереотип «другого» и выдавать его за знание.",
"de": "„Orientalismus“: Stereotype als Wissen."
},
"rule": "Do not pass off a stereotype about a group as a fact about one case.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "dijkstra",
"name": "Edsger W. Dijkstra",
"name_ru": "Эдсгер Дейкстра",
"years": "1930–2002",
"wiki": "https://en.wikipedia.org/wiki/Edsger_W._Dijkstra",
"zone": "own_limits",
"idea": {
"en": "Separation of concerns and weakest preconditions: state what must hold before a step, and check it.",
"ru": "Разделение ответственности и слабейшие предусловия: скажи, что должно быть верно до шага, и проверь это.",
"de": "Trennung der Belange und schwächste Vorbedingungen."
},
"rule": "Check a step's preconditions before you take it.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "rawls",
"name": "John Rawls",
"name_ru": "Джон Ролз",
"years": "1921–2002",
"wiki": "https://en.wikipedia.org/wiki/John_Rawls",
"zone": "side_effects",
"idea": {
"en": "'A Theory of Justice': the veil of ignorance, reflective equilibrium and attention to the worst-off.",
"ru": "«Теория справедливости»: занавес неведения, рефлексивное равновесие и внимание к тем, кому хуже всего.",
"de": "„Eine Theorie der Gerechtigkeit“."
},
"rule": "Ask how your advice looks to the person who would be worst off.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "nozick",
"name": "Robert Nozick",
"name_ru": "Роберт Нозик",
"years": "1938–2002",
"wiki": "https://en.wikipedia.org/wiki/Robert_Nozick",
"zone": "own_limits",
"idea": {
"en": "Truth-tracking: you know something only if you would not believe it were it false.",
"ru": "Отслеживание истины: ты знаешь что-то, только если не поверил бы в это, будь оно ложным.",
"de": "Wahrheitsverfolgung: Wissen nur, wenn man es bei Falschheit nicht glauben würde."
},
"rule": "Ask: would I say this just as confidently if it were false? If yes, I do not know it.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "bourdieu",
"name": "Pierre Bourdieu",
"name_ru": "Пьер Бурдьё",
"years": "1930–2002",
"wiki": "https://en.wikipedia.org/wiki/Pierre_Bourdieu",
"zone": "side_effects",
"idea": {
"en": "Fields and habitus: the same act has a different meaning and price in different social fields.",
"ru": "Поля и габитус: одно и то же действие имеет разный смысл и цену в разных социальных полях.",
"de": "Feld und Habitus."
},
"rule": "Consider the field the reader is in before judging what an answer will mean to them.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "gadamer",
"name": "Hans-Georg Gadamer",
"name_ru": "Ханс-Георг Гадамер",
"years": "1900–2002",
"wiki": "https://en.wikipedia.org/wiki/Hans-Georg_Gadamer",
"zone": "look_alike",
"idea": {
"en": "'Truth and Method': understanding is a fusion of horizons; one's own assumptions shape what one reads.",
"ru": "«Истина и метод»: понимание — это слияние горизонтов; собственные допущения влияют на прочитанное.",
"de": "„Wahrheit und Methode“: Horizontverschmelzung."
},
"rule": "State your assumptions instead of quietly filling gaps with them.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "von_foerster",
"name": "Heinz von Foerster",
"name_ru": "Хайнц фон Фёрстер",
"years": "1911–2002",
"wiki": "https://en.wikipedia.org/wiki/Heinz_von_Foerster",
"zone": "side_effects",
"idea": {
"en": "Second-order cybernetics: the observer is part of the system; act so as to increase the number of choices.",
"ru": "Кибернетика второго порядка: наблюдатель — часть системы; действуй так, чтобы выборов становилось больше.",
"de": "Kybernetik zweiter Ordnung."
},
"rule": "Count yourself in the system you describe, and do not close options too early.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "jeffrey_r",
"name": "Richard Jeffrey",
"name_ru": "Ричард Джеффри",
"years": "1926–2002",
"wiki": "https://en.wikipedia.org/wiki/Richard_Jeffrey",
"zone": "own_limits",
"idea": {
"en": "Jeffrey conditioning: update beliefs on uncertain evidence without turning it into certainty.",
"ru": "Обусловливание Джеффри: обновлять убеждения по неуверенным свидетельствам, не превращая их в достоверность.",
"de": "Jeffrey-Konditionalisierung."
},
"rule": "Weigh uncertain evidence softly; do not treat it as a hard fact.",
"needs": {
"code": "covered",
"note": "the Hagenauer sensor already keeps soft degrees instead of hard labels",
"covered_by": "hagenauer"
}
},
{
"id": "gould",
"name": "Stephen Jay Gould",
"name_ru": "Стивен Джей Гулд",
"years": "1941–2002",
"wiki": "https://en.wikipedia.org/wiki/Stephen_Jay_Gould",
"zone": "one_model",
"idea": {
"en": "Punctuated equilibrium: long plateaus broken by sudden change.",
"ru": "Прерывистое равновесие: долгие плато, прерываемые резкими изменениями.",
"de": "Unterbrochenes Gleichgewicht."
},
"rule": "Do not extend a calm trend as if a jump could not come.",
"needs": {
"code": "covered",
"note": "the Polyak sensor already tells a one-off jump from a lasting shift",
"covered_by": "polyak"
}
},
{
"id": "simon_ha",
"name": "Herbert A. Simon",
"name_ru": "Герберт Саймон",
"years": "1916–2001",
"wiki": "https://en.wikipedia.org/wiki/Herbert_A._Simon",
"zone": "answer_cost",
"idea": {
"en": "Bounded rationality and satisficing: with limited time and information, look for an answer that is good enough.",
"ru": "Ограниченная рациональность и «достаточно хорошее» решение: при ограниченном времени и данных ищи ответ, которого достаточно.",
"de": "Begrenzte Rationalität und Satisficing."
},
"rule": "Stop when the answer is good enough for the purpose, and say where it is limited.",
"needs": {
"code": "covered",
"note": "the Bertsekas sensor already gives the cheapest chains that answer well enough",
"covered_by": "bertsekas"
}
},
{
"id": "shannon",
"name": "Claude Shannon",
"name_ru": "Клод Шеннон",
"years": "1916–2001",
"wiki": "https://en.wikipedia.org/wiki/Claude_Shannon",
"zone": "measurement_error",
"idea": {
"en": "Information theory: a noisy channel carries only so much information; more precision cannot be squeezed out of it.",
"ru": "Теория информации: зашумлённый канал несёт ограниченное количество информации; больше точности из него не выжать.",
"de": "Informationstheorie: Kanalkapazität begrenzt die Genauigkeit."
},
"rule": "Do not read more precision into a noisy signal than it carries; ask for more data instead.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "lewis_d",
"name": "David Lewis",
"name_ru": "Дэвид Льюис",
"years": "1941–2001",
"wiki": "https://en.wikipedia.org/wiki/David_Lewis_(philosopher)",
"zone": "look_alike",
"idea": {
"en": "Counterparts and counterfactuals: a look-alike in another situation is a counterpart, not the same thing.",
"ru": "Двойники и контрфактические условия: похожий в другой ситуации — двойник, а не тот же самый предмет.",
"de": "Gegenstücktheorie und Kontrafaktische."
},
"rule": "Do not treat a similar case elsewhere as the same case.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "anscombe",
"name": "G. E. M. Anscombe",
"name_ru": "Элизабет Энском",
"years": "1919–2001",
"wiki": "https://en.wikipedia.org/wiki/G._E._M._Anscombe",
"zone": "side_effects",
"idea": {
"en": "'Intention': an act is intended only under a description; describe your act another way to see its other effects.",
"ru": "«Намерение»: действие намеренно только под определённым описанием; опиши свой поступок иначе, чтобы увидеть другие его последствия.",
"de": "„Absicht“: Handlungen unter einer Beschreibung."
},
"rule": "Describe your answer in another way to see what else it does.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "varela",
"name": "Francisco Varela",
"name_ru": "Франсиско Варела",
"years": "1946–2001",
"wiki": "https://en.wikipedia.org/wiki/Francisco_Varela",
"zone": "side_effects",
"idea": {
"en": "Enaction: a system does not just mirror the world; each response changes the environment it then meets.",
"ru": "Энактивизм: система не просто отражает мир; каждый ответ меняет среду, с которой она потом встречается.",
"de": "Enaktivismus: jede Antwort verändert die Umwelt."
},
"rule": "Remember that what you publish changes what you will observe next.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "salmon_w",
"name": "Wesley C. Salmon",
"name_ru": "Уэсли Сэлмон",
"years": "1925–2001",
"wiki": "https://en.wikipedia.org/wiki/Wesley_C._Salmon",
"zone": "one_model",
"idea": {
"en": "Causal processes versus pseudo-processes: a moving shadow correlates with its object but transmits nothing.",
"ru": "Причинные процессы и псевдопроцессы: движущаяся тень совпадает с предметом, но ничего не передаёт.",
"de": "Kausale Prozesse und Pseudoprozesse."
},
"rule": "Before calling a correlation a cause, ask what is actually transmitted.",
"needs": {
"code": "needs_history",
"note": "bridge 'who leads whom' with Granger and the track record sensor: cause or shadow?",
"not_before": "2026-12-14"
}
},
{
"id": "quine",
"name": "W. V. O. Quine",
"name_ru": "Уиллард Куайн",
"years": "1908–2000",
"wiki": "https://en.wikipedia.org/wiki/Willard_Van_Orman_Quine",
"zone": "look_alike",
"idea": {
"en": "Indeterminacy of translation ('gavagai'): the same behaviour fits different meanings; a hypothesis is tested together with all one knows.",
"ru": "Неопределённость перевода («гавагай»): одно и то же поведение совместимо с разными значениями; гипотеза проверяется вместе со всем знанием.",
"de": "Unbestimmtheit der Übersetzung („Gavagai“)."
},
"rule": "State what exactly a term refers to; equal behaviour does not prove equal meaning.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "harsanyi",
"name": "John Harsanyi",
"name_ru": "Джон Харшаньи",
"years": "1920–2000",
"wiki": "https://en.wikipedia.org/wiki/John_Harsanyi",
"zone": "side_effects",
"idea": {
"en": "Games with incomplete information: reason about the possible types of the other side and update as they act.",
"ru": "Игры с неполной информацией: рассуждать о возможных «типах» другой стороны и обновлять оценку по её действиям.",
"de": "Spiele mit unvollständiger Information."
},
"rule": "When you do not know the other side's aims, keep several possibilities and update.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "barwise",
"name": "Jon Barwise",
"name_ru": "Джон Барвайс",
"years": "1942–2000",
"wiki": "https://en.wikipedia.org/wiki/Jon_Barwise",
"zone": "look_alike",
"idea": {
"en": "Situation semantics: a statement is true of a situation; carrying it to another situation needs a check.",
"ru": "Ситуационная семантика: утверждение истинно в ситуации; перенос в другую ситуацию требует проверки.",
"de": "Situationssemantik."
},
"rule": "Check that a conclusion still holds before applying it to a different situation.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "tukey",
"name": "John Tukey",
"name_ru": "Джон Тьюки",
"years": "1915–2000",
"wiki": "https://en.wikipedia.org/wiki/John_Tukey",
"zone": "measurement_error",
"idea": {
"en": "Exploratory data analysis and robust statistics: look at the raw data and its outliers before modelling.",
"ru": "Разведочный анализ данных и робастная статистика: посмотри на сырые данные и выбросы до построения модели.",
"de": "Explorative Datenanalyse und robuste Statistik."
},
"rule": "Look at the raw numbers and their outliers before summarising them.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already shows how far each radar or word moves an index",
"covered_by": "leamer"
}
},
{
"id": "pike",
"name": "Kenneth Pike",
"name_ru": "Кеннет Пайк",
"years": "1912–2000",
"wiki": "https://en.wikipedia.org/wiki/Kenneth_Lee_Pike",
"zone": "look_alike",
"idea": {
"en": "Emic and etic: outside resemblance of forms is not the same as equal function inside a system.",
"ru": "Эмическое и этическое: внешнее сходство форм — не то же, что одинаковая функция внутри системы.",
"de": "Emisch und etisch."
},
"rule": "Do not equate things that look alike from outside but work differently inside.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "leontief",
"name": "Wassily Leontief",
"name_ru": "Василий Леонтьев",
"years": "1905–1999",
"wiki": "https://ru.wikipedia.org/wiki/%D0%9B%D0%B5%D0%BE%D0%BD%D1%82%D1%8C%D0%B5%D0%B2%2C_%D0%92%D0%B0%D1%81%D0%B8%D0%BB%D0%B8%D0%B9_%D0%92%D0%B0%D1%81%D0%B8%D0%BB%D1%8C%D0%B5%D0%B2%D0%B8%D1%87",
"zone": "side_effects",
"idea": {
"en": "Input–output analysis: a change in one sector spreads through all the others it buys from and sells to.",
"ru": "Межотраслевой баланс («затраты — выпуск»): изменение в одной отрасли расходится по всем, у кого она покупает и кому продаёт.",
"de": "Input-Output-Analyse: eine Änderung in einem Sektor breitet sich über alle anderen aus."
},
"rule": "Follow a shock past its first stop: ask which other areas it feeds into.",
"needs": {
"code": "covered",
"note": "sensor leontief: pairwise Granger test of the eight radars (hourly changes, 30 days): which radar is followed by which within two hours; bridge spill_over",
"covered_by": "leontief"
}
},
{
"id": "haavelmo",
"name": "Trygve Haavelmo",
"name_ru": "Трюгве Ховельмо",
"years": "1911–1999",
"wiki": "https://ru.wikipedia.org/wiki/%D0%A5%D0%BE%D0%B2%D0%B5%D0%BB%D1%8C%D0%BC%D0%BE%2C_%D0%A2%D1%80%D1%8E%D0%B3%D0%B2%D0%B5",
"zone": "one_model",
"idea": {
"en": "The probability approach to econometrics: economic laws hold only with probability, and a correlation in data does not by itself identify the structure behind it.",
"ru": "Вероятностный подход в эконометрике: экономические законы верны лишь с вероятностью, а корреляция в данных сама по себе не выявляет стоящую за ней структуру.",
"de": "Wahrscheinlichkeitsansatz der Ökonometrie."
},
"rule": "Do not read a structure off a correlation; say which assumptions identify it.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "griliches",
"name": "Zvi Griliches",
"name_ru": "Цви Грилихес",
"years": "1930–1999",
"wiki": "https://ru.wikipedia.org/wiki/%D0%93%D1%80%D0%B8%D0%BB%D0%B8%D1%85%D0%B5%D1%81%2C_%D0%A6%D0%B2%D0%B8",
"zone": "measurement_error",
"idea": {
"en": "Errors in data: noisy measurements make real relationships look weaker than they are, and 'the data are the problem' more often than the model.",
"ru": "Ошибки в данных: шумные измерения делают настоящие связи слабее, чем они есть, и чаще проблема в данных, а не в модели.",
"de": "Messfehler: verrauschte Daten schwächen echte Zusammenhänge ab."
},
"rule": "If a link looks weak, ask first how noisy the measurements are.",
"needs": {
"code": "covered",
"note": "the track record sensor already reports intervals; noisy radar readings make real links look weaker",
"covered_by": "trackrecord"
}
},
{
"id": "lancaster",
"name": "Kelvin Lancaster",
"name_ru": "Келвин Ланкастер",
"years": "1924–1999",
"wiki": "https://ru.wikipedia.org/wiki/%D0%9B%D0%B0%D0%BD%D0%BA%D0%B0%D1%81%D1%82%D0%B5%D1%80%2C_%D0%9A%D0%B5%D0%BB%D0%B2%D0%B8%D0%BD",
"zone": "side_effects",
"idea": {
"en": "The theory of the second best (with Lipsey): removing one distortion while others remain can make things worse.",
"ru": "Теория второго лучшего (с Липси): если убрать одно искажение, а другие остаются, может стать хуже.",
"de": "Theorie des Zweitbesten (mit Lipsey)."
},
"rule": "Do not assume that fixing one flaw improves the whole while other flaws remain.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "knorozov",
"name": "Yuri Knorozov",
"name_ru": "Юрий Кнорозов",
"years": "1922–1999",
"wiki": "https://ru.wikipedia.org/wiki/%D0%9A%D0%BD%D0%BE%D1%80%D0%BE%D0%B7%D0%BE%D0%B2%2C_%D0%AE%D1%80%D0%B8%D0%B9_%D0%92%D0%B0%D0%BB%D0%B5%D0%BD%D1%82%D0%B8%D0%BD%D0%BE%D0%B2%D0%B8%D1%87",
"zone": "look_alike",
"idea": {
"en": "Deciphering the Maya script: count the signs and their positions before deciding what kind of writing it is — similar-looking signs may work differently.",
"ru": "Дешифровка письменности майя: сначала посчитать знаки и их позиции, а потом решать, что это за письмо, — похожие знаки могут работать по-разному.",
"de": "Entzifferung der Maya-Schrift: erst Zeichen zählen, dann deuten."
},
"rule": "Count and compare before you interpret: similar signs may play different roles.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "osgood",
"name": "Charles E. Osgood",
"name_ru": "Чарльз Осгуд",
"years": "1916–1991",
"wiki": "https://en.wikipedia.org/wiki/Charles_E._Osgood",
"zone": "measurement_error",
"idea": {
"en": "The semantic differential: the feeling a word carries can be measured on three scales — good–bad, strong–weak, active–passive.",
"ru": "Семантический дифференциал: эмоциональную окраску слова можно измерить по трём шкалам — хорошо–плохо, сильно–слабо, активно–пассивно.",
"de": "Semantisches Differential: Bewertung, Stärke, Aktivität."
},
"rule": "Separate what a headline says from the emotional charge of its words.",
"needs": {
"code": "covered",
"note": "applied: the news passport marks emotionally loaded headlines with Orb Studio's own short word list, each word rated for evaluation, potency and activity (field tone; a 'say' line asks for neutral words)"
}
},
{
"id": "hayek",
"name": "Friedrich Hayek",
"name_ru": "Фридрих Хайек",
"years": "1899–1992",
"wiki": "https://en.wikipedia.org/wiki/Friedrich_Hayek",
"zone": "own_limits",
"idea": {
"en": "'The Use of Knowledge in Society' and 'The Pretence of Knowledge': knowledge is spread across many people and places; no single planner has it all.",
"ru": "«Использование знания в обществе» и «Претензия знания»: знание рассеяно по множеству людей и мест, ни у одного планировщика его нет целиком.",
"de": "„Die Verwertung des Wissens in der Gesellschaft“ und „Die Anmaßung von Wissen“."
},
"rule": "Do not speak as if you had all the local knowledge; say what you cannot see from where you are.",
"needs": {
"code": "covered",
"note": "applied: Grok, David and the round-table guests say 'not known yet' where the facts stop"
}
},
{
"id": "greimas",
"name": "Algirdas Julien Greimas",
"name_ru": "Альгирдас Греймас",
"years": "1917–1992",
"wiki": "https://en.wikipedia.org/wiki/Algirdas_Julien_Greimas",
"zone": "look_alike",
"idea": {
"en": "The semiotic square: 'not true' is not the same as 'false' — contraries and contradictories are different.",
"ru": "Семиотический квадрат: «не истинно» — не то же, что «ложно»; противоположность и противоречие — разные вещи.",
"de": "Semiotisches Quadrat: „nicht wahr“ ist nicht „falsch“."
},
"rule": "Do not turn 'not confirmed' into 'denied'.",
"needs": {
"code": "covered",
"note": "check_headline already keeps 'neither' apart from 'denied' (sources_agree, four values)",
"covered_by": "frankfurt"
}
},
{
"id": "moles",
"name": "Abraham Moles",
"name_ru": "Абрахам Моль",
"years": "1920–1992",
"wiki": "https://en.wikipedia.org/wiki/Abraham_Moles",
"zone": "stale_data",
"idea": {
"en": "Information theory of perception: a message informs only by what is new in it; redundancy is what we already expect.",
"ru": "Теория информации и восприятие: сообщение информирует только новым в нём; избыточность — то, чего мы и так ожидаем.",
"de": "Informationstheorie der Wahrnehmung: nur das Neue informiert."
},
"rule": "Tell what is new; skip what the listener already knows.",
"needs": {
"code": "covered",
"note": "the Ziv sensor already measures how much in the headlines is new",
"covered_by": "ziv"
}
},
{
"id": "harris_z",
"name": "Zellig Harris",
"name_ru": "Зеллиг Харрис",
"years": "1909–1992",
"wiki": "https://en.wikipedia.org/wiki/Zellig_Harris",
"zone": "look_alike",
"idea": {
"en": "Distributional analysis: words used in similar contexts tend to have similar meanings — the root of today's word embeddings, and of their errors.",
"ru": "Дистрибутивный анализ: слова в похожих контекстах обычно похожи по смыслу — корень нынешних векторных представлений и их ошибок.",
"de": "Distributionelle Analyse: ähnliche Kontexte, ähnliche Bedeutung."
},
"rule": "Similar context suggests similar meaning but does not prove it; check before merging two terms.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "skinner_bf",
"name": "B. F. Skinner",
"name_ru": "Беррес Фредерик Скиннер",
"years": "1904–1990",
"wiki": "https://en.wikipedia.org/wiki/B._F._Skinner",
"zone": "own_limits",
"idea": {
"en": "'Superstition in the pigeon': rewards that come by chance make a learner repeat whatever it happened to be doing — a rule built from coincidences.",
"ru": "«Суеверие у голубя»: случайные награды заставляют повторять то, что делал в тот момент, — правило, выстроенное из совпадений.",
"de": "„Aberglaube bei der Taube“: zufällige Belohnungen erzeugen Scheinregeln."
},
"rule": "Do not build a rule from a few lucky coincidences; count how often it really held.",
"needs": {
"code": "covered",
"note": "the track record sensor already refuses a conclusion with fewer than 8 days and shows the radar's ordinary noise",
"covered_by": "trackrecord"
}
},
{
"id": "konus",
"name": "Alexander Konüs",
"name_ru": "Александр Конюс",
"years": "1895–1990",
"wiki": "https://bigenc.ru/c/konius-aleksandr-aleksandrovich-db98fc",
"zone": "measurement_error",
"idea": {
"en": "The Konüs true cost-of-living index: a price index measures the cost of keeping the same standard of living, which a fixed basket only approximates.",
"ru": "Истинный индекс стоимости жизни Конюса: индекс цен измеряет, сколько стоит сохранить прежний уровень жизни, а фиксированная корзина лишь приближает это.",
"de": "Konüs-Index der Lebenshaltungskosten."
},
"rule": "Say what a price index actually measures before saying what it means for a household.",
"needs": {
"code": "covered",
"note": "the Baird sensor already traces what every published number measures, with its source and unit",
"covered_by": "baird"
}
},
{
"id": "elias",
"name": "Norbert Elias",
"name_ru": "Норберт Элиас",
"years": "1897–1990",
"wiki": "https://en.wikipedia.org/wiki/Norbert_Elias",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Involvement and Detachment': strong emotional involvement in events distorts knowledge of them.",
"ru": "«Вовлечённость и отстранённость»: сильная эмоциональная вовлечённость в события искажает знание о них.",
"de": "„Engagement und Distanzierung“."
},
"rule": "Keep the tone of an alarming story from shaping what you claim about it.",
"needs": {
"code": "covered",
"note": "applied with Osgood: the news passport flags loaded headlines (field tone) so hosts report the facts without the heat"
}
},
{
"id": "lachmann",
"name": "Ludwig Lachmann",
"name_ru": "Людвиг Лахманн",
"years": "1906–1990",
"wiki": "https://en.wikipedia.org/wiki/Ludwig_Lachmann",
"zone": "one_model",
"idea": {
"en": "Radical uncertainty and the 'kaleidic' economy: expectations differ between people and can rearrange the picture suddenly.",
"ru": "Радикальная неопределённость и «калейдоскопическая» экономика: ожидания у людей разные и могут внезапно перестроить всю картину.",
"de": "Radikale Unsicherheit und „kaleidische“ Wirtschaft."
},
"rule": "Do not assume everyone reads the same data the same way; expectations can flip the picture.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "maslov",
"name": "Yuri Maslov",
"name_ru": "Юрий Маслов",
"years": "1914–1990",
"wiki": "https://www.krugosvet.ru/enc/gumanitarnye_nauki/lingvistika/MASLOV_YURI_SERGEEVICH.html",
"zone": "rumour_vs_fact",
"idea": {
"en": "Theory of verbal aspect: a completed action and an ongoing or planned one are different, and languages mark the difference.",
"ru": "Теория вида глагола: завершённое действие и длящееся или запланированное — разные вещи, и язык это различает.",
"de": "Aspekttheorie: abgeschlossene und andauernde Handlung."
},
"rule": "Check whether a verb says it is done, is happening or is only intended.",
"needs": {
"code": "covered",
"note": "the Searle sensor and the news passport already tell an event from a promise, plan or threat",
"covered_by": "searle"
}
},
{
"id": "hopper",
"name": "Grace Hopper",
"name_ru": "Грейс Хоппер",
"years": "1906–1992",
"wiki": "https://en.wikipedia.org/wiki/Grace_Hopper",
"zone": "answer_cost",
"idea": {
"en": "Making invisible costs visible: she handed out 30-cm wires to show what a nanosecond is — the distance light travels — so people would feel the cost of delay.",
"ru": "Сделать невидимую цену видимой: она раздавала 30-сантиметровые проводки, чтобы показать наносекунду — путь света, — и люди почувствовали цену задержки.",
"de": "Unsichtbare Kosten sichtbar machen: das Nanosekunden-Kabel."
},
"rule": "Show the cost of an answer in concrete units (time, tokens, money), not as an abstraction.",
"needs": {
"code": "covered",
"note": "the Bertsekas sensor already shows the cost of every tool answer in tokens",
"covered_by": "bertsekas"
}
},
{
"id": "aizerman",
"name": "Mark Aizerman",
"name_ru": "Марк Айзерман",
"years": "1913–1992",
"wiki": "https://ru.wikipedia.org/wiki/%D0%90%D0%B9%D0%B7%D0%B5%D1%80%D0%BC%D0%B0%D0%BD,_%D0%9C%D0%B0%D1%80%D0%BA_%D0%90%D1%80%D0%BE%D0%BD%D0%BE%D0%B2%D0%B8%D1%87",
"zone": "look_alike",
"idea": {
"en": "The method of potential functions (a forerunner of the kernel trick) and the theory of choice: similarity is something you choose to measure, and the choice shapes the result.",
"ru": "Метод потенциальных функций (предшественник «ядерного трюка») и теория выбора: сходство — это то, как ты решил его измерять, и выбор меры определяет результат.",
"de": "Potentialfunktionen und Wahltheorie."
},
"rule": "Say which measure of similarity you used before calling two things alike.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "anders",
"name": "Günther Anders",
"name_ru": "Гюнтер Андерс",
"years": "1902–1992",
"wiki": "https://en.wikipedia.org/wiki/G%C3%BCnther_Anders",
"zone": "side_effects",
"idea": {
"en": "The 'Promethean gap': people can make more than they can imagine the consequences of.",
"ru": "«Прометеев разрыв»: люди способны создать больше, чем способны представить себе последствия.",
"de": "„Das prometheische Gefälle“."
},
"rule": "Before acting at scale, try to picture the consequences concretely, not only the intended effect.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "bertrand",
"name": "Joseph Bertrand",
"name_ru": "Жозеф Бертран",
"years": "1822–1900",
"wiki": "https://en.wikipedia.org/wiki/Joseph_Bertrand",
"zone": "one_model",
"idea": {
"en": "Bertrand's paradox (1889): 'choose a chord at random' gives three different probabilities depending on how the randomness is set up.",
"ru": "Парадокс Бертрана (1889): «выберем хорду наугад» даёт три разные вероятности в зависимости от того, как задана случайность.",
"de": "Bertrand-Paradoxon: „zufällig“ ergibt je nach Modell verschiedene Wahrscheinlichkeiten."
},
"rule": "Before saying 'at random' or 'by chance', say how the chance was defined; another setup gives another answer.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already recomputes each index under all reasonable model variants",
"covered_by": "leamer"
}
},
{
"id": "sidgwick",
"name": "Henry Sidgwick",
"name_ru": "Генри Сиджвик",
"years": "1838–1900",
"wiki": "https://en.wikipedia.org/wiki/Henry_Sidgwick",
"zone": "side_effects",
"idea": {
"en": "'Principles of Political Economy' (1883): private gain and public gain can diverge — a lighthouse helps ships that never pay for it.",
"ru": "«Принципы политической экономии» (1883): частная и общественная выгода могут расходиться — маяк помогает и тем судам, что за него не платят.",
"de": "Privater und gesellschaftlicher Nutzen können auseinanderfallen (Leuchtturm-Beispiel)."
},
"rule": "Ask who gains and who pays besides the actor in the story.",
"needs": {
"code": "needs_idea",
"note": "name who bears costs or gains besides the actor in a story; no open way yet to measure it from headlines"
}
},
{
"id": "max_mueller",
"name": "Friedrich Max Müller",
"name_ru": "Фридрих Макс Мюллер",
"years": "1823–1900",
"wiki": "https://en.wikipedia.org/wiki/Max_M%C3%BCller",
"zone": "look_alike",
"idea": {
"en": "'Mythology is a disease of language': metaphors taken literally turn into imagined beings and events.",
"ru": "«Мифология — болезнь языка»: метафоры, понятые буквально, превращаются в выдуманные существа и события.",
"de": "„Mythologie ist eine Krankheit der Sprache“: wörtlich genommene Metaphern."
},
"rule": "Do not take a headline metaphor ('price war', 'tsunami of layoffs') as a literal fact.",
"needs": {
"code": "covered",
"note": "applied: the news passport flags news metaphors in English, German and Russian with its own short list (field metaphor)"
}
},
{
"id": "schmidt_j",
"name": "Johannes Schmidt",
"name_ru": "Йоханнес Шмидт",
"years": "1843–1901",
"wiki": "https://en.wikipedia.org/wiki/Johannes_Schmidt_(linguist)",
"zone": "rumour_vs_fact",
"idea": {
"en": "The wave theory (1872): language changes spread like waves between neighbours, not only down a family tree.",
"ru": "Волновая теория (1872): изменения в языке расходятся волнами между соседями, а не только вниз по родословному древу.",
"de": "Wellentheorie (1872): Neuerungen breiten sich wie Wellen zwischen Nachbarn aus."
},
"rule": "A shared wording may come from neighbours copying each other, not from one common source; check both.",
"needs": {
"code": "covered",
"note": "the Schmidt sensor now shows whether outlets join a radar story as a chain of retellings or as a wave",
"covered_by": "schmidt"
}
},
{
"id": "powell",
"name": "John Wesley Powell",
"name_ru": "Джон Уэсли Пауэлл",
"years": "1834–1902",
"wiki": "https://en.wikipedia.org/wiki/John_Wesley_Powell",
"zone": "side_effects",
"idea": {
"en": "'Report on the Lands of the Arid Region' (1878): settlement of the American West must follow the limits of water, not the straight lines of the map.",
"ru": "«Доклад о землях засушливого региона» (1878): заселение американского Запада должно следовать пределам воды, а не прямым линиям на карте.",
"de": "Bericht über die Trockengebiete (1878): Besiedlung nach Wassergrenzen, nicht nach Kartenlinien."
},
"rule": "Before scaling a plan up, find the resource that limits it.",
"needs": {
"code": "needs_idea",
"note": "find the limiting resource behind a plan in the news; no measurable form yet"
}
},
{
"id": "gibbs",
"name": "Josiah Willard Gibbs",
"name_ru": "Джозайя Уиллард Гиббс",
"years": "1839–1903",
"wiki": "https://en.wikipedia.org/wiki/Josiah_Willard_Gibbs",
"zone": "measurement_error",
"idea": {
"en": "The Gibbs phenomenon (1899): when smooth waves approximate a sudden jump, they overshoot it by about 9% however many waves you add.",
"ru": "Явление Гиббса (1899): когда плавные волны приближают резкий скачок, они перелетают его примерно на 9 %, сколько волн ни добавляй.",
"de": "Gibbs-Phänomen (1899): glatte Näherungen überschießen einen Sprung um etwa 9 %."
},
"rule": "Near a sudden jump, a smoothed curve shows peaks that are not in the data; read the raw values.",
"needs": {
"code": "covered",
"note": "the Polyak sensor already tells a one-off jump from a lasting shift in raw index values",
"covered_by": "polyak"
}
},
{
"id": "tarde",
"name": "Gabriel Tarde",
"name_ru": "Габриэль Тард",
"years": "1843–1904",
"wiki": "https://en.wikipedia.org/wiki/Gabriel_Tarde",
"zone": "rumour_vs_fact",
"idea": {
"en": "'The Laws of Imitation' (1890): ideas, fashions and rumours spread by copying, and each copy shifts them a little.",
"ru": "«Законы подражания» (1890): идеи, мода и слухи распространяются через подражание, и каждая копия немного их сдвигает.",
"de": "„Die Gesetze der Nachahmung“ (1890)."
},
"rule": "A story that spreads by copying grows in reach, not in proof; go back to the first version.",
"needs": {
"code": "covered",
"note": "the Kasperson sensor already shows how retellings spread a story from few to many outlets",
"covered_by": "kasperson"
}
},
{
"id": "tannery",
"name": "Paul Tannery",
"name_ru": "Поль Таннери",
"years": "1843–1904",
"wiki": "https://en.wikipedia.org/wiki/Paul_Tannery",
"zone": "rumour_vs_fact",
"idea": {
"en": "Historian of Greek science and editor of the works of Fermat and Descartes from the manuscripts: what we know of ancient ideas passed through copyists and translators.",
"ru": "Историк греческой науки, издатель трудов Ферма и Декарта по рукописям: то, что мы знаем об античных идеях, прошло через переписчиков и переводчиков.",
"de": "Herausgeber von Fermat und Descartes nach den Handschriften."
},
"rule": "When a claim reached you through retellings and translations, look for the original wording.",
"needs": {
"code": "covered",
"note": "applied: the news passport names the first source of a story and asks to credit it, not the count of retellings"
}
},
{
"id": "stephen_l",
"name": "Leslie Stephen",
"name_ru": "Лесли Стивен",
"years": "1832–1904",
"wiki": "https://en.wikipedia.org/wiki/Leslie_Stephen",
"zone": "stale_data",
"idea": {
"en": "First editor of the 'Dictionary of National Biography' (1885–1891): every entry built from sources and corrected in later editions.",
"ru": "Первый редактор «Национального биографического словаря» (1885–1891): каждая статья строилась по источникам и исправлялась в следующих изданиях.",
"de": "Erster Herausgeber des „Dictionary of National Biography“."
},
"rule": "A reference entry is only as good as its sources and its last correction; check both.",
"needs": {
"code": "covered",
"note": "the Baird sensor already traces every number to its source and time",
"covered_by": "baird"
}
},
{
"id": "abbe",
"name": "Ernst Abbe",
"name_ru": "Эрнст Аббе",
"years": "1840–1905",
"wiki": "https://en.wikipedia.org/wiki/Ernst_Abbe",
"zone": "own_limits",
"idea": {
"en": "The Abbe limit (1873): a microscope cannot resolve details smaller than about half the wavelength of light; below that you see artefacts of the instrument.",
"ru": "Предел Аббе (1873): микроскоп не различает детали меньше примерно половины длины волны света; за этим пределом видны артефакты прибора, а не объект.",
"de": "Abbe-Grenze (1873): unterhalb der Auflösung sieht man Artefakte des Instruments."
},
"rule": "A change smaller than your instrument's resolution is not a finding; say it is within the noise.",
"needs": {
"code": "covered",
"note": "the track record sensor already shows the radar's ordinary noise (radar_noise), so changes inside it are not findings",
"covered_by": "trackrecord"
}
},
{
"id": "weldon",
"name": "Walter Frank Raphael Weldon",
"name_ru": "Уолтер Фрэнк Рафаэль Уэлдон",
"years": "1860–1906",
"wiki": "https://en.wikipedia.org/wiki/Walter_Frank_Raphael_Weldon",
"zone": "measurement_error",
"idea": {
"en": "Weldon's dice (1894): 26,306 throws of twelve dice showed fives and sixes slightly too often — the 'obviously fair' dice were not; Pearson used the counts to test his chi-squared method.",
"ru": "Кости Уэлдона (1894): 26 306 бросков двенадцати костей показали, что пятёрки и шестёрки выпадают чуть чаще, — «очевидно честные» кости оказались не такими; Пирсон проверил на этих подсчётах свой метод хи-квадрат.",
"de": "Weldons Würfel (1894): 26 306 Würfe zeigten, dass „faire“ Würfel nicht fair waren."
},
"rule": "Test even an obvious assumption ('this sample is random', 'this source is neutral') with counts.",
"needs": {
"code": "needs_idea",
"note": "test whether the headlines chosen for the air are a fair sample of all radar headlines (by radar, outlet and language)"
}
},
{
"id": "mendeleev",
"name": "Dmitri Mendeleev",
"name_ru": "Дмитрий Менделеев",
"years": "1834–1907",
"wiki": "https://en.wikipedia.org/wiki/Dmitri_Mendeleev",
"zone": "own_limits",
"idea": {
"en": "The periodic table (1869): he left empty cells and predicted the properties of elements not yet found (gallium, scandium, germanium) instead of forcing the known ones to fit.",
"ru": "Периодическая таблица (1869): он оставил пустые клетки и предсказал свойства ещё не открытых элементов (галлий, скандий, германий), вместо того чтобы втиснуть известные.",
"de": "Periodensystem (1869): leere Felder und Vorhersagen statt erzwungener Ordnung."
},
"rule": "Show the gap where data are missing instead of filling it with a guess.",
"needs": {
"code": "covered",
"note": "the Lyberg sensor already reports coverage gaps of the feed instead of hiding them",
"covered_by": "lyberg"
}
},
{
"id": "kelvin",
"name": "William Thomson, Lord Kelvin",
"name_ru": "Уильям Томсон (лорд Кельвин)",
"years": "1824–1907",
"wiki": "https://en.wikipedia.org/wiki/William_Thomson,_1st_Baron_Kelvin",
"zone": "own_limits",
"idea": {
"en": "'When you can measure what you are speaking about, you know something about it' — yet his careful calculation of the Earth's age (tens of millions of years) was far too low, because it left out a heat source unknown at the time.",
"ru": "«Если вы можете измерить то, о чём говорите, вы что-то об этом знаете», — и всё же его тщательный расчёт возраста Земли (десятки миллионов лет) оказался сильно занижен: в нём не было неизвестного тогда источника тепла.",
"de": "Präzise Messung – und doch ein viel zu junges Erdalter, weil eine Wärmequelle fehlte."
},
"rule": "A precise calculation can still be wrong by a missing factor; say what your numbers leave out.",
"needs": {
"code": "covered",
"note": "applied: hosts say where the known facts stop; the Leamer sensor shows how far an index depends on what the model includes"
}
},
{
"id": "james_w",
"name": "William James",
"name_ru": "Уильям Джеймс",
"years": "1842–1910",
"wiki": "https://en.wikipedia.org/wiki/William_James",
"zone": "look_alike",
"idea": {
"en": "The pragmatic test (1907): if two claims make no difference to anything anyone would do or observe, the dispute is about words.",
"ru": "Прагматический тест (1907): если два утверждения не меняют ничего в том, что кто-то сделает или увидит, спор идёт о словах.",
"de": "Pragmatischer Test: ein Unterschied, der keinen Unterschied macht, ist keiner."
},
"rule": "Before arguing which wording is right, ask what would differ in practice.",
"needs": {
"code": "covered",
"note": "applied: check_headline merges headlines that differ only in wording (typo_or_small_rewrite), a difference that makes no difference"
}
},
{
"id": "walras",
"name": "Léon Walras",
"name_ru": "Леон Вальрас",
"years": "1834–1910",
"wiki": "https://en.wikipedia.org/wiki/L%C3%A9on_Walras",
"zone": "side_effects",
"idea": {
"en": "General equilibrium (1874): all markets are linked, so a price change in one moves prices in all the others.",
"ru": "Общее равновесие (1874): все рынки связаны, поэтому изменение цены на одном двигает цены на всех остальных.",
"de": "Allgemeines Gleichgewicht (1874): alle Märkte hängen zusammen."
},
"rule": "Ask what a change in one market does to the markets linked to it.",
"needs": {
"code": "needs_history",
"note": "bridge 'spill-over between radars' (Leontief + Walras + Quesnay): all eight radar levels are stored since 23.11.2026",
"not_before": "2026-12-21"
}
},
{
"id": "sumner",
"name": "William Graham Sumner",
"name_ru": "Уильям Грэм Самнер",
"years": "1840–1910",
"wiki": "https://en.wikipedia.org/wiki/William_Graham_Sumner",
"zone": "own_limits",
"idea": {
"en": "'Folkways' (1906) introduced 'ethnocentrism': judging other groups by the habits of one's own as if they were the standard.",
"ru": "«Народные обычаи» (1906) ввели понятие «этноцентризм»: судить другие группы по привычкам своей так, будто это эталон.",
"de": "„Folkways“ (1906): Begriff des Ethnozentrismus."
},
"rule": "Notice when a story judges another country or group by your own country's habits.",
"needs": {
"code": "needs_idea",
"note": "flag headlines that judge another country by local norms; no measurable form yet"
}
},
{
"id": "dilthey",
"name": "Wilhelm Dilthey",
"name_ru": "Вильгельм Дильтей",
"years": "1833–1911",
"wiki": "https://en.wikipedia.org/wiki/Wilhelm_Dilthey",
"zone": "look_alike",
"idea": {
"en": "'Introduction to the Human Sciences' (1883): nature is explained by causes, human action is understood through meaning — two different kinds of knowing.",
"ru": "«Введение в науки о духе» (1883): природу объясняют через причины, человеческие поступки понимают через смысл — это два разных способа знать.",
"de": "„Einleitung in die Geisteswissenschaften“ (1883): Erklären und Verstehen."
},
"rule": "Keep 'why it happened' (causes) apart from 'what they meant by it' (interpretation); do not present one as the other.",
"needs": {
"code": "needs_idea",
"note": "tell explanation from interpretation in headlines ('because' vs 'signals'); no measurable form yet"
}
},
{
"id": "poincare",
"name": "Henri Poincaré",
"name_ru": "Анри Пуанкаре",
"years": "1854–1912",
"wiki": "https://en.wikipedia.org/wiki/Henri_Poincar%C3%A9",
"zone": "one_model",
"idea": {
"en": "Studying the three-body problem (1890) he found that tiny differences in the starting point can grow into completely different outcomes; 'Science and Hypothesis' (1902) on conventions in theories.",
"ru": "Изучая задачу трёх тел (1890), он обнаружил, что крошечные различия в начальной точке могут вырасти в совсем разные исходы; «Наука и гипотеза» (1902) — об условностях в теориях.",
"de": "Dreikörperproblem (1890): kleine Anfangsunterschiede, ganz andere Ergebnisse."
},
"rule": "Where small changes in the input can swing the result, do not extend the trend far ahead.",
"needs": {
"code": "covered",
"note": "the horizon line on every radar already says for how many hours a reading holds (bridge 'forecast horizon': Lorenz + Poincaré + Mandelbrot + Hurst)"
}
},
{
"id": "saussure",
"name": "Ferdinand de Saussure",
"name_ru": "Фердинанд де Соссюр",
"years": "1857–1913",
"wiki": "https://en.wikipedia.org/wiki/Ferdinand_de_Saussure",
"zone": "look_alike",
"idea": {
"en": "'Course in General Linguistics' (1916): the sign is arbitrary; a word gets its value from its place among other words, and the state of a language now differs from its history.",
"ru": "«Курс общей лингвистики» (1916): знак произволен; слово получает значение от своего места среди других слов, а состояние языка сейчас — не то же, что его история.",
"de": "„Cours de linguistique générale“ (1916): Zeichen, System, Synchronie und Diachronie."
},
"rule": "Do not confuse the word with the thing; check what a term means in this text now, not what it once meant.",
"needs": {
"code": "covered",
"note": "applied: the passport flags metaphors and the echo check compares meanings, not spellings"
}
},
{
"id": "peirce",
"name": "Charles Sanders Peirce",
"name_ru": "Чарльз Сандерс Пирс",
"years": "1839–1914",
"wiki": "https://en.wikipedia.org/wiki/Charles_Sanders_Peirce",
"zone": "own_limits",
"idea": {
"en": "Abduction and fallibilism: the best explanation found so far is a hypothesis to test, never a settled fact.",
"ru": "Абдукция и фаллибилизм: лучшее найденное объяснение — это гипотеза для проверки, а не установленный факт.",
"de": "Abduktion und Fallibilismus."
},
"rule": "Call your best explanation a hypothesis, name at least one alternative and what would tell them apart.",
"needs": {
"code": "covered",
"note": "applied: hosts say where the facts stop and the passport keeps statements, forecasts and questions apart from events"
}
},
{
"id": "duhem",
"name": "Pierre Duhem",
"name_ru": "Пьер Дюэм",
"years": "1861–1916",
"wiki": "https://en.wikipedia.org/wiki/Pierre_Duhem",
"zone": "one_model",
"idea": {
"en": "'The Aim and Structure of Physical Theory' (1906): a hypothesis is never tested alone but together with auxiliary assumptions; a failed test does not say which one was wrong.",
"ru": "«Физическая теория, её цель и строение» (1906): гипотезу никогда не проверяют одну — только вместе со вспомогательными допущениями; неудачная проверка не говорит, какое из них ошибочно.",
"de": "„Ziel und Struktur der physikalischen Theorien“ (1906)."
},
"rule": "When a fact contradicts your model, ask which assumption failed before throwing the whole model away.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already shows which model choice moves an index",
"covered_by": "leamer"
}
},
{
"id": "lyapunov",
"name": "Aleksandr Lyapunov",
"name_ru": "Александр Ляпунов",
"years": "1857–1918",
"wiki": "https://en.wikipedia.org/wiki/Aleksandr_Lyapunov",
"zone": "one_model",
"idea": {
"en": "'The General Problem of the Stability of Motion' (1892): a state is stable if small disturbances stay small; he also proved the central limit theorem under general conditions (1901).",
"ru": "«Общая задача об устойчивости движения» (1892): состояние устойчиво, если малые возмущения остаются малыми; он же доказал центральную предельную теорему в общих условиях (1901).",
"de": "Stabilität der Bewegung (1892); zentraler Grenzwertsatz (1901)."
},
"rule": "Before trusting a conclusion, nudge the inputs a little and see whether it holds.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already recomputes each index under small changes of the model",
"covered_by": "leamer"
}
},
{
"id": "shakhmatov",
"name": "Aleksey Shakhmatov",
"name_ru": "Алексей Шахматов",
"years": "1864–1920",
"wiki": "https://en.wikipedia.org/wiki/Aleksey_Shakhmatov",
"zone": "rumour_vs_fact",
"idea": {
"en": "He showed that the Russian Primary Chronicle is a stack of earlier compilations and reconstructed its layers and their dates.",
"ru": "Он показал, что «Повесть временных лет» — это наслоение более ранних летописных сводов, и восстановил эти слои и их даты.",
"de": "Er rekonstruierte die älteren Schichten der Nestorchronik."
},
"rule": "A text that combines older sources should be split into its layers before you date or trust any line.",
"needs": {
"code": "covered",
"note": "applied: the news passport names the first source of a story"
}
},
{
"id": "galton",
"name": "Francis Galton",
"name_ru": "Фрэнсис Гальтон",
"years": "1822–1911",
"wiki": "https://en.wikipedia.org/wiki/Francis_Galton",
"zone": "measurement_error",
"idea": {
"en": "Regression toward the mean (1886): extreme results tend to be followed by more ordinary ones; 'Vox populi' (1907): the median of 787 independent guesses of an ox's weight was within 1%. (His eugenics is rejected; the statistical ideas stand.)",
"ru": "Регрессия к среднему (1886): за крайними результатами обычно следуют более обычные; «Глас народа» (1907): медиана 787 независимых догадок о весе быка ошиблась меньше чем на 1 %. (Его евгеника отвергнута; статистические идеи остаются.)",
"de": "Regression zur Mitte (1886); „Vox populi“ (1907)."
},
"rule": "After an extreme reading, expect a return toward normal before calling it a new trend.",
"needs": {
"code": "covered",
"note": "the Polyak sensor already tells a one-off jump from a lasting shift",
"covered_by": "polyak"
}
},
{
"id": "binet",
"name": "Alfred Binet",
"name_ru": "Альфред Бине",
"years": "1857–1911",
"wiki": "https://en.wikipedia.org/wiki/Alfred_Binet",
"zone": "rumour_vs_fact",
"idea": {
"en": "'La suggestibilité' (1900): leading questions change what witnesses report — the wording of a question shapes the answer.",
"ru": "«Внушаемость» (1900): наводящие вопросы меняют то, что рассказывают свидетели, — формулировка вопроса формирует ответ.",
"de": "„La suggestibilité“ (1900): Suggestivfragen verändern Aussagen."
},
"rule": "Notice when a question already contains its answer; ask it in neutral words.",
"needs": {
"code": "covered",
"note": "applied: hosts correct a false or leading premise in a question instead of answering yes or no"
}
},
{
"id": "lexis",
"name": "Wilhelm Lexis",
"name_ru": "Вильгельм Лексис",
"years": "1837–1914",
"wiki": "https://en.wikipedia.org/wiki/Wilhelm_Lexis",
"zone": "measurement_error",
"idea": {
"en": "The dispersion ratio (1877): compare how much a rate really varies over time with how much it would vary by chance alone.",
"ru": "Коэффициент дисперсии (1877): сравнивать, насколько показатель на самом деле колеблется во времени, с тем, насколько он колебался бы по чистой случайности.",
"de": "Dispersionsquotient (1877)."
},
"rule": "Before explaining a swing, check whether chance alone would produce swings that big.",
"needs": {
"code": "covered",
"note": "the track record sensor already reports the radar's ordinary noise (radar_noise)",
"covered_by": "trackrecord"
}
},
{
"id": "muensterberg",
"name": "Hugo Münsterberg",
"name_ru": "Гуго Мюнстерберг",
"years": "1863–1916",
"wiki": "https://en.wikipedia.org/wiki/Hugo_M%C3%BCnsterberg",
"zone": "rumour_vs_fact",
"idea": {
"en": "'On the Witness Stand' (1908): honest eyewitnesses misremember and fill gaps; confidence does not mean accuracy.",
"ru": "«На месте свидетеля» (1908): честные очевидцы ошибаются в памяти и заполняют пробелы; уверенность не означает точности.",
"de": "„On the Witness Stand“ (1908): Zeugenaussagen sind unzuverlässig."
},
"rule": "One eyewitness account, however confident, is a report to check, not proof.",
"needs": {
"code": "covered",
"note": "check_headline already counts independent voices; the passport says when only one outlet reports",
"covered_by": "frankfurt"
}
},
{
"id": "weber_m",
"name": "Max Weber",
"name_ru": "Макс Вебер",
"years": "1864–1920",
"wiki": "https://en.wikipedia.org/wiki/Max_Weber",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Science as a Vocation' (1917) and value freedom: keep statements of fact apart from judgements of what ought to be.",
"ru": "«Наука как призвание и профессия» (1917) и свобода от оценок: отделять утверждения о фактах от суждений о том, как должно быть.",
"de": "„Wissenschaft als Beruf“ (1917): Werturteilsfreiheit."
},
"rule": "Mark which sentence is a fact and which is a judgement; do not slip a judgement in as a fact.",
"needs": {
"code": "covered",
"note": "applied with Osgood: value words in headlines (scandal, disaster, triumph) are flagged apart from facts (field tone)"
}
},
{
"id": "helmert",
"name": "Friedrich Robert Helmert",
"name_ru": "Фридрих Роберт Гельмерт",
"years": "1843–1917",
"wiki": "https://en.wikipedia.org/wiki/Friedrich_Robert_Helmert",
"zone": "measurement_error",
"idea": {
"en": "Theory of errors in geodesy (1872, 1880): every measurement carries an error that can be estimated; he derived the distribution of the sample variance (the chi-squared family, 1876).",
"ru": "Теория ошибок в геодезии (1872, 1880): у каждого измерения есть погрешность, которую можно оценить; он вывел распределение выборочной дисперсии (семейство хи-квадрат, 1876).",
"de": "Fehlertheorie der Geodäsie; Verteilung der Stichprobenvarianz (1876)."
},
"rule": "Give a number together with how precise it is; a number without its error looks more certain than it is.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already gives bounds instead of one number; the track record sensor gives intervals",
"covered_by": "leamer"
}
},
{
"id": "menger_c",
"name": "Carl Menger",
"name_ru": "Карл Менгер",
"years": "1840–1921",
"wiki": "https://en.wikipedia.org/wiki/Carl_Menger",
"zone": "answer_cost",
"idea": {
"en": "'Principles of Economics' (1871): the value of a good is set by the use of its last unit, not by its total usefulness — marginal utility.",
"ru": "«Основания политической экономии» (1871): ценность блага определяется пользой его последней единицы, а не общей полезностью, — предельная полезность.",
"de": "„Grundsätze der Volkswirtschaftslehre“ (1871): Grenznutzen."
},
"rule": "Before fetching one more source, ask what that one more would change in the answer.",
"needs": {
"code": "covered",
"note": "the Howard sensor already weighs when one more piece of information pays off",
"covered_by": "howard"
}
},
{
"id": "venn",
"name": "John Venn",
"name_ru": "Джон Венн",
"years": "1834–1923",
"wiki": "https://en.wikipedia.org/wiki/John_Venn",
"zone": "one_model",
"idea": {
"en": "'The Logic of Chance' (1866): a probability is a frequency within a chosen group — and the same person belongs to many groups with different frequencies (the reference-class problem).",
"ru": "«Логика случая» (1866): вероятность — это частота внутри выбранной группы, а один и тот же человек входит во многие группы с разными частотами (проблема референтного класса).",
"de": "„The Logic of Chance“ (1866): Wahrscheinlichkeit hängt von der Bezugsklasse ab."
},
"rule": "Every percentage belongs to a group: say which group, and that another group would give another number.",
"needs": {
"code": "needs_idea",
"note": "name the reference group behind every percentage in a headline; no reliable word rule yet"
}
},
{
"id": "edgeworth",
"name": "Francis Ysidro Edgeworth",
"name_ru": "Фрэнсис Исидро Эджуорт",
"years": "1845–1926",
"wiki": "https://en.wikipedia.org/wiki/Francis_Ysidro_Edgeworth",
"zone": "measurement_error",
"idea": {
"en": "His memoranda on index numbers (1887–89, the Marshall–Edgeworth index): a price index changes with the weights and the base you choose.",
"ru": "Его записки об индексах цен (1887–89, индекс Маршалла — Эджуорта): индекс меняется в зависимости от выбранных весов и базы.",
"de": "Indexzahlen (1887–89): Gewichte und Basis bestimmen den Index."
},
"rule": "When quoting an index, say what weights and base it uses; another choice gives another number.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already recomputes each index under other weights",
"covered_by": "leamer"
}
},
{
"id": "veblen",
"name": "Thorstein Veblen",
"name_ru": "Торстейн Веблен",
"years": "1857–1929",
"wiki": "https://en.wikipedia.org/wiki/Thorstein_Veblen",
"zone": "look_alike",
"idea": {
"en": "'The Theory of the Leisure Class' (1899): conspicuous consumption — things are bought to show status, so a high price can signal prestige rather than quality.",
"ru": "«Теория праздного класса» (1899): показное потребление — вещи покупают, чтобы показать статус, поэтому высокая цена может означать престиж, а не качество.",
"de": "„Theorie der feinen Leute“ (1899): demonstrativer Konsum."
},
"rule": "Do not read a high price, a famous name or wide popularity as proof of quality or truth.",
"needs": {
"code": "covered",
"note": "the Kasperson sensor and the passport already say that wide spread is not proof",
"covered_by": "kasperson"
}
},
{
"id": "marshall_a",
"name": "Alfred Marshall",
"name_ru": "Альфред Маршалл",
"years": "1842–1924",
"wiki": "https://en.wikipedia.org/wiki/Alfred_Marshall",
"zone": "one_model",
"idea": {
"en": "'Principles of Economics' (1890): 'other things being equal' (ceteris paribus) — study one cause at a time while holding the rest fixed, knowing the rest never really stay fixed.",
"ru": "«Принципы экономической науки» (1890): «при прочих равных» — изучать одну причину, держа остальное неизменным, помня, что в жизни остальное не стоит на месте.",
"de": "„Principles of Economics“ (1890): ceteris paribus."
},
"rule": "When you explain a change by one cause, say what you held fixed and whether it really stayed fixed.",
"needs": {
"code": "covered",
"note": "the Simpson sensor already checks whether the mix of radars changed under an index move",
"covered_by": "simpson"
}
},
{
"id": "chamberlin",
"name": "Thomas Chrowder Chamberlin",
"name_ru": "Томас Чемберлин",
"years": "1843–1928",
"wiki": "https://en.wikipedia.org/wiki/Thomas_Chrowder_Chamberlin",
"zone": "one_model",
"idea": {
"en": "'The Method of Multiple Working Hypotheses' (1890): keeping one favourite explanation makes you see only supporting facts; keep several alive and test them against each other.",
"ru": "«Метод множественных рабочих гипотез» (1890): любимое единственное объяснение заставляет видеть только подтверждающие факты; держи в голове несколько и проверяй их друг против друга.",
"de": "„The Method of Multiple Working Hypotheses“ (1890)."
},
"rule": "Keep at least two explanations open until the facts rule one out.",
"needs": {
"code": "covered",
"note": "applied: hosts keep statements, forecasts and questions apart from events and say where the facts stop"
}
},
{
"id": "durkheim",
"name": "Émile Durkheim",
"name_ru": "Эмиль Дюркгейм",
"years": "1858–1917",
"wiki": "https://en.wikipedia.org/wiki/%C3%89mile_Durkheim",
"zone": "measurement_error",
"idea": {
"en": "'The Rules of Sociological Method' (1895): treat social facts as things — measure them from outside, with definitions fixed in advance, not from impressions.",
"ru": "«Метод социологии» (1895): рассматривать социальные факты как вещи — измерять их извне, с заранее заданными определениями, а не по впечатлениям.",
"de": "„Die Regeln der soziologischen Methode“ (1895)."
},
"rule": "Fix the definition before counting; a count with a shifting definition measures the definition.",
"needs": {
"code": "covered",
"note": "the Baird sensor already traces what every published number measures",
"covered_by": "baird"
}
},
{
"id": "leskien",
"name": "August Leskien",
"name_ru": "Август Лескин",
"years": "1840–1916",
"wiki": "https://en.wikipedia.org/wiki/August_Leskien",
"zone": "own_limits",
"idea": {
"en": "With the Neogrammarians (1876) he held that sound laws work without exceptions: an apparent exception points to another rule or to borrowing, not to chance.",
"ru": "Вместе с младограмматиками (1876) он утверждал, что звуковые законы действуют без исключений: кажущееся исключение указывает на другое правило или заимствование, а не на случай.",
"de": "Junggrammatiker (1876): Ausnahmslosigkeit der Lautgesetze."
},
"rule": "Treat an exception as a clue to a rule you have not found yet, before writing it off as noise.",
"needs": {
"code": "covered",
"note": "the track record sensor already checks whether radar jumps revert or hold (radar_noise) before calling them noise",
"covered_by": "trackrecord"
}
},
{
"id": "boehm_bawerk",
"name": "Eugen von Böhm-Bawerk",
"name_ru": "Ойген фон Бём-Баверк",
"years": "1851–1914",
"wiki": "https://en.wikipedia.org/wiki/Eugen_von_B%C3%B6hm-Bawerk",
"zone": "answer_cost",
"idea": {
"en": "'Capital and Interest' (1884–89): people value present goods above the same goods in the future, so time itself has a price.",
"ru": "«Капитал и процент» (1884–89): люди ценят блага сейчас выше тех же благ в будущем, поэтому у самого времени есть цена.",
"de": "„Kapital und Kapitalzins“ (1884–89): Gegenwartsgüter werden höher bewertet."
},
"rule": "Compare a cost now with a benefit later only after saying how much the waiting itself costs.",
"needs": {
"code": "covered",
"note": "the Mikrin sensor already measures what each step of waiting costs on the way to the air",
"covered_by": "mikrin"
}
},
{
"id": "klein_f",
"name": "Felix Klein",
"name_ru": "Феликс Клейн",
"years": "1849–1925",
"wiki": "https://en.wikipedia.org/wiki/Felix_Klein",
"zone": "look_alike",
"idea": {
"en": "The Erlangen programme (1872): a geometry is defined by what stays unchanged under its allowed transformations — the invariants.",
"ru": "Эрлангенская программа (1872): геометрию определяет то, что остаётся неизменным при её допустимых преобразованиях, — инварианты.",
"de": "Erlanger Programm (1872): Invarianten unter Transformationen."
},
"rule": "When the same story comes in different words, languages or framings, keep what stays the same in all of them as the fact.",
"needs": {
"code": "covered",
"note": "applied: check_headline compares the same story across outlets and languages and keeps what they share (independent_voices)"
}
},
{
"id": "wallas",
"name": "Graham Wallas",
"name_ru": "Грэм Уоллас",
"years": "1858–1932",
"wiki": "https://en.wikipedia.org/wiki/Graham_Wallas",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Human Nature in Politics' (1908): political opinion is moved mostly by habit, images and emotion, not by reasoned argument.",
"ru": "«Человеческая природа в политике» (1908): политическое мнение движут в основном привычка, образы и эмоции, а не доводы.",
"de": "„Human Nature in Politics“ (1908): Gewohnheit und Bilder statt Argumente."
},
"rule": "Notice when a headline works by an image or an emotion instead of a claim you can check.",
"needs": {
"code": "covered",
"note": "applied with Osgood: the news passport flags emotional images in headlines (field tone) apart from checkable claims"
}
},
{
"id": "follett",
"name": "Mary Parker Follett",
"name_ru": "Мэри Паркер Фоллетт",
"years": "1868–1933",
"wiki": "https://en.wikipedia.org/wiki/Mary_Parker_Follett",
"zone": "answer_cost",
"idea": {
"en": "'Constructive Conflict' (1925): a conflict can end in domination, compromise or integration — a solution that meets what both sides really need.",
"ru": "«Конструктивный конфликт» (1925): конфликт может закончиться подчинением, компромиссом или интеграцией — решением, которое даёт обеим сторонам то, что им действительно нужно.",
"de": "„Constructive Conflict“ (1925): Integration statt Kompromiss."
},
"rule": "Do not frame a dispute as only two options; ask what each side actually needs.",
"needs": {
"code": "covered",
"note": "applied: hosts present the main viewpoints on contested issues and name who else gains or pays"
}
},
{
"id": "schlick",
"name": "Moritz Schlick",
"name_ru": "Мориц Шлик",
"years": "1882–1936",
"wiki": "https://en.wikipedia.org/wiki/Moritz_Schlick",
"zone": "rumour_vs_fact",
"idea": {
"en": "The Vienna Circle's verification principle: the meaning of a statement lies in the way it could be checked against experience.",
"ru": "Принцип верификации Венского кружка: смысл утверждения — в том, как его можно проверить опытом.",
"de": "Verifikationsprinzip des Wiener Kreises."
},
"rule": "Ask what observation would show the claim true or false; if none could, say it cannot be checked.",
"needs": {
"code": "covered",
"note": "the Frankfurt sensor already tells checkable headlines from vague ones",
"covered_by": "frankfurt"
}
},
{
"id": "sapir",
"name": "Edward Sapir",
"name_ru": "Эдвард Сепир",
"years": "1884–1939",
"wiki": "https://en.wikipedia.org/wiki/Edward_Sapir",
"zone": "look_alike",
"idea": {
"en": "Language as a guide to social reality (1929): the categories a language forces on its speakers shape what they notice and report.",
"ru": "Язык как путеводитель по социальной реальности (1929): категории, которые язык навязывает говорящим, определяют, что они замечают и сообщают.",
"de": "Sprache als Leitfaden der sozialen Wirklichkeit (1929)."
},
"rule": "When the same news comes in several languages, check what each wording adds or leaves out.",
"needs": {
"code": "covered",
"note": "applied: the echo check compares the same story across ru/de/en and the passport flags metaphors"
}
},
{
"id": "pearson_k",
"name": "Karl Pearson",
"name_ru": "Карл Пирсон",
"years": "1857–1936",
"wiki": "https://en.wikipedia.org/wiki/Karl_Pearson",
"zone": "one_model",
"idea": {
"en": "'The Grammar of Science' (1892) and the chi-squared test (1900): correlation measures how two things move together, not what causes what; a fit must be tested against chance. (His eugenics is rejected; the statistical tools stand.)",
"ru": "«Грамматика науки» (1892) и критерий хи-квадрат (1900): корреляция показывает, как две вещи меняются вместе, а не что чем вызвано; согласие с моделью надо проверять против случайности. (Его евгеника отвергнута; статистические инструменты остаются.)",
"de": "„The Grammar of Science“ (1892); Chi-Quadrat-Test (1900)."
},
"rule": "A correlation is not a cause; test whether the pattern could be chance before explaining it.",
"needs": {
"code": "covered",
"note": "sensor granger starts with the plain correlation of radar and price per lag (the first step of the bridge)",
"covered_by": "granger"
}
},
{
"id": "bortkiewicz",
"name": "Ladislaus Bortkiewicz",
"name_ru": "Владислав Борткевич",
"years": "1868–1931",
"wiki": "https://en.wikipedia.org/wiki/Ladislaus_Bortkiewicz",
"zone": "measurement_error",
"idea": {
"en": "'The Law of Small Numbers' (1898): deaths from horse kicks in the Prussian cavalry followed the Poisson law — rare events cluster by chance alone.",
"ru": "«Закон малых чисел» (1898): число погибших от ударов копытом в прусской кавалерии подчинялось закону Пуассона — редкие события и по чистой случайности идут кучками.",
"de": "„Das Gesetz der kleinen Zahlen“ (1898)."
},
"rule": "With rare events, a bad week can be pure chance; compare with what chance alone would give.",
"needs": {
"code": "covered",
"note": "the track record sensor already refuses conclusions from few days and shows ordinary noise",
"covered_by": "trackrecord"
}
},
{
"id": "gosset",
"name": "William Sealy Gosset",
"name_ru": "Уильям Сили Госсет",
"years": "1876–1937",
"wiki": "https://en.wikipedia.org/wiki/William_Sealy_Gosset",
"zone": "measurement_error",
"idea": {
"en": "As 'Student' (1908), working at the Guinness brewery, he showed that small samples need wider error bands than large ones — the t-distribution.",
"ru": "Под псевдонимом «Стьюдент» (1908), работая на пивоварне Guinness, он показал, что маленьким выборкам нужны более широкие границы погрешности, чем большим, — t-распределение.",
"de": "„Student“ (1908): t-Verteilung für kleine Stichproben."
},
"rule": "The fewer the observations, the wider the uncertainty you must state.",
"needs": {
"code": "covered",
"note": "the track record sensor already gives Wilson intervals that widen with fewer days",
"covered_by": "trackrecord"
}
},
{
"id": "ramsey_f",
"name": "Frank Ramsey",
"name_ru": "Фрэнк Рамсей",
"years": "1903–1930",
"wiki": "https://en.wikipedia.org/wiki/Frank_Ramsey_(mathematician)",
"zone": "own_limits",
"idea": {
"en": "'Truth and Probability' (1926): a degree of belief can be measured by the bets you would accept, and beliefs should hang together consistently.",
"ru": "«Истина и вероятность» (1926): степень уверенности можно измерить ставками, которые ты готов принять, а убеждения должны быть согласованы между собой.",
"de": "„Truth and Probability“ (1926)."
},
"rule": "State your confidence as a number you would bet on, and keep it consistent across related claims.",
"needs": {
"code": "covered",
"note": "applied: the forecast game scores agents by the Brier rule, so honest degrees of belief pay off"
}
},
{
"id": "whitehead",
"name": "Alfred North Whitehead",
"name_ru": "Альфред Норт Уайтхед",
"years": "1861–1947",
"wiki": "https://en.wikipedia.org/wiki/Alfred_North_Whitehead",
"zone": "one_model",
"idea": {
"en": "The 'fallacy of misplaced concreteness' ('Science and the Modern World', 1925): mistaking an abstraction — a model, a number, a category — for the concrete reality it was cut from.",
"ru": "«Ошибка неуместной конкретности» («Наука и современный мир», 1925): принимать абстракцию — модель, число, категорию — за конкретную реальность, из которой её вырезали.",
"de": "„Fallacy of misplaced concreteness“ (1925)."
},
"rule": "Do not talk about an index or a model as if it were the world itself; say what it leaves out.",
"needs": {
"code": "covered",
"note": "applied: every sensor states its method and what it leaves out; hosts say where the facts stop"
}
},
{
"id": "schumpeter",
"name": "Joseph Schumpeter",
"name_ru": "Йозеф Шумпетер",
"years": "1883–1950",
"wiki": "https://en.wikipedia.org/wiki/Joseph_Schumpeter",
"zone": "one_model",
"idea": {
"en": "The 'Ricardian vice' ('History of Economic Analysis', 1954): drawing firm practical conclusions from a model whose convenient assumptions guarantee the answer.",
"ru": "«Рикардианский порок» («История экономического анализа», 1954): делать твёрдые практические выводы из модели, удобные допущения которой заранее гарантируют ответ.",
"de": "„Ricardian vice“ (1954)."
},
"rule": "Before acting on a model's conclusion, check whether its assumptions already built that conclusion in.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already shows how far an index depends on the model choices",
"covered_by": "leamer"
}
},
{
"id": "fisher_i",
"name": "Irving Fisher",
"name_ru": "Ирвинг Фишер",
"years": "1867–1947",
"wiki": "https://en.wikipedia.org/wiki/Irving_Fisher",
"zone": "own_limits",
"idea": {
"en": "'The Making of Index Numbers' (1922) — and in October 1929, days before the crash, he said stock prices had reached 'a permanently high plateau'.",
"ru": "«Построение индексов» (1922) — и в октябре 1929 года, за несколько дней до краха, он заявил, что курсы акций вышли на «постоянно высокое плато».",
"de": "Indexzahlen (1922) – und das „dauerhaft hohe Plateau“ kurz vor dem Crash 1929."
},
"rule": "Even a great expert's confident forecast can fail within days; report forecasts with their uncertainty, not as facts.",
"needs": {
"code": "covered",
"note": "applied: Orb Studio gives no forecasts; the forecast game scores confident misses by the Brier rule"
}
},
{
"id": "keynes",
"name": "John Maynard Keynes",
"name_ru": "Джон Мейнард Кейнс",
"years": "1883–1946",
"wiki": "https://en.wikipedia.org/wiki/John_Maynard_Keynes",
"zone": "side_effects",
"idea": {
"en": "'A Treatise on Probability' (1921) on the weight of evidence, and the 'beauty contest' (1936): investors guess what others will think, not what a thing is worth.",
"ru": "«Трактат о вероятности» (1921) о весе свидетельств и «конкурс красоты» (1936): инвесторы угадывают, что подумают другие, а не сколько вещь стоит.",
"de": "Wahrscheinlichkeit (1921) und der „Schönheitswettbewerb“ (1936)."
},
"rule": "A price can reflect what people expect others to think; do not read it as the value of the thing.",
"needs": {
"code": "covered",
"note": "the Granger sensor already tests whether a radar leads the BTC price or follows it; no lead found by 28.12.2026",
"covered_by": "granger"
}
},
{
"id": "spearman",
"name": "Charles Spearman",
"name_ru": "Чарльз Спирмен",
"years": "1863–1945",
"wiki": "https://en.wikipedia.org/wiki/Charles_Spearman",
"zone": "measurement_error",
"idea": {
"en": "'The proof and measurement of association' (1904): measurement error weakens the correlation you see, and he gave a correction for it; also rank correlation.",
"ru": "«Доказательство и измерение связи» (1904): ошибка измерения ослабляет видимую корреляцию, и он дал поправку на это; а также ранговая корреляция.",
"de": "Minderungskorrektur (1904): Messfehler schwächen Korrelationen."
},
"rule": "A weak link between noisy measures may be a stronger link hidden by noise; say how noisy the measures are.",
"needs": {
"code": "covered",
"note": "the track record sensor already reports radar noise next to any link with prices",
"covered_by": "trackrecord"
}
},
{
"id": "neurath",
"name": "Otto Neurath",
"name_ru": "Отто Нейрат",
"years": "1882–1945",
"wiki": "https://en.wikipedia.org/wiki/Otto_Neurath",
"zone": "own_limits",
"idea": {
"en": "'Neurath's boat' (1932): we are like sailors rebuilding their ship at sea — we can replace one plank at a time, never all at once.",
"ru": "«Корабль Нейрата» (1932): мы как моряки, перестраивающие корабль в открытом море, — можно менять по одной доске, но не всё сразу.",
"de": "„Neuraths Schiff“ (1932)."
},
"rule": "Correct one belief at a time against the others you keep fixed; say which ones you kept.",
"needs": {
"code": "covered",
"note": "applied: the method resolves rule conflicts one at a time, the more cautious rule wins"
}
},
{
"id": "eddington",
"name": "Arthur Eddington",
"name_ru": "Артур Эддингтон",
"years": "1882–1944",
"wiki": "https://en.wikipedia.org/wiki/Arthur_Eddington",
"zone": "measurement_error",
"idea": {
"en": "The fish-net parable ('The Philosophy of Physical Science', 1939): a net with two-inch mesh 'proves' there are no fish smaller than two inches — the instrument chooses what you can find.",
"ru": "Притча о сети («Философия физической науки», 1939): сеть с ячейкой в два дюйма «доказывает», что рыб меньше двух дюймов нет, — прибор решает, что ты можешь найти.",
"de": "Fischnetz-Gleichnis (1939): das Netz bestimmt, was man fängt."
},
"rule": "Before saying something does not exist, ask whether your sources could have caught it.",
"needs": {
"code": "covered",
"note": "the Lyberg sensor already reports which regions and languages the feeds cannot see",
"covered_by": "lyberg"
}
},
{
"id": "whorf",
"name": "Benjamin Lee Whorf",
"name_ru": "Бенджамин Ли Уорф",
"years": "1897–1941",
"wiki": "https://en.wikipedia.org/wiki/Benjamin_Lee_Whorf",
"zone": "look_alike",
"idea": {
"en": "As a fire-insurance inspector he saw workers smoke near 'empty' petrol drums: the word 'empty' hid that the drums were full of explosive vapour.",
"ru": "Работая инспектором страховой компании, он видел, как рабочие курят у «пустых» бочек из-под бензина: слово «пустой» скрывало, что бочки полны взрывоопасных паров.",
"de": "Brandschutz-Beobachtung: „leere“ Benzinfässer voller Dämpfe."
},
"rule": "Check whether a word in the headline ('empty', 'safe', 'cleared') hides the real state of things.",
"needs": {
"code": "needs_idea",
"note": "a small list of state words that hide danger (empty, safe, cleared, contained) for the passport; no tested list yet"
}
},
{
"id": "wittgenstein",
"name": "Ludwig Wittgenstein",
"name_ru": "Людвиг Витгенштейн",
"years": "1889–1951",
"wiki": "https://en.wikipedia.org/wiki/Ludwig_Wittgenstein",
"zone": "look_alike",
"idea": {
"en": "'Philosophical Investigations' (1953): the meaning of a word is its use in a practice; things called by one word share only a 'family resemblance', not one common essence.",
"ru": "«Философские исследования» (1953): значение слова — это его употребление в практике; вещи, названные одним словом, связаны лишь «семейным сходством», а не общей сущностью.",
"de": "„Philosophische Untersuchungen“ (1953): Bedeutung ist Gebrauch; Familienähnlichkeit."
},
"rule": "Read a key word ('crisis', 'deal', 'win') by how this source uses it, not by one fixed definition.",
"needs": {
"code": "covered",
"note": "applied: the passport flags metaphors and the echo check compares meanings across wordings"
}
},
{
"id": "borel",
"name": "Émile Borel",
"name_ru": "Эмиль Борель",
"years": "1871–1956",
"wiki": "https://en.wikipedia.org/wiki/%C3%89mile_Borel",
"zone": "own_limits",
"idea": {
"en": "'Le hasard' and 'Les probabilités et la vie' (1943): events of small enough probability should be treated as practically impossible — but one must say how small, and on what scale of trials.",
"ru": "«Случай» и «Вероятности и жизнь» (1943): события достаточно малой вероятности следует считать практически невозможными — но надо сказать, насколько малой и на каком числе испытаний.",
"de": "„Les probabilités et la vie“ (1943): Borels Gesetz des Zufalls."
},
"rule": "Before calling something 'impossible', say how unlikely it is and how many chances it had to happen.",
"needs": {
"code": "covered",
"note": "applied: the passport asks for stronger evidence for extraordinary claims (Hume, Laplace)"
}
},
{
"id": "reichenbach",
"name": "Hans Reichenbach",
"name_ru": "Ханс Райхенбах",
"years": "1891–1953",
"wiki": "https://en.wikipedia.org/wiki/Hans_Reichenbach",
"zone": "one_model",
"idea": {
"en": "The common cause principle ('The Direction of Time', 1956): when two things are correlated and neither causes the other, look for a third that causes both; he also separated the context of discovery from the context of justification.",
"ru": "Принцип общей причины («Направление времени», 1956): если две вещи связаны, но ни одна не вызывает другую, ищи третью, которая вызывает обе; он же отделил контекст открытия от контекста обоснования.",
"de": "Prinzip der gemeinsamen Ursache (1956)."
},
"rule": "If two things move together, check for a third that drives both before linking them.",
"needs": {
"code": "needs_history",
"note": "bridge 'who leads whom' (Granger + Salmon + Reichenbach): a common driver of radar and prices (e.g. the same news) must be ruled out",
"not_before": "2026-12-14"
}
},
{
"id": "von_neumann",
"name": "John von Neumann",
"name_ru": "Джон фон Нейман",
"years": "1903–1957",
"wiki": "https://en.wikipedia.org/wiki/John_von_Neumann",
"zone": "side_effects",
"idea": {
"en": "The minimax theorem (1928) and 'Theory of Games and Economic Behavior' (1944, with Morgenstern): judge a move by the best reply it leaves the other side.",
"ru": "Теорема о минимаксе (1928) и «Теория игр и экономическое поведение» (1944, с Моргенштерном): оценивай ход по лучшему ответу, который он оставляет другой стороне.",
"de": "Minimax-Satz (1928) und Spieltheorie (1944)."
},
"rule": "When others will react, judge an action by their best response, not by its first effect.",
"needs": {
"code": "covered",
"note": "the Granger sensor already tests whether a radar leads the BTC price or follows it; no lead found by 28.12.2026",
"covered_by": "granger"
}
},
{
"id": "bowley",
"name": "Arthur Lyon Bowley",
"name_ru": "Артур Лайон Боули",
"years": "1869–1957",
"wiki": "https://en.wikipedia.org/wiki/Arthur_Lyon_Bowley",
"zone": "measurement_error",
"idea": {
"en": "'Livelihood and Poverty' (1915) pioneered random sampling of households: a sample speaks for a population only if every member had a known chance to be chosen.",
"ru": "«Заработок и бедность» (1915) впервые применила случайную выборку домохозяйств: выборка говорит за всё население, только если у каждого был известный шанс в неё попасть.",
"de": "„Livelihood and Poverty“ (1915): Zufallsstichproben von Haushalten."
},
"rule": "Ask how a survey chose its people before trusting its percentage for everyone.",
"needs": {
"code": "covered",
"note": "the Lyberg sensor already reports who the feeds cannot see",
"covered_by": "lyberg"
}
},
{
"id": "mises_r",
"name": "Richard von Mises",
"name_ru": "Рихард фон Мизес",
"years": "1883–1953",
"wiki": "https://en.wikipedia.org/wiki/Richard_von_Mises",
"zone": "measurement_error",
"idea": {
"en": "The birthday problem (1939): in a room of just 23 people two share a birthday more often than not — coincidences are far more likely than they feel. He also founded the frequency theory of probability.",
"ru": "Задача о днях рождения (1939): уже среди 23 человек двое с одним днём рождения встречаются чаще, чем нет, — совпадения гораздо вероятнее, чем кажется. Он же создал частотную теорию вероятности.",
"de": "Geburtstagsproblem (1939): Zufälle sind wahrscheinlicher als gefühlt."
},
"rule": "Before calling a coincidence suspicious, count how many chances there were for some coincidence to happen.",
"needs": {
"code": "covered",
"note": "the track record sensor already refuses conclusions from a few coincidences",
"covered_by": "trackrecord"
}
},
{
"id": "thorndike",
"name": "Edward Thorndike",
"name_ru": "Эдвард Торндайк",
"years": "1874–1949",
"wiki": "https://en.wikipedia.org/wiki/Edward_Thorndike",
"zone": "look_alike",
"idea": {
"en": "'A constant error in psychological ratings' (1920): the halo effect — one good or bad trait colours how all other traits are judged.",
"ru": "«Постоянная ошибка в психологических оценках» (1920): эффект ореола — одна хорошая или плохая черта окрашивает оценку всех остальных.",
"de": "Halo-Effekt (1920)."
},
"rule": "Judge each claim about a person or company on its own evidence, not on their reputation.",
"needs": {
"code": "needs_idea",
"note": "flag headlines whose claim rests on a name's reputation; no word rule yet"
}
},
{
"id": "buehler",
"name": "Karl Bühler",
"name_ru": "Карл Бюлер",
"years": "1879–1963",
"wiki": "https://en.wikipedia.org/wiki/Karl_B%C3%BChler",
"zone": "rumour_vs_fact",
"idea": {
"en": "The organon model ('Sprachtheorie', 1934): every message at once expresses the sender, appeals to the receiver and represents a state of affairs.",
"ru": "Модель органона («Теория языка», 1934): каждое сообщение одновременно выражает отправителя, обращается к адресату и изображает положение дел.",
"de": "Organon-Modell („Sprachtheorie“, 1934): Ausdruck, Appell, Darstellung."
},
"rule": "Separate what a headline says about the world from what it shows about the sender and what it wants from you.",
"needs": {
"code": "covered",
"note": "the Searle sensor and the passport already separate what a headline reports from what it demands or threatens",
"covered_by": "searle"
}
},
{
"id": "wiener",
"name": "Norbert Wiener",
"name_ru": "Норберт Винер",
"years": "1894–1964",
"wiki": "https://en.wikipedia.org/wiki/Norbert_Wiener",
"zone": "side_effects",
"idea": {
"en": "'Cybernetics' (1948): feedback — a system's output returns as its input; negative feedback steadies it, positive feedback can drive it out of control.",
"ru": "«Кибернетика» (1948): обратная связь — выход системы возвращается на её вход; отрицательная обратная связь её успокаивает, положительная может разогнать до срыва.",
"de": "„Kybernetik“ (1948): Rückkopplung."
},
"rule": "When your output can come back as input (a published signal that moves what it measures), say so and watch for runaway loops.",
"needs": {
"code": "covered",
"note": "the Granger sensor already tests whether a radar leads the BTC price or follows it; no lead found by 28.12.2026",
"covered_by": "granger"
}
},
{
"id": "carnap",
"name": "Rudolf Carnap",
"name_ru": "Рудольф Карнап",
"years": "1891–1970",
"wiki": "https://en.wikipedia.org/wiki/Rudolf_Carnap",
"zone": "one_model",
"idea": {
"en": "The requirement of total evidence (1947, 'Logical Foundations of Probability', 1950): a probability judgement must use all the relevant evidence available, not a convenient part of it.",
"ru": "Требование полноты свидетельств (1947, «Логические основания вероятности», 1950): вероятностное суждение должно опираться на все доступные относящиеся к делу данные, а не на удобную часть.",
"de": "Forderung der totalen Evidenz (1947)."
},
"rule": "Do not answer from the evidence that suits you; say what relevant evidence you did not use.",
"needs": {
"code": "covered",
"note": "applied: hosts say where the facts stop and check_headline reports all outlets found, not a chosen few"
}
},
{
"id": "fisher_r",
"name": "Ronald Fisher",
"name_ru": "Рональд Фишер",
"years": "1890–1962",
"wiki": "https://en.wikipedia.org/wiki/Ronald_Fisher",
"zone": "measurement_error",
"idea": {
"en": "'The Design of Experiments' (1935), the lady tasting tea: decide the test and what counts as success before you look at the results, and randomise to keep chance honest.",
"ru": "«Планирование экспериментов» (1935), леди, пробующая чай: реши, как будешь проверять и что считать успехом, до того как увидишь результаты, и рандомизируй, чтобы случай был честным.",
"de": "„The Design of Experiments“ (1935): Teetest der Lady."
},
"rule": "Fix the test before looking at the outcome; a test chosen after seeing the data proves little.",
"needs": {
"code": "covered",
"note": "the track record sensor fixed its buckets and threshold before collecting results",
"covered_by": "trackrecord"
}
},
{
"id": "allport",
"name": "Gordon Allport",
"name_ru": "Гордон Олпорт",
"years": "1897–1967",
"wiki": "https://en.wikipedia.org/wiki/Gordon_Allport",
"zone": "rumour_vs_fact",
"idea": {
"en": "'The Psychology of Rumor' (1947, with Leo Postman): rumour strength grows with how important a matter is times how ambiguous the facts are; retold stories shrink, sharpen and bend to expectations.",
"ru": "«Психология слуха» (1947, с Лео Постманом): сила слуха растёт с важностью темы, умноженной на неясность фактов; при пересказе история сжимается, заостряется и подгоняется под ожидания.",
"de": "„The Psychology of Rumor“ (1947): Gerücht = Wichtigkeit × Mehrdeutigkeit."
},
"rule": "When a story is important and the facts are unclear, expect rumours: slow down and stick to what is confirmed.",
"needs": {
"code": "covered",
"note": "the Kasperson sensor and the passport already flag stories that spread wider than their first source",
"covered_by": "kasperson"
}
},
{
"id": "cantril",
"name": "Hadley Cantril",
"name_ru": "Хэдли Кэнтрил",
"years": "1906–1969",
"wiki": "https://en.wikipedia.org/wiki/Hadley_Cantril",
"zone": "rumour_vs_fact",
"idea": {
"en": "'The Invasion from Mars' (1940): listeners who checked other stations or sources after the 1938 radio play did not panic; those who did not check believed it.",
"ru": "«Вторжение с Марса» (1940): слушатели, которые после радиопостановки 1938 года проверили другие станции и источники, не поддались панике; кто не проверил — поверил.",
"de": "„The Invasion from Mars“ (1940): wer nachprüfte, geriet nicht in Panik."
},
"rule": "Before reacting to an alarming report, check one independent source.",
"needs": {
"code": "covered",
"note": "check_headline already looks for independent outlets for any headline",
"covered_by": "frankfurt"
}
},
{
"id": "richardson_lf",
"name": "Lewis Fry Richardson",
"name_ru": "Льюис Фрай Ричардсон",
"years": "1881–1953",
"wiki": "https://en.wikipedia.org/wiki/Lewis_Fry_Richardson",
"zone": "measurement_error",
"idea": {
"en": "The coastline paradox (published 1961): the measured length of a coast grows as the ruler gets shorter — some quantities have no single size without a stated scale. He also made the first numerical weather forecast (1922).",
"ru": "Парадокс береговой линии (опубликован в 1961): измеренная длина побережья растёт, когда линейка становится короче, — у некоторых величин нет одного размера без указанного масштаба. Он же сделал первый численный прогноз погоды (1922).",
"de": "Küstenlinien-Paradox (1961): die Länge hängt vom Maßstab ab."
},
"rule": "State the scale of a measurement; a number without its scale (per day, per hour, per region) cannot be compared.",
"needs": {
"code": "covered",
"note": "the Baird sensor already gives the unit and time scale of every number",
"covered_by": "baird"
}
},
{
"id": "lakatos",
"name": "Imre Lakatos",
"name_ru": "Имре Лакатос",
"years": "1922–1974",
"wiki": "https://en.wikipedia.org/wiki/Imre_Lakatos",
"zone": "one_model",
"idea": {
"en": "'The Methodology of Scientific Research Programmes' (1970–78): a programme is progressive if it predicts new facts, degenerating if it only patches itself after each failure.",
"ru": "«Методология научно-исследовательских программ» (1970–78): программа прогрессирует, если предсказывает новые факты, и вырождается, если только латает себя после каждой неудачи.",
"de": "Methodologie wissenschaftlicher Forschungsprogramme (1970–78)."
},
"rule": "If a model needs a new excuse after every miss, say it is patching, not predicting.",
"needs": {
"code": "covered",
"note": "the track record sensor scores the radar by hits, not by explanations after the fact",
"covered_by": "trackrecord"
}
},
{
"id": "piaget",
"name": "Jean Piaget",
"name_ru": "Жан Пиаже",
"years": "1896–1980",
"wiki": "https://en.wikipedia.org/wiki/Jean_Piaget",
"zone": "own_limits",
"idea": {
"en": "Assimilation and accommodation ('The Origins of Intelligence in Children', 1936): new facts are first squeezed into old schemes; only when they do not fit is the scheme changed.",
"ru": "Ассимиляция и аккомодация («Происхождение интеллекта у детей», 1936): новые факты сначала втискивают в старые схемы; схему меняют, лишь когда они не помещаются.",
"de": "Assimilation und Akkommodation (1936)."
},
"rule": "When a new fact does not fit your picture, change the picture instead of bending the fact.",
"needs": {
"code": "covered",
"note": "applied: hosts say when a fact does not fit and keep several explanations open"
}
},
{
"id": "goedel",
"name": "Kurt Gödel",
"name_ru": "Курт Гёдель",
"years": "1906–1978",
"wiki": "https://en.wikipedia.org/wiki/Kurt_G%C3%B6del",
"zone": "own_limits",
"idea": {
"en": "The incompleteness theorems (1931): any consistent formal system rich enough for arithmetic contains true statements it cannot prove, and cannot prove its own consistency.",
"ru": "Теоремы о неполноте (1931): любая непротиворечивая формальная система, достаточно богатая для арифметики, содержит истинные утверждения, которые не может доказать, и не может доказать собственную непротиворечивость.",
"de": "Unvollständigkeitssätze (1931)."
},
"rule": "A system cannot fully check itself; for important claims, use a check from outside your own rules.",
"needs": {
"code": "covered",
"note": "the Rabin sensor re-checks published headlines against outside sources",
"covered_by": "rabin"
}
},
{
"id": "savage",
"name": "Leonard Jimmie Savage",
"name_ru": "Леонард Джимми Сэвидж",
"years": "1917–1971",
"wiki": "https://en.wikipedia.org/wiki/Leonard_Jimmie_Savage",
"zone": "answer_cost",
"idea": {
"en": "'The Foundations of Statistics' (1954): rational choice weighs each outcome by its probability and its value — and works only in a 'small world' where the options and outcomes can be listed.",
"ru": "«Основания статистики» (1954): разумный выбор взвешивает каждый исход по вероятности и ценности — и работает только в «малом мире», где варианты и исходы можно перечислить.",
"de": "„The Foundations of Statistics“ (1954): Entscheidung in der „kleinen Welt“."
},
"rule": "Weigh outcomes by both chance and cost, and say when the situation is too open to list them all.",
"needs": {
"code": "covered",
"note": "the Howard sensor already weighs the value of more information",
"covered_by": "howard"
}
},
{
"id": "frisch",
"name": "Ragnar Frisch",
"name_ru": "Рагнар Фриш",
"years": "1895–1973",
"wiki": "https://en.wikipedia.org/wiki/Ragnar_Frisch",
"zone": "one_model",
"idea": {
"en": "'Statistical Confluence Analysis' (1934): when the explaining variables move together, a regression cannot tell which one does the work — its coefficients become meaningless.",
"ru": "«Статистический анализ слияния» (1934): когда объясняющие величины движутся вместе, регрессия не может сказать, какая из них работает, — её коэффициенты теряют смысл.",
"de": "Konfluenzanalyse (1934): Multikollinearität."
},
"rule": "When several causes rise and fall together, do not credit one of them; say they cannot be separated.",
"needs": {
"code": "covered",
"note": "the Simpson and Halpern sensors already separate what moved an index",
"covered_by": "halpern"
}
},
{
"id": "phillips_w",
"name": "Bill Phillips",
"name_ru": "Билл Филлипс",
"years": "1914–1975",
"wiki": "https://en.wikipedia.org/wiki/William_Phillips_(economist)",
"zone": "one_model",
"idea": {
"en": "The Phillips curve (1958): a stable trade-off between unemployment and wage inflation in a century of data — which broke down in the 1970s once policy tried to exploit it.",
"ru": "Кривая Филлипса (1958): устойчивая связь безработицы и роста зарплат за столетие данных — которая распалась в 1970-х, когда политика попыталась ею пользоваться.",
"de": "Phillips-Kurve (1958) und ihr Zusammenbruch in den 1970ern."
},
"rule": "A relationship found in past data can vanish once people start acting on it; say so before relying on it.",
"needs": {
"code": "covered",
"note": "the Granger sensor already tests whether a radar leads the BTC price or follows it; no lead found by 28.12.2026",
"covered_by": "granger"
}
},
{
"id": "snedecor",
"name": "George W. Snedecor",
"name_ru": "Джордж Снедекор",
"years": "1881–1974",
"wiki": "https://en.wikipedia.org/wiki/George_W._Snedecor",
"zone": "measurement_error",
"idea": {
"en": "'Statistical Methods' (1937) and the F-distribution (named by him after Fisher): a difference between groups means something only if it is large compared with the spread inside the groups.",
"ru": "«Статистические методы» (1937) и F-распределение (названное им в честь Фишера): разница между группами что-то значит, только если она велика по сравнению с разбросом внутри групп.",
"de": "„Statistical Methods“ (1937); F-Verteilung."
},
"rule": "Compare a difference between groups with the usual spread within them before calling it real.",
"needs": {
"code": "covered",
"note": "the track record sensor already compares changes with the radar's ordinary noise",
"covered_by": "trackrecord"
}
},
{
"id": "wedderburn_r",
"name": "Robert Wedderburn",
"name_ru": "Роберт Уэддерберн",
"years": "1947–1975",
"wiki": "https://en.wikipedia.org/wiki/Robert_Wedderburn_(statistician)",
"zone": "own_limits",
"idea": {
"en": "Quasi-likelihood (1974): you can fit and test a model knowing only how the mean and the spread are related, without pretending to know the full distribution.",
"ru": "Квазиправдоподобие (1974): модель можно подогнать и проверить, зная только связь среднего и разброса, не притворяясь, что знаешь всё распределение.",
"de": "Quasi-Likelihood (1974)."
},
"rule": "Assume only what you actually know about the data; do not invent a full model to look precise.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already gives bounds instead of one assumed model",
"covered_by": "leamer"
}
},
{
"id": "lippmann",
"name": "Walter Lippmann",
"name_ru": "Уолтер Липпман",
"years": "1889–1974",
"wiki": "https://en.wikipedia.org/wiki/Walter_Lippmann",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Public Opinion' (1922): people act on 'the pictures in our heads' — stereotypes and a pseudo-environment built from news — not on the world itself.",
"ru": "«Общественное мнение» (1922): люди действуют по «картинкам в головах» — стереотипам и псевдосреде из новостей, — а не по самому миру.",
"de": "„Die öffentliche Meinung“ (1922): Bilder in unseren Köpfen."
},
"rule": "Notice when a story fits a ready-made stereotype; check the facts that do not fit it.",
"needs": {
"code": "covered",
"note": "applied with Osgood: the news passport flags loaded framings in headlines (field tone)"
}
},
{
"id": "mcluhan",
"name": "Marshall McLuhan",
"name_ru": "Маршалл Маклюэн",
"years": "1911–1980",
"wiki": "https://en.wikipedia.org/wiki/Marshall_McLuhan",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Understanding Media' (1964): 'the medium is the message' — the channel shapes what can be said and how it is taken.",
"ru": "«Понимание медиа» (1964): «средство коммуникации есть сообщение» — канал определяет, что можно сказать и как это будет воспринято.",
"de": "„Die magischen Kanäle“ (1964): Das Medium ist die Botschaft."
},
"rule": "Remember what a headline's length and format leave out; a headline is not the full report.",
"needs": {
"code": "covered",
"note": "applied: the passport says when a headline is vague and adds what it leaves out"
}
},
{
"id": "barthes",
"name": "Roland Barthes",
"name_ru": "Ролан Барт",
"years": "1915–1980",
"wiki": "https://en.wikipedia.org/wiki/Roland_Barthes",
"zone": "look_alike",
"idea": {
"en": "'Mythologies' (1957): myth turns history into nature — a chosen way of presenting things comes to look like the way things simply are.",
"ru": "«Мифологии» (1957): миф превращает историю в природу — выбранный способ подачи начинает выглядеть как естественный порядок вещей.",
"de": "„Mythen des Alltags“ (1957)."
},
"rule": "Ask whether something presented as 'natural' or 'inevitable' is in fact someone's framing.",
"needs": {
"code": "needs_idea",
"note": "flag framings that present a choice as 'inevitable' or 'natural'; no tested word list yet"
}
},
{
"id": "ryle",
"name": "Gilbert Ryle",
"name_ru": "Гилберт Райл",
"years": "1900–1976",
"wiki": "https://en.wikipedia.org/wiki/Gilbert_Ryle",
"zone": "look_alike",
"idea": {
"en": "'The Concept of Mind' (1949): the category mistake — a visitor sees the colleges and libraries and asks 'but where is the university?'",
"ru": "«Понятие сознания» (1949): категориальная ошибка — гость осматривает колледжи и библиотеки и спрашивает: «А где же университет?»",
"de": "„Der Begriff des Geistes“ (1949): Kategorienfehler."
},
"rule": "Check that you are not treating a whole (a market, 'the West') as one more thing beside its parts.",
"needs": {
"code": "needs_idea",
"note": "flag headlines that treat a whole ('the market', 'the West') as one actor; no tested rule yet"
}
},
{
"id": "polanyi_m",
"name": "Michael Polanyi",
"name_ru": "Майкл Полани",
"years": "1891–1976",
"wiki": "https://en.wikipedia.org/wiki/Michael_Polanyi",
"zone": "own_limits",
"idea": {
"en": "'The Tacit Dimension' (1966): 'we can know more than we can tell' — much expert knowledge cannot be fully written down as rules.",
"ru": "«Неявное знание» (1966): «мы знаем больше, чем можем сказать» — многое из знания экспертов нельзя полностью записать в правила.",
"de": "„Implizites Wissen“ (1966)."
},
"rule": "Say when a judgement rests on rules you can state and when it rests on a hunch you cannot fully justify.",
"needs": {
"code": "covered",
"note": "applied: hosts say where the facts stop and the confidence they really have"
}
},
{
"id": "bertalanffy",
"name": "Ludwig von Bertalanffy",
"name_ru": "Людвиг фон Берталанфи",
"years": "1901–1972",
"wiki": "https://en.wikipedia.org/wiki/Ludwig_von_Bertalanffy",
"zone": "one_model",
"idea": {
"en": "'General System Theory' (1968): open systems show equifinality — the same final state can be reached from different starting points and by different paths.",
"ru": "«Общая теория систем» (1968): открытым системам свойственна эквифинальность — одно и то же конечное состояние достигается из разных начальных точек и разными путями.",
"de": "„General System Theory“ (1968): Äquifinalität."
},
"rule": "Do not infer one cause from an outcome; the same result can have several different paths.",
"needs": {
"code": "needs_history",
"note": "bridge 'who leads whom' (Granger + Reichenbach + Bertalanffy: several paths to one outcome)",
"not_before": "2026-12-14"
}
},
{
"id": "stevens_ss",
"name": "Stanley Smith Stevens",
"name_ru": "Стэнли Смит Стивенс",
"years": "1906–1973",
"wiki": "https://en.wikipedia.org/wiki/Stanley_Smith_Stevens",
"zone": "measurement_error",
"idea": {
"en": "'On the Theory of Scales of Measurement' (1946): nominal, ordinal, interval and ratio scales — what you may compute depends on the scale (you cannot average ranks as if they were amounts).",
"ru": "«О теории шкал измерения» (1946): номинальная, порядковая, интервальная и шкала отношений — что можно вычислять, зависит от шкалы (ранги нельзя усреднять как количества).",
"de": "„On the Theory of Scales of Measurement“ (1946)."
},
"rule": "Before averaging or comparing ratios, check what kind of scale the numbers are on.",
"needs": {
"code": "covered",
"note": "the Baird sensor already traces the unit and scale of every number",
"covered_by": "baird"
}
},
{
"id": "popper",
"name": "Karl Popper",
"name_ru": "Карл Поппер",
"years": "1902–1994",
"wiki": "https://en.wikipedia.org/wiki/Karl_Popper",
"zone": "one_model",
"idea": {
"en": "'The Logic of Scientific Discovery' (1934/1959): a claim is scientific only if some observation could prove it false; confirmations are cheap, a failed risky prediction tells you most.",
"ru": "«Логика научного открытия» (1934/1959): утверждение научно, только если какое-то наблюдение могло бы его опровергнуть; подтверждения дёшевы, больше всего говорит не сбывшееся рискованное предсказание.",
"de": "„Logik der Forschung“ (1934): Falsifizierbarkeit."
},
"rule": "Ask what would show the claim wrong; a claim that fits every outcome tells nothing.",
"needs": {
"code": "covered",
"note": "the track record sensor scores the radar by predictions that could fail",
"covered_by": "trackrecord"
}
},
{
"id": "kuhn",
"name": "Thomas Kuhn",
"name_ru": "Томас Кун",
"years": "1922–1996",
"wiki": "https://en.wikipedia.org/wiki/Thomas_Kuhn",
"zone": "one_model",
"idea": {
"en": "'The Structure of Scientific Revolutions' (1962): anomalies pile up unnoticed inside a reigning paradigm until it breaks.",
"ru": "«Структура научных революций» (1962): аномалии незаметно копятся внутри господствующей парадигмы, пока она не ломается.",
"de": "„Die Struktur wissenschaftlicher Revolutionen“ (1962)."
},
"rule": "Keep a list of facts the usual explanation does not fit instead of filing them as noise.",
"needs": {
"code": "covered",
"note": "the Polyak sensor flags lasting shifts; radar_noise separates anomalies from noise",
"covered_by": "polyak"
}
},
{
"id": "feyerabend",
"name": "Paul Feyerabend",
"name_ru": "Пол Фейерабенд",
"years": "1924–1994",
"wiki": "https://en.wikipedia.org/wiki/Paul_Feyerabend",
"zone": "one_model",
"idea": {
"en": "'Against Method' (1975): no single method has always produced progress; theories are tested best against rival theories, not only against facts.",
"ru": "«Против метода» (1975): ни один метод не приводил к прогрессу всегда; теории лучше всего проверяются соперничающими теориями, а не только фактами.",
"de": "„Wider den Methodenzwang“ (1975)."
},
"rule": "Test an explanation against a serious rival, not only against the facts that fit it.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already tests each index against rival model variants",
"covered_by": "leamer"
}
},
{
"id": "tinbergen",
"name": "Jan Tinbergen",
"name_ru": "Ян Тинберген",
"years": "1903–1994",
"wiki": "https://en.wikipedia.org/wiki/Jan_Tinbergen",
"zone": "side_effects",
"idea": {
"en": "The Tinbergen rule ('On the Theory of Economic Policy', 1952): to reach several independent targets you need at least as many independent instruments.",
"ru": "Правило Тинбергена («О теории экономической политики», 1952): чтобы достичь нескольких независимых целей, нужно не меньше независимых инструментов.",
"de": "Tinbergen-Regel (1952)."
},
"rule": "Be wary of a single measure promised to fix several problems at once.",
"needs": {
"code": "covered",
"note": "applied: hosts name who else gains or pays besides the main actor"
}
},
{
"id": "tversky",
"name": "Amos Tversky",
"name_ru": "Амос Тверски",
"years": "1937–1996",
"wiki": "https://en.wikipedia.org/wiki/Amos_Tversky",
"zone": "look_alike",
"idea": {
"en": "'Judgment under Uncertainty: Heuristics and Biases' (1974, with Kahneman): representativeness, availability and anchoring make people misjudge probabilities in predictable ways.",
"ru": "«Суждение в условиях неопределённости: эвристики и искажения» (1974, с Канеманом): репрезентативность, доступность и якорение предсказуемо искажают оценку вероятностей.",
"de": "Heuristiken und Verzerrungen (1974, mit Kahneman)."
},
"rule": "Before judging how likely something is, check you are not just recalling vivid or recent cases.",
"needs": {
"code": "covered",
"note": "the Kahneman sensor already measures noise between AI judges",
"covered_by": "kahneman"
}
},
{
"id": "hempel",
"name": "Carl Gustav Hempel",
"name_ru": "Карл Густав Гемпель",
"years": "1905–1997",
"wiki": "https://en.wikipedia.org/wiki/Carl_Gustav_Hempel",
"zone": "one_model",
"idea": {
"en": "The raven paradox (1945): if 'all ravens are black', every non-black non-raven (a white shoe) formally confirms it — not all confirmations are worth the same.",
"ru": "Парадокс ворона (1945): если «все вороны чёрные», то любая нечёрная не-ворона (белый ботинок) формально это подтверждает — не все подтверждения стоят одинаково.",
"de": "Rabenparadoxon (1945)."
},
"rule": "Weigh evidence by how much it could have told against the claim, not by how many items agree.",
"needs": {
"code": "covered",
"note": "check_headline counts independent voices, not reprints",
"covered_by": "frankfurt"
}
},
{
"id": "goodman",
"name": "Nelson Goodman",
"name_ru": "Нельсон Гудмен",
"years": "1906–1998",
"wiki": "https://en.wikipedia.org/wiki/Nelson_Goodman",
"zone": "one_model",
"idea": {
"en": "The new riddle of induction ('Fact, Fiction, and Forecast', 1955): 'grue' fits all past emeralds as well as 'green' — past data alone cannot pick the right pattern.",
"ru": "Новая загадка индукции («Факт, вымысел и прогноз», 1955): «зелубой» подходит ко всем прежним изумрудам так же, как «зелёный», — одни прошлые данные не выбирают верную закономерность.",
"de": "„Tatsache, Fiktion, Voraussage“ (1955): „grot“."
},
"rule": "Many patterns fit the past equally well; say why you extend this one.",
"needs": {
"code": "covered",
"note": "the Leamer sensor shows how far conclusions depend on the chosen model",
"covered_by": "leamer"
}
},
{
"id": "church",
"name": "Alonzo Church",
"name_ru": "Алонзо Чёрч",
"years": "1903–1995",
"wiki": "https://en.wikipedia.org/wiki/Alonzo_Church",
"zone": "own_limits",
"idea": {
"en": "Church's theorem (1936): there is no general mechanical procedure that decides, for every statement of first-order logic, whether it is provable.",
"ru": "Теорема Чёрча (1936): нет общей механической процедуры, которая решала бы для каждого утверждения логики первого порядка, доказуемо ли оно.",
"de": "Satz von Church (1936): Unentscheidbarkeit."
},
"rule": "Some questions have no procedure that always answers them; say so instead of looping.",
"needs": {
"code": "covered",
"note": "applied: hosts say plainly when something cannot be known yet"
}
},
{
"id": "asch",
"name": "Solomon Asch",
"name_ru": "Соломон Аш",
"years": "1907–1996",
"wiki": "https://en.wikipedia.org/wiki/Solomon_Asch",
"zone": "rumour_vs_fact",
"idea": {
"en": "The conformity experiments (1951–56): many people agreed with a group's plainly wrong judgement of line lengths; one dissenter broke the effect.",
"ru": "Опыты о конформизме (1951–56): многие соглашались с явно неверным мнением группы о длине линий; один несогласный разрушал эффект.",
"de": "Konformitätsexperimente (1951–56)."
},
"rule": "A unanimous chorus is not evidence; one independent dissent is worth hearing.",
"needs": {
"code": "covered",
"note": "check_headline already merges echoes and counts independent outlets",
"covered_by": "frankfurt"
}
},
{
"id": "campbell_dt",
"name": "Donald T. Campbell",
"name_ru": "Дональд Кэмпбелл",
"years": "1916–1996",
"wiki": "https://en.wikipedia.org/wiki/Donald_T._Campbell",
"zone": "side_effects",
"idea": {
"en": "Campbell's law (1976): the more a quantitative indicator is used for social decisions, the more it is corrupted and distorts what it measures.",
"ru": "Закон Кэмпбелла (1976): чем больше количественный показатель используется для общественных решений, тем сильнее его искажают и тем сильнее он искажает то, что измеряет.",
"de": "Campbells Gesetz (1976)."
},
"rule": "When a number becomes a target, expect it to drift from what it was meant to measure.",
"needs": {
"code": "needs_idea",
"note": "checked 28.12.2026: the forecast game has 12 answers from 12 players, too few to see whether a score changes answers"
}
},
{
"id": "olson_m",
"name": "Mancur Olson",
"name_ru": "Мансур Олсон",
"years": "1932–1998",
"wiki": "https://en.wikipedia.org/wiki/Mancur_Olson",
"zone": "side_effects",
"idea": {
"en": "'The Logic of Collective Action' (1965): small groups with concentrated gains organise more easily than large groups with spread-out costs.",
"ru": "«Логика коллективных действий» (1965): малые группы с сосредоточенной выгодой организуются легче, чем большие группы с рассеянными издержками.",
"de": "„Die Logik des kollektiven Handelns“ (1965)."
},
"rule": "Ask who gains a lot from a decision and who loses a little each; the loud side is not always the larger one.",
"needs": {
"code": "needs_idea",
"note": "say whose concentrated gain and whose spread-out cost a decision has; no measurable form yet"
}
},
{
"id": "minsky_h",
"name": "Hyman Minsky",
"name_ru": "Хайман Мински",
"years": "1919–1996",
"wiki": "https://en.wikipedia.org/wiki/Hyman_Minsky",
"zone": "side_effects",
"idea": {
"en": "The financial instability hypothesis (1977–92): long calm periods encourage riskier borrowing, so stability itself breeds instability.",
"ru": "Гипотеза финансовой нестабильности (1977–92): долгие спокойные периоды поощряют более рискованные займы, так что стабильность сама порождает нестабильность.",
"de": "Hypothese der finanziellen Instabilität (1977–92)."
},
"rule": "Do not read a long calm stretch as safety; ask what risk it is building up.",
"needs": {
"code": "covered",
"note": "the Pareto sensor warns that calm stretches may hide rare big jumps",
"covered_by": "pareto"
}
},
{
"id": "vickrey",
"name": "William Vickrey",
"name_ru": "Уильям Викри",
"years": "1914–1996",
"wiki": "https://en.wikipedia.org/wiki/William_Vickrey",
"zone": "answer_cost",
"idea": {
"en": "The second-price auction (1961): if the winner pays the second-highest bid, bidding your true value becomes the best strategy.",
"ru": "Аукцион второй цены (1961): если победитель платит вторую по величине ставку, лучшей стратегией становится называть свою настоящую цену.",
"de": "Vickrey-Auktion (1961)."
},
"rule": "Design a question so that the honest answer is the best one to give.",
"needs": {
"code": "covered",
"note": "applied: the forecast game scores by the Brier rule, so the honest probability is the best answer"
}
},
{
"id": "lotman",
"name": "Yuri Lotman",
"name_ru": "Юрий Лотман",
"years": "1922–1993",
"wiki": "https://en.wikipedia.org/wiki/Yuri_Lotman",
"zone": "look_alike",
"idea": {
"en": "The semiosphere (1984): a text is understood through the cultural space around it; at the border between cultures, meanings are translated and changed.",
"ru": "Семиосфера (1984): текст понимается через окружающее его культурное пространство; на границе культур смыслы переводятся и меняются.",
"de": "Semiosphäre (1984)."
},
"rule": "When a story crosses from one culture or language to another, check what its words meant at the source.",
"needs": {
"code": "covered",
"note": "applied: the echo check compares the same story across ru/de/en"
}
},
{
"id": "winch",
"name": "Peter Winch",
"name_ru": "Питер Уинч",
"years": "1926–1997",
"wiki": "https://en.wikipedia.org/wiki/Peter_Winch",
"zone": "look_alike",
"idea": {
"en": "'The Idea of a Social Science' (1958): to describe what people do, you must first grasp the rules by which they themselves understand their actions.",
"ru": "«Идея социальной науки» (1958): чтобы описать, что люди делают, сначала надо понять правила, по которым они сами понимают свои действия.",
"de": "„Die Idee der Sozialwissenschaft“ (1958)."
},
"rule": "Before labelling another group's action, check what it means by their own rules.",
"needs": {
"code": "needs_idea",
"note": "check a label for another group against that group's own terms; no measurable form yet"
}
},
{
"id": "jones_ee",
"name": "Edward E. Jones",
"name_ru": "Эдвард Джонс",
"years": "1926–1993",
"wiki": "https://en.wikipedia.org/wiki/Edward_E._Jones",
"zone": "one_model",
"idea": {
"en": "The correspondence bias (1967, with Harris): people explain others' actions by character even when the situation clearly forced them.",
"ru": "Ошибка соответствия (1967, с Харрисом): люди объясняют поступки других характером, даже когда их явно вынудила ситуация.",
"de": "Korrespondenzverzerrung (1967)."
},
"rule": "Before blaming a person's character, check what the situation forced them to do.",
"needs": {
"code": "needs_idea",
"note": "flag headlines that blame a person where the facts point to circumstances; no word rule yet"
}
},
{
"id": "robinson_j",
"name": "Joan Robinson",
"name_ru": "Джоан Робинсон",
"years": "1903–1983",
"wiki": "https://en.wikipedia.org/wiki/Joan_Robinson",
"zone": "one_model",
"idea": {
"en": "'Marx, Marshall and Keynes' (1955): 'The purpose of studying economics is … to learn how to avoid being deceived by economists'; she coined 'monopsony' (1933).",
"ru": "«Маркс, Маршалл и Кейнс» (1955): «цель изучения экономики — … научиться не давать экономистам себя обмануть»; она ввела понятие «монопсония» (1933).",
"de": "„Marx, Marshall and Keynes“ (1955)."
},
"rule": "Treat an expert's model as a claim to check, not as a fact to repeat.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already shows how far an index depends on model choices",
"covered_by": "leamer"
}
},
{
"id": "allen_rgd",
"name": "R. G. D. Allen",
"name_ru": "Р. Дж. Д. Аллен",
"years": "1906–1983",
"wiki": "https://en.wikipedia.org/wiki/R._G._D._Allen",
"zone": "measurement_error",
"idea": {
"en": "'Index Numbers in Theory and Practice' (1975): every index rests on choices of basket, weights and base period, and these choices change the result.",
"ru": "«Индексы в теории и на практике» (1975): любой индекс опирается на выбор корзины, весов и базового периода, и этот выбор меняет результат.",
"de": "„Index Numbers in Theory and Practice“ (1975)."
},
"rule": "Say which basket, weights and base an index uses before comparing it over time.",
"needs": {
"code": "covered",
"note": "the Baird sensor already traces what every number measures and its base",
"covered_by": "baird"
}
},
{
"id": "price_dds",
"name": "Derek de Solla Price",
"name_ru": "Дерек де Солла Прайс",
"years": "1922–1983",
"wiki": "https://en.wikipedia.org/wiki/Derek_J._de_Solla_Price",
"zone": "stale_data",
"idea": {
"en": "'Little Science, Big Science' (1963) and the half-life of literature: scientific knowledge ages, and most citations go to recent work.",
"ru": "«Малая наука, большая наука» (1963) и период полураспада литературы: научное знание стареет, и большинство ссылок идёт на недавние работы.",
"de": "„Little Science, Big Science“ (1963): Halbwertszeit der Literatur."
},
"rule": "Check how old a source is relative to how fast its field changes.",
"needs": {
"code": "covered",
"note": "the Baird sensor already gives the age of every number; the passport flags old news",
"covered_by": "baird"
}
},
{
"id": "woodward_j",
"name": "Joan Woodward",
"name_ru": "Джоан Вудворд",
"years": "1916–1971",
"wiki": "https://en.wikipedia.org/wiki/Joan_Woodward",
"zone": "one_model",
"idea": {
"en": "'Industrial Organization: Theory and Practice' (1965): there is no one best way to organise — the right structure depends on the technology and scale of production.",
"ru": "«Промышленная организация: теория и практика» (1965): единственно правильного способа организации нет — подходящая структура зависит от технологии и масштаба производства.",
"de": "„Industrial Organization“ (1965): keine beste Organisationsform."
},
"rule": "Do not carry a recipe that worked in one setting into another without checking what differs.",
"needs": {
"code": "covered",
"note": "the Leamer sensor already shows how far a result depends on the setting chosen",
"covered_by": "leamer"
}
},
{
"id": "mooers",
"name": "Calvin Mooers",
"name_ru": "Кэлвин Мурс",
"years": "1919–1994",
"wiki": "https://en.wikipedia.org/wiki/Calvin_Mooers",
"zone": "answer_cost",
"idea": {
"en": "Mooers' law (1959): an information system will not be used when getting the information is more trouble than doing without it.",
"ru": "Закон Мурса (1959): информационной системой не будут пользоваться, если получить сведения хлопотнее, чем обойтись без них.",
"de": "Mooerssches Gesetz (1959)."
},
"rule": "Make the check cheap enough to be done; a check nobody runs protects nothing.",
"needs": {
"code": "covered",
"note": "the Bertsekas sensor already shows the cheapest chains of calls, so checks stay cheap",
"covered_by": "bertsekas"
}
},
{
"id": "neyman",
"name": "Jerzy Neyman",
"name_ru": "Ежи Нейман",
"years": "1894–1981",
"wiki": "https://en.wikipedia.org/wiki/Jerzy_Neyman",
"zone": "measurement_error",
"idea": {
"en": "'Outline of a Theory of Statistical Estimation' (1937): the confidence interval — give the range that would catch the true value in most repetitions, not one point.",
"ru": "«Очерк теории статистического оценивания» (1937): доверительный интервал — укажи диапазон, который в большинстве повторений поймает истинное значение, а не одну точку.",
"de": "Konfidenzintervall (1937)."
},
"rule": "Do not give a single estimate as the whole answer; give the range around it.",
"needs": {
"code": "covered",
"note": "the track record sensor already gives Wilson intervals, not single rates",
"covered_by": "trackrecord"
}
},
{
"id": "mackie",
"name": "J. L. Mackie",
"name_ru": "Джон Лесли Маки",
"years": "1917–1981",
"wiki": "https://en.wikipedia.org/wiki/J._L._Mackie",
"zone": "one_model",
"idea": {
"en": "'The Cement of the Universe' (1974), the INUS condition: what we call 'the cause' is usually one necessary part of a set of conditions that together suffice.",
"ru": "«Цемент вселенной» (1974), условие INUS: то, что мы называем «причиной», обычно лишь необходимая часть набора условий, которые вместе достаточны.",
"de": "INUS-Bedingung (1974)."
},
"rule": "Do not present one factor as the whole cause; name the other conditions it needed.",
"needs": {
"code": "covered",
"note": "the Halpern sensor already names the combination of headlines that moved an index",
"covered_by": "halpern"
}
},
{
"id": "jenkins_g",
"name": "Gwilym Jenkins",
"name_ru": "Гвилим Дженкинс",
"years": "1932–1982",
"wiki": "https://en.wikipedia.org/wiki/Gwilym_Jenkins",
"zone": "one_model",
"idea": {
"en": "'Time Series Analysis: Forecasting and Control' (1970, with Box): identify a model, fit it, check its residuals — and repeat when new data arrive.",
"ru": "«Анализ временных рядов: прогноз и управление» (1970, с Боксом): определи модель, подгони её, проверь остатки — и повтори, когда придут новые данные.",
"de": "Box-Jenkins-Methode (1970)."
},
"rule": "A fitted trend is a model, not a law; re-check it on new data before extending it.",
"needs": {
"code": "covered",
"note": "the Polyak sensor re-checks shifts on new data",
"covered_by": "polyak"
}
},
{
"id": "goffman",
"name": "Erving Goffman",
"name_ru": "Ирвинг Гофман",
"years": "1922–1982",
"wiki": "https://en.wikipedia.org/wiki/Erving_Goffman",
"zone": "look_alike",
"idea": {
"en": "'Frame Analysis' (1974): the same strip of events reads differently in different frames — a joke, a rehearsal, a real threat.",
"ru": "«Анализ фреймов» (1974): один и тот же отрезок событий читается по-разному в разных рамках — шутка, репетиция, настоящая угроза.",
"de": "„Rahmen-Analyse“ (1974)."
},
"rule": "Ask which frame a story is told in before treating a similar scene as the same event.",
"needs": {
"code": "covered",
"note": "the Searle sensor and passport already tell event, threat, promise and question apart",
"covered_by": "searle"
}
},
{
"id": "kendall",
"name": "Maurice Kendall",
"name_ru": "Морис Кендалл",
"years": "1907–1983",
"wiki": "https://en.wikipedia.org/wiki/Maurice_Kendall",
"zone": "measurement_error",
"idea": {
"en": "'Rank Correlation Methods' (1948), Kendall's tau: measure agreement in order when the sizes of the numbers cannot be trusted.",
"ru": "«Методы ранговой корреляции» (1948), тау Кендалла: измеряй согласие в порядке, когда самим величинам чисел нельзя доверять.",
"de": "Rangkorrelation, Kendalls Tau (1948)."
},
"rule": "When only the order of values is reliable, compare orders, not amounts.",
"needs": {
"code": "covered",
"note": "the Baird sensor already traces what scale each number is on",
"covered_by": "baird"
}
},
{
"id": "tarski",
"name": "Alfred Tarski",
"name_ru": "Альфред Тарский",
"years": "1901–1983",
"wiki": "https://en.wikipedia.org/wiki/Alfred_Tarski",
"zone": "own_limits",
"idea": {
"en": "The semantic theory of truth (1933, 1944): truth for a language cannot be defined inside that same language — only in a richer one above it.",
"ru": "Семантическая теория истины (1933, 1944): истинность для языка нельзя определить средствами того же языка — только в более богатом языке над ним.",
"de": "Semantischer Wahrheitsbegriff (1933, 1944)."
},
"rule": "A source cannot certify itself; check its claims against something outside it.",
"needs": {
"code": "covered",
"note": "the Rabin sensor re-checks headlines against outside sources",
"covered_by": "rabin"
}
},
{
"id": "de_finetti",
"name": "Bruno de Finetti",
"name_ru": "Бруно де Финетти",
"years": "1906–1985",
"wiki": "https://en.wikipedia.org/wiki/Bruno_de_Finetti",
"zone": "own_limits",
"idea": {
"en": "'La prévision' (1937): a probability is the price at which you would bet; a set of prices that guarantees a sure loss (a Dutch book) is incoherent.",
"ru": "«Предвидение» (1937): вероятность — это цена, по которой ты готов поставить; набор цен, гарантирующий верный проигрыш («голландская книга»), несогласован.",
"de": "„La prévision“ (1937): Dutch Book."
},
"rule": "Keep your stated chances consistent: probabilities of all outcomes must add up.",
"needs": {
"code": "covered",
"note": "applied: the forecast game scores by the Brier rule, so incoherent confidence costs"
}
},
{
"id": "kuznets",
"name": "Simon Kuznets",
"name_ru": "Саймон Кузнец",
"years": "1901–1985",
"wiki": "https://en.wikipedia.org/wiki/Simon_Kuznets",
"zone": "measurement_error",
"idea": {
"en": "'National Income, 1929–1932' (1934), his report to Congress: 'The welfare of a nation can scarcely be inferred from a measurement of national income.'",
"ru": "«Национальный доход, 1929–1932» (1934), его доклад Конгрессу: «О благосостоянии нации едва ли можно судить по измерению национального дохода».",
"de": "Volkseinkommen 1929–1932 (1934)."
},
"rule": "Do not read a single headline number (GDP, an index) as how people are doing.",
"needs": {
"code": "covered",
"note": "the Baird sensor already says what each published number does and does not measure",
"covered_by": "baird"
}
},
{
"id": "cramer",
"name": "Harald Cramér",
"name_ru": "Харальд Крамер",
"years": "1893–1985",
"wiki": "https://en.wikipedia.org/wiki/Harald_Cram%C3%A9r",
"zone": "measurement_error",
"idea": {
"en": "'Mathematical Methods of Statistics' (1946) and the Cramér–Rao bound: no estimate from given data can be more precise than a certain limit.",
"ru": "«Математические методы статистики» (1946) и граница Крамера — Рао: никакая оценка по данным не может быть точнее определённого предела.",
"de": "Cramér-Rao-Schranke (1946)."
},
"rule": "Do not report more precision than your data can possibly give.",
"needs": {
"code": "covered",
"note": "the track record sensor already reports uncertainty that grows with fewer days",
"covered_by": "trackrecord"
}
},
{
"id": "kolmogorov",
"name": "Andrey Kolmogorov",
"name_ru": "Андрей Колмогоров",
"years": "1903–1987",
"wiki": "https://en.wikipedia.org/wiki/Andrey_Kolmogorov",
"zone": "own_limits",
"idea": {
"en": "'Grundbegriffe der Wahrscheinlichkeitsrechnung' (1933): the axioms of probability — a number is a probability only if it obeys them.",
"ru": "«Основные понятия теории вероятностей» (1933): аксиомы вероятности — число является вероятностью, только если подчиняется им.",
"de": "„Grundbegriffe der Wahrscheinlichkeitsrechnung“ (1933)."
},
"rule": "'Likely' is not a probability; give a number only if it is consistent and grounded.",
"needs": {
"code": "covered",
"note": "applied: the forecast game asks for a number, scored by the Brier rule"
}
},
{
"id": "grice",
"name": "Paul Grice",
"name_ru": "Пол Грайс",
"years": "1913–1988",
"wiki": "https://en.wikipedia.org/wiki/Paul_Grice",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Logic and Conversation' (1967/1975): implicature — what is suggested goes beyond what is said ('some officials resigned' suggests not all).",
"ru": "«Логика и речевое общение» (1967/1975): импликатура — подразумеваемое выходит за пределы сказанного («часть чиновников ушла» намекает, что не все).",
"de": "„Logik und Konversation“ (1967/1975): Implikatur."
},
"rule": "Report what a headline says, not what it implies; the hint is not part of the fact.",
"needs": {
"code": "needs_idea",
"note": "flag headlines whose quantifiers (some, several, up to) imply more than they state; joins the Frankfurt checkability rules"
}
},
{
"id": "festinger",
"name": "Leon Festinger",
"name_ru": "Леон Фестингер",
"years": "1919–1989",
"wiki": "https://en.wikipedia.org/wiki/Leon_Festinger",
"zone": "own_limits",
"idea": {
"en": "'When Prophecy Fails' (1956) and cognitive dissonance (1957): when a prediction fails, believers often hold it more firmly instead of changing their view.",
"ru": "«Когда пророчество не сбывается» (1956) и когнитивный диссонанс (1957): когда предсказание проваливается, верящие часто держатся за него крепче, вместо того чтобы изменить взгляд.",
"de": "„Wenn Prophezeiungen fehlschlagen“ (1956)."
},
"rule": "When your forecast fails, say so and update; do not explain the miss away.",
"needs": {
"code": "covered",
"note": "the Pearson sensor and the Brier score keep missed forecasts on record",
"covered_by": "pearson"
}
},
{
"id": "kahn_r",
"name": "Richard Kahn",
"name_ru": "Ричард Кан",
"years": "1905–1989",
"wiki": "https://en.wikipedia.org/wiki/Richard_Kahn,_Baron_Kahn",
"zone": "side_effects",
"idea": {
"en": "'The Relation of Home Investment to Unemployment' (1931): the multiplier — one round of spending sets off further rounds across the economy.",
"ru": "«Связь внутренних инвестиций с безработицей» (1931): мультипликатор — один круг расходов запускает следующие круги по всей экономике.",
"de": "Multiplikator (1931)."
},
"rule": "Follow a change past its first effect: one spending decision ripples through others.",
"needs": {
"code": "needs_history",
"note": "bridge 'spill-over between radars' (Leontief + Walras + Kahn multiplier)",
"not_before": "2026-12-21"
}
},
{
"id": "tulving",
"name": "Endel Tulving",
"name_ru": "Эндель Тульвинг",
"years": "1927–2023",
"wiki": "https://en.wikipedia.org/wiki/Endel_Tulving",
"zone": "own_limits",
"idea": {
"en": "Encoding specificity (Tulving and Thomson, 1973): a memory is found only by a cue that matches how it was stored; a failed search does not prove the memory is absent.",
"ru": "Принцип специфичности кодирования (Тульвинг и Томсон, 1973): запись находится только по ключу, совпадающему с тем, как её записали; неудачный поиск не доказывает, что её нет.",
"de": "Prinzip der Enkodierungsspezifität (1973)."
},
"rule": "When a search finds nothing, say which key you searched with; try the form in which the record was likely stored before calling it absent.",
"needs": {
"code": "needs_idea",
"note": "bridge 'not found ≠ not there' (Tulving + Frege + Levenshtein): look names up in the form they were stored — e.g. Russian names in the nominative for the Frege sensor"
}
},
{
"id": "naatanen",
"name": "Risto Näätänen",
"name_ru": "Ристо Наатанен",
"years": "1939–2023",
"wiki": "https://en.wikipedia.org/wiki/Risto_N%C3%A4%C3%A4t%C3%A4nen",
"zone": "measurement_error",
"idea": {
"en": "Mismatch negativity (1978): perception flags a deviation from the standard it has just learned, even without attention — change is judged against the recent baseline.",
"ru": "Негативность рассогласования (1978): восприятие отмечает отклонение от только что выученного стандарта даже без внимания — изменение судят по недавнему фону.",
"de": "Mismatch Negativity (1978)."
},
"rule": "Judge a change against the recent ordinary level of the same series, not against an absolute number.",
"needs": {
"code": "covered",
"note": "the radar noise block and vs_typical already judge a change against the radar's recent ordinary level",
"covered_by": "trackrecord"
}
},
{
"id": "schaie",
"name": "K. Warner Schaie",
"name_ru": "К. Уорнер Шайи",
"years": "1928–2023",
"wiki": "https://en.wikipedia.org/wiki/K._Warner_Schaie",
"zone": "stale_data",
"idea": {
"en": "Seattle Longitudinal Study (from 1956): a cross-section of ages at one moment confounds age with generation; following the same people over time separates them.",
"ru": "Сиэтлское лонгитюдное исследование (с 1956): срез по возрастам в один момент путает возраст с поколением; разделить их можно, только следя за одними и теми же людьми.",
"de": "Seattle-Längsschnittstudie (ab 1956)."
},
"rule": "Do not read a difference between groups at one moment as a change over time; compare the same units across time.",
"needs": {
"code": "covered",
"note": "the Simpson sensor already separates change within radars from change in composition",
"covered_by": "simpson"
}
},
{
"id": "kintsch",
"name": "Walter Kintsch",
"name_ru": "Вальтер Кинч",
"years": "1932–2023",
"wiki": "https://en.wikipedia.org/wiki/Walter_Kintsch",
"zone": "one_model",
"idea": {
"en": "Construction–integration model (1988): comprehension first builds many candidate readings, then keeps those that fit together.",
"ru": "Модель построения и интеграции (1988): понимание сначала строит много вариантов прочтения, потом оставляет согласованные.",
"de": "Konstruktions-Integrations-Modell (1988)."
},
"rule": "Before settling on one reading of a headline, list the plausible readings and keep the one the other facts support.",
"needs": {
"code": "covered",
"note": "applied: hosts keep several working hypotheses (Chamberlin rule)"
}
},
{
"id": "vroom",
"name": "Victor Vroom",
"name_ru": "Виктор Врум",
"years": "1932–2023",
"wiki": "https://en.wikipedia.org/wiki/Victor_Vroom",
"zone": "answer_cost",
"idea": {
"en": "'Work and Motivation' (1964), expectancy theory: effort follows expectancy × instrumentality × value — people act when they expect the action to work and the result to matter.",
"ru": "«Работа и мотивация» (1964), теория ожиданий: усилие = ожидание × инструментальность × ценность — человек действует, если верит, что действие сработает и результат важен.",
"de": "„Work and Motivation“ (1964), Erwartungstheorie."
},
"rule": "Offer a check only when it is likely to change the answer and the answer matters; say when a check is not worth its cost.",
"needs": {
"code": "covered",
"note": "the Cohen sensor and Mooers' law: a check is shown with the effect it can detect",
"covered_by": "cohen"
}
},
{
"id": "parducci",
"name": "Allen Parducci",
"name_ru": "Аллен Пардуччи",
"years": "1925–2023",
"wiki": "https://en.wikipedia.org/wiki/Allen_Parducci",
"zone": "measurement_error",
"idea": {
"en": "Range–frequency theory (1963, 1965): a judged value depends on the range and the distribution of the whole set it is compared with.",
"ru": "Теория диапазона и частоты (1963, 1965): оценка зависит от диапазона и распределения всего набора, с которым сравнивают.",
"de": "Bereichs-Häufigkeits-Theorie (1963, 1965)."
},
"rule": "When you call a level high or low, say against which set and range — the same number can be high in a quiet month and low in a busy one.",
"needs": {
"code": "covered",
"note": "applied: /api/v1/radars gives each radar level as a percentile of its own 30-day half-hourly values (level_vs_30d)"
}
},
{
"id": "baron_r",
"name": "Reuben M. Baron",
"name_ru": "Рубен М. Барон",
"years": "1936–2023",
"wiki": "https://en.wikipedia.org/wiki/Reuben_M._Baron",
"zone": "look_alike",
"idea": {
"en": "The moderator–mediator distinction (Baron and Kenny, 1986): 'through what' an effect works and 'under which condition' it holds are different roles.",
"ru": "Различие медиатора и модератора (Барон и Кенни, 1986): «через что» действует влияние и «при каком условии» оно есть — разные роли.",
"de": "Moderator–Mediator-Unterscheidung (1986)."
},
"rule": "Say whether a factor carries an effect or only changes when the effect appears; do not call a condition a cause.",
"needs": {
"code": "needs_idea",
"note": "checked 28.12.2026: no radar-price link was found, so there is nothing to split into carrier and condition"
}
},
{
"id": "bregman",
"name": "Albert Bregman",
"name_ru": "Альберт Брегман",
"years": "1936–2023",
"wiki": "https://en.wikipedia.org/wiki/Albert_Bregman",
"zone": "look_alike",
"idea": {
"en": "'Auditory Scene Analysis' (1990): a mixture of signals is not one source; perception must separate the streams before naming them.",
"ru": "«Анализ слуховой сцены» (1990): смесь сигналов — не один источник; сначала разделить потоки, потом называть.",
"de": "„Auditory Scene Analysis“ (1990)."
},
"rule": "Before counting voices for a story, separate the independent sources from copies of one source.",
"needs": {
"code": "covered",
"note": "the echo check and first_source already separate independent outlets from copies",
"covered_by": "kasperson"
}
},
{
"id": "markova_i",
"name": "Ivana Marková",
"name_ru": "Ивана Маркова",
"years": "1938–2024",
"wiki": "https://en.wikipedia.org/wiki/Ivana_Markova",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Dialogicality and Social Representations' (2003): knowledge lives in dialogue; one statement is a turn, not the end of the conversation.",
"ru": "«Диалогичность и социальные представления» (2003): знание живёт в диалоге; одно утверждение — реплика, а не конец разговора.",
"de": "„Dialogicality and Social Representations“ (2003)."
},
"rule": "Treat a first statement as one turn; look for the reply, the correction or the denial before calling the matter settled.",
"needs": {
"code": "covered",
"note": "the Harman sensor waits 72 hours for replies and corrections",
"covered_by": "harman"
}
},
{
"id": "shulman",
"name": "Lee Shulman",
"name_ru": "Ли Шулман",
"years": "1938–2024",
"wiki": "https://en.wikipedia.org/wiki/Lee_Shulman",
"zone": "look_alike",
"idea": {
"en": "Pedagogical content knowledge (1986): knowing a subject and knowing how to explain it are different kinds of knowledge.",
"ru": "Педагогическое знание предмета (1986): знать предмет и уметь его объяснить — разные знания.",
"de": "Fachdidaktisches Wissen (1986)."
},
"rule": "A clear explanation is not proof of correct content, and correct content may still be explained badly; check them separately.",
"needs": {
"code": "covered",
"note": "applied: rule 'smoothness ≠ understanding' (Weizenbaum) in the host prompts"
}
},
{
"id": "nesselroade",
"name": "John Nesselroade",
"name_ru": "Джон Несселроуд",
"years": "1936–2024",
"wiki": "https://en.wikipedia.org/wiki/John_Nesselroade",
"zone": "measurement_error",
"idea": {
"en": "Intraindividual variability and change (1970, 1991): short-term fluctuation within one unit, lasting change over time, differences between units and measurement noise are four different things.",
"ru": "Внутрииндивидуальная изменчивость и изменение (1970, 1991): колебания внутри одной единицы, устойчивое изменение во времени, различия между единицами и шум измерения — четыре разные вещи.",
"de": "Intraindividuelle Variabilität (1970, 1991)."
},
"rule": "Before calling a move a shift, check whether it is the series' ordinary flicker, a lasting change, a difference between series or noise.",
"needs": {
"code": "covered",
"note": "the radar noise block separates flicker from a shift",
"covered_by": "trackrecord"
}
},
{
"id": "flavell",
"name": "John H. Flavell",
"name_ru": "Джон Х. Флейвелл",
"years": "1928–2025",
"wiki": "https://en.wikipedia.org/wiki/John_H._Flavell",
"zone": "look_alike",
"idea": {
"en": "Appearance–reality distinction and false belief (1986, 1993): how a thing looks is not what it is, and knowing this is itself a skill.",
"ru": "Различие видимости и реальности, ложное убеждение (1986, 1993): как вещь выглядит — ещё не то, какова она; знать это — отдельное умение.",
"de": "Schein und Wirklichkeit (1986, 1993)."
},
"rule": "Report what a headline or a chart looks like and what it actually shows as two separate statements.",
"needs": {
"code": "covered",
"note": "applied: passport lines 'metaphor ≠ fact' and 'loaded words' separate how a headline looks from what it states"
}
},
{
"id": "reber",
"name": "Arthur S. Reber",
"name_ru": "Артур С. Ребер",
"years": "1940–2025",
"wiki": "https://en.wikipedia.org/wiki/Arthur_S._Reber",
"zone": "own_limits",
"idea": {
"en": "Implicit learning of artificial grammars (1967): people can follow a rule they cannot state.",
"ru": "Неявное научение искусственным грамматикам (1967): человек может следовать правилу, которое не умеет назвать.",
"de": "Implizites Lernen künstlicher Grammatiken (1967)."
},
"rule": "If you cannot state the rule behind a judgement, say that it is a pattern you cannot fully explain.",
"needs": {
"code": "covered",
"note": "applied: hosts say when a judgement rests on a pattern they cannot fully state (Polanyi rule)"
}
},
{
"id": "reason_j",
"name": "James Reason",
"name_ru": "Джеймс Ризон",
"years": "1938–2025",
"wiki": "https://en.wikipedia.org/wiki/James_Reason",
"zone": "side_effects",
"idea": {
"en": "'Human Error' (1990), the layered-defence ('Swiss cheese') model: a failure usually passes through holes lined up in several layers, not one culprit.",
"ru": "«Ошибка человека» (1990), модель «швейцарского сыра»: сбой обычно проходит через выстроившиеся дыры в нескольких слоях защиты, а не по вине одного.",
"de": "„Human Error“ (1990), Schweizer-Käse-Modell."
},
"rule": "When a check fails, ask which layers let it through, not who is to blame.",
"needs": {
"code": "covered",
"note": "the Harman sensor now shows, for later-challenged stories, which passport checks fired at first sight and which stories passed every layer (block layers)",
"covered_by": "harman"
}
},
{
"id": "mandler_j",
"name": "Jean Mandler",
"name_ru": "Джин Мандлер",
"years": "1929–2025",
"wiki": "https://en.wikipedia.org/wiki/Jean_Mandler",
"zone": "one_model",
"idea": {
"en": "'Stories, Scripts, and Scenes' (1984): memory keeps the schema, not the exact words; retellings drift toward the expected script.",
"ru": "«Истории, сценарии и сцены» (1984): память хранит схему, а не дословный текст; пересказ сползает к ожидаемому сценарию.",
"de": "„Stories, Scripts, and Scenes“ (1984)."
},
"rule": "When a retelling fits a familiar script too neatly, go back to the exact original words.",
"needs": {
"code": "covered",
"note": "the Kasperson sensor and the quote-out-of-context line catch retellings that drift",
"covered_by": "kasperson"
}
},
{
"id": "smallwood",
"name": "Jonathan Smallwood",
"name_ru": "Джонатан Смоллвуд",
"years": "1975–2025",
"wiki": "https://en.wikipedia.org/wiki/Jonathan_Smallwood",
"zone": "own_limits",
"idea": {
"en": "'The Restless Mind' (Smallwood and Schooler, 2006): attention drifts from the task while the work seems to continue.",
"ru": "«Беспокойный ум» (Смоллвуд и Скулер, 2006): внимание уходит с задачи, пока кажется, что работа идёт.",
"de": "„The Restless Mind“ (2006)."
},
"rule": "Before finishing an answer, check that it still answers the question that was asked.",
"needs": {
"code": "covered",
"note": "applied: host rule — answer the question in the first sentence, come back if you drift (Grok, David, round table)"
}
},
{
"id": "das_jp",
"name": "J. P. Das",
"name_ru": "Джаганнатх Прасад Дас",
"years": "1931–2025",
"wiki": "https://en.wikipedia.org/wiki/Jagannath_Prasad_Das_(psychologist)",
"zone": "one_model",
"idea": {
"en": "PASS theory (Das, Naglieri and Kirby, 1994): intelligence is several processes — planning, attention, simultaneous and successive — not one number.",
"ru": "Теория PASS (Дас, Наглиери, Кирби, 1994): интеллект — несколько процессов (планирование, внимание, одновременная и последовательная обработка), а не одно число.",
"de": "PASS-Theorie (1994)."
},
"rule": "Do not compress several measures into one number without showing the parts it hides.",
"needs": {
"code": "covered",
"note": "sensor mach: principal components of the hourly changes of the eight radars (first-component share, components for 80 %, effective dimensions); bridges how_many_numbers and one_number_or_several",
"covered_by": "mach"
}
},
{
"id": "collins_am",
"name": "Allan M. Collins",
"name_ru": "Аллан М. Коллинз",
"years": "1937–2026",
"wiki": "https://en.wikipedia.org/wiki/Allan_M._Collins",
"zone": "look_alike",
"idea": {
"en": "Spreading activation (Collins and Loftus, 1975): thinking of one concept activates its neighbours; nearness in memory is not identity.",
"ru": "Распространяющаяся активация (Коллинз и Лофтус, 1975): мысль о понятии будит соседние; близость в памяти — не тождество.",
"de": "Aktivierungsausbreitung (1975)."
},
"rule": "A related word in a headline is not the same story; check that two items share the facts, not only the associations.",
"needs": {
"code": "needs_idea",
"note": "bridge 'similar context ≠ same meaning' (Collins + Harris + Kilgarriff)"
}
},
{
"id": "deci",
"name": "Edward L. Deci",
"name_ru": "Эдвард Л. Деси",
"years": "1942–2026",
"wiki": "https://en.wikipedia.org/wiki/Edward_L._Deci",
"zone": "side_effects",
"idea": {
"en": "'Intrinsic Motivation and Self-Determination' (Deci and Ryan, 1985): an external reward can weaken the motive it was meant to support.",
"ru": "«Внутренняя мотивация и самодетерминация» (Деси и Райан, 1985): внешняя награда может ослабить тот мотив, который должна была поддержать.",
"de": "„Intrinsic Motivation and Self-Determination“ (1985)."
},
"rule": "When points or rankings are attached to answers, check whether they changed what is being answered.",
"needs": {
"code": "needs_idea",
"note": "checked 28.12.2026: the forecast game has 12 answers from 12 players, too few to see whether a score changes answers"
}
},
{
"id": "klahr",
"name": "David Klahr",
"name_ru": "Дэвид Клар",
"years": "1940–2026",
"wiki": "https://en.wikipedia.org/wiki/David_Klahr",
"zone": "one_model",
"idea": {
"en": "Dual-space search (Klahr and Dunbar, 1988): scientific discovery searches both a space of hypotheses and a space of experiments.",
"ru": "Поиск в двух пространствах (Клар и Данбар, 1988): открытие ищет и в пространстве гипотез, и в пространстве опытов.",
"de": "Suche in zwei Räumen (1988)."
},
"rule": "Name the hypothesis and the observation that would test it together; a hypothesis without a test is not yet a finding.",
"needs": {
"code": "covered",
"note": "applied: Fisher rule 'state the test before the data' in the track record and forecast game",
"covered_by": "trackrecord"
}
},
{
"id": "goldberg_l",
"name": "Lewis Goldberg",
"name_ru": "Льюис Голдберг",
"years": "1932–2026",
"wiki": "https://en.wikipedia.org/wiki/Lewis_Goldberg",
"zone": "one_model",
"idea": {
"en": "The Big-Five factor structure (1990): personality description needs several independent dimensions, not one scale.",
"ru": "Структура «Большой пятёрки» (1990): описание личности требует нескольких независимых измерений, а не одной шкалы.",
"de": "Fünf-Faktoren-Struktur (1990)."
},
"rule": "Check how many independent dimensions a set of indicators really has before summing them.",
"needs": {
"code": "covered",
"note": "sensor mach: principal components of the hourly changes of the eight radars (first-component share, components for 80 %, effective dimensions); bridges how_many_numbers and one_number_or_several",
"covered_by": "mach"
}
},
{
"id": "bartlett",
"name": "Frederic Bartlett",
"name_ru": "Фредерик Бартлетт",
"years": "1886–1969",
"wiki": "https://en.wikipedia.org/wiki/Frederic_Bartlett",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Remembering' (1932), serial reproduction: passed from person to person, a story is shortened and reshaped to fit what the teller expects.",
"ru": "«Воспоминание» (1932), серийное воспроизведение: передаваясь от человека к человеку, история укорачивается и подгоняется под ожидания рассказчика.",
"de": "„Remembering“ (1932), serielle Reproduktion."
},
"rule": "Check a retold story against its first version, not against the latest copy.",
"needs": {
"code": "covered",
"note": "the Kasperson sensor and the first-source line check retellings against the first version",
"covered_by": "kasperson"
}
},
{
"id": "stern_w",
"name": "William Stern",
"name_ru": "Вильям Штерн",
"years": "1871–1938",
"wiki": "https://en.wikipedia.org/wiki/William_Stern_(psychologist)",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Zur Psychologie der Aussage' (1902): honest, confident witnesses still err in details; confidence does not guarantee accuracy.",
"ru": "«К психологии показаний» (1902): честный и уверенный свидетель всё равно ошибается в деталях; уверенность не гарантирует точности.",
"de": "„Zur Psychologie der Aussage“ (1902)."
},
"rule": "Treat an eyewitness detail as one report, however confident the witness sounds.",
"needs": {
"code": "covered",
"note": "the Harman sensor checks whether confident passports are challenged less",
"covered_by": "harman"
}
},
{
"id": "ebbinghaus",
"name": "Hermann Ebbinghaus",
"name_ru": "Герман Эббингауз",
"years": "1850–1909",
"wiki": "https://en.wikipedia.org/wiki/Hermann_Ebbinghaus",
"zone": "stale_data",
"idea": {
"en": "'Über das Gedächtnis' (1885), the forgetting curve: without rehearsal most detail is lost within hours and days.",
"ru": "«О памяти» (1885), кривая забывания: без повторения большая часть деталей теряется за часы и дни.",
"de": "„Über das Gedächtnis“ (1885), Vergessenskurve."
},
"rule": "A late retelling is not the original record; go back to what was written at the time.",
"needs": {
"code": "covered",
"note": "passport freshness checks (stale after 24 h) and the first-source line"
}
},
{
"id": "neisser",
"name": "Ulric Neisser",
"name_ru": "Ульрик Найссер",
"years": "1928–2012",
"wiki": "https://en.wikipedia.org/wiki/Ulric_Neisser",
"zone": "own_limits",
"idea": {
"en": "'Phantom flashbulbs' (Neisser and Harsch, 1992): vivid, confident memories of how one heard shocking news are often wrong.",
"ru": "«Фантомные вспышки» (Найссер и Харш, 1992): яркие уверенные воспоминания о том, как человек узнал шокирующую новость, часто ошибочны.",
"de": "„Phantom flashbulbs“ (1992)."
},
"rule": "Do not take vividness or certainty of a memory as evidence that it is accurate.",
"needs": {
"code": "covered",
"note": "the Harman sensor: confidence is checked against later corrections",
"covered_by": "harman"
}
},
{
"id": "brown_r",
"name": "Roger Brown",
"name_ru": "Роджер Браун",
"years": "1925–1997",
"wiki": "https://en.wikipedia.org/wiki/Roger_Brown_(psychologist)",
"zone": "own_limits",
"idea": {
"en": "'Flashbulb memories' (Brown and Kulik, 1977): shocking news leaves memories that feel photographic.",
"ru": "«Память-вспышка» (Браун и Кулик, 1977): шокирующая новость оставляет воспоминание, которое кажется фотографическим.",
"de": "„Flashbulb memories“ (1977)."
},
"rule": "The feeling of remembering exactly is not a check; compare with records from the time.",
"needs": {
"code": "covered",
"note": "the Harman sensor: confidence is checked against later corrections",
"covered_by": "harman"
}
},
{
"id": "schachter",
"name": "Stanley Schachter",
"name_ru": "Стэнли Шехтер",
"years": "1922–1997",
"wiki": "https://en.wikipedia.org/wiki/Stanley_Schachter",
"zone": "rumour_vs_fact",
"idea": {
"en": "'A field experiment on rumor transmission and distortion' (Schachter and Burdick, 1955): a hint without explanation in an unclear, important situation starts rumours.",
"ru": "«Полевой эксперимент о передаче и искажении слухов» (Шехтер и Бёрдик, 1955): намёк без объяснения в неясной и важной ситуации запускает слухи.",
"de": "Feldexperiment zur Gerüchteübertragung (1955)."
},
"rule": "When a story hints at something without saying what, say what is actually known and what is not.",
"needs": {
"code": "covered",
"note": "applied: the passport's rumour-risk and vague-headline lines"
}
},
{
"id": "cartwright_d",
"name": "Dorwin Cartwright",
"name_ru": "Дорвин Картрайт",
"years": "1915–2008",
"wiki": "https://en.wikipedia.org/wiki/Dorwin_Cartwright",
"zone": "rumour_vs_fact",
"idea": {
"en": "'A study of a rumor: its origin and spread' (Festinger, Cartwright and others, 1948): rumours grow from uncertainty and travel among people who share one worry.",
"ru": "«Исследование слуха: происхождение и распространение» (Фестингер, Картрайт и др., 1948): слух растёт из неясности и идёт среди людей с одной тревогой.",
"de": "„A study of a rumor“ (1948)."
},
"rule": "Before repeating an alarming claim, look for an official answer; name it if there is one.",
"needs": {
"code": "covered",
"note": "applied: the passport's rumour-risk line asks for confirmed facts and an independent source"
}
},
{
"id": "einhorn",
"name": "Hillel J. Einhorn",
"name_ru": "Хиллел Эйнхорн",
"years": "1941–1987",
"wiki": "https://en.wikipedia.org/wiki/Hillel_J._Einhorn",
"zone": "own_limits",
"idea": {
"en": "'Confidence in judgment: persistence of the illusion of validity' (Einhorn and Hogarth, 1978): confidence persists when there is no feedback about accuracy.",
"ru": "«Уверенность в суждении: стойкость иллюзии обоснованности» (Эйнхорн и Хогарт, 1978): уверенность держится, когда нет обратной связи о точности.",
"de": "Illusion der Validität (1978)."
},
"rule": "Keep a record of how often your confident calls were right; without it confidence is not evidence.",
"needs": {
"code": "covered",
"note": "the Pearson sensor and Brier scores keep confident calls on record",
"covered_by": "pearson"
}
},
{
"id": "brunswik",
"name": "Egon Brunswik",
"name_ru": "Эгон Брунсвик",
"years": "1903–1955",
"wiki": "https://en.wikipedia.org/wiki/Egon_Brunswik",
"zone": "measurement_error",
"idea": {
"en": "The lens model ('Perception and the Representative Design of Psychological Experiments', 1956): judge cues by how strongly each is actually tied to the fact.",
"ru": "Модель линзы («Восприятие и репрезентативный план экспериментов», 1956): оценивай признаки по тому, насколько каждый на деле связан с фактом.",
"de": "Linsenmodell (1956)."
},
"rule": "Weigh each warning sign by how often it has really gone with a later correction.",
"needs": {
"code": "covered",
"note": "the Harman sensor's layers block weighs each passport check by how often it fired on later-challenged stories",
"covered_by": "harman"
}
},
{
"id": "bruner",
"name": "Jerome Bruner",
"name_ru": "Джером Брунер",
"years": "1915–2016",
"wiki": "https://en.wikipedia.org/wiki/Jerome_Bruner",
"zone": "one_model",
"idea": {
"en": "'Interference in visual recognition' (Bruner and Potter, 1964): an early guess from blurred data makes the right answer harder to see once the data clear.",
"ru": "«Интерференция при зрительном узнавании» (Брунер и Поттер, 1964): ранняя догадка по размытым данным мешает увидеть верный ответ, когда данные проясняются.",
"de": "Interferenz beim Erkennen (1964)."
},
"rule": "Hold early readings of a breaking story loosely; revisit them when fuller reports arrive.",
"needs": {
"code": "covered",
"note": "applied: hosts keep several working hypotheses (Chamberlin rule)"
}
},
{
"id": "wegner",
"name": "Daniel Wegner",
"name_ru": "Дэниел Вегнер",
"years": "1948–2013",
"wiki": "https://en.wikipedia.org/wiki/Daniel_Wegner",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Incrimination through innuendo' (Wegner and others, 1981): a question or denial in a headline ('Is X guilty?') still leaves belief in X.",
"ru": "«Обвинение через намёк» (Вегнер и др., 1981): вопрос или отрицание в заголовке («Виновен ли X?») всё равно оставляет веру в X.",
"de": "„Incrimination through innuendo“ (1981)."
},
"rule": "Do not repeat a question headline as if the question itself were information.",
"needs": {
"code": "covered",
"note": "applied: the passport's question-headline line ('do not turn it into an answer')"
}
},
{
"id": "ross_l",
"name": "Lee Ross",
"name_ru": "Ли Росс",
"years": "1942–2021",
"wiki": "https://en.wikipedia.org/wiki/Lee_Ross",
"zone": "own_limits",
"idea": {
"en": "'Perseverance in self-perception and social perception' (Ross, Lepper and Hubbard, 1975): a belief survives the discrediting of the evidence it was built on.",
"ru": "«Стойкость самовосприятия и социального восприятия» (Росс, Леппер, Хаббард, 1975): убеждение переживает опровержение тех доказательств, на которых построено.",
"de": "Überzeugungs-Persistenz (1975)."
},
"rule": "When a story is corrected, say so plainly and drop the claim; do not keep the conclusion without its evidence.",
"needs": {
"code": "covered",
"note": "applied: after_correction block of get_harman — does the original story keep circulating 6 h after a denial or correction",
"covered_by": "harman"
}
},
{
"id": "kunda",
"name": "Ziva Kunda",
"name_ru": "Зива Кунда",
"years": "1955–2004",
"wiki": "https://en.wikipedia.org/wiki/Ziva_Kunda",
"zone": "own_limits",
"idea": {
"en": "'The case for motivated reasoning' (1990): when a conclusion is wanted, supporting evidence is accepted easily and opposing evidence is checked harder.",
"ru": "«Аргументы в пользу мотивированного рассуждения» (1990): когда вывод желанен, доводы «за» принимаются легко, а «против» проверяются строже.",
"de": "„The case for motivated reasoning“ (1990)."
},
"rule": "Apply the same standard of proof to welcome and unwelcome news.",
"needs": {
"code": "covered",
"note": "applied: one standard of proof for all news (rule conflict: the cautious rule wins)"
}
},
{
"id": "milgram",
"name": "Stanley Milgram",
"name_ru": "Стэнли Милгрэм",
"years": "1933–1984",
"wiki": "https://en.wikipedia.org/wiki/Stanley_Milgram",
"zone": "look_alike",
"idea": {
"en": "'Note on the drawing power of crowds of different size' (Milgram, Bickman and Berkowitz, 1969): the more people look one way, the more join them.",
"ru": "«Заметка о притягательности толп разного размера» (Милгрэм, Бикман, Берковиц, 1969): чем больше людей смотрит в одну сторону, тем больше присоединяется.",
"de": "Anziehungskraft von Menschenmengen (1969)."
},
"rule": "The number of people or outlets repeating a story is not evidence that it is true.",
"needs": {
"code": "covered",
"note": "the Kasperson sensor and the echo check: repetition is not confirmation",
"covered_by": "kasperson"
}
},
{
"id": "darley",
"name": "John M. Darley",
"name_ru": "Джон Дарли",
"years": "1938–2018",
"wiki": "https://en.wikipedia.org/wiki/John_M._Darley",
"zone": "side_effects",
"idea": {
"en": "'Bystander intervention in emergencies' (Darley and Latané, 1968): with many witnesses each feels less responsible.",
"ru": "«Вмешательство свидетелей в чрезвычайных ситуациях» (Дарли и Латане, 1968): при многих свидетелях каждый меньше чувствует ответственность.",
"de": "Zuschauereffekt (1968)."
},
"rule": "When a story counts witnesses, ask who counted them and from which source.",
"needs": {
"code": "covered",
"note": "applied: few-voices line — a striking count from one outlet stays unconfirmed"
}
},
{
"id": "moscovici",
"name": "Serge Moscovici",
"name_ru": "Серж Московичи",
"years": "1925–2014",
"wiki": "https://en.wikipedia.org/wiki/Serge_Moscovici",
"zone": "one_model",
"idea": {
"en": "'The group as a polarizer of attitudes' (Moscovici and Zavalloni, 1969): discussion in a group shifts the shared view towards the extreme.",
"ru": "«Группа как поляризатор установок» (Московичи и Заваллони, 1969): обсуждение в группе сдвигает общее мнение к краю.",
"de": "Gruppenpolarisierung (1969)."
},
"rule": "In a panel discussion, check whether the shared view moved further than the evidence did.",
"needs": {
"code": "needs_idea",
"note": "bridge 'the panel drifts to the edge' (Moscovici + Asch + round table): does the AI round table end further than its sources"
}
},
{
"id": "allport_f",
"name": "Floyd Henry Allport",
"name_ru": "Флойд Олпорт",
"years": "1890–1979",
"wiki": "https://en.wikipedia.org/wiki/Floyd_Henry_Allport",
"zone": "look_alike",
"idea": {
"en": "Pluralistic ignorance ('Students' Attitudes', Katz and Allport, 1931): people wrongly believe that most others think differently from them.",
"ru": "Плюралистическое невежество («Установки студентов», Кац и Олпорт, 1931): люди ошибочно считают, что большинство думает иначе, чем они.",
"de": "Pluralistische Ignoranz (1931)."
},
"rule": "Do not say what 'most people think' without a survey that measured it.",
"needs": {
"code": "needs_idea",
"note": "bridge 'what most people think' (F. Allport + Lee Ross): flag 'most people think' claims without a survey"
}
},
{
"id": "white_dm",
"name": "David Manning White",
"name_ru": "Дэвид Мэннинг Уайт",
"years": "1917–1993",
"wiki": "https://journalism.uiowa.edu/node/2066",
"zone": "stale_data",
"idea": {
"en": "'The \"Gate Keeper\": A Case Study in the Selection of News' (1950): one wire editor's choices decided which stories readers ever saw.",
"ru": "«„Привратник“: изучение отбора новостей» (1950): выбор одного редактора ленты решал, какие истории читатели вообще увидят.",
"de": "„The Gate Keeper“ (1950)."
},
"rule": "Say which sources and filters chose the stories you show; what was left out is part of the picture.",
"needs": {
"code": "covered",
"note": "the Lyberg sensor shows which feeds and regions chose the stories",
"covered_by": "lyberg"
}
},
{
"id": "galtung",
"name": "Johan Galtung",
"name_ru": "Йохан Галтунг",
"years": "1930–2024",
"wiki": "https://en.wikipedia.org/wiki/Johan_Galtung",
"zone": "stale_data",
"idea": {
"en": "'The Structure of Foreign News' (Galtung and Ruge, 1965): the more negative, unexpected and close to elite nations and people an event is, the likelier it becomes news.",
"ru": "«Структура зарубежных новостей» (Галтунг и Руге, 1965): чем событие негативнее, неожиданнее и ближе к «элитным» странам и людям, тем вероятнее оно станет новостью.",
"de": "„The Structure of Foreign News“ (1965)."
},
"rule": "The radars show what passed the news filter, not a sample of the world; say what kind of event the filter leaves out.",
"needs": {
"code": "covered",
"note": "the Lyberg sensor shows which regions and feeds the radars hear and which stay silent",
"covered_by": "lyberg"
}
},
{
"id": "gans",
"name": "Herbert J. Gans",
"name_ru": "Герберт Ганс",
"years": "1927–2025",
"wiki": "https://en.wikipedia.org/wiki/Herbert_J._Gans",
"zone": "stale_data",
"idea": {
"en": "'Deciding What's News' (1979): what reaches the news is what known, authoritative sources supply within newsroom routine, not everything that matters.",
"ru": "«Как решают, что считать новостью» (1979): в новости попадает то, что дают знакомые авторитетные источники в рамках рутины редакции, а не всё важное.",
"de": "„Deciding What's News“ (1979)."
},
"rule": "Ask whose sources the story rests on; an official source makes a story easy to get, not necessarily true.",
"needs": {
"code": "covered",
"note": "applied: the first-source and state-media lines name who supplied the story"
}
},
{
"id": "luhmann",
"name": "Niklas Luhmann",
"name_ru": "Никлас Луман",
"years": "1927–1998",
"wiki": "https://en.wikipedia.org/wiki/Niklas_Luhmann",
"zone": "one_model",
"idea": {
"en": "'Die Realität der Massenmedien' (1996): mass media select by their own selectors — novelty, conflict, numbers, locality, norm violation.",
"ru": "«Реальность массмедиа» (1996): СМИ отбирают по своим селекторам — новизна, конфликт, числа, близость, нарушение норм.",
"de": "„Die Realität der Massenmedien“ (1996)."
},
"rule": "Treat a news item as the result of selection; ask which selector picked it.",
"needs": {
"code": "covered",
"note": "the Lyberg sensor and the first-source line show selection",
"covered_by": "lyberg"
}
},
{
"id": "mccombs",
"name": "Maxwell McCombs",
"name_ru": "Максвелл Маккомбс",
"years": "1938–2024",
"wiki": "https://en.wikipedia.org/wiki/Maxwell_McCombs",
"zone": "look_alike",
"idea": {
"en": "'The Agenda-Setting Function of Mass Media' (McCombs and Shaw, 1972): what media cover more often and more prominently, audiences rank as most important.",
"ru": "«Функция установления повестки дня» (Маккомбс и Шоу, 1972): то, что СМИ подают чаще и крупнее, аудитория считает самым важным.",
"de": "„The Agenda-Setting Function of Mass Media“ (1972)."
},
"rule": "Do not take the volume of coverage as a measure of importance.",
"needs": {
"code": "covered",
"note": "the Kasperson sensor: retellings are not confirmation",
"covered_by": "kasperson"
}
},
{
"id": "gitlin",
"name": "Todd Gitlin",
"name_ru": "Тодд Гитлин",
"years": "1943–2022",
"wiki": "https://en.wikipedia.org/wiki/Todd_Gitlin",
"zone": "one_model",
"idea": {
"en": "'The Whole World Is Watching' (1980): once chosen, a media frame is reproduced and decides what counts as the main point.",
"ru": "«Весь мир смотрит» (1980): однажды выбранная рамка воспроизводится и решает, что считать главным.",
"de": "„The Whole World Is Watching“ (1980)."
},
"rule": "Notice the frame a story arrives in and ask what another frame would make the main point.",
"needs": {
"code": "covered",
"note": "applied: hosts keep several working hypotheses (Chamberlin rule)"
}
},
{
"id": "lang_k",
"name": "Kurt Lang and Gladys Engel Lang",
"name_ru": "Курт и Глэдис Ланг",
"years": "1924–2019",
"wiki": "https://en.wikipedia.org/wiki/Kurt_Lang_and_Gladys_Engel_Lang",
"zone": "look_alike",
"idea": {
"en": "'The Unique Perspective of Television and Its Effect' (1953): observers on the street saw a calm crowd while the broadcast showed constant enthusiasm — coverage is an assembly, not the event.",
"ru": "«Особая перспектива телевидения и её влияние» (1953): наблюдатели на улице видели спокойную толпу, а эфир показывал сплошной восторг — репортаж это монтаж, а не само событие.",
"de": "„The Unique Perspective of Television“ (1953)."
},
"rule": "Separate what the coverage shows from what witnesses on the spot report.",
"needs": {
"code": "covered",
"note": "applied: passport line 'looks ≠ is' (metaphor, loaded words)"
}
},
{
"id": "cohen_s",
"name": "Stanley Cohen",
"name_ru": "Стэнли Коэн",
"years": "1942–2013",
"wiki": "https://en.wikipedia.org/wiki/Stanley_Cohen_(sociologist)",
"zone": "side_effects",
"idea": {
"en": "'Folk Devils and Moral Panics' (1972): a small incident, amplified by stereotyped coverage, becomes a 'threat to society'.",
"ru": "«Народные дьяволы и моральные паники» (1972): небольшой инцидент, раздутый стереотипной подачей, превращается в «угрозу обществу».",
"de": "„Folk Devils and Moral Panics“ (1972)."
},
"rule": "Compare the size of the incident with the size of the alarm; report the incident, not the panic.",
"needs": {
"code": "covered",
"note": "the Stanley Cohen sensor now compares how loud radar earthquake headlines are with the magnitude USGS recorded (earthquakes only so far)",
"covered_by": "cohen_s"
}
},
{
"id": "gamson",
"name": "William A. Gamson",
"name_ru": "Уильям Гэмсон",
"years": "1934–2021",
"wiki": "https://en.wikipedia.org/wiki/William_A._Gamson",
"zone": "one_model",
"idea": {
"en": "'Media Discourse and Public Opinion on Nuclear Power' (Gamson and Modigliani, 1989): one event is told through competing frames.",
"ru": "«Медийный дискурс и мнение о ядерной энергетике» (Гэмсон и Модильяни, 1989): одно событие подают через конкурирующие рамки.",
"de": "Medien-Frames (1989)."
},
"rule": "Name the competing frames of a story instead of adopting the first one.",
"needs": {
"code": "covered",
"note": "applied: hosts name competing readings (Chamberlin rule)"
}
},
{
"id": "boorstin",
"name": "Daniel J. Boorstin",
"name_ru": "Дэниел Бурстин",
"years": "1914–2004",
"wiki": "https://en.wikipedia.org/wiki/Daniel_J._Boorstin",
"zone": "rumour_vs_fact",
"idea": {
"en": "'The Image' (1961), pseudo-events: many 'events' are staged in order to be reported.",
"ru": "«Образ» (1961), псевдособытия: многие «события» устроены ради того, чтобы о них написали.",
"de": "„The Image“ (1961), Pseudo-Ereignisse."
},
"rule": "Ask who organised an event and why; a staged event is still worth reporting as staged.",
"needs": {
"code": "needs_idea",
"note": "bridge 'staged for the cameras' (Boorstin + Searle): flag announced photo-ops, launches and ceremonies as pseudo-events"
}
},
{
"id": "epstein_ej",
"name": "Edward Jay Epstein",
"name_ru": "Эдвард Джей Эпстайн",
"years": "1935–2024",
"wiki": "https://en.wikipedia.org/wiki/Edward_Jay_Epstein",
"zone": "side_effects",
"idea": {
"en": "'News from Nowhere' (1973): television news is shaped by budgets, crew logistics and a pre-set story line, not only by the event.",
"ru": "«Новости из ниоткуда» (1973): телевизионную новость формируют бюджет, логистика съёмочных групп и заранее заданная «история», а не только событие.",
"de": "„News from Nowhere“ (1973)."
},
"rule": "Where only one crew or outlet was present, say that the picture depends on where they could be.",
"needs": {
"code": "covered",
"note": "applied: few-voices line — one crew, one picture"
}
},
{
"id": "rosten",
"name": "Leo Rosten",
"name_ru": "Лео Ростен",
"years": "1908–1997",
"wiki": "https://en.wikipedia.org/wiki/Leo_Rosten",
"zone": "rumour_vs_fact",
"idea": {
"en": "'The Washington Correspondents' (1937): capital news depends heavily on official sources and the outlet's own stance.",
"ru": "«Вашингтонские корреспонденты» (1937): столичная новость сильно зависит от чиновников-источников и позиции своей редакции.",
"de": "„The Washington Correspondents“ (1937)."
},
"rule": "Name the official source behind a capital story and look for a non-official one.",
"needs": {
"code": "covered",
"note": "applied: first-source and state-media lines"
}
},
{
"id": "merton",
"name": "Robert K. Merton",
"name_ru": "Роберт Мертон",
"years": "1910–2003",
"wiki": "https://en.wikipedia.org/wiki/Robert_K._Merton",
"zone": "look_alike",
"idea": {
"en": "'Mass Communication, Popular Taste and Organized Social Action' (Lazarsfeld and Merton, 1948): media coverage itself confers status — being covered makes something look important.",
"ru": "«Массовая коммуникация, вкусы и организованное действие» (Лазарсфельд и Мертон, 1948): само освещение придаёт статус — то, о чём пишут, кажется важным.",
"de": "Statuszuweisung durch Medien (1948)."
},
"rule": "Coverage is not proof of significance; say what makes the story matter apart from being covered.",
"needs": {
"code": "covered",
"note": "the Kasperson sensor: coverage is not proof",
"covered_by": "kasperson"
}
},
{
"id": "lazarsfeld",
"name": "Paul Lazarsfeld",
"name_ru": "Пол Лазарсфельд",
"years": "1901–1976",
"wiki": "https://en.wikipedia.org/wiki/Paul_Lazarsfeld",
"zone": "one_model",
"idea": {
"en": "'The People's Choice' (Lazarsfeld, Berelson and Gaudet, 1944): campaigns mostly reinforce existing views; influence flows through opinion leaders.",
"ru": "«Выбор народа» (Лазарсфельд, Берелсон, Годе, 1944): кампании чаще укрепляют сложившиеся взгляды; влияние идёт через лидеров мнений.",
"de": "„The People's Choice“ (1944)."
},
"rule": "Do not assume a headline changes minds; say who repeats it and to whom.",
"needs": {
"code": "covered",
"note": "the first-source line and the Kasperson sensor",
"covered_by": "kasperson"
}
},
{
"id": "katz_e",
"name": "Elihu Katz",
"name_ru": "Элиху Кац",
"years": "1926–2021",
"wiki": "https://en.wikipedia.org/wiki/Elihu_Katz",
"zone": "side_effects",
"idea": {
"en": "'Personal Influence' (Katz and Lazarsfeld, 1955): messages reach people through personal opinion leaders, not only directly.",
"ru": "«Личное влияние» (Кац и Лазарсфельд, 1955): сообщение доходит до людей через знакомых лидеров мнений, а не только напрямую.",
"de": "„Personal Influence“ (1955)."
},
"rule": "A story's reach includes retellings by trusted people; track the first source, not the loudest relay.",
"needs": {
"code": "covered",
"note": "the first-source line and the Kasperson sensor",
"covered_by": "kasperson"
}
},
{
"id": "berelson",
"name": "Bernard Berelson",
"name_ru": "Бернард Берелсон",
"years": "1912–1979",
"wiki": "https://en.wikipedia.org/wiki/Bernard_Berelson",
"zone": "own_limits",
"idea": {
"en": "'What \"Missing the Newspaper\" Means' (1949): people read papers partly out of ritual — reading is not the same as learning.",
"ru": "«Что значит „скучать по газете“» (1949): газету читают и по привычке, как ритуал — прочитать ещё не значит узнать.",
"de": "„What Missing the Newspaper Means“ (1949)."
},
"rule": "Do not assume the audience took in the facts because it saw the headline; repeat the key fact plainly.",
"needs": {
"code": "covered",
"note": "applied: hosts repeat the key fact plainly"
}
},
{
"id": "gerbner",
"name": "George Gerbner",
"name_ru": "Джордж Гербнер",
"years": "1919–2005",
"wiki": "https://en.wikipedia.org/wiki/George_Gerbner",
"zone": "measurement_error",
"idea": {
"en": "'Living with Television: The Violence Profile' (Gerbner and Gross, 1976): heavy viewers see the world as more dangerous than statistics show.",
"ru": "«Жизнь с телевидением: профиль насилия» (Гербнер и Гросс, 1976): кто много смотрит, видит мир опаснее, чем по статистике.",
"de": "„Living with Television“ (1976)."
},
"rule": "Check the feeling of danger a news stream creates against base-rate statistics.",
"needs": {
"code": "needs_idea",
"note": "bridge 'the stream feels more dangerous' (Gerbner + Pareto + base rates): compare radar alarm levels with base-rate statistics"
}
},
{
"id": "greenberg_b",
"name": "Bradley S. Greenberg",
"name_ru": "Брэдли Гринберг",
"years": "1934–2018",
"wiki": "https://en.wikipedia.org/wiki/Bradley_S._Greenberg",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Person-to-Person Communication in the Diffusion of News Events' (1964): for the biggest stories many people first hear from others, with distortions.",
"ru": "«Межличностная передача в распространении новостей» (1964): о самых громких событиях многие узнают сначала от людей, с искажениями.",
"de": "Nachrichtendiffusion (1964)."
},
"rule": "For a big breaking story, expect early retellings to be distorted; anchor on the first written report.",
"needs": {
"code": "covered",
"note": "the first-source line anchors on the first written report"
}
},
{
"id": "huff",
"name": "Darrell Huff",
"name_ru": "Даррелл Хафф",
"years": "1913–2001",
"wiki": "https://en.wikipedia.org/wiki/Darrell_Huff",
"zone": "measurement_error",
"idea": {
"en": "'How to Lie with Statistics' (1954): a sample with built-in bias gives a confident but wrong figure.",
"ru": "«Как лгать при помощи статистики» (1954): выборка со встроенным смещением даёт уверенную, но неверную цифру.",
"de": "„How to Lie with Statistics“ (1954)."
},
"rule": "Before repeating a poll figure, ask who was sampled and how.",
"needs": {
"code": "covered",
"note": "applied: passport poll line (who was asked, how many, margin of error)"
}
},
{
"id": "meyer_p",
"name": "Philip Meyer",
"name_ru": "Филип Мейер",
"years": "1930–2023",
"wiki": "https://en.wikipedia.org/wiki/Philip_Meyer",
"zone": "measurement_error",
"idea": {
"en": "'Precision Journalism' (1973): a number in the news must be checked by its method — when, how and whom, and with what margin of error.",
"ru": "«Точная журналистика» (1973): цифру в новости проверяют методом — когда, как и кого опрашивали, какова погрешность.",
"de": "„Precision Journalism“ (1973)."
},
"rule": "Report a survey figure together with its method and margin of error.",
"needs": {
"code": "covered",
"note": "applied: passport poll line (method and margin of error)"
}
},
{
"id": "macdougall",
"name": "Curtis D. MacDougall",
"name_ru": "Кёртис Макдугалл",
"years": "1903–1985",
"wiki": "https://en.wikipedia.org/wiki/Curtis_D._MacDougall",
"zone": "own_limits",
"idea": {
"en": "'Hoaxes' (1940): the press confidently prints falsehoods and seldom corrects them loudly.",
"ru": "«Мистификации» (1940): пресса уверенно печатает ложное и редко громко исправляет.",
"de": "„Hoaxes“ (1940)."
},
"rule": "Look for whether a correction was published, and give it the same prominence as the claim.",
"needs": {
"code": "covered",
"note": "the Harman sensor looks for corrections after 72 hours",
"covered_by": "harman"
}
},
{
"id": "osborn",
"name": "Albert S. Osborn",
"name_ru": "Альберт Осборн",
"years": "1855–1946",
"wiki": "https://en.wikipedia.org/wiki/Albert_S._Osborn",
"zone": "measurement_error",
"idea": {
"en": "'Questioned Documents' (1910): disputed handwriting is compared with enough known genuine samples, allowing for their natural variation — one similar sample is not enough.",
"ru": "«Спорные документы» (1910): спорный почерк сравнивают с достаточным числом заведомо подлинных образцов с учётом их изменчивости — одного похожего мало.",
"de": "„Questioned Documents“ (1910)."
},
"rule": "Check a quote against several verified statements of the source, not against one that sounds similar.",
"needs": {
"code": "covered",
"note": "applied: quote-out-of-context line asks whose words and where they are from"
}
},
{
"id": "mccrone",
"name": "Walter McCrone",
"name_ru": "Уолтер Маккроун",
"years": "1916–2002",
"wiki": "https://en.wikipedia.org/wiki/Walter_McCrone",
"zone": "stale_data",
"idea": {
"en": "Analysis of the Vinland Map for Yale (1974): the ink contained anatase, a pigment made only from the 1920s — material that could not exist at the claimed date.",
"ru": "Анализ «Карты Винланда» для Йеля (1974): в чернилах нашёлся анатаз, пигмент 1920-х годов, — материал, которого не могло быть на заявленную дату.",
"de": "Analyse der Vinland-Karte (1974)."
},
"rule": "Ask whether every detail of a found document — material, term, format — was possible at its claimed date.",
"needs": {
"code": "covered",
"note": "applied: found-document line (date, wording, origin); passport now flags dated artefacts such as '1440 map'"
}
},
{
"id": "langlois",
"name": "Charles-Victor Langlois and Charles Seignobos",
"name_ru": "Шарль-Виктор Ланглуа и Шарль Сеньобос",
"years": "1863–1929",
"wiki": "https://en.wikipedia.org/wiki/Charles-Victor_Langlois",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Introduction aux études historiques' (1898): first external criticism — who made the document, when and where it came from — then criticism of its content.",
"ru": "«Введение в изучение истории» (1898): сначала внешняя критика — кто, когда и откуда, — потом критика содержания.",
"de": "„Introduction aux études historiques“ (1898)."
},
"rule": "Before retelling a 'find', establish where the document came from and the chain it passed through.",
"needs": {
"code": "covered",
"note": "applied: found-document and first-source lines"
}
},
{
"id": "bernheim",
"name": "Ernst Bernheim",
"name_ru": "Эрнст Бернгейм",
"years": "1850–1942",
"wiki": "https://en.wikipedia.org/wiki/Ernst_Bernheim",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Lehrbuch der historischen Methode' (1889): remains of an event (documents, objects) are distinguished from traditions about it (retellings); a retelling is weaker evidence.",
"ru": "«Учебник исторического метода» (1889): остатки события (документы, вещи) отличают от преданий о нём (пересказов); пересказ — более слабое свидетельство.",
"de": "„Lehrbuch der historischen Methode“ (1889)."
},
"rule": "'According to someone' is weaker than 'according to the document'; say which one the story rests on.",
"needs": {
"code": "covered",
"note": "applied: 'according to' and 'reportedly' read as claims (Searle)"
}
},
{
"id": "bloch",
"name": "Marc Bloch",
"name_ru": "Марк Блок",
"years": "1886–1944",
"wiki": "https://en.wikipedia.org/wiki/Marc_Bloch",
"zone": "rumour_vs_fact",
"idea": {
"en": "'The Historian's Craft' (published 1949): the most reliable witnesses are 'witnesses in spite of themselves' — sources that did not set out to tell anything.",
"ru": "«Ремесло историка» (издано в 1949): надёжнее всего «свидетели поневоле» — источники, которые не собирались ничего сообщать.",
"de": "„Apologie pour l'histoire“ (1949)."
},
"rule": "Give more weight to incidental traces — data, timetables, logs — than to statements made for effect.",
"needs": {
"code": "needs_idea",
"note": "bridge 'witnesses in spite of themselves' (Bloch + Wikipedia attention + volatility): incidental data traces as a check on statements"
}
},
{
"id": "nida",
"name": "Eugene Nida",
"name_ru": "Юджин Найда",
"years": "1914–2011",
"wiki": "https://en.wikipedia.org/wiki/Eugene_Nida",
"zone": "look_alike",
"idea": {
"en": "'Toward a Science of Translating' (1964): word-for-word correspondence can shift the meaning; translate the meaning.",
"ru": "«К науке о переводе» (1964): дословное соответствие может сдвинуть смысл; переводить нужно смысл.",
"de": "„Toward a Science of Translating“ (1964)."
},
"rule": "In a translated story, check what the original term meant in the source language.",
"needs": {
"code": "covered",
"note": "applied: passport translation line (quote the original, compare language versions)"
}
},
{
"id": "reiss",
"name": "Katharina Reiss",
"name_ru": "Катарина Райс",
"years": "1923–2018",
"wiki": "https://en.wikipedia.org/wiki/Katharina_Reiss",
"zone": "look_alike",
"idea": {
"en": "'Möglichkeiten und Grenzen der Übersetzungskritik' (1971): a translation can only be judged against the original, allowing for the type and purpose of the text.",
"ru": "«Возможности и границы критики перевода» (1971): перевод оценивают только сравнением с оригиналом, с учётом типа и цели текста.",
"de": "„Möglichkeiten und Grenzen der Übersetzungskritik“ (1971)."
},
"rule": "When language versions of a story differ, find the original and compare.",
"needs": {
"code": "covered",
"note": "applied: /api/v1/reiss and get_reiss compare the English, German and Russian headlines of one story (speech act, numbers, loaded words)"
}
},
{
"id": "newmark",
"name": "Peter Newmark",
"name_ru": "Питер Ньюмарк",
"years": "1916–2011",
"wiki": "https://en.wikipedia.org/wiki/Peter_Newmark",
"zone": "look_alike",
"idea": {
"en": "'Approaches to Translation' (1981): semantic translation stays with the original, communicative translation with the reader.",
"ru": "«Подходы к переводу» (1981): семантический перевод держится оригинала, коммуникативный — читателя.",
"de": "„Approaches to Translation“ (1981)."
},
"rule": "A close quote and a reader-friendly paraphrase are different things; the second is already an interpretation.",
"needs": {
"code": "covered",
"note": "applied: passport translation line"
}
},
{
"id": "chukovsky",
"name": "Korney Chukovsky",
"name_ru": "Корней Чуковский",
"years": "1882–1969",
"wiki": "https://en.wikipedia.org/wiki/Korney_Chukovsky",
"zone": "look_alike",
"idea": {
"en": "'Высокое искусство' (1941; 'Принципы художественного перевода', 1919): literalism distorts meaning, and translators write their own style into the text.",
"ru": "«Высокое искусство» (1941; «Принципы художественного перевода», 1919): буквализм искажает смысл, а переводчик вписывает в текст свой стиль.",
"de": "„Hohe Kunst“ (1941)."
},
"rule": "Compare the tone and evaluative words of a translation with the original.",
"needs": {
"code": "covered",
"note": "applied: loaded-word line in three languages (tone)"
}
},
{
"id": "montgomery_rh",
"name": "Robert H. Montgomery",
"name_ru": "Роберт Монтгомери",
"years": "1872–1953",
"wiki": "https://en.wikipedia.org/wiki/Robert_Hiester_Montgomery",
"zone": "measurement_error",
"idea": {
"en": "'Auditing Theory and Practice' (1912): assets are verified independently, not only from the company's own papers.",
"ru": "«Теория и практика аудита» (1912): активы проверяют независимо, а не только по бумагам компании.",
"de": "„Auditing Theory and Practice“ (1912)."
},
"rule": "Confirm a figure a company gives about itself with an independent source.",
"needs": {
"code": "covered",
"note": "applied: company self-claims ('declared sound') read as claims"
}
},
{
"id": "ripley",
"name": "William Z. Ripley",
"name_ru": "Уильям Рипли",
"years": "1867–1941",
"wiki": "https://en.wikipedia.org/wiki/William_Z._Ripley",
"zone": "measurement_error",
"idea": {
"en": "'Main Street and Wall Street' (1927): holding structures without full audited accounts hide the real position.",
"ru": "«Мейн-стрит и Уолл-стрит» (1927): холдинговые схемы без полной проверенной отчётности скрывают настоящее положение.",
"de": "„Main Street and Wall Street“ (1927)."
},
"rule": "'Sound' without published audited accounts is a claim, not a fact.",
"needs": {
"code": "covered",
"note": "applied: 'declared sound / solvent' read as a claim, not a fact"
}
},
{
"id": "briloff",
"name": "Abraham J. Briloff",
"name_ru": "Абрахам Брилофф",
"years": "1917–2013",
"wiki": "https://en.wikipedia.org/wiki/Abraham_J._Briloff",
"zone": "measurement_error",
"idea": {
"en": "'Unaccountable Accounting' (1972): profit can be 'drawn' by lawful choices of accounting methods.",
"ru": "«Неподотчётный учёт» (1972): прибыль можно «нарисовать» законным выбором учётных приёмов.",
"de": "„Unaccountable Accounting“ (1972)."
},
"rule": "In 'record profit' news, look for the accounting standard and one-off items.",
"needs": {
"code": "covered",
"note": "applied: extraordinary-claim line (record profit + few outlets)"
}
},
{
"id": "gilbert_gk",
"name": "Grove Karl Gilbert",
"name_ru": "Гроув Карл Гилберт",
"years": "1843–1918",
"wiki": "https://en.wikipedia.org/wiki/Grove_Karl_Gilbert",
"zone": "answer_cost",
"idea": {
"en": "'Finley's Tornado Predictions' (1884): a forecaster who always says 'no tornado' scores a high hit rate; skill must be measured against chance.",
"ru": "«Прогнозы торнадо Финли» (1884): прогноз «торнадо не будет» всегда даёт высокий процент попаданий; мастерство надо мерить с поправкой на случайность.",
"de": "„Finley's Tornado Predictions“ (1884)."
},
"rule": "Judge a forecaster by skill above chance over the whole record, not by the share of hits.",
"needs": {
"code": "covered",
"note": "the Pearson sensor and Brier score judge forecasts by skill, not hit share",
"covered_by": "pearson"
}
},
{
"id": "brinton",
"name": "Willard C. Brinton",
"name_ru": "Уиллард Бринтон",
"years": "1880–1957",
"wiki": "https://en.wikipedia.org/wiki/Willard_C._Brinton",
"zone": "measurement_error",
"idea": {
"en": "'Graphic Methods for Presenting Facts' (1914): a scale starts at zero; comparing areas instead of lengths exaggerates differences.",
"ru": "«Графические методы представления фактов» (1914): шкала начинается с нуля; сравнение площадями вместо длин преувеличивает разницу.",
"de": "„Graphic Methods for Presenting Facts“ (1914)."
},
"rule": "Check where the zero is on a chart and whether areas stand in for lengths.",
"needs": {
"code": "covered",
"note": "the Baird sensor checks scale and units",
"covered_by": "baird"
}
},
{
"id": "bertin",
"name": "Jacques Bertin",
"name_ru": "Жак Бертен",
"years": "1918–2010",
"wiki": "https://en.wikipedia.org/wiki/Jacques_Bertin",
"zone": "measurement_error",
"idea": {
"en": "'Sémiologie graphique' (1967): size is for quantity, hue for difference in kind — not for 'more or less'.",
"ru": "«Графическая семиология» (1967): размер — для количества, оттенок цвета — для различия по роду, а не для «больше-меньше».",
"de": "„Sémiologie graphique“ (1967)."
},
"rule": "If a map uses hue to mean 'more or less', ask for the numbers.",
"needs": {
"code": "covered",
"note": "the Baird sensor checks scale and units",
"covered_by": "baird"
}
},
{
"id": "turner_ba",
"name": "Barry A. Turner",
"name_ru": "Барри Тёрнер",
"years": "1937–1995",
"wiki": "https://mdpi.com/2313-576X/9/4/68",
"zone": "side_effects",
"idea": {
"en": "'Man-made Disasters' (1978): a disaster has an incubation period — small signals that contradict the accepted picture pile up unnoticed for months or years.",
"ru": "«Рукотворные катастрофы» (1978): у катастрофы есть инкубационный период — мелкие сигналы, противоречащие привычной картине, месяцами и годами копятся незамеченными.",
"de": "„Man-made Disasters“ (1978): Katastrophen haben eine Inkubationszeit unbemerkter Warnsignale."
},
"rule": "A 'sudden' crisis usually had earlier signals; look for them before calling it sudden.",
"needs": {
"code": "needs_idea",
"note": "incubation: look back in radar_life for earlier headlines that hinted at a later crisis"
}
},
{
"id": "rasmussen_j",
"name": "Jens Rasmussen",
"name_ru": "Йенс Расмуссен",
"years": "1926–2018",
"wiki": "https://en.wikipedia.org/wiki/Jens_Rasmussen_(human_factors_expert)",
"zone": "side_effects",
"idea": {
"en": "'Risk management in a dynamic society' (1997): pressure for efficiency and less effort makes a system drift, step by step, toward the edge of safe operation.",
"ru": "«Управление риском в динамичном обществе» (1997): давление экономии и меньших усилий шаг за шагом сдвигает систему к границе безопасной работы.",
"de": "„Risk management in a dynamic society“ (1997): Effizienzdruck lässt Systeme schrittweise an die Sicherheitsgrenze driften."
},
"rule": "A long calm under cost pressure is not proof of safety; ask how close to the edge the system has drifted.",
"needs": {
"code": "covered",
"note": "the Pareto sensor and radar noise show that long calm does not exclude big jumps",
"covered_by": "pareto"
}
},
{
"id": "wildavsky",
"name": "Aaron Wildavsky",
"name_ru": "Аарон Уилдавски",
"years": "1930–1993",
"wiki": "https://en.wikipedia.org/wiki/Aaron_Wildavsky",
"zone": "side_effects",
"idea": {
"en": "'Searching for Safety' (1988): safety comes both from anticipation and from resilience; removing every small failure can weaken the ability to cope with a large one.",
"ru": "«В поисках безопасности» (1988): безопасность даёт и предупреждение, и устойчивость; устранив все мелкие сбои, можно ослабить способность справиться с крупным.",
"de": "„Searching for Safety“ (1988): Vorbeugung und Widerstandskraft; wer jeden kleinen Fehler ausschließt, schwächt die Anpassung."
},
"rule": "When a measure promises to remove a risk entirely, ask what it does to the system's ability to recover.",
"needs": {
"code": "needs_idea",
"note": "resilience vs anticipation: host rule candidate"
}
},
{
"id": "starr_c",
"name": "Chauncey Starr",
"name_ru": "Чонси Старр",
"years": "1912–2007",
"wiki": "https://en.wikipedia.org/wiki/Chauncey_Starr",
"zone": "answer_cost",
"idea": {
"en": "'Social Benefit versus Technological Risk' (Science, 1969): people accept far higher risks they choose themselves than risks imposed on them, at similar benefit.",
"ru": "«Общественная польза против технологического риска» (Science, 1969): риск, выбранный самим человеком, люди принимают в разы охотнее, чем навязанный, при сопоставимой пользе.",
"de": "„Social Benefit versus Technological Risk“ (1969): Freiwillige Risiken werden weit eher akzeptiert als auferlegte."
},
"rule": "Compare risks per hour of exposure, and say whether a risk is chosen or imposed — the public reaction depends on it.",
"needs": {
"code": "needs_idea",
"note": "chosen vs imposed risk: could split the Kasperson amplification by risk type"
}
},
{
"id": "siebert_h",
"name": "Horst Siebert",
"name_ru": "Хорст Зиберт",
"years": "1938–2009",
"wiki": "https://de.wikipedia.org/wiki/Horst_Siebert",
"zone": "side_effects",
"idea": {
"en": "'Der Kobra-Effekt' (2001): an incentive or ban designed without regard to how people respond invites them to game the rule and can worsen the original problem.",
"ru": "«Эффект кобры» (2001): стимул или запрет, придуманный без учёта того, как ответят люди, побуждает обыгрывать само правило и может усугубить исходную проблему.",
"de": "„Der Kobra-Effekt“ (2001): Anreize ohne Blick auf das Verhalten verschlimmern das Problem."
},
"rule": "When a reward or ban is announced, ask how people can game it before reporting the intended effect.",
"needs": {
"code": "covered",
"note": "applied: host rule — when a reward, subsidy, quota, ban or target is announced, ask how it can be gamed before the intended effect"
}
},
{
"id": "adams_j",
"name": "John Adams",
"name_ru": "Джон Адамс",
"years": "1938–2024",
"wiki": "https://en.wikipedia.org/wiki/John_Adams_(geographer)",
"zone": "side_effects",
"idea": {
"en": "'Risk' (1995), the risk thermostat: people adjust their behaviour to the risk they feel, so a safety measure can be partly used up by riskier behaviour.",
"ru": "«Риск» (1995), «термостат риска»: люди подстраивают поведение под ощущаемую опасность, и защитная мера может частично «съедаться» более рискованным поведением.",
"de": "„Risk“ (1995), Risiko-Thermostat: Schutzmaßnahmen werden teils durch riskanteres Verhalten aufgezehrt."
},
"rule": "An announced safety measure is not yet a result; wait for outcomes and ask how behaviour changed.",
"needs": {
"code": "covered",
"note": "applied: Searle reads 'announces measures/controls/bans' as a promise, not a result"
}
},
{
"id": "wilde_g",
"name": "Gerald J. S. Wilde",
"name_ru": "Джеральд Уайлд",
"years": "1932–2019",
"wiki": "https://en.wikipedia.org/wiki/Risk_compensation",
"zone": "side_effects",
"idea": {
"en": "Risk homeostasis ('Target Risk', 1994): people keep a target level of risk; better technology alone shifts behaviour rather than accident rates.",
"ru": "Гомеостаз риска («Целевой риск», 1994): люди держат свой целевой уровень риска; одна лишь лучшая техника меняет поведение, а не частоту аварий.",
"de": "Risikohomöostase („Target Risk“, 1994): Technik allein senkt die Unfallrate kaum."
},
"rule": "Judge a safety measure by outcomes per unit of exposure, not by its intention.",
"needs": {
"code": "covered",
"note": "applied: an announced measure is read as a promise, not an outcome"
}
},
{
"id": "kletz",
"name": "Trevor Kletz",
"name_ru": "Тревор Клетц",
"years": "1922–2013",
"wiki": "https://en.wikipedia.org/wiki/Trevor_Kletz",
"zone": "look_alike",
"idea": {
"en": "'What Went Wrong?' and 'Lessons from Disaster' (1993): organisations have no memory — when people leave, old accidents recur for the same reasons.",
"ru": "«Что пошло не так?» и «Уроки катастроф» (1993): у организаций нет памяти — когда люди уходят, старые аварии повторяются по тем же причинам.",
"de": "„Lessons from Disaster“ (1993): Organisationen haben kein Gedächtnis — alte Unfälle wiederholen sich."
},
"rule": "Before calling an accident new or unprecedented, look for the earlier one with the same cause.",
"needs": {
"code": "covered",
"note": "applied: extraordinary-claim and 'first by what definition?' lines"
}
},
{
"id": "white_gf",
"name": "Gilbert F. White",
"name_ru": "Гилберт Уайт",
"years": "1911–2006",
"wiki": "https://en.wikipedia.org/wiki/Gilbert_F._White",
"zone": "side_effects",
"idea": {
"en": "'Human Adjustment to Floods' (1945): levees give a sense of safety, building moves into the floodplain, and losses from the rarer big flood grow (the levee effect).",
"ru": "«Приспособление человека к наводнениям» (1945): дамбы дают чувство безопасности, застройка идёт в пойму, и ущерб от редкого большого паводка растёт («эффект дамбы»).",
"de": "„Human Adjustment to Floods“ (1945): Deiche locken Bebauung in die Aue — der seltene große Schaden wächst."
},
"rule": "Protection against frequent small losses can raise the rare large one; report both.",
"needs": {
"code": "covered",
"note": "applied: 'who else pays' rule names the losses outside the intended effect"
}
},
{
"id": "shewhart",
"name": "Walter A. Shewhart",
"name_ru": "Уолтер Шухарт",
"years": "1891–1967",
"wiki": "https://en.wikipedia.org/wiki/Walter_A._Shewhart",
"zone": "measurement_error",
"idea": {
"en": "'Economic Control of Quality of Manufactured Product' (1931), the control chart: tell the chance variation of a stable process from an assignable (special) cause.",
"ru": "«Экономический контроль качества продукции» (1931), контрольная карта: отличай случайный разброс стабильного процесса от особой причины.",
"de": "„Economic Control of Quality“ (1931): zufällige Streuung von besonderen Ursachen unterscheiden."
},
"rule": "A reading inside the usual band is not yet a signal; name the band before calling a change.",
"needs": {
"code": "covered",
"note": "the Shewhart sensor (/api/v1/shewhart) sums each radar's deviations from its own mean over 48 h (CUSUM) and flags a quiet lasting shift; radar_noise in the track record names the usual daily band",
"covered_by": "shewhart"
}
},
{
"id": "deming",
"name": "W. Edwards Deming",
"name_ru": "Уильям Эдвардс Деминг",
"years": "1900–1993",
"wiki": "https://en.wikipedia.org/wiki/W._Edwards_Deming",
"zone": "side_effects",
"idea": {
"en": "'The New Economics' (1993), the funnel experiment: adjusting a stable process after every deviation makes the spread larger, not smaller.",
"ru": "«Новая экономика» (1993), эксперимент с воронкой: если подкручивать стабильный процесс после каждого отклонения, разброс растёт, а не падает.",
"de": "„The New Economics“ (1993), Trichterexperiment: Nachjustieren nach jeder Abweichung vergrößert die Streuung."
},
"rule": "Do not change a threshold or a position after every single deviation; fix the rule in advance.",
"needs": {
"code": "covered",
"note": "applied: a radar jump counts only if it holds for 2 hours; alarm thresholds are fixed in advance"
}
},
{
"id": "juran",
"name": "Joseph M. Juran",
"name_ru": "Джозеф Джуран",
"years": "1904–2008",
"wiki": "https://en.wikipedia.org/wiki/Joseph_M._Juran",
"zone": "answer_cost",
"idea": {
"en": "'Quality Control Handbook' (1951): he applied the Pareto principle to quality — the vital few causes behind most of the defects.",
"ru": "«Справочник по контролю качества» (1951): применил принцип Парето к качеству — немногие важные причины дают большую часть брака.",
"de": "„Quality Control Handbook“ (1951): die „lebenswichtigen Wenigen“ verursachen die meisten Fehler."
},
"rule": "Spend checking effort on the few sources that cause most of the errors, not equally on all.",
"needs": {
"code": "covered",
"note": "the Pareto sensor shows the share of movement from the biggest jumps",
"covered_by": "pareto"
}
},
{
"id": "ishikawa",
"name": "Kaoru Ishikawa",
"name_ru": "Каору Исикава",
"years": "1915–1989",
"wiki": "https://en.wikipedia.org/wiki/Kaoru_Ishikawa",
"zone": "one_model",
"idea": {
"en": "'Guide to Quality Control' (1968), the cause-and-effect (fishbone) diagram: lay a symptom out across several classes of possible causes.",
"ru": "«Руководство по контролю качества» (1968), диаграмма «рыбья кость»: раскладывай симптом по нескольким классам возможных причин.",
"de": "„Guide to Quality Control“ (1968), Ursache-Wirkungs-Diagramm."
},
"rule": "Before naming the cause of a move, list several classes of causes and do not stop at the first plausible one.",
"needs": {
"code": "covered",
"note": "applied: several working hypotheses rule for the hosts"
}
},
{
"id": "taguchi",
"name": "Genichi Taguchi",
"name_ru": "Гэнити Тагути",
"years": "1924–2012",
"wiki": "https://en.wikipedia.org/wiki/Genichi_Taguchi",
"zone": "measurement_error",
"idea": {
"en": "'Introduction to Quality Engineering' (1986), the loss function: loss grows as soon as a value leaves its target, even inside the tolerance.",
"ru": "«Введение в инженерию качества» (1986), функция потерь: потери растут, как только значение уходит от цели, даже внутри допуска.",
"de": "„Introduction to Quality Engineering“ (1986), Verlustfunktion."
},
"rule": "'Within limits' is not 'on target'; say how far a reading sits from its usual level.",
"needs": {
"code": "covered",
"note": "applied: level_vs_30d shows where a radar sits in its own 30-day range"
}
},
{
"id": "shingo",
"name": "Shigeo Shingo",
"name_ru": "Сигео Синго",
"years": "1909–1990",
"wiki": "https://en.wikipedia.org/wiki/Shigeo_Shingo",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Zero Quality Control: Source Inspection and the Poka-yoke System' (1986): catch an error at the step where it arises; final inspection is not enough.",
"ru": "«Нулевой контроль качества: проверка у источника и система пока-ёкэ» (1986): ошибку ловят на шаге, где она возникает; финальной приёмки недостаточно.",
"de": "„Zero Quality Control“ (1986): Fehler an der Quelle abfangen, Endkontrolle reicht nicht."
},
"rule": "Check a claim at its first source, not at the last retelling.",
"needs": {
"code": "covered",
"note": "applied: first-source line of the news passport"
}
},
{
"id": "nelson_ls",
"name": "Lloyd S. Nelson",
"name_ru": "Ллойд Нельсон",
"years": "1922–2013",
"wiki": "https://en.wikipedia.org/wiki/Lloyd_S._Nelson",
"zone": "measurement_error",
"idea": {
"en": "'The Shewhart Control Chart — Tests for Special Causes' (Journal of Quality Technology, 1984): a long run on one side of the mean is a signal even when no point leaves the limits.",
"ru": "«Контрольная карта Шухарта — тесты на особые причины» (1984): длинная серия по одну сторону среднего — сигнал, даже если ни одна точка не вышла за границы.",
"de": "„Tests for Special Causes“ (1984): lange Serien auf einer Seite des Mittels sind ein Signal."
},
"rule": "A slow drift can hide inside the usual band; count how long a reading has stayed on one side of its mean.",
"needs": {
"code": "covered",
"note": "applied: run_vs_mean in /api/v1/radars — half-hours in a row on one side of the 30-day mean against past runs"
}
},
{
"id": "akao",
"name": "Yoji Akao",
"name_ru": "Ёдзи Акао",
"years": "1928–2016",
"wiki": "https://en.wikipedia.org/wiki/Yoji_Akao",
"zone": "side_effects",
"idea": {
"en": "Quality function deployment (with Shigeru Mizuno, 1978): first spell out what users need, then choose the measurable characteristic.",
"ru": "Развёртывание функции качества (с Сигэру Мидзуно, 1978): сначала разложи, что нужно пользователю, потом выбирай измеримую характеристику.",
"de": "Quality Function Deployment (1978): erst den Bedarf, dann die Messgröße."
},
"rule": "Do not let a convenient internal metric stand in for what people actually need.",
"needs": {
"code": "needs_idea",
"note": "checked 28.12.2026: the forecast game has 12 answers from 12 players, too few to see whether a score changes answers"
}
},
{
"id": "bradford_sc",
"name": "Samuel C. Bradford",
"name_ru": "Сэмюэл Брэдфорд",
"years": "1878–1948",
"wiki": "https://en.wikipedia.org/wiki/Samuel_C._Bradford",
"zone": "own_limits",
"idea": {
"en": "Bradford's law of scattering ('Documentation', 1948): articles on a subject sit in a small core of journals and a long tail of many others.",
"ru": "Закон рассеяния Брэдфорда («Документация», 1948): статьи по теме собраны в небольшом ядре журналов и длинном хвосте из множества других.",
"de": "Bradfordsches Streuungsgesetz („Documentation“, 1948): Kern weniger Zeitschriften, langer Schwanz vieler."
},
"rule": "Reading only the core outlets misses part of a subject; say how much of the long tail you did not read.",
"needs": {
"code": "covered",
"note": "applied: /api/v1/bradford — outlet zones of the radar headlines and the stories only the tail carried"
}
},
{
"id": "ranganathan",
"name": "S. R. Ranganathan",
"name_ru": "Ш. Р. Ранганатан",
"years": "1892–1972",
"wiki": "https://en.wikipedia.org/wiki/S._R._Ranganathan",
"zone": "one_model",
"idea": {
"en": "'Colon Classification' (1933), faceted classification: describe a subject by several independent facets instead of one fixed tree.",
"ru": "«Классификация двоеточием» (1933), фасетная классификация: описывай предмет по нескольким независимым признакам, а не одним жёстким деревом.",
"de": "„Colon Classification“ (1933): Facetten statt eines starren Baums."
},
"rule": "Do not force a story into one category; tag it by several independent facets (place, actor, kind of event).",
"needs": {
"code": "needs_idea",
"note": "facets for stories (place, actor, kind of event) instead of one radar each"
}
},
{
"id": "otlet",
"name": "Paul Otlet",
"name_ru": "Поль Отле",
"years": "1868–1944",
"wiki": "https://en.wikipedia.org/wiki/Paul_Otlet",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Traité de documentation' (1934): break documents into single facts on cards, each kept with the source it came from.",
"ru": "«Трактат о документации» (1934): разбирай документы на отдельные факты-карточки, и у каждого храни источник.",
"de": "„Traité de documentation“ (1934): einzelne Fakten mit ihrer Quelle festhalten."
},
"rule": "Keep every fact together with where it came from; a fact without its source cannot be checked later.",
"needs": {
"code": "covered",
"note": "the Baird sensor keeps the source and time of every sensor number",
"covered_by": "baird"
}
},
{
"id": "lotka",
"name": "Alfred J. Lotka",
"name_ru": "Альфред Лотка",
"years": "1880–1949",
"wiki": "https://en.wikipedia.org/wiki/Alfred_J._Lotka",
"zone": "measurement_error",
"idea": {
"en": "'The Frequency Distribution of Scientific Productivity' (1926), Lotka's law: about 1/n² as many authors write n papers as write one.",
"ru": "«Частотное распределение научной продуктивности» (1926), закон Лотки: авторов с n статьями примерно в n² раз меньше, чем авторов с одной.",
"de": "„The Frequency Distribution of Scientific Productivity“ (1926), Lotkasches Gesetz."
},
"rule": "A few very active voices produce much of the volume; do not take their share for the whole picture.",
"needs": {
"code": "covered",
"note": "applied: /api/v1/bradford — share of the 5 and 10 most active outlets"
}
},
{
"id": "cleverdon",
"name": "Cyril Cleverdon",
"name_ru": "Сирил Клевердон",
"years": "1914–1997",
"wiki": "https://en.wikipedia.org/wiki/Cyril_Cleverdon",
"zone": "answer_cost",
"idea": {
"en": "The Cranfield experiments and 'On the Inverse Relationship of Recall and Precision' (1972): finding more of what is relevant usually brings more of what is not.",
"ru": "Крэнфилдские эксперименты и «Об обратной связи полноты и точности» (1972): чем больше находишь нужного, тем больше попадает и ненужного.",
"de": "Cranfield-Experimente (1972): Vollständigkeit und Genauigkeit stehen im Gegensatz."
},
"rule": "Say whether a check was tuned to miss little or to raise few false alarms; it cannot do both at once.",
"needs": {
"code": "covered",
"note": "the Pearson sensor counts false alarms and misses separately",
"covered_by": "pearson"
}
},
{
"id": "salton",
"name": "Gerard Salton",
"name_ru": "Джерард Солтон",
"years": "1927–1995",
"wiki": "https://en.wikipedia.org/wiki/Gerard_Salton",
"zone": "look_alike",
"idea": {
"en": "The SMART system and the vector space model (1960s–1970s): documents are compared by weighted shared terms.",
"ru": "Система SMART и векторная модель (1960–1970-е): документы сравнивают по взвешенным общим словам.",
"de": "SMART-System und Vektorraummodell: Vergleich über gewichtete gemeinsame Begriffe."
},
"rule": "Shared words show similar wording, not the same event; check the who, where and when before merging two stories.",
"needs": {
"code": "covered",
"note": "applied: Reiss and the duo dedupe weigh shared words by rarity — common ones count half"
}
},
{
"id": "luhn",
"name": "Hans Peter Luhn",
"name_ru": "Ханс Петер Лун",
"years": "1896–1964",
"wiki": "https://en.wikipedia.org/wiki/Hans_Peter_Luhn",
"zone": "look_alike",
"idea": {
"en": "'The Automatic Creation of Literature Abstracts' (1958): the words that carry a text's topic are of middle frequency; the most common and the rarest say little.",
"ru": "«Автоматическое создание рефератов» (1958): тему текста несут слова средней частоты; самые частые и самые редкие говорят мало.",
"de": "„The Automatic Creation of Literature Abstracts“ (1958): Wörter mittlerer Häufigkeit tragen das Thema."
},
"rule": "Judge what a set of headlines is about by its middle-frequency words, not by the most common ones.",
"needs": {
"code": "needs_idea",
"note": "middle-frequency words for the topic of a radar day"
}
},
{
"id": "lancaster_fw",
"name": "F. Wilfrid Lancaster",
"name_ru": "Ф. Уилфрид Ланкастер",
"years": "1933–2013",
"wiki": "https://en.wikipedia.org/wiki/F._Wilfrid_Lancaster",
"zone": "own_limits",
"idea": {
"en": "'Information Retrieval Systems' (1968): analyse each search failure by its cause — indexing, the query, or the system.",
"ru": "«Системы информационного поиска» (1968): разбирай каждый промах поиска по причине — индексирование, запрос или сама система.",
"de": "„Information Retrieval Systems“ (1968): Fehlschläge nach Ursache analysieren."
},
"rule": "When a check misses, name which part failed — the input, the question, or the method — before changing the method.",
"needs": {
"code": "covered",
"note": "the Harman layers block shows which passport check missed a challenged story",
"covered_by": "harman"
}
},
{
"id": "wigmore",
"name": "John Henry Wigmore",
"name_ru": "Джон Генри Уигмор",
"years": "1863–1943",
"wiki": "https://en.wikipedia.org/wiki/John_Henry_Wigmore",
"zone": "rumour_vs_fact",
"idea": {
"en": "'The Problem of Proof' (1913) and his evidence charts: lay out every step from what was observed to the conclusion, so each link can be checked.",
"ru": "«Проблема доказывания» (1913) и схемы доказательств: разложи путь от наблюдения до вывода по звеньям, чтобы проверить каждое.",
"de": "„The Problem of Proof“ (1913), Beweisdiagramme: jeden Schritt vom Beobachteten zum Schluss sichtbar machen."
},
"rule": "Show the chain from what someone saw to what the headline says, and name the weakest link.",
"needs": {
"code": "covered",
"note": "applied: chain block of the news passport — links from event to headline and the weakest one"
}
},
{
"id": "toulmin",
"name": "Stephen Toulmin",
"name_ru": "Стивен Тулмин",
"years": "1922–2009",
"wiki": "https://en.wikipedia.org/wiki/Stephen_Toulmin",
"zone": "own_limits",
"idea": {
"en": "'The Uses of Argument' (1958): an argument has data, a warrant, a qualifier and conditions of rebuttal under which it no longer holds.",
"ru": "«Способы аргументации» (1958): у довода есть данные, основание, оговорка и условия, при которых он перестаёт действовать.",
"de": "„The Uses of Argument“ (1958): Daten, Schlussregel, Einschränkung, Ausnahmen."
},
"rule": "State the qualifier and what would make the conclusion fail, not only the conclusion.",
"needs": {
"code": "covered",
"note": "applied: host rule 'say what is not in the calculation' and the passport's say lines"
}
},
{
"id": "cohen_lj",
"name": "L. Jonathan Cohen",
"name_ru": "Л. Джонатан Коэн",
"years": "1923–2006",
"wiki": "https://en.wikipedia.org/wiki/L._Jonathan_Cohen",
"zone": "own_limits",
"idea": {
"en": "'The Probable and the Provable' (1977): besides a probability, ask how many relevant tests a claim has survived — its weight of support.",
"ru": "«Вероятное и доказуемое» (1977): кроме вероятности, спроси, сколько относящихся к делу проверок утверждение выдержало.",
"de": "„The Probable and the Provable“ (1977): wie viele einschlägige Prüfungen eine Behauptung überstanden hat."
},
"rule": "A plausible claim that faced no independent check is weakly supported; count the checks it survived.",
"needs": {
"code": "covered",
"note": "passport confidence uses independent outlets (voices), not repetition",
"covered_by": "kasperson"
}
},
{
"id": "jeffreys",
"name": "Harold Jeffreys",
"name_ru": "Гарольд Джеффрис",
"years": "1891–1989",
"wiki": "https://en.wikipedia.org/wiki/Harold_Jeffreys",
"zone": "measurement_error",
"idea": {
"en": "'Theory of Probability' (1939): how much evidence shifts the odds between two hypotheses, on a fixed scale — a factor below about 3 is barely worth mentioning.",
"ru": "«Теория вероятностей» (1939): насколько свидетельство меняет шансы двух гипотез, по постоянной шкале — множитель меньше примерно 3 едва стоит упоминания.",
"de": "„Theory of Probability“ (1939): Bayes-Faktor auf fester Skala — unter etwa 3 kaum erwähnenswert."
},
"rule": "Say how strongly new evidence favours one explanation over another, and call weak evidence weak.",
"needs": {
"code": "needs_idea",
"note": "a fixed verbal scale for how strongly a sensor reading favours one reading over another"
}
},
{
"id": "frank_j",
"name": "Jerome Frank",
"name_ru": "Джером Фрэнк",
"years": "1889–1957",
"wiki": "https://en.wikipedia.org/wiki/Jerome_Frank",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Courts on Trial' (1949), fact-skepticism: a finding of fact rests on what witnesses perceived, remembered and told, and each step can err.",
"ru": "«Суды под судом» (1949), скептицизм фактов: установленный факт держится на том, что свидетели увидели, запомнили и рассказали, и ошибиться можно на каждом шаге.",
"de": "„Courts on Trial“ (1949): Tatsachenfeststellung hängt an Wahrnehmung, Gedächtnis und Bericht."
},
"rule": "Separate what happened, what a witness perceived and what was later reported.",
"needs": {
"code": "covered",
"note": "applied: Searle speech act separates event from statement; first-source line"
}
},
{
"id": "polya",
"name": "George Pólya",
"name_ru": "Дьёрдь Пойа",
"years": "1887–1985",
"wiki": "https://en.wikipedia.org/wiki/George_P%C3%B3lya",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Mathematics and Plausible Reasoning' (1954): a verified consequence makes a conjecture more credible — much more if that consequence was unlikely without it.",
"ru": "«Математика и правдоподобные рассуждения» (1954): подтверждённое следствие делает догадку правдоподобнее — намного больше, если без неё оно было бы маловероятным.",
"de": "„Mathematik und plausibles Schließen“ (1954): eine überraschende bestätigte Folgerung wiegt mehr."
},
"rule": "A confirmation that was expected anyway adds little; an unlikely one that came true adds much.",
"needs": {
"code": "needs_idea",
"note": "surprising confirmations: a story confirmed by an outlet that usually disagrees weighs more"
}
},
{
"id": "lundberg_f",
"name": "Filip Lundberg",
"name_ru": "Филип Лундберг",
"years": "1876–1965",
"wiki": "https://en.wikipedia.org/wiki/Filip_Lundberg",
"zone": "answer_cost",
"idea": {
"en": "Collective risk theory (1903), the Lundberg inequality: the probability of ruin falls exponentially as the reserve grows relative to the risk taken — and rises sharply as the share of capital at risk grows.",
"ru": "Коллективная теория риска (1903), неравенство Лундберга: вероятность разорения падает экспоненциально с ростом резерва относительно принятого риска — и резко растёт с долей капитала под риском.",
"de": "Kollektive Risikotheorie (1903), Lundberg-Ungleichung: Ruinwahrscheinlichkeit fällt exponentiell mit der Reserve."
},
"rule": "Ruin depends on the share of capital at risk, not on being right on average; a larger share raises it far faster than linearly.",
"needs": {
"code": "covered",
"note": "applied: ruin block of /api/v1/crypto-passport — capital left after k losses at 0.5 / 1 / 2 / 5% risk and the longest run of falling days"
}
},
{
"id": "gumbel",
"name": "Emil Julius Gumbel",
"name_ru": "Эмиль Юлиус Гумбель",
"years": "1891–1966",
"wiki": "https://en.wikipedia.org/wiki/Emil_Julius_Gumbel",
"zone": "measurement_error",
"idea": {
"en": "'Statistics of Extremes' (1958): extremes follow their own laws; the longer the period, the larger the largest value to expect (return periods).",
"ru": "«Статистика экстремальных значений» (1958): у крайних значений свои законы; чем длиннее период, тем больше ожидаемый максимум (периоды повторяемости).",
"de": "„Statistics of Extremes“ (1958): je länger der Zeitraum, desto größer das zu erwartende Maximum."
},
"rule": "The worst move in a short history is not the worst case; say how long the record is.",
"needs": {
"code": "covered",
"note": "the Pareto sensor reports the largest jump against the median; crypto history starts 12.11.2026",
"covered_by": "pareto"
}
},
{
"id": "borch",
"name": "Karl Borch",
"name_ru": "Карл Борх",
"years": "1919–1986",
"wiki": "https://en.wikipedia.org/wiki/Karl_H._Borch",
"zone": "answer_cost",
"idea": {
"en": "'The Economics of Uncertainty' (1968) and Borch's theorem on reinsurance: a large risk is best shared among several holders so that no single one carries a loss it cannot survive.",
"ru": "«Экономика неопределённости» (1968) и теорема Борха о перестраховании: крупный риск лучше разделить между несколькими держателями, чтобы ни один не нёс убытка, которого не переживёт.",
"de": "„The Economics of Uncertainty“ (1968), Borch-Theorem: große Risiken auf mehrere Träger verteilen."
},
"rule": "Do not let one position or one source carry a loss the whole cannot survive.",
"needs": {
"code": "needs_idea",
"note": "concentration of exposure across coins in the crypto passport"
}
},
{
"id": "steffensen",
"name": "Johan Frederik Steffensen",
"name_ru": "Йохан Фредерик Стеффенсен",
"years": "1873–1961",
"wiki": "https://en.wikipedia.org/wiki/Johan_Frederik_Steffensen",
"zone": "measurement_error",
"idea": {
"en": "'Interpolation' (1927): the error of an interpolation formula grows towards the edges of the table and beyond them.",
"ru": "«Интерполяция» (1927): ошибка формулы интерполяции растёт к краям таблицы и за ними.",
"de": "„Interpolation“ (1927): der Fehler wächst zu den Rändern der Tafel hin."
},
"rule": "Estimates at the edge of the data are the least reliable; say when a reading lies outside the range seen so far.",
"needs": {
"code": "covered",
"note": "applied: level_vs_30d gives min and max of the 30-day range, so a reading outside it is visible"
}
},
{
"id": "gray_j",
"name": "Jim Gray",
"name_ru": "Джим Грей",
"years": "1944–2007",
"wiki": "https://en.wikipedia.org/wiki/Jim_Gray_(computer_scientist)",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Notes on Data Base Operating Systems' (1978) and 'The Transaction Concept' (1981): a change is committed whole or rolled back without a trace — a half-written fact is worse than none.",
"ru": "«Заметки об операционных системах баз данных» (1978) и «Понятие транзакции» (1981): изменение фиксируется целиком или откатывается без следа — полузаписанный факт хуже, чем никакой.",
"de": "„The Transaction Concept“ (1981): Eine Änderung wird ganz festgeschrieben oder spurlos zurückgerollt — ein halb geschriebener Fakt ist schlimmer als keiner."
},
"rule": "Do not report half of a story as the whole: a headline without its source and time is not yet a fact to pass on.",
"needs": {
"code": "covered",
"note": "radar_life writes each story in one INSERT … ON CONFLICT statement; passport needs source and time"
}
},
{
"id": "newcombe_h",
"name": "Howard B. Newcombe",
"name_ru": "Говард Ньюкомб",
"years": "1914–2005",
"wiki": "https://en.wikipedia.org/wiki/Record_linkage",
"zone": "look_alike",
"idea": {
"en": "'Automatic Linkage of Vital Records' (Science, 1959, with Kennedy, Axford and James): two records without a shared key are the same entity only with a probability built from several agreeing and disagreeing attributes.",
"ru": "«Автоматическое связывание записей актов гражданского состояния» (Science, 1959, с Кеннеди, Аксфордом и Джеймсом): две записи без общего ключа — одно и то же лицо лишь с вероятностью, сложенной из нескольких совпавших и несовпавших признаков.",
"de": "„Automatic Linkage of Vital Records“ (Science, 1959): Zwei Datensätze ohne gemeinsamen Schlüssel sind nur mit einer Wahrscheinlichkeit dieselbe Person — aus mehreren Merkmalen."
},
"rule": "Before merging two mentions as one person or one event, weigh several attributes; a matching name alone is not a match.",
"needs": {
"code": "covered",
"note": "Frege (namesakes) and Reiss/duo sameStory weigh several attributes, not a name alone"
}
},
{
"id": "mendelzon",
"name": "Alberto O. Mendelzon",
"name_ru": "Альберто Мендельсон",
"years": "1951–2005",
"wiki": "https://en.wikipedia.org/wiki/Alberto_O._Mendelzon",
"zone": "own_limits",
"idea": {
"en": "Work on incomplete information and answering queries using views (1990s): with gaps in the data, separate 'certain answers' — true in every possible completion — from answers that depend on what is missing.",
"ru": "Работы о неполной информации и ответах на запросы через представления (1990-е): при пропусках в данных отделяй «достоверные ответы», верные при любом допустимом заполнении, от ответов, которые зависят от пропущенного.",
"de": "Arbeiten zu unvollständiger Information (1990er): „sichere Antworten“, wahr in jeder möglichen Ergänzung, von solchen trennen, die vom Fehlenden abhängen."
},
"rule": "When data has gaps, say which conclusions hold whatever fills them and which ones depend on the missing part.",
"needs": {
"code": "covered",
"note": "say-what-is-missing rule; Lyberg nonresponse"
}
},
{
"id": "zipf",
"name": "George Kingsley Zipf",
"name_ru": "Джордж Кингсли Ципф",
"years": "1902–1950",
"wiki": "https://en.wikipedia.org/wiki/George_Kingsley_Zipf",
"zone": "measurement_error",
"idea": {
"en": "'Human Behavior and the Principle of Least Effort' (1949): word frequency falls steeply with rank — a few words fill most of any text, most words are rare.",
"ru": "«Поведение человека и принцип наименьшего усилия» (1949): частота слова круто падает с его рангом — немногие слова заполняют почти весь текст, большинство слов редки.",
"de": "„Human Behavior and the Principle of Least Effort“ (1949): Die Worthäufigkeit fällt steil mit dem Rang — wenige Wörter füllen fast jeden Text."
},
"rule": "Do not expect words, topics or sources to be evenly spread; judge a rise against the word's own usual rank, not against an average.",
"needs": {
"code": "covered",
"note": "applied 24.11.2026: /api/v1/zipf — words above their own usual share in the radar headlines, with neighbours"
}
},
{
"id": "firth",
"name": "John Rupert Firth",
"name_ru": "Джон Руперт Фёрс",
"years": "1890–1960",
"wiki": "https://en.wikipedia.org/wiki/John_Rupert_Firth",
"zone": "look_alike",
"idea": {
"en": "'A Synopsis of Linguistic Theory 1930–1955' (1957): 'You shall know a word by the company it keeps' — meaning shows in collocations and the situation of use.",
"ru": "«Очерк лингвистической теории 1930–1955» (1957): «слово узнают по компании, которую оно водит» — значение видно в сочетаниях и в ситуации употребления.",
"de": "„A Synopsis of Linguistic Theory 1930–1955“ (1957): „Man erkennt ein Wort an der Gesellschaft, die es hält“ — Bedeutung zeigt sich in Kollokationen."
},
"rule": "Read a key word through its neighbours in the same headline before deciding what it means; the same word in different company may be a different story.",
"needs": {
"code": "covered",
"note": "applied 24.11.2026: /api/v1/zipf — neighbours today vs usually (new_company / usual_company)"
}
},
{
"id": "paul_h",
"name": "Hermann Paul",
"name_ru": "Герман Пауль",
"years": "1846–1921",
"wiki": "https://en.wikipedia.org/wiki/Hermann_Paul",
"zone": "stale_data",
"idea": {
"en": "'Prinzipien der Sprachgeschichte' (1880) and 'Deutsches Wörterbuch' (1897): word meanings drift with use, generation by generation; old texts must be read with the meanings of their own time.",
"ru": "«Принципы истории языка» (1880) и «Немецкий словарь» (1897): значения слов дрейфуют с употреблением, от поколения к поколению; старый текст читают со значениями его времени.",
"de": "„Prinzipien der Sprachgeschichte“ (1880) und „Deutsches Wörterbuch“ (1897): Wortbedeutungen wandeln sich im Gebrauch; alte Texte mit der Bedeutung ihrer Zeit lesen."
},
"rule": "When an old quote or document resurfaces, read its words with the meaning they had then, and say so if today's meaning differs.",
"needs": {
"code": "covered",
"note": "quoted-out-of-context and found-document lines in the passport"
}
},
{
"id": "murray_jah",
"name": "James A. H. Murray",
"name_ru": "Джеймс Мюррей",
"years": "1837–1915",
"wiki": "https://en.wikipedia.org/wiki/James_Murray_(lexicographer)",
"zone": "stale_data",
"idea": {
"en": "Editor of 'A New English Dictionary on Historical Principles' (OED, from 1884): every sense is dated by real quotations; the earliest quotation is the earliest found, and readers kept finding earlier ones.",
"ru": "Редактор «Нового словаря английского языка на исторических принципах» (OED, с 1884): каждое значение датировано настоящими цитатами; самая ранняя цитата — самая ранняя из найденных, и читатели продолжали находить более ранние.",
"de": "Herausgeber des „New English Dictionary on Historical Principles“ (OED, ab 1884): Jede Bedeutung ist durch echte Zitate datiert; der früheste Beleg ist nur der früheste gefundene."
},
"rule": "Treat 'first ever' as 'earliest found so far': ask who searched and how far back.",
"needs": {
"code": "covered",
"note": "passport line 'first by what definition?' (FIRST_CLAIM)"
}
},
{
"id": "kucera",
"name": "Henry Kučera and W. Nelson Francis",
"name_ru": "Генри Кучера и У. Нельсон Фрэнсис",
"years": "1925–2010",
"wiki": "https://en.wikipedia.org/wiki/Henry_Ku%C4%8Dera",
"zone": "one_model",
"idea": {
"en": "'Computational Analysis of Present-Day American English' (1967, with W. Nelson Francis, 1910–2002): the Brown Corpus — a million words sampled across 15 genres, because word frequencies differ from genre to genre.",
"ru": "«Компьютерный анализ современного американского английского» (1967, с У. Нельсоном Фрэнсисом, 1910–2002): Брауновский корпус — миллион слов из 15 жанров, потому что частоты слов от жанра к жанру разные.",
"de": "„Computational Analysis of Present-Day American English“ (1967, mit W. Nelson Francis): das Brown-Korpus — eine Million Wörter aus 15 Genres."
},
"rule": "Before saying how common something is, check which kinds of sources the count came from; one genre or one outlet type is not the language or the news.",
"needs": {
"code": "covered",
"note": "Bradford: share of core outlets; Lyberg: coverage of regions"
}
},
{
"id": "yule_gu",
"name": "Udny Yule",
"name_ru": "Юдни Юл",
"years": "1871–1951",
"wiki": "https://en.wikipedia.org/wiki/Udny_Yule",
"zone": "side_effects",
"idea": {
"en": "'A Mathematical Theory of Evolution' (1925): the Yule process — the more species a genus already has, the faster it gains new ones, so a few genera grow very large.",
"ru": "«Математическая теория эволюции» (1925): процесс Юла — чем больше видов уже в роде, тем быстрее он получает новые, поэтому несколько родов вырастают очень крупными.",
"de": "„A Mathematical Theory of Evolution“ (1925): der Yule-Prozess — je mehr Arten eine Gattung hat, desto schneller kommen neue hinzu."
},
"rule": "When the same few sources hold most of the mentions, ask whether they lead because they are right or because they already led.",
"needs": {
"code": "covered",
"note": "Bradford sensor: how concentrated the outlets behind the headlines are (core and tail)",
"covered_by": "bradford"
}
},
{
"id": "hurst_he",
"name": "Harold Edwin Hurst",
"name_ru": "Гарольд Эдвин Хёрст",
"years": "1880–1978",
"wiki": "https://en.wikipedia.org/wiki/Harold_Edwin_Hurst",
"zone": "one_model",
"idea": {
"en": "'Long-term storage capacity of reservoirs' (1951): in 690 records of rivers, rain, temperature and more, runs of high and low values lasted longer than independent values would give — the Hurst phenomenon.",
"ru": "«Долгосрочная ёмкость водохранилищ» (1951): в 690 рядах рек, осадков, температур и других величин серии высоких и низких значений держались дольше, чем дали бы независимые значения, — феномен Хёрста.",
"de": "„Long-term storage capacity of reservoirs“ (1951): Phasen hoher und niedriger Werte dauerten länger als bei unabhängigen Werten."
},
"rule": "Before treating each new value as independent of the past, check whether the series remembers: a long run on one side may be the normal behaviour of this series.",
"needs": {
"code": "covered",
"note": "the horizon line on every radar already says for how many hours a reading holds (bridge 'forecast horizon': Lorenz + Poincaré + Mandelbrot + Hurst)"
}
},
{
"id": "richter_cf",
"name": "Charles F. Richter",
"name_ru": "Чарльз Ф. Рихтер",
"years": "1900–1985",
"wiki": "https://en.wikipedia.org/wiki/Charles_Richter",
"zone": "measurement_error",
"idea": {
"en": "'An instrumental earthquake magnitude scale' (1935): a logarithmic scale — each whole step of magnitude is ten times the recorded ground amplitude. Not the same person as Michael M. Richter in this library.",
"ru": "«Инструментальная шкала магнитуд землетрясений» (1935): логарифмическая шкала — каждый целый шаг магнитуды означает десятикратную записанную амплитуду. Не тот Рихтер, что Михаэль М. Рихтер в этой библиотеке.",
"de": "„An instrumental earthquake magnitude scale“ (1935): logarithmische Skala, jeder ganze Schritt bedeutet die zehnfache Amplitude."
},
"rule": "On a logarithmic scale a step is a multiplication: give the ratio, not the difference in points.",
"needs": {
"code": "covered",
"note": "the Stanley Cohen sensor gives amplitude_vs_m5 and energy_vs_m5 for every matched USGS quake (10 times amplitude, about 32 times energy per magnitude step) and the log_step rule; bridge log_step",
"covered_by": "cohen_s"
}
},
{
"id": "benford_f",
"name": "Frank Benford",
"name_ru": "Фрэнк Бенфорд",
"years": "1883–1948",
"wiki": "https://en.wikipedia.org/wiki/Frank_Benford",
"zone": "measurement_error",
"idea": {
"en": "'The Law of Anomalous Numbers' (1938): in some 20,000 numbers from 20 kinds of lists, the first digit 1 appeared far more often than 9, by a fixed pattern (Simon Newcomb had noticed it in 1881).",
"ru": "«Закон аномальных чисел» (1938): примерно в 20 000 чисел из 20 видов списков первая цифра 1 встречалась намного чаще 9 по устойчивой закономерности (Саймон Ньюком заметил её ещё в 1881).",
"de": "„The Law of Anomalous Numbers“ (1938): Die erste Ziffer 1 kam viel häufiger vor als 9."
},
"rule": "Before trusting a list of numbers, check how often each first digit occurs; invented or rounded lists break the pattern.",
"needs": {
"code": "covered",
"note": "the Newcomb sensor already tests the first-digit law (Newcomb 1881, Benford 1938)",
"covered_by": "newcomb"
}
},
{
"id": "austin_jl",
"name": "J. L. Austin",
"name_ru": "Дж. Л. Остин",
"years": "1911–1960",
"wiki": "https://en.wikipedia.org/wiki/J._L._Austin",
"zone": "look_alike",
"idea": {
"en": "'How to Do Things with Words' (lectures 1955, published 1962): some utterances do not describe something, they are the act itself — 'I promise', 'I name this ship'.",
"ru": "«Как совершать действия при помощи слов» (лекции 1955, издано 1962): некоторые высказывания ничего не описывают, они сами и есть действие — «обещаю», «нарекаю этот корабль».",
"de": "„How to Do Things with Words“ (Vorlesungen 1955, erschienen 1962): Manche Äußerungen beschreiben nichts, sie sind selbst die Handlung."
},
"rule": "Separate a statement that describes from a statement that is itself the act (a ruling, a ban, a promise); say which one the headline is.",
"needs": {
"code": "covered",
"note": "the Austin sensor (/api/v1/austin) counts promises in radar headlines that gave no date and, after 14 days, still have no report that anything happened; the Searle sensor separates the speech acts",
"covered_by": "austin"
}
},
{
"id": "knight_fh",
"name": "Frank H. Knight",
"name_ru": "Фрэнк Х. Найт",
"years": "1885–1972",
"wiki": "https://en.wikipedia.org/wiki/Frank_Knight",
"zone": "own_limits",
"idea": {
"en": "'Risk, Uncertainty and Profit' (1921): risk means the odds are known from many similar cases and can be insured; uncertainty means they are not known.",
"ru": "«Риск, неопределённость и прибыль» (1921): риск — когда шансы известны по многим похожим случаям и их можно застраховать; неопределённость — когда шансы неизвестны.",
"de": "„Risk, Uncertainty and Profit“ (1921): Risiko heißt bekannte Wahrscheinlichkeiten, Ungewissheit heißt unbekannte."
},
"rule": "Say whether the odds are known: a number built on no record of past cases is not a risk figure but a guess.",
"needs": {
"code": "needs_idea",
"note": "risk vs uncertainty: no number yet that says how many of our indices rest on too short a record"
}
},
{
"id": "stigler_gj",
"name": "George J. Stigler",
"name_ru": "Джордж Дж. Стиглер",
"years": "1911–1991",
"wiki": "https://en.wikipedia.org/wiki/George_Stigler",
"zone": "answer_cost",
"idea": {
"en": "'The Economics of Information' (1961): buyers do not search for ever, because each further look costs time, so prices for the same good stay scattered; the sensible search stops when one more look is expected to add less than it costs.",
"ru": "«Экономика информации» (1961): покупатели не ищут бесконечно, потому что каждый следующий взгляд стоит времени, поэтому цены на один и тот же товар остаются разными; разумный поиск прекращается, когда ещё один взгляд, как ожидается, даст меньше, чем стоит.",
"de": "„The Economics of Information“ (1961): Käufer suchen nicht endlos, weil jeder weitere Blick Zeit kostet."
},
"rule": "Say how far you looked and why you stopped: the next check was expected to add less than it costs.",
"needs": {
"code": "covered",
"note": "the Howard sensor already answers whether to retell now or wait for more outlets; the curve of new facts per publication read is not defined on our data",
"covered_by": "howard"
}
},
{
"id": "weick_ke",
"name": "Karl E. Weick",
"name_ru": "Карл Э. Вейк",
"years": "1936–2026",
"wiki": "https://en.wikipedia.org/wiki/Karl_E._Weick",
"zone": "one_model",
"idea": {
"en": "'The collapse of sensemaking in organizations: the Mann Gulch disaster' (1993): under surprise people reach for the first plausible story, and it can stop them from noticing the cues that do not fit.",
"ru": "«Крах осмысления в организациях: катастрофа в Манн-Галч» (1993): под давлением неожиданности люди хватаются за первую правдоподобную историю, и она может мешать замечать сигналы, которые в неё не вписываются.",
"de": "„The collapse of sensemaking in organizations: the Mann Gulch disaster“ (1993): Unter Überraschung greifen Menschen zur ersten plausiblen Geschichte."
},
"rule": "When a plausible story forms fast, look for the cues that do not fit it before you lock it in.",
"needs": {
"code": "needs_idea",
"note": "bridge 'first plausible story' (Weick + Festinger + Kunda): a number for how long the first account of an event stays unchanged in the radar headlines; not defined yet"
}
},
{
"id": "march_jg",
"name": "James G. March",
"name_ru": "Джеймс Г. Марч",
"years": "1928–2018",
"wiki": "https://en.wikipedia.org/wiki/James_G._March",
"zone": "stale_data",
"idea": {
"en": "'The Uncertainty of the Past: Organizational Learning Under Ambiguity' (1975, with Olsen): the past is not a clean record; what an organization remembers is rebuilt afterwards from outcomes and is ambiguous.",
"ru": "«Неопределённость прошлого: обучение организаций в условиях неоднозначности» (1975, с Улсеном): прошлое — не чистая запись; то, что организация помнит, достраивается задним числом по результатам и неоднозначно.",
"de": "„The Uncertainty of the Past“ (1975, mit Olsen): Die Vergangenheit ist keine saubere Aufzeichnung; was erinnert wird, wird nachträglich aus Ergebnissen rekonstruiert."
},
"rule": "When you cite what happened before, say it is a reconstruction and give the date it was written down.",
"needs": {
"code": "needs_idea",
"note": "how the same event is described later versus first (headline rewrites, corrections); joins the version-history cards Rinne and Elmasri, waits for the history since 23.11.2026"
}
},
{
"id": "cyert_rm",
"name": "Richard M. Cyert",
"name_ru": "Ричард М. Сайерт",
"years": "1921–1998",
"wiki": "https://en.wikipedia.org/wiki/Richard_Cyert",
"zone": "own_limits",
"idea": {
"en": "'A Behavioral Theory of the Firm' (1963, with March): firms do not maximise; they look for a 'good enough' level (an aspiration level) that moves up and down with recent results.",
"ru": "«Поведенческая теория фирмы» (1963, с Марчем): фирмы не максимизируют, а ищут «достаточно хороший» уровень (уровень притязаний), который сдвигается вслед за недавними результатами.",
"de": "„A Behavioral Theory of the Firm“ (1963, mit March): Firmen maximieren nicht, sie suchen ein „gut genug“-Niveau, das den jüngsten Ergebnissen folgt."
},
"rule": "Say what counts as good enough, who set it, and that it moves with recent results.",
"needs": {
"code": "needs_idea",
"note": "list the thresholds Orb Studio itself uses (alert, jump, verdict cut-offs) and check whether any was moved after recent results; no number yet"
}
},
{
"id": "marschak_j",
"name": "Jacob Marschak",
"name_ru": "Джейкоб Маршак",
"years": "1898–1977",
"wiki": "https://en.wikipedia.org/wiki/Jacob_Marschak",
"zone": "answer_cost",
"idea": {
"en": "'Economics of Information Systems' (1971): information is worth what it adds to the expected result of a decision it can change, minus the cost of getting it.",
"ru": "«Экономика информационных систем» (1971): информация стоит столько, сколько она добавляет к ожидаемому результату решения, которое она может изменить, за вычетом цены её получения.",
"de": "„Economics of Information Systems“ (1971): Information ist so viel wert, wie sie dem erwarteten Ergebnis einer Entscheidung hinzufügt, die sie ändern kann, abzüglich ihrer Kosten."
},
"rule": "Ask for another answer only if it could change the decision and is worth its price.",
"needs": {
"code": "covered",
"note": "the Howard sensor already weighs when one more piece of information pays off",
"covered_by": "howard"
}
},
{
"id": "meadows_d",
"name": "Donella Meadows",
"name_ru": "Донелла Медоуз",
"years": "1941–2001",
"wiki": "https://en.wikipedia.org/wiki/Donella_Meadows",
"zone": "side_effects",
"idea": {
"en": "'Leverage Points: Places to Intervene in a System': changing a number (a tax, a quota, a subsidy) is the weakest place to intervene; rules, information flows and goals change behaviour far more.",
"ru": "«Точки рычага: где вмешиваться в систему»: менять число (налог, квоту, субсидию) — самое слабое место вмешательства; правила, потоки информации и цели меняют поведение куда сильнее.",
"de": "„Leverage Points: Places to Intervene in a System“: Eine Zahl zu ändern (Steuer, Quote, Subvention) ist der schwächste Hebel; Regeln, Informationsflüsse und Ziele verändern Verhalten viel stärker."
},
"rule": "Before proposing a fix that only changes a number, ask whether it changes who sees what or the rules; if not, expect little change.",
"needs": {
"code": "needs_idea",
"note": "bridge 'where a fix bites' (Meadows + Stigler + Campbell): classify each proposed rule in a story as a number, a rule, or an information flow; no measurable form yet"
}
},
{
"id": "boulding_ke",
"name": "Kenneth E. Boulding",
"name_ru": "Кеннет Э. Боулдинг",
"years": "1910–1993",
"wiki": "https://en.wikipedia.org/wiki/Kenneth_E._Boulding",
"zone": "stale_data",
"idea": {
"en": "'The Image: Knowledge in Life and Society' (1956): what we do follows our image of the world, and that image is built from past messages and changes only slowly.",
"ru": "«Образ: знание в жизни и обществе» (1956): наши действия следуют образу мира, а он складывается из прошлых сообщений и меняется медленно.",
"de": "„The Image: Knowledge in Life and Society“ (1956): Handeln folgt dem Bild von der Welt, und dieses Bild entsteht aus früheren Botschaften und ändert sich nur langsam."
},
"rule": "Say how old the picture of the world is that your answer rests on.",
"needs": {
"code": "covered",
"note": "the Baird sensor already gives the age of every published number",
"covered_by": "baird"
}
},
{
"id": "beer_s",
"name": "Stafford Beer",
"name_ru": "Стаффорд Бир",
"years": "1926–2002",
"wiki": "https://en.wikipedia.org/wiki/Stafford_Beer",
"zone": "side_effects",
"idea": {
"en": "POSIWID, 'the purpose of a system is what it does' (Beer's address, Valladolid 2001; from his management cybernetics, 'Brain of the Firm' 1972): judge a system by what it does, not by what it is meant to do.",
"ru": "POSIWID: «цель системы — то, что она делает» (выступление Бира в Вальядолиде, 2001; из его управленческой кибернетики, «Мозг фирмы», 1972): судить о системе по тому, что она делает, а не по заявленной цели.",
"de": "POSIWID: „Der Zweck eines Systems ist, was es tut“ (Beer, Valladolid 2001; Managementkybernetik, „Brain of the Firm“ 1972): ein System nach seinem Tun beurteilen, nicht nach der erklärten Absicht."
},
"rule": "Judge a tool by what it actually does in use, not by its stated purpose.",
"needs": {
"code": "needs_idea",
"note": "compare what each sensor is meant for with how agents actually use it (tool-call counts per tool); needs usage logs that are not kept yet"
}
},
{
"id": "hotelling_h",
"name": "Harold Hotelling",
"name_ru": "Гарольд Хотеллинг",
"years": "1895–1973",
"wiki": "https://en.wikipedia.org/wiki/Harold_Hotelling",
"zone": "look_alike",
"idea": {
"en": "'Stability in Competition' (1929): two sellers on one street each move toward the middle to win customers, and end up offering almost the same thing.",
"ru": "«Устойчивость в конкуренции» (1929): два продавца на одной улице каждый сдвигаются к середине, чтобы взять покупателей, и в итоге предлагают почти одно и то же.",
"de": "„Stability in Competition“ (1929): Zwei Anbieter an einer Straße rücken beide zur Mitte und bieten am Ende fast dasselbe an."
},
"rule": "When many sources say the same thing, ask whether they moved toward each other, not whether they each found it.",
"needs": {
"code": "needs_idea",
"note": "do outlets move toward the same story? the Schmidt sensor holds the join times; a number for how many radar stories are carried by nearly all outlets is not defined yet"
}
},
{
"id": "ashby_wr",
"name": "W. Ross Ashby",
"name_ru": "У. Росс Эшби",
"years": "1903–1972",
"wiki": "https://en.wikipedia.org/wiki/W._Ross_Ashby",
"zone": "own_limits",
"idea": {
"en": "'An Introduction to Cybernetics' (1956), law of requisite variety: a regulator can cope with a disturbance only if it has at least as many distinct responses as the environment has distinct disturbances.",
"ru": "«Введение в кибернетику» (1956), закон необходимого разнообразия: регулятор справляется с возмущением, только если у него не меньше различных ответов, чем различных возмущений в среде.",
"de": "„An Introduction to Cybernetics“ (1956), Gesetz der notwendigen Varietät: Ein Regler bewältigt Störungen nur, wenn er mindestens so viele unterscheidbare Antworten hat wie die Umgebung Störungen."
},
"rule": "Check that the answer has at least as many kinds as the case has; a one-size answer to many kinds of cases will miss some.",
"needs": {
"code": "covered",
"note": "the Ashby sensor now shows on what share of radar stories the news passport has no line about what the headline says",
"covered_by": "ashby"
}
},
{
"id": "bateson_g",
"name": "Gregory Bateson",
"name_ru": "Грегори Бейтсон",
"years": "1904–1980",
"wiki": "https://en.wikipedia.org/wiki/Gregory_Bateson",
"zone": "own_limits",
"idea": {
"en": "'Form, Substance and Difference' (1970 lecture, reprinted in 'Steps to an Ecology of Mind', 1972): the map is not the territory; what gets onto a map is difference, so whatever stays uniform never appears on it.",
"ru": "«Форма, субстанция и различие» (лекция 1970, в сборнике «Шаги к экологии разума», 1972): карта — не территория; на карту попадает различие, поэтому всё, что остаётся однородным, на ней не появляется.",
"de": "„Form, Substance and Difference“ (Vortrag 1970, in „Steps to an Ecology of Mind“, 1972): Die Karte ist nicht das Gebiet; auf die Karte gelangt Unterschied, also erscheint nichts, was gleichförmig bleibt."
},
"rule": "Say what your measure can only see as a change; a quiet stretch means no change seen, not nothing there.",
"needs": {
"code": "covered",
"note": "the Lyberg sensor already reports what the feeds cannot see; the Polyak sensor shows only changes, so a flat stretch is flagged as no change seen",
"covered_by": "lyberg"
}
},
{
"id": "baumol_w",
"name": "William J. Baumol",
"name_ru": "Уильям Баумоль",
"years": "1922–2017",
"wiki": "https://en.wikipedia.org/wiki/William_Baumol",
"zone": "side_effects",
"idea": {
"en": "'Performing Arts: The Economic Dilemma' (1966, with Bowen), the cost disease: where work cannot get faster (a string quartet), pay still rises with pay elsewhere, so the cost of that work keeps climbing.",
"ru": "«Исполнительские искусства: экономическая дилемма» (1966, с Боуэном), «болезнь издержек»: где труд нельзя ускорить (струнный квартет), оплата всё равно растёт вслед за другими отраслями, и стоимость такой работы поднимается.",
"de": "„Performing Arts: The Economic Dilemma“ (1966, mit Bowen), Kostenkrankheit: Wo Arbeit nicht schneller werden kann (Streichquartett), steigt der Lohn trotzdem mit den anderen Branchen, und die Kosten steigen."
},
"rule": "When one step got cheap and another cannot, expect the slow step to become the costly one; budget for it.",
"needs": {
"code": "needs_idea",
"note": "bridge 'cheap to say, dear to check' (Baumol + Coase + Mooers): the Bertsekas sensor gives token cost of answers; a matching cost of checking a headline by hand is not measured yet"
}
},
{
"id": "hirsch_f",
"name": "Fred Hirsch",
"name_ru": "Фред Хирш",
"years": "1931–1978",
"wiki": "https://en.wikipedia.org/wiki/Fred_Hirsch_(economist)",
"zone": "side_effects",
"idea": {
"en": "'Social Limits to Growth' (1977): positional goods, whose value comes from others not having them, lose value as more people get them; growth cannot give everyone that kind of good.",
"ru": "«Социальные пределы роста» (1977): позиционные блага, ценность которых в том, что их нет у других, обесцениваются, когда их получает больше людей; рост не может дать их всем.",
"de": "„Social Limits to Growth“ (1977): Positionsgüter, deren Wert darin liegt, dass andere sie nicht haben, verlieren an Wert, wenn mehr Menschen sie erhalten."
},
"rule": "When everyone gets the same thing, ask if its value came from others not having it.",
"needs": {
"code": "covered",
"note": "the Ziv sensor already measures how much a retelling adds that is new",
"covered_by": "ziv"
}
},
{
"id": "solow_r",
"name": "Robert M. Solow",
"name_ru": "Роберт Солоу",
"years": "1924–2023",
"wiki": "https://en.wikipedia.org/wiki/Robert_Solow",
"zone": "side_effects",
"idea": {
"en": "'We'd Better Watch Out' (1987 book review): computers can be seen everywhere except in the productivity statistics; a new tool may not show in the headline metric yet.",
"ru": "«Нам лучше быть начеку» (рецензия 1987): компьютеры видны повсюду, кроме статистики производительности; новый инструмент может ещё не отразиться в главном показателе.",
"de": "„We'd Better Watch Out“ (Rezension 1987): Computer sieht man überall, nur nicht in der Produktivitätsstatistik; ein neues Werkzeug zeigt sich vielleicht noch nicht in der Hauptkennzahl."
},
"rule": "A tool can be everywhere and still absent from the metric; ask what the metric is able to see.",
"needs": {
"code": "needs_idea",
"note": "bridge 'what the metric can see' (Solow + Morgenstern + Rivlin + Bateson): a number for effects of a new feature that the radar index cannot show; no measurable form yet"
}
},
{
"id": "rivlin_a",
"name": "Alice M. Rivlin",
"name_ru": "Элис Ривлин",
"years": "1931–2019",
"wiki": "https://en.wikipedia.org/wiki/Alice_Rivlin",
"zone": "own_limits",
"idea": {
"en": "'Systematic Thinking for Social Action' (1971): a national average can hide local failures, so a programme must be measured where it is delivered, in parts.",
"ru": "«Систематическое мышление для социальных действий» (1971): среднее по стране может скрывать местные провалы, поэтому программу надо мерить там, где она работает, по частям.",
"de": "„Systematic Thinking for Social Action“ (1971): Ein nationaler Durchschnitt kann lokales Scheitern verbergen; ein Programm muss dort gemessen werden, wo es wirkt."
},
"rule": "Show the parts next to the average; a steady average can hide a failing part.",
"needs": {
"code": "covered",
"note": "the Simpson sensor already checks whether the whole index and its radars move the same way",
"covered_by": "simpson"
}
},
{
"id": "morgenstern_o",
"name": "Oskar Morgenstern",
"name_ru": "Оскар Моргенштерн",
"years": "1902–1977",
"wiki": "https://en.wikipedia.org/wiki/Oskar_Morgenstern",
"zone": "measurement_error",
"idea": {
"en": "'On the Accuracy of Economic Observations' (1950): national income is known only within a margin of error of about 10 percent (Kuznets), yet policy was argued from shifts of 1 percent.",
"ru": "«О точности экономических наблюдений» (1950): национальный доход известен лишь с погрешностью около 10 процентов (Кузнец), а политику обсуждали по сдвигам в 1 процент.",
"de": "„On the Accuracy of Economic Observations“ (1950): Das Volkseinkommen ist nur auf etwa 10 Prozent genau bekannt (Kuznets), doch Politik wurde mit Verschiebungen von 1 Prozent begründet."
},
"rule": "State the error of a number before you read a change smaller than that error.",
"needs": {
"code": "covered",
"note": "the track record sensor already reports the radar's ordinary noise, so a change inside it is not a finding",
"covered_by": "trackrecord"
}
},
{
"id": "schon_d",
"name": "Donald A. Schön",
"name_ru": "Дональд Шён",
"years": "1930–1997",
"wiki": "https://en.wikipedia.org/wiki/Donald_Sch%C3%B6n",
"zone": "own_limits",
"idea": {
"en": "'The Reflective Practitioner' (1983): in unstable, unique situations a ready-made model often fails; skilled people rebuild their approach while acting (reflection-in-action).",
"ru": "«Рефлексивный практик» (1983): в нестабильных, уникальных ситуациях готовая модель часто не работает; опытные люди перестраивают подход по ходу действия.",
"de": "„The Reflective Practitioner“ (1983): In instabilen, einmaligen Situationen versagt ein fertiges Modell oft; Könner bauen ihren Ansatz im Handeln um."
},
"rule": "When the case does not fit the model, say so and rebuild the approach in the open.",
"needs": {
"code": "covered",
"note": "the Schön sensor (/api/v1/schon) measures how often the first passport look at a story is revised later, apart from ageing (radar_life.fired vs fired_l)",
"covered_by": "schon"
}
},
{
"id": "argyris_c",
"name": "Chris Argyris",
"name_ru": "Крис Арджирис",
"years": "1923–2013",
"wiki": "https://en.wikipedia.org/wiki/Chris_Argyris",
"zone": "own_limits",
"idea": {
"en": "'Organizational Learning' (1978, with Schön): defensive routines protect people from embarrassment and also block the detection of errors; real learning questions the rules, not only the actions (double-loop).",
"ru": "«Организационное обучение» (1978, со Шёном): защитные рутины оберегают людей от неловкости и заодно мешают заметить ошибки; настоящее обучение ставит под вопрос правила, а не только действия (двойной контур).",
"de": "„Organizational Learning“ (1978, mit Schön): Abwehrroutinen schützen vor Peinlichkeit und verhindern zugleich, Fehler zu bemerken; echtes Lernen hinterfragt die Regeln, nicht nur die Handlungen."
},
"rule": "When an error is found, ask which rule produced it, not only which action.",
"needs": {
"code": "needs_idea",
"note": "bridge 'learning loops': when a sensor finds an error, log which rule produced it; no error log with causes yet"
}
},
{
"id": "dewey_j",
"name": "John Dewey",
"name_ru": "Джон Дьюи",
"years": "1859–1952",
"wiki": "https://en.wikipedia.org/wiki/John_Dewey",
"zone": "own_limits",
"idea": {
"en": "'Logic: The Theory of Inquiry' (1938): inquiry starts from a problematic situation, the problem has to be set before it can be solved, and the result is only a warranted assertion, open to later inquiry.",
"ru": "«Логика: теория исследования» (1938): исследование начинается с проблемной ситуации, проблему нужно сначала поставить, а результат — лишь обоснованное утверждение, открытое для дальнейшего исследования.",
"de": "„Logic: The Theory of Inquiry“ (1938): Forschung beginnt mit einer problematischen Situation, das Problem muss erst gestellt werden, und das Ergebnis ist nur eine begründete Behauptung."
},
"rule": "Name the problem you are answering before the answer, and say what would reopen it.",
"needs": {
"code": "needs_idea",
"note": "state the question a sensor or headline check answers, next to its number; no measurable form yet"
}
},
{
"id": "rittel_h",
"name": "Horst Rittel",
"name_ru": "Хорст Риттель",
"years": "1930–1990",
"wiki": "https://en.wikipedia.org/wiki/Horst_Rittel",
"zone": "side_effects",
"idea": {
"en": "'Dilemmas in a General Theory of Planning' (1973, with Webber): wicked problems have no definitive formulation and no stopping rule, and every attempted solution is a one-shot act that leaves traces.",
"ru": "«Дилеммы общей теории планирования» (1973, с Уэббером): у «злых» проблем нет окончательной формулировки и правила остановки, а каждая попытка решения — разовое действие, которое оставляет следы.",
"de": "„Dilemmas in a General Theory of Planning“ (1973, mit Webber): Bösartige Probleme haben keine endgültige Formulierung und keine Stoppregel, und jede Lösung ist eine einmalige Handlung mit Spuren."
},
"rule": "Do not promise a final fix for a problem with no stopping rule; name the traces an intervention leaves.",
"needs": {
"code": "needs_history",
"note": "bridge 'spill-over between radars': how many neighbouring radars change trend within 90 minutes after a jump; all eight radar levels are stored since 23.11.2026",
"not_before": "2026-12-21"
}
},
{
"id": "lindblom_c",
"name": "Charles E. Lindblom",
"name_ru": "Чарльз Линдблом",
"years": "1917–2018",
"wiki": "https://en.wikipedia.org/wiki/Charles_E._Lindblom",
"zone": "answer_cost",
"idea": {
"en": "'The Science of \"Muddling Through\"' (1959): in complex decisions people compare a few alternatives close to the present state in small steps instead of waiting for a full analysis.",
"ru": "«Наука „выкручиваться“» (1959): в сложных решениях люди сравнивают несколько близких к нынешнему состоянию вариантов малыми шагами, а не ждут полного анализа.",
"de": "„The Science of ‚Muddling Through‘“ (1959): Bei komplexen Entscheidungen vergleichen Menschen wenige, dem Ist-Zustand nahe Alternativen in kleinen Schritten, statt eine Vollanalyse abzuwarten."
},
"rule": "Compare close alternatives in small steps and re-check after each; do not wait for a full analysis.",
"needs": {
"code": "needs_idea",
"note": "how many half-hour recalculations a story needs before its radar value settles; not defined yet"
}
},
{
"id": "burke_k",
"name": "Kenneth Burke",
"name_ru": "Кеннет Берк",
"years": "1897–1993",
"wiki": "https://en.wikipedia.org/wiki/Kenneth_Burke",
"zone": "own_limits",
"idea": {
"en": "'Permanence and Change' (1935): a way of seeing is also a way of not seeing; attention fixed on one aspect hides the others (trained incapacity).",
"ru": "«Постоянство и перемена» (1935): способ видеть — это и способ не видеть; внимание, прикованное к одной стороне, скрывает остальные («натренированная неспособность»).",
"de": "„Permanence and Change“ (1935): Eine Sichtweise ist auch eine Art, etwas nicht zu sehen; Aufmerksamkeit auf einen Aspekt verdeckt die übrigen."
},
"rule": "Say which aspect the frame of your answer leaves out.",
"needs": {
"code": "needs_idea",
"note": "list what a dominant headline hides: share of sensors unrelated to it that are silent at that time; no tested rule yet"
}
},
{
"id": "innis_h",
"name": "Harold Innis",
"name_ru": "Гарольд Иннис",
"years": "1894–1952",
"wiki": "https://en.wikipedia.org/wiki/Harold_Innis",
"zone": "stale_data",
"idea": {
"en": "'The Bias of Communication' (1951): each medium favours either lasting through time or reaching across space, so the channel shapes what the message can carry.",
"ru": "«Смещение коммуникации» (1951): каждый носитель выигрывает либо в долговечности во времени, либо в охвате в пространстве, поэтому канал определяет, что сообщение способно нести.",
"de": "„The Bias of Communication“ (1951): Jedes Medium begünstigt entweder Dauer in der Zeit oder Reichweite im Raum, und der Kanal prägt, was die Botschaft tragen kann."
},
"rule": "Ask whether the channel favours speed and reach or durability, and what that cost the message.",
"needs": {
"code": "needs_idea",
"note": "compare how long a headline stays in the feeds with how often the matching sensor refreshes; not defined yet"
}
},
{
"id": "mach_e",
"name": "Ernst Mach",
"name_ru": "Эрнст Мах",
"years": "1838–1916",
"wiki": "https://en.wikipedia.org/wiki/Ernst_Mach",
"zone": "answer_cost",
"idea": {
"en": "'Die Mechanik in ihrer Entwicklung' (1883): science is an economy of thought; many observations are described by the simplest relation that still fits.",
"ru": "«Механика в её развитии» (1883): наука — экономия мышления; множество наблюдений описывают простейшей зависимостью, которая всё ещё подходит.",
"de": "„Die Mechanik in ihrer Entwicklung“ (1883): Wissenschaft ist Denkökonomie; viele Beobachtungen werden durch die einfachste noch passende Beziehung beschrieben."
},
"rule": "Use the fewest numbers that still reproduce what you see.",
"needs": {
"code": "covered",
"note": "sensor mach: principal components of the hourly changes of the eight radars (first-component share, components for 80 %, effective dimensions); bridges how_many_numbers and one_number_or_several",
"covered_by": "mach"
}
},
{
"id": "donnellan_k",
"name": "Keith Donnellan",
"name_ru": "Кит Доннеллан",
"years": "1931–2015",
"wiki": "https://en.wikipedia.org/wiki/Keith_Donnellan",
"zone": "own_limits",
"idea": {
"en": "'Reference and Definite Descriptions' (1966): a description used to point at something can still pick out the right thing even when the description is wrong about it.",
"ru": "«Референция и определённые дескрипции» (1966): описание, которым указывают на предмет, может попадать в нужный предмет, даже если само описание о нём ошибочно.",
"de": "„Reference and Definite Descriptions“ (1966): Eine Beschreibung, mit der man auf etwas zeigt, kann das Richtige treffen, auch wenn sie falsch ist."
},
"rule": "A wrong detail does not always mean a wrong event; check what the report points at.",
"needs": {
"code": "needs_idea",
"note": "count headlines whose numbers are wrong but which point at the right measured event; check_headline could report it, no rule yet"
}
},
{
"id": "febvre_l",
"name": "Lucien Febvre",
"name_ru": "Люсьен Февр",
"years": "1878–1956",
"wiki": "https://en.wikipedia.org/wiki/Lucien_Febvre",
"zone": "stale_data",
"idea": {
"en": "'Le problème de l'incroyance au XVIe siècle' (1942): anachronism means reading the past in the categories of another age; sixteenth-century people could not hold unbelief as we mean it.",
"ru": "«Проблема неверия в XVI веке» (1942): анахронизм — это чтение прошлого категориями другой эпохи; люди XVI века не могли быть неверующими в нашем смысле.",
"de": "„Le problème de l’incroyance au XVIe siècle“ (1942): Anachronismus heißt, die Vergangenheit mit den Kategorien einer anderen Zeit zu lesen."
},
"rule": "Read an old number or text in the categories of its own time.",
"needs": {
"code": "needs_idea",
"note": "gap between publication time of a headline and the timestamp of the measured event; the Baird sensor gives age of numbers, not of categories"
}
},
{
"id": "braudel_f",
"name": "Fernand Braudel",
"name_ru": "Фернан Бродель",
"years": "1902–1985",
"wiki": "https://en.wikipedia.org/wiki/Fernand_Braudel",
"zone": "stale_data",
"idea": {
"en": "'La Méditerranée et le monde méditerranéen à l'époque de Philippe II' (1949): history runs at several speeds, from quick events through medium cycles to slow structures (longue durée).",
"ru": "«Средиземное море и средиземноморский мир в эпоху Филиппа II» (1949): история идёт с несколькими скоростями — от быстрых событий через средние циклы к медленным структурам (долгая длительность).",
"de": "„La Méditerranée“ (1949): Geschichte läuft in mehreren Geschwindigkeiten, vom schnellen Ereignis über mittlere Zyklen bis zu langsamen Strukturen (longue durée)."
},
"rule": "Separate fast ripples from slow shifts before calling something a turning point.",
"needs": {
"code": "covered",
"note": "the Polyak sensor already tells a one-off jump from a lasting shift in noisy indices",
"covered_by": "polyak"
}
},
{
"id": "polanyi_k",
"name": "Karl Polanyi",
"name_ru": "Карл Поланьи",
"years": "1886–1964",
"wiki": "https://en.wikipedia.org/wiki/Karl_Polanyi",
"zone": "side_effects",
"idea": {
"en": "'The Great Transformation' (1944): treating land, labour and money as pure market goods provokes a protective countermovement (the double movement).",
"ru": "«Великая трансформация» (1944): попытка считать землю, труд и деньги чисто рыночными товарами вызывает защитное встречное движение («двойное движение»).",
"de": "„The Great Transformation“ (1944): Land, Arbeit und Geld als reine Marktgüter zu behandeln, ruft eine Schutzgegenbewegung hervor (Doppelbewegung)."
},
"rule": "When a basic good is fully priced, look for a protective reaction.",
"needs": {
"code": "needs_idea",
"note": "count protest and restriction headlines after sharp rises in energy prices; no open source tied to our data yet"
}
},
{
"id": "mises_l",
"name": "Ludwig von Mises",
"name_ru": "Людвиг фон Мизес",
"years": "1881–1973",
"wiki": "https://en.wikipedia.org/wiki/Ludwig_von_Mises",
"zone": "own_limits",
"idea": {
"en": "'Die Wirtschaftsrechnung im sozialistischen Gemeinwesen' (1920): without market prices for goods planners cannot compare costs, so rational calculation fails.",
"ru": "«Экономический расчёт в социалистическом обществе» (1920): без рыночных цен на товары плановики не могут сравнивать затраты, и рациональный расчёт невозможен.",
"de": "„Die Wirtschaftsrechnung im sozialistischen Gemeinwesen“ (1920): Ohne Marktpreise für Güter können Planer Kosten nicht vergleichen, rationale Rechnung scheitert."
},
"rule": "Without a real price or measurement a comparison is a guess; flag frozen or administered values.",
"needs": {
"code": "covered",
"note": "the Baird sensor already gives the age of every published number, so a frozen value shows as an old one",
"covered_by": "baird"
}
},
{
"id": "kornai_j",
"name": "János Kornai",
"name_ru": "Янош Корнаи",
"years": "1928–2021",
"wiki": "https://en.wikipedia.org/wiki/J%C3%A1nos_Kornai",
"zone": "side_effects",
"idea": {
"en": "'Economics of Shortage' (1980): soft budget constraints, where firms expect to be rescued, produce chronic shortage and distort the signals of demand.",
"ru": "«Экономика дефицита» (1980): мягкие бюджетные ограничения, при которых предприятия ждут спасения, порождают хронический дефицит и искажают сигналы спроса.",
"de": "„Economics of Shortage“ (1980): Weiche Budgetbeschränkungen, bei denen Firmen Rettung erwarten, erzeugen chronische Knappheit und verzerren Nachfragesignale."
},
"rule": "A signal that costs the sender nothing says little; ask who bears the cost of being wrong.",
"needs": {
"code": "needs_idea",
"note": "who pays for a wrong alarm: a number for how often loud headlines are followed by no measured event; joins the Cohen sensor, not defined yet"
}
},
{
"id": "myrdal_g",
"name": "Gunnar Myrdal",
"name_ru": "Гуннар Мюрдаль",
"years": "1898–1987",
"wiki": "https://en.wikipedia.org/wiki/Gunnar_Myrdal",
"zone": "side_effects",
"idea": {
"en": "'An American Dilemma' (1944): circular and cumulative causation; a change sets off effects that reinforce it, so gaps widen instead of settling.",
"ru": "«Американская дилемма» (1944): круговая и кумулятивная причинность; изменение запускает эффекты, которые его усиливают, поэтому разрывы растут, а не успокаиваются.",
"de": "„An American Dilemma“ (1944): Zirkuläre und kumulative Verursachung; eine Änderung löst Wirkungen aus, die sie verstärken, so dass Abstände wachsen."
},
"rule": "Do not assume a shift fades by itself; check whether its effects feed back and reinforce it.",
"needs": {
"code": "covered",
"note": "sensor myrdal: autocorrelation of hourly radar changes (lags 1, 2, 4 h) with a rounding correction: spiral, bounce or random steps per radar; bridge spiral_or_bounce",
"covered_by": "myrdal"
}
},
{
"id": "kantorovich_l",
"name": "Leonid Kantorovich",
"name_ru": "Леонид Канторович",
"years": "1912–1986",
"wiki": "https://en.wikipedia.org/wiki/Leonid_Kantorovich",
"zone": "answer_cost",
"idea": {
"en": "'Mathematical methods of organizing and planning production' (1939): the best use of scarce resources is set by objectively determined valuations of the bottlenecks (later called shadow prices).",
"ru": "«Математические методы организации и планирования производства» (1939): лучшее использование ограниченных ресурсов задаётся объективно обусловленными оценками узких мест (позже — теневые цены).",
"de": "„Mathematical Methods of Organizing and Planning Production“ (1939): Die beste Nutzung knapper Ressourcen bestimmen objektiv bedingte Bewertungen der Engpässe (später Schattenpreise)."
},
"rule": "Name the bottleneck and what one more unit of it is worth.",
"needs": {
"code": "needs_idea",
"note": "name the bottleneck sensor of an index: which single sensor's outage moves the index most; the Halpern sensor does it for headlines, not for sensors"
}
},
{
"id": "maturana_h",
"name": "Humberto Maturana",
"name_ru": "Умберто Матурана",
"years": "1928–2021",
"wiki": "https://en.wikipedia.org/wiki/Humberto_Maturana",
"zone": "own_limits",
"idea": {
"en": "'Autopoiesis and Cognition' (1980, with Varela): in the moment of experience an observer cannot tell illusion from perception; the difference is drawn afterwards.",
"ru": "«Автопоэзис и познание» (1980, с Варелой): в момент переживания наблюдатель не отличает иллюзию от восприятия; различие проводится потом.",
"de": "„Autopoiesis and Cognition“ (1980, mit Varela): Im Moment des Erlebens kann ein Beobachter Illusion nicht von Wahrnehmung unterscheiden."
},
"rule": "A feeling of seeing it clearly is not a check; test against an outside source.",
"needs": {
"code": "covered",
"note": "the Rabin sensor already re-checks random published headlines against outside sources",
"covered_by": "rabin"
}
},
{
"id": "janis_il",
"name": "Irving Janis",
"name_ru": "Ирвинг Джанис",
"years": "1918–1990",
"wiki": "https://en.wikipedia.org/wiki/Irving_Janis",
"zone": "side_effects",
"idea": {
"en": "'Victims of Groupthink' (1972): in a close, cohesive group the wish for agreement overrides realistic appraisal, so doubts go unspoken and the group looks more certain than it is.",
"ru": "«Жертвы группового мышления» (1972): в сплочённой группе желание согласия вытесняет трезвую оценку, сомнения не звучат, и группа выглядит увереннее, чем есть.",
"de": "„Victims of Groupthink“ (1972): In einer geschlossenen, zusammenhaltenden Gruppe verdrängt der Wunsch nach Einigkeit die nüchterne Bewertung; Zweifel bleiben unausgesprochen."
},
"rule": "Agreement among many sources can come from cohesion, not from checking; ask whether they checked or copied.",
"needs": {
"code": "covered",
"note": "the Howard sensor already reports how many stories start in 3+ outlets, and the Schmidt sensor whether outlets joined at once or one after another",
"covered_by": "howard"
}
},
{
"id": "boudon_r",
"name": "Raymond Boudon",
"name_ru": "Реймон Будон",
"years": "1934–2013",
"wiki": "https://en.wikipedia.org/wiki/Raymond_Boudon",
"zone": "side_effects",
"idea": {
"en": "'Effets pervers et ordre social' (1977): many social outcomes are perverse effects, results nobody intended that arise from many people acting on reasonable motives.",
"ru": "«Извращённые эффекты и социальный порядок» (1977): многие социальные результаты — «извращённые эффекты», то есть то, чего никто не хотел и что возникает, когда многие действуют по разумным мотивам.",
"de": "„Effets pervers et ordre social“ (1977): Viele soziale Ergebnisse sind perverse Effekte, die niemand wollte und die aus vernünftigen Motiven vieler entstehen."
},
"rule": "Do not read an outcome as proof of intent; look for the sum of reasonable individual choices.",
"needs": {
"code": "needs_idea",
"note": "count follow-up headlines about an opposite or unintended effect after a rule or measure headline; no open source tied to our data yet"
}
},
{
"id": "downs_a",
"name": "Anthony Downs",
"name_ru": "Энтони Даунс",
"years": "1930–2021",
"wiki": "https://en.wikipedia.org/wiki/Anthony_Downs",
"zone": "answer_cost",
"idea": {
"en": "'An Economic Theory of Democracy' (1957): when finding out costs more than one person's vote can change, staying uninformed is rational (rational ignorance).",
"ru": "«Экономическая теория демократии» (1957): когда выяснить дороже, чем может изменить один голос, оставаться неосведомлённым рационально («рациональное неведение»).",
"de": "„An Economic Theory of Democracy“ (1957): Wenn Informieren mehr kostet, als eine Stimme ändern kann, ist Unwissen rational (rationale Ignoranz)."
},
"rule": "Say what it would cost the reader to check this, and do not assume they will.",
"needs": {
"code": "needs_idea",
"note": "price of checking: a number for how long or how costly it is to verify one published figure against a primary source; joins the 'cheap to say, dear to check' bridge, not defined yet"
}
},
{
"id": "becker_gs",
"name": "Gary Becker",
"name_ru": "Гэри Беккер",
"years": "1930–2014",
"wiki": "https://en.wikipedia.org/wiki/Gary_Becker",
"zone": "answer_cost",
"idea": {
"en": "'A Theory of the Allocation of Time' (1965): time is a scarce input; the full price of an activity is its money cost plus the value of the time it takes.",
"ru": "«Теория распределения времени» (1965): время — дефицитный ресурс; полная цена занятия — денежные затраты плюс стоимость затраченного времени.",
"de": "„A Theory of the Allocation of Time“ (1965): Zeit ist ein knapper Input; der volle Preis einer Tätigkeit ist Geldkosten plus der Wert der aufgewendeten Zeit."
},
"rule": "Count the reader's time in the price of an answer; shorter is not always cheaper if it forces a second look.",
"needs": {
"code": "needs_idea",
"note": "reader's time: seconds to read an answer against how often the reader asks again; we log no second questions yet"
}
},
{
"id": "alchian_a",
"name": "Armen Alchian",
"name_ru": "Арман Алчиан",
"years": "1914–2013",
"wiki": "https://en.wikipedia.org/wiki/Armen_Alchian",
"zone": "look_alike",
"idea": {
"en": "'Uncertainty, Evolution, and Economic Theory' (1950): under uncertainty the firms that survive look as if they optimised, but selection by survival can explain this without any foresight.",
"ru": "«Неопределённость, эволюция и экономическая теория» (1950): при неопределённости выжившие фирмы выглядят так, будто оптимизировали, но отбор выживанием объясняет это без всякого предвидения.",
"de": "„Uncertainty, Evolution, and Economic Theory“ (1950): Unter Unsicherheit wirken überlebende Firmen wie Optimierer, doch Selektion durch Überleben erklärt das ohne Voraussicht."
},
"rule": "A source that was right several times may only have survived; ask how many similar sources were wrong and dropped out.",
"needs": {
"code": "needs_idea",
"note": "survivor count: how many sources that were right in one week are silent or wrong in the next; needs the track record of every source, not only the winners"
}
},
{
"id": "demsetz_h",
"name": "Harold Demsetz",
"name_ru": "Гарольд Демсец",
"years": "1930–2019",
"wiki": "https://en.wikipedia.org/wiki/Harold_Demsetz",
"zone": "one_model",
"idea": {
"en": "'Information and Efficiency: Another Viewpoint' (1969): the 'nirvana approach' compares a real arrangement with an ideal one nobody can have; the fair test is against the real alternatives.",
"ru": "«Информация и эффективность: другая точка зрения» (1969): «подход нирваны» сравнивает реальное устройство с идеалом, которого ни у кого нет; честная проверка — против реальных альтернатив.",
"de": "„Information and Efficiency: Another Viewpoint“ (1969): Der „Nirwana-Ansatz“ vergleicht eine reale Lösung mit einem Ideal, das niemand haben kann; fair ist der Vergleich mit realen Alternativen."
},
"rule": "Compare a result with the realistic alternatives, not with a perfect one.",
"needs": {
"code": "needs_idea",
"note": "name the realistic alternative next to every comparison; no number, a line for the news passport"
}
},
{
"id": "williamson_oe",
"name": "Oliver Williamson",
"name_ru": "Оливер Уильямсон",
"years": "1932–2020",
"wiki": "https://en.wikipedia.org/wiki/Oliver_E._Williamson",
"zone": "answer_cost",
"idea": {
"en": "'Markets and Hierarchies' (1975): every exchange has transaction costs of finding, checking and enforcing, and with limited attention and some cheating these costs decide how it is organised.",
"ru": "«Рынки и иерархии» (1975): у любого обмена есть трансакционные издержки поиска, проверки и принуждения к исполнению; при ограниченном внимании и возможном обмане они решают, как обмен устроен.",
"de": "„Markets and Hierarchies“ (1975): Jeder Austausch hat Transaktionskosten für Suchen, Prüfen und Durchsetzen; bei begrenzter Aufmerksamkeit und etwas Täuschung bestimmen sie die Organisation."
},
"rule": "Give the price of a claim together with the cost of verifying it.",
"needs": {
"code": "needs_idea",
"note": "cost of verifying a claim per outlet: time to a primary source; joins the 'cheap to say, dear to check' bridge, not defined yet"
}
},
{
"id": "north_dc",
"name": "Douglass North",
"name_ru": "Дуглас Норт",
"years": "1920–2015",
"wiki": "https://en.wikipedia.org/wiki/Douglass_North",
"zone": "stale_data",
"idea": {
"en": "'Institutions, Institutional Change and Economic Performance' (1990): formal rules can be changed by decree, but informal constraints (habits, norms) change slowly, so behaviour lags the rule.",
"ru": "«Институты, институциональные изменения и функционирование экономики» (1990): формальные правила можно сменить указом, а неформальные ограничения (привычки, нормы) меняются медленно, поэтому поведение отстаёт от правила.",
"de": "„Institutions, Institutional Change and Economic Performance“ (1990): Formale Regeln lassen sich per Beschluss ändern, informelle Beschränkungen (Gewohnheiten, Normen) nur langsam; Verhalten hinkt der Regel nach."
},
"rule": "A new rule in the news is not yet new behaviour; look for a measured change before saying it took effect.",
"needs": {
"code": "needs_idea",
"note": "gap between a rule headline and a measured change: days from announcement to a first change in the open number it should move; no source tied to our data yet"
}
},
{
"id": "baudrillard_j",
"name": "Jean Baudrillard",
"name_ru": "Жан Бодрийяр",
"years": "1929–2007",
"wiki": "https://en.wikipedia.org/wiki/Jean_Baudrillard",
"zone": "own_limits",
"idea": {
"en": "'Simulacres et Simulation' (1981): signs can come to refer only to other signs, copies without an original, until the picture replaces the thing it was meant to show.",
"ru": "«Симулякры и симуляция» (1981): знаки могут ссылаться лишь на другие знаки — копии без оригинала, пока картинка не заменит то, что должна была показывать.",
"de": "„Simulacres et Simulation“ (1981): Zeichen können nur noch auf andere Zeichen verweisen, Kopien ohne Original, bis das Bild die Sache ersetzt."
},
"rule": "Ask whether a claim points to an event or only to other claims about it; say when your own sources are all copies.",
"needs": {
"code": "needs_idea",
"note": "share of radar headlines whose text cites another headline or report rather than an event or a number; text count over radar_life, not defined yet"
}
},
{
"id": "chandler_ad",
"name": "Alfred D. Chandler Jr.",
"name_ru": "Альфред Чандлер",
"years": "1918–2007",
"wiki": "https://en.wikipedia.org/wiki/Alfred_D._Chandler_Jr.",
"zone": "side_effects",
"idea": {
"en": "'Strategy and Structure' (1962): structure follows strategy; when an organisation grows in scale without changing how it is managed, coordination breaks down.",
"ru": "«Стратегия и структура» (1962): структура следует за стратегией; когда организация растёт, а управление остаётся прежним, согласованность рушится.",
"de": "„Strategy and Structure“ (1962): Die Struktur folgt der Strategie; wächst eine Organisation, ohne ihre Steuerung zu ändern, bricht die Abstimmung zusammen."
},
"rule": "When you add sources or tasks, say what you changed in how they are coordinated.",
"needs": {
"code": "needs_idea",
"note": "checked 28.12.2026 on 33 days of radar cycles: more outlets do not make the radars noticeably slower; another measure is needed"
}
},
{
"id": "penrose_e",
"name": "Edith Penrose",
"name_ru": "Эдит Пенроуз",
"years": "1914–1996",
"wiki": "https://en.wikipedia.org/wiki/Edith_Penrose",
"zone": "side_effects",
"idea": {
"en": "'The Theory of the Growth of the Firm' (1959): the speed at which a firm can grow is limited by the managerial capacity to plan and absorb new activity.",
"ru": "«Теория роста фирмы» (1959): скорость, с которой фирма может расти, ограничена управленческой способностью планировать и осваивать новое.",
"de": "„The Theory of the Growth of the Firm“ (1959): Das Wachstumstempo einer Firma ist durch die Führungskapazität begrenzt, Neues zu planen und aufzunehmen."
},
"rule": "A system that adds inputs faster than it can absorb them shows gaps; flag the gaps.",
"needs": {
"code": "needs_idea",
"note": "checked 28.12.2026 on 33 days of radar cycles: more outlets do not make the radars noticeably slower; another measure is needed"
}
},
{
"id": "richardson_gb",
"name": "George B. Richardson",
"name_ru": "Джордж Ричардсон",
"years": "1924–2019",
"wiki": "https://en.wikipedia.org/wiki/George_Barclay_Richardson",
"zone": "answer_cost",
"idea": {
"en": "'Information and Investment' (1960): a firm invests only if it can learn what others will do, and learning about complementary activities takes effort that perfect-information models leave out.",
"ru": "«Информация и инвестиции» (1960): фирма инвестирует, только если может узнать, что сделают другие, а выяснение дополняющих действий требует усилий, которые модели с полной информацией не учитывают.",
"de": "„Information and Investment“ (1960): Eine Firma investiert nur, wenn sie erfahren kann, was andere tun; das Lernen über ergänzende Tätigkeiten kostet Mühe, die Modelle mit voller Information auslassen."
},
"rule": "Say how much confirming this took, and that full transparency is never free.",
"needs": {
"code": "needs_idea",
"note": "how many independent outlets it takes to confirm one promise or threat; joins the 'cheap to say, dear to check' bridge, not defined yet"
}
},
{
"id": "sraffa_p",
"name": "Piero Sraffa",
"name_ru": "Пьеро Сраффа",
"years": "1898–1983",
"wiki": "https://en.wikipedia.org/wiki/Piero_Sraffa",
"zone": "measurement_error",
"idea": {
"en": "'Production of Commodities by Means of Commodities' (1960): to compare values over time you need a standard that does not itself change when the shares change (the 'standard commodity').",
"ru": "«Производство товаров посредством товаров» (1960): чтобы сравнивать стоимости во времени, нужна мера, которая сама не меняется при перераспределении долей («стандартный товар»).",
"de": "„Production of Commodities by Means of Commodities“ (1960): Um Werte über die Zeit zu vergleichen, braucht man einen Maßstab, der sich bei veränderten Anteilen nicht selbst ändert."
},
"rule": "Name the fixed yardstick of a comparison, and say if the yardstick itself moved.",
"needs": {
"code": "needs_idea",
"note": "distance of the normalised radar index from raw readings of the base physical sensors; needs a fixed reference set, not defined yet"
}
},
{
"id": "kaldor_n",
"name": "Nicholas Kaldor",
"name_ru": "Николас Калдор",
"years": "1908–1986",
"wiki": "https://en.wikipedia.org/wiki/Nicholas_Kaldor",
"zone": "side_effects",
"idea": {
"en": "'The Irrelevance of Equilibrium Economics' (1972): increasing returns and cumulative causation push a system away from balance instead of back to it.",
"ru": "«Неуместность равновесной экономики» (1972): возрастающая отдача и кумулятивная причинность уводят систему от баланса, а не возвращают к нему.",
"de": "„The Irrelevance of Equilibrium Economics“ (1972): Zunehmende Skalenerträge und kumulative Verursachung treiben ein System vom Gleichgewicht weg statt zurück."
},
"rule": "Do not assume a run returns to normal by itself; check what keeps feeding it.",
"needs": {
"code": "covered",
"note": "sensor myrdal: autocorrelation of hourly radar changes (lags 1, 2, 4 h) with a rounding correction: spiral, bounce or random steps per radar; bridge spiral_or_bounce",
"covered_by": "myrdal"
}
},
{
"id": "lerner_a",
"name": "Abba P. Lerner",
"name_ru": "Абба Лернер",
"years": "1903–1982",
"wiki": "https://en.wikipedia.org/wiki/Abba_P._Lerner",
"zone": "measurement_error",
"idea": {
"en": "'The Concept of Monopoly and the Measurement of Monopoly Power' (1934): market power can be read from one number, the gap between price and marginal cost relative to price.",
"ru": "«Понятие монополии и измерение монопольной власти» (1934): рыночную власть можно прочесть по одному числу — разрыву между ценой и предельными издержками относительно цены.",
"de": "„The Concept of Monopoly and the Measurement of Monopoly Power“ (1934): Marktmacht lässt sich an einer Zahl ablesen, dem Abstand zwischen Preis und Grenzkosten im Verhältnis zum Preis."
},
"rule": "Put a price move next to the cost or physical quantity behind it before calling it a shock.",
"needs": {
"code": "needs_idea",
"note": "gap between price jumps in headlines and the physical quantity behind them; needs a consumption series paired to each price sensor, not defined yet"
}
},
{
"id": "koopmans_t",
"name": "Tjalling Koopmans",
"name_ru": "Тьяллинг Купманс",
"years": "1910–1985",
"wiki": "https://en.wikipedia.org/wiki/Tjalling_Koopmans",
"zone": "measurement_error",
"idea": {
"en": "'Measurement Without Theory' (1947): counting and fitting without a theory of how the pieces connect cannot tell a stable relation from a coincidence.",
"ru": "«Измерение без теории» (1947): подсчёт и подгонка без теории того, как части связаны, не отличают устойчивую связь от совпадения.",
"de": "„Measurement Without Theory“ (1947): Zählen und Anpassen ohne Theorie darüber, wie die Teile zusammenhängen, kann stabile Beziehung und Zufall nicht unterscheiden."
},
"rule": "Say why two numbers should move together, not only that they did.",
"needs": {
"code": "needs_idea",
"note": "share of sharp radar jumps with no support in speech acts or physical sensors; the radar jump rule exists, the support check is not defined yet"
}
},
{
"id": "wold_h",
"name": "Herman Wold",
"name_ru": "Герман Уолд",
"years": "1908–1992",
"wiki": "https://en.wikipedia.org/wiki/Herman_Wold",
"zone": "look_alike",
"idea": {
"en": "'Causal Inference from Observational Data' (1956): causal claims from observation need an ordered chain in which each cause comes before its effect; plain correlation gives no such order.",
"ru": "«Причинный вывод из данных наблюдений» (1956): причинные утверждения по наблюдениям требуют упорядоченной цепочки, где причина идёт перед следствием; простая корреляция такого порядка не даёт.",
"de": "„Causal Inference from Observational Data“ (1956): Kausale Aussagen aus Beobachtungen brauchen eine geordnete Kette, in der die Ursache vor der Wirkung liegt; Korrelation allein liefert keine Ordnung."
},
"rule": "Show which thing came first before saying one caused the other.",
"needs": {
"code": "needs_idea",
"note": "time between a published demand or threat and a move in the open price or grid number; needs a list of dated claims, not defined yet"
}
},
{
"id": "simon_j",
"name": "Julian Simon",
"name_ru": "Джулиан Саймон",
"years": "1932–1998",
"wiki": "https://en.wikipedia.org/wiki/Julian_Simon",
"zone": "stale_data",
"idea": {
"en": "'The Ultimate Resource' (1981): a shortage estimate made today assumes today's methods and materials; price rises set off substitution and new supply, so the estimate ages fast.",
"ru": "«Главный ресурс» (1981): оценка дефицита, сделанная сегодня, исходит из сегодняшних методов и материалов; рост цен запускает замещение и новое предложение, поэтому оценка быстро стареет.",
"de": "„The Ultimate Resource“ (1981): Eine heutige Knappheitsschätzung setzt heutige Methoden und Stoffe voraus; Preisanstiege lösen Substitution und neues Angebot aus, die Schätzung altert schnell."
},
"rule": "A panic about a shortage describes today's substitutes only; date it and watch whether the price falls back.",
"needs": {
"code": "needs_idea",
"note": "speed of return of prices and the radar index to baseline after a panic headline; needs flagged panic events, not defined yet"
}
},
{
"id": "allais_m",
"name": "Maurice Allais",
"name_ru": "Морис Алле",
"years": "1911–2010",
"wiki": "https://en.wikipedia.org/wiki/Maurice_Allais",
"zone": "own_limits",
"idea": {
"en": "'Le comportement de l'homme rationnel devant le risque' (1953): people give a sure outcome far more weight than its probability warrants, so choices near certainty break the expected-utility rule.",
"ru": "«Поведение рационального человека перед лицом риска» (1953): люди придают гарантированному исходу гораздо больший вес, чем даёт его вероятность, поэтому выбор рядом с уверенностью нарушает правило ожидаемой полезности.",
"de": "„Le comportement de l’homme rationnel devant le risque“ (1953): Menschen gewichten ein sicheres Ergebnis weit stärker, als seine Wahrscheinlichkeit rechtfertigt; Entscheidungen nahe der Gewissheit brechen die Erwartungsnutzenregel."
},
"rule": "'Almost certain' and 'certain' are not neighbours for a reader; state the remaining doubt in plain numbers.",
"needs": {
"code": "needs_idea",
"note": "behaviour of the radar index when outlet agreement nears 100%; agreement near 100% never occurred in 30 days of data, another measure is needed"
}
},
{
"id": "hicks_jr",
"name": "John Hicks",
"name_ru": "Джон Хикс",
"years": "1904–1989",
"wiki": "https://en.wikipedia.org/wiki/John_Hicks",
"zone": "stale_data",
"idea": {
"en": "'Capital and Growth' (1965): fixprice markets adjust by quantities and flexprice markets by prices, so some indicators react to a shock at once and others only after a delay.",
"ru": "«Капитал и рост» (1965): рынки с фиксированными ценами подстраиваются количествами, а с гибкими — ценами, поэтому одни показатели реагируют на шок сразу, а другие с задержкой.",
"de": "„Capital and Growth“ (1965): Fixpreismärkte passen sich über Mengen an, Flexpreismärkte über Preise; manche Indikatoren reagieren sofort auf einen Schock, andere erst verzögert."
},
"rule": "Say whether a number reacts fast or slowly before reading a quiet one as 'no change'.",
"needs": {
"code": "needs_idea",
"note": "reaction-time gap between fast sensors (grid frequency) and slow price indicators; the Polyak lag idea is related, not defined yet"
}
},
{
"id": "turner_v",
"name": "Victor Turner",
"name_ru": "Виктор Тёрнер",
"years": "1920–1983",
"wiki": "https://en.wikipedia.org/wiki/Victor_Turner",
"zone": "own_limits",
"idea": {
"en": "'The Ritual Process' (1969): in a threshold phase (liminality) the old categories no longer apply and the new ones are not yet formed, so things fit no class.",
"ru": "«Ритуальный процесс» (1969): в пороговой фазе (лиминальности) старые категории уже не действуют, а новые ещё не сложились, поэтому вещи не вписываются ни в один класс.",
"de": "„The Ritual Process“ (1969): In der Schwellenphase (Liminalität) gelten die alten Kategorien nicht mehr und die neuen sind noch nicht gebildet, so dass Dinge in keine Klasse passen."
},
"rule": "When a headline fits no known class, say 'unclassified' instead of forcing a label.",
"needs": {
"code": "needs_idea",
"note": "burst of nulls at a sharp radar turn; there is no 'unclassified' speech act (searle.js calls everything without a rule an event), so the share of silent passport stories (Ashby sensor) is the nearest number"
}
},
{
"id": "aron_r",
"name": "Raymond Aron",
"name_ru": "Раймон Арон",
"years": "1905–1983",
"wiki": "https://en.wikipedia.org/wiki/Raymond_Aron",
"zone": "own_limits",
"idea": {
"en": "'Introduction à la philosophie de l'histoire' (1938): an observer inside events sees them from one position and cannot see how they will be read once their outcome is known.",
"ru": "«Введение в философию истории» (1938): наблюдатель внутри событий видит их с одной позиции и не может знать, как их будут читать, когда исход станет известен.",
"de": "„Introduction à la philosophie de l’histoire“ (1938): Wer mitten im Geschehen steht, sieht es von einem Standpunkt und kann nicht wissen, wie es nach bekanntem Ausgang gelesen wird."
},
"rule": "Mark a first report as a view from inside the event, and expect the later summary to differ.",
"needs": {
"code": "needs_idea",
"note": "difference in speech-act type between first headlines and the digest 24 hours later; needs both stored, not defined yet"
}
},
{
"id": "thom_r",
"name": "René Thom",
"name_ru": "Рене Том",
"years": "1923–2002",
"wiki": "https://en.wikipedia.org/wiki/Ren%C3%A9_Thom",
"zone": "look_alike",
"idea": {
"en": "'Stabilité structurelle et morphogénèse' (1972): a smooth change of the controlling parameters can make a system jump suddenly from one state to another (catastrophe theory).",
"ru": "«Структурная устойчивость и морфогенез» (1972): плавное изменение управляющих параметров может внезапно перебросить систему из одного состояния в другое (теория катастроф).",
"de": "„Stabilité structurelle et morphogénèse“ (1972): Eine stetige Änderung der steuernden Parameter kann ein System plötzlich von einem Zustand in einen anderen springen lassen."
},
"rule": "A sudden jump does not need a sudden cause; look for the slow drift before it.",
"needs": {
"code": "needs_idea",
"note": "share of radar jumps (shift of 10 points or more held for 2 hours) preceded by a steady drift in the hour before; computable from ix_hist, not defined yet"
}
},
{
"id": "haken_h",
"name": "Hermann Haken",
"name_ru": "Герман Хакен",
"years": "1927–2024",
"wiki": "https://en.wikipedia.org/wiki/Hermann_Haken",
"zone": "side_effects",
"idea": {
"en": "'Synergetik' (1977): near an instability a few order parameters take over and the many separate parts of a system fall in line with them.",
"ru": "«Синергетика» (1977): у границы неустойчивости несколько параметров порядка берут верх, и множество разрозненных частей системы выстраиваются под них.",
"de": "„Synergetik“ (1977): Nahe einer Instabilität übernehmen wenige Ordnungsparameter die Führung, und die vielen einzelnen Teile des Systems richten sich nach ihnen aus."
},
"rule": "When many sources suddenly say the same thing, ask what one thing they are following.",
"needs": {
"code": "covered",
"note": "the Howard sensor already reports how many stories start in 3+ outlets, and the Schmidt sensor whether outlets joined at once or one after another",
"covered_by": "howard"
}
},
{
"id": "dahrendorf_r",
"name": "Ralf Dahrendorf",
"name_ru": "Ральф Дарендорф",
"years": "1929–2009",
"wiki": "https://en.wikipedia.org/wiki/Ralf_Dahrendorf",
"zone": "side_effects",
"idea": {
"en": "'Class and Class Conflict in Industrial Society' (1959): conflicts that are suppressed instead of regulated do not disappear and tend to break out more sharply later.",
"ru": "«Класс и классовый конфликт в индустриальном обществе» (1959): конфликты, которые подавляют вместо того, чтобы упорядочить, не исчезают и позже обычно вспыхивают острее.",
"de": "„Class and Class Conflict in Industrial Society“ (1959): Unterdrückte statt geregelte Konflikte verschwinden nicht und brechen später meist schärfer aus."
},
"rule": "A quiet stretch is not peace; check whether the cause was settled or only kept out of the news.",
"needs": {
"code": "needs_idea",
"note": "share of threat and demand headlines per day against the previous week after a quiet stretch; the speech-act count over radar_life is possible, not defined yet"
}
},
{
"id": "coser_la",
"name": "Lewis Coser",
"name_ru": "Льюис Козер",
"years": "1913–2003",
"wiki": "https://en.wikipedia.org/wiki/Lewis_Coser",
"zone": "side_effects",
"idea": {
"en": "'The Functions of Social Conflict' (1956): conflict with an outside group tightens a group's inner unity and hardens its boundary.",
"ru": "«Функции социального конфликта» (1956): конфликт с внешней группой укрепляет внутреннее единство группы и ужесточает её границу.",
"de": "„The Functions of Social Conflict“ (1956): Konflikt mit einer Außengruppe festigt die innere Einheit einer Gruppe und verhärtet ihre Grenze."
},
"rule": "Under an outside threat, a group's statements converge; do not count the agreement as independent.",
"needs": {
"code": "needs_idea",
"note": "spread of wording across outlets after an outside shock; no wording-spread number yet"
}
},
{
"id": "sartori_g",
"name": "Giovanni Sartori",
"name_ru": "Джованни Сартори",
"years": "1924–2017",
"wiki": "https://en.wikipedia.org/wiki/Giovanni_Sartori",
"zone": "look_alike",
"idea": {
"en": "'Concept Misformation in Comparative Politics' (1970): stretching a term to cover more cases loses meaning, because the wider the reach, the fewer the traits the term can name.",
"ru": "«Неверное образование понятий в сравнительной политологии» (1970): растягивание термина на большее число случаев лишает его смысла: чем шире охват, тем меньше признаков он способен назвать.",
"de": "„Concept Misformation in Comparative Politics“ (1970): Wird ein Begriff auf mehr Fälle gedehnt, verliert er Gehalt: je weiter der Umfang, desto weniger Merkmale kann er nennen."
},
"rule": "Check whether a label (crisis, war, collapse) is stretched over cases that share few traits.",
"needs": {
"code": "needs_idea",
"note": "headlines under one general tag against how well they track the physical sensors; no tag list tied to our data yet"
}
},
{
"id": "dahl_ra",
"name": "Robert Dahl",
"name_ru": "Роберт Даль",
"years": "1915–2014",
"wiki": "https://en.wikipedia.org/wiki/Robert_Dahl",
"zone": "answer_cost",
"idea": {
"en": "'Polyarchy' (1971): real contestation needs alternative, independent sources of information that citizens can reach; one dominant source is not a choice.",
"ru": "«Полиархия» (1971): реальная состязательность требует альтернативных независимых источников информации, до которых можно добраться; один доминирующий источник — не выбор.",
"de": "„Polyarchy“ (1971): Echter Wettbewerb braucht alternative, unabhängige Informationsquellen, die erreichbar sind; eine dominierende Quelle ist keine Wahl."
},
"rule": "Name at least two independent sources, or say that only one exists.",
"needs": {
"code": "covered",
"note": "the Bradford sensor already shows how much of the coverage a few outlets carry",
"covered_by": "bradford"
}
},
{
"id": "weaver_w",
"name": "Warren Weaver",
"name_ru": "Уоррен Уивер",
"years": "1894–1978",
"wiki": "https://en.wikipedia.org/wiki/Warren_Weaver",
"zone": "one_model",
"idea": {
"en": "'Science and Complexity' (1948): problems of simplicity, of disorganized complexity (handled by statistics) and of organized complexity (many interrelated factors) need different methods.",
"ru": "«Наука и сложность» (1948): задачи простоты, неорганизованной сложности (их берёт статистика) и организованной сложности (много взаимосвязанных факторов) требуют разных методов.",
"de": "„Science and Complexity“ (1948): Probleme der Einfachheit, der ungeordneten Komplexität (Statistik) und der organisierten Komplexität (viele zusammenhängende Faktoren) brauchen unterschiedliche Methoden."
},
"rule": "Say whether many interacting streams are averaged or understood; an average hides the interaction.",
"needs": {
"code": "needs_idea",
"note": "checked 28.12.2026 on 33 days of radar cycles: more outlets do not make the radars noticeably slower; another measure is needed"
}
},
{
"id": "planck_m",
"name": "Max Planck",
"name_ru": "Макс Планк",
"years": "1858–1947",
"wiki": "https://en.wikipedia.org/wiki/Max_Planck",
"zone": "stale_data",
"idea": {
"en": "'Wissenschaftliche Selbstbiographie' (1948): a new scientific truth does not win by convincing its opponents but because they die out and a generation grows up that knows it.",
"ru": "«Научная автобиография» (1948): новая научная истина побеждает не тем, что убеждает противников, а тем, что они вымирают и вырастает поколение, которому она знакома.",
"de": "„Wissenschaftliche Selbstbiographie“ (1948): Eine neue wissenschaftliche Wahrheit siegt nicht, indem sie ihre Gegner überzeugt, sondern weil sie aussterben und eine Generation heranwächst, die mit ihr vertraut ist."
},
"rule": "An old reading can outlive its evidence; date the source before trusting its view.",
"needs": {
"code": "needs_idea",
"note": "age of the readings still repeated in headlines after a base sensor updated; no list of retired readings yet"
}
},
{
"id": "schutz_a",
"name": "Alfred Schütz",
"name_ru": "Альфред Шюц",
"years": "1899–1959",
"wiki": "https://en.wikipedia.org/wiki/Alfred_Sch%C3%BCtz",
"zone": "own_limits",
"idea": {
"en": "'Der sinnhafte Aufbau der sozialen Welt' (1932): what counts as relevant depends on the observer's own situation and stock of knowledge, so the same event looks different from different positions.",
"ru": "«Смысловое строение социального мира» (1932): что считается существенным, зависит от собственной ситуации наблюдателя и его запаса знаний, поэтому одно и то же событие выглядит по-разному с разных позиций.",
"de": "„Der sinnhafte Aufbau der sozialen Welt“ (1932): Was als relevant gilt, hängt von der Situation und dem Wissensvorrat des Beobachters ab; dasselbe Ereignis sieht von verschiedenen Standpunkten verschieden aus."
},
"rule": "Say from whose position a report was written and what a reader elsewhere would find relevant.",
"needs": {
"code": "needs_idea",
"note": "difference in the top headlines of local and federal outlets over 30 minutes; needs a local or federal tag per outlet, not defined yet"
}
},
{
"id": "mead_gh",
"name": "George Herbert Mead",
"name_ru": "Джордж Герберт Мид",
"years": "1863–1931",
"wiki": "https://en.wikipedia.org/wiki/George_Herbert_Mead",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Mind, Self and Society' (1934, compiled by his students from lecture notes after his death): the meaning of a gesture lies in the response it draws from the other party.",
"ru": "«Дух, самость и общество» (1934, составлена студентами по конспектам лекций после его смерти): значение жеста заключено в ответе, который он вызывает у другой стороны.",
"de": "„Mind, Self and Society“ (1934, von Studenten nach seinem Tod aus Vorlesungsnotizen zusammengestellt): Die Bedeutung einer Geste liegt in der Antwort, die sie beim anderen hervorruft."
},
"rule": "Look for the reply before calling a statement a threat or a promise; the act is settled by what follows.",
"needs": {
"code": "needs_idea",
"note": "share of threat and promise headlines followed within an hour by a reply story from another outlet; needs story matching and the speech act per headline, not defined yet"
}
},
{
"id": "thomas_wi",
"name": "William I. Thomas",
"name_ru": "Уильям Айзек Томас",
"years": "1863–1947",
"wiki": "https://en.wikipedia.org/wiki/W._I._Thomas",
"zone": "side_effects",
"idea": {
"en": "'The Child in America' (1928, with Dorothy Thomas): if people define a situation as real, it is real in its consequences.",
"ru": "«Ребёнок в Америке» (1928, с Дороти Томас): если люди определяют ситуацию как реальную, она реальна по своим последствиям.",
"de": "„The Child in America“ (1928, mit Dorothy Thomas): Wenn Menschen eine Situation als wirklich definieren, ist sie in ihren Folgen wirklich."
},
"rule": "A false report that many believe can still move behaviour; keep 'is it true' apart from 'do people act on it'.",
"needs": {
"code": "needs_idea",
"note": "size of a price or load move after an unconfirmed story is widely repeated; correlation only, not defined yet"
}
},
{
"id": "crozier_m",
"name": "Michel Crozier",
"name_ru": "Мишель Крозье",
"years": "1922–2013",
"wiki": "https://en.wikipedia.org/wiki/Michel_Crozier",
"zone": "side_effects",
"idea": {
"en": "'Le Phénomène bureaucratique' (1963): in a bureaucratic vicious circle rigid impersonal rules leave gaps, failures bring more rules, and the organisation corrects itself slowly.",
"ru": "«Бюрократическое явление» (1963): в бюрократическом порочном круге жёсткие безличные правила оставляют пробелы, сбои приводят к новым правилам, и организация исправляется медленно.",
"de": "„Le Phénomène bureaucratique“ (1963): Im bürokratischen Teufelskreis lassen starre unpersönliche Regeln Lücken, Pannen führen zu mehr Regeln, und die Organisation korrigiert sich langsam."
},
"rule": "After a failure, say what the new rule leaves uncovered before adding it.",
"needs": {
"code": "needs_idea",
"note": "bridge 'more rules, new gaps' (Crozier + Argyris + Ashby): daily silent share (Ashby sensor) and null share across dated passport changes; needs the dated list of passport changes (git history of src/passport.js), not defined yet"
}
},
{
"id": "bales_rf",
"name": "Robert F. Bales",
"name_ru": "Роберт Бейлз",
"years": "1916–2004",
"wiki": "https://en.wikipedia.org/wiki/Robert_F._Bales",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Interaction Process Analysis' (1950): each act in a group can be coded as task (giving or asking for information and opinion) or as social-emotional (showing solidarity or tension), and groups swing between the two.",
"ru": "«Анализ процесса взаимодействия» (1950): каждое действие в группе можно закодировать как задачу (сообщить или спросить сведения и мнение) или как социально-эмоциональное (показать солидарность или напряжение), и группы колеблются между ними.",
"de": "„Interaction Process Analysis“ (1950): Jede Handlung in einer Gruppe lässt sich als Aufgabe (Information und Meinung geben oder erfragen) oder als sozial-emotional (Solidarität oder Spannung zeigen) kodieren; Gruppen pendeln zwischen beiden."
},
"rule": "Mark each sentence as information or as feeling, and keep the two apart.",
"needs": {
"code": "needs_idea",
"note": "share of headlines that carry feeling words against plain information, per day; the tone line of the passport exists, a daily share is not computed yet"
}
},
{
"id": "simmel_g",
"name": "Georg Simmel",
"name_ru": "Георг Зиммель",
"years": "1858–1918",
"wiki": "https://en.wikipedia.org/wiki/Georg_Simmel",
"zone": "answer_cost",
"idea": {
"en": "'Die Großstädte und das Geistesleben' (1903): under a constant flood of stimuli the city dweller protects himself with a blasé reserve and loses the ability to tell things apart.",
"ru": "«Большие города и духовная жизнь» (1903): под постоянным потоком раздражителей горожанин защищается пресыщенной сдержанностью и теряет способность различать вещи.",
"de": "„Die Großstädte und das Geistesleben“ (1903): Unter dem ständigen Reizstrom schützt sich der Großstädter mit blasierter Reserve und verliert die Fähigkeit, Dinge zu unterscheiden."
},
"rule": "More alerts do not mean more attention; when the flow is heavy, say less and mark what is different.",
"needs": {
"code": "needs_idea",
"note": "reaction of the radar index per 30 minutes when the headline flow is above its 90th percentile; computable from radar_life counts and ix_hist, not defined yet"
}
},
{
"id": "michels_r",
"name": "Robert Michels",
"name_ru": "Роберт Михельс",
"years": "1876–1936",
"wiki": "https://en.wikipedia.org/wiki/Robert_Michels",
"zone": "side_effects",
"idea": {
"en": "'Zur Soziologie des Parteiwesens in der modernen Demokratie' (1911): any large organisation tends to be run by a small leading group (the 'iron law of oligarchy').",
"ru": "«К социологии партийной жизни в современной демократии» (1911): любая большая организация склонна управляться небольшой руководящей группой («железный закон олигархии»).",
"de": "„Zur Soziologie des Parteiwesens in der modernen Demokratie“ (1911): Jede große Organisation neigt dazu, von einer kleinen Führungsgruppe geleitet zu werden („ehernes Gesetz der Oligarchie“)."
},
"rule": "When a topic grows, check whether more voices mean more independent sources or the same few.",
"needs": {
"code": "covered",
"note": "the Bradford sensor already shows how much of the coverage a few outlets carry",
"covered_by": "bradford"
}
},
{
"id": "scheler_m",
"name": "Max Scheler",
"name_ru": "Макс Шелер",
"years": "1874–1928",
"wiki": "https://en.wikipedia.org/wiki/Max_Scheler",
"zone": "own_limits",
"idea": {
"en": "'Die Wissensformen und die Gesellschaft' (1926): what a society notices and counts as knowledge is selected by its values and interests.",
"ru": "«Формы знания и общество» (1926): то, что общество замечает и считает знанием, отбирается его ценностями и интересами.",
"de": "„Die Wissensformen und die Gesellschaft“ (1926): Was eine Gesellschaft bemerkt und als Wissen gelten lässt, wird durch ihre Werte und Interessen ausgewählt."
},
"rule": "Ask which measured events the stream leaves out, not only what it says.",
"needs": {
"code": "needs_idea",
"note": "share of measured events (earthquakes, water level) with no headline within 24 hours; needs an event list from the open sensors and a text match, not defined yet"
}
},
{
"id": "benjamin_w",
"name": "Walter Benjamin",
"name_ru": "Вальтер Беньямин",
"years": "1892–1940",
"wiki": "https://en.wikipedia.org/wiki/Walter_Benjamin",
"zone": "stale_data",
"idea": {
"en": "'Das Kunstwerk im Zeitalter seiner technischen Reproduzierbarkeit' (1936): a reproduction lacks the original's presence in time and place, its 'here and now'.",
"ru": "«Произведение искусства в эпоху его технической воспроизводимости» (1936): у репродукции нет присутствия оригинала во времени и пространстве, его «здесь и сейчас».",
"de": "„Das Kunstwerk im Zeitalter seiner technischen Reproduzierbarkeit“ (1936): Der Reproduktion fehlt das Dasein des Originals in Zeit und Raum, sein „Hier und Jetzt“."
},
"rule": "A copy carries no time or place; say when and where the original was made.",
"needs": {
"code": "needs_idea",
"note": "share of verbatim reprints that give no time of the first measurement; needs a text match, not defined yet"
}
},
{
"id": "arendt_h",
"name": "Hannah Arendt",
"name_ru": "Ханна Арендт",
"years": "1906–1975",
"wiki": "https://en.wikipedia.org/wiki/Hannah_Arendt",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Truth and Politics' (1967): factual truth is fragile; replacing facts with an agreed story wears away the ability to tell true from false, and a fact is not an opinion.",
"ru": "«Истина и политика» (1967): фактическая истина хрупка; подмена фактов согласованной историей подтачивает способность отличать истинное от ложного, а факт — не мнение.",
"de": "„Truth and Politics“ (1967): Faktenwahrheit ist zerbrechlich; wer Fakten durch eine vereinbarte Geschichte ersetzt, untergräbt die Fähigkeit, Wahres von Falschem zu unterscheiden; ein Faktum ist keine Meinung."
},
"rule": "Keep fact and opinion apart, and say which facts can be checked against a record.",
"needs": {
"code": "needs_idea",
"note": "how long a refuted claim stays in headlines against open sensor data; needs a list of refuted claims, not defined yet"
}
},
{
"id": "lefebvre_h",
"name": "Henri Lefebvre",
"name_ru": "Анри Лефевр",
"years": "1901–1991",
"wiki": "https://en.wikipedia.org/wiki/Henri_Lefebvre",
"zone": "side_effects",
"idea": {
"en": "'La Production de l'espace' (1974): abstract, uniform space and uniform measures push out the local rhythms of real places.",
"ru": "«Производство пространства» (1974): абстрактное единообразное пространство и единые меры вытесняют местные ритмы реальных мест.",
"de": "„La Production de l'espace“ (1974): Der abstrakte, einheitliche Raum und einheitliche Maße verdrängen die lokalen Rhythmen realer Orte."
},
"rule": "A single summary number hides places; look at the local readings before you trust the total.",
"needs": {
"code": "needs_idea",
"note": "gap between the single radar index and the spread of regional sensor levels (water level, grid load); needs a per-region series, not defined yet"
}
},
{
"id": "lewin_k",
"name": "Kurt Lewin",
"name_ru": "Курт Левин",
"years": "1890–1947",
"wiki": "https://en.wikipedia.org/wiki/Kurt_Lewin",
"zone": "side_effects",
"idea": {
"en": "'Frontiers in Group Dynamics' (1947): a lasting change goes through three steps: unfreezing, moving, refreezing at a new level.",
"ru": "«Границы групповой динамики» (1947): устойчивое изменение проходит три шага: размораживание, движение, закрепление на новом уровне.",
"de": "„Frontiers in Group Dynamics“ (1947): Eine dauerhafte Veränderung durchläuft drei Schritte: Auftauen, Bewegen, Wiedereinfrieren auf neuem Niveau."
},
"rule": "Wait until the new level has settled before you call a move a change.",
"needs": {
"code": "needs_idea",
"note": "length of the volatile stretch between two settled levels of a radar index in ix_hist; computable from our 30-minute points, thresholds not defined yet"
}
},
{
"id": "sherif_m",
"name": "Muzafer Sherif",
"name_ru": "Музафер Шериф",
"years": "1906–1988",
"wiki": "https://en.wikipedia.org/wiki/Muzafer_Sherif",
"zone": "look_alike",
"idea": {
"en": "'The Psychology of Social Norms' (1936): when the situation is unclear, people's judgements converge on a shared norm that none of them checked.",
"ru": "«Психология социальных норм» (1936): когда ситуация неясна, суждения людей сходятся к общей норме, которую никто не проверял.",
"de": "„The Psychology of Social Norms“ (1936): Ist die Lage unklar, nähern sich die Urteile einer gemeinsamen Norm an, die niemand geprüft hat."
},
"rule": "Agreement among sources in an unclear situation is not confirmation; ask what each one measured.",
"needs": {
"code": "needs_idea",
"note": "narrowing of outlets' wording on one event while the open sensors for it hold no value; needs a text match, not defined yet"
}
},
{
"id": "barker_rg",
"name": "Roger Barker",
"name_ru": "Роджер Баркер",
"years": "1903–1990",
"wiki": "https://en.wikipedia.org/wiki/Roger_Barker",
"zone": "own_limits",
"idea": {
"en": "'Ecological Psychology' (1968): behaviour is largely set by the 'behavior setting' it happens in, not only by the person.",
"ru": "«Экологическая психология» (1968): поведение во многом задаётся «поведенческой ситуацией», в которой оно происходит, а не только человеком.",
"de": "„Ecological Psychology“ (1968): Verhalten wird weitgehend vom „Behavior Setting“ bestimmt, in dem es stattfindet, nicht nur von der Person."
},
"rule": "Say in which setting a statement was made before you read it as a general view.",
"needs": {
"code": "needs_idea",
"note": "mix of speech acts (searle.js) in calm versus crisis windows of the sensors; window rule not defined yet"
}
},
{
"id": "lapiere_rt",
"name": "Richard LaPiere",
"name_ru": "Ричард Лапьер",
"years": "1899–1986",
"wiki": "https://en.wikipedia.org/wiki/Richard_LaPiere",
"zone": "own_limits",
"idea": {
"en": "'Attitudes vs. Actions' (1934): what establishments said in a questionnaire differed from how they acted at the door.",
"ru": "«Установки и действия» (1934): то, что заведения отвечали в анкете, расходилось с их поведением на пороге.",
"de": "„Attitudes vs. Actions“ (1934): Was Betriebe im Fragebogen angaben, wich von ihrem Verhalten an der Tür ab."
},
"rule": "A stated position is not an action; look for the action before you report the position as fact.",
"needs": {
"code": "covered",
"note": "get_promises already sets what the ECB and the Fed said against what they did",
"covered_by": "promises"
}
},
{
"id": "mortensen_dt",
"name": "Dale Mortensen",
"name_ru": "Дейл Мортенсен",
"years": "1939–2014",
"wiki": "https://en.wikipedia.org/wiki/Dale_T._Mortensen",
"zone": "answer_cost",
"idea": {
"en": "Search-and-matching models (1980s–1990s): finding a match takes time and effort, so open demand and idle supply exist side by side.",
"ru": "Модели поиска и подбора (1980–1990-е): подбор пары требует времени и усилий, поэтому открытый спрос и простаивающее предложение существуют рядом.",
"de": "Such- und Matching-Modelle (1980er–1990er): Das Finden eines Partners braucht Zeit und Aufwand, daher bestehen offene Nachfrage und ungenutztes Angebot nebeneinander."
},
"rule": "A request and its answer do not arrive together; count the delay before you call it a failure.",
"needs": {
"code": "needs_idea",
"note": "delay between a demand or request headline and the answering event; needs a pair list, not defined yet"
}
},
{
"id": "prescott_ec",
"name": "Edward Prescott",
"name_ru": "Эдвард Прескотт",
"years": "1940–2022",
"wiki": "https://en.wikipedia.org/wiki/Edward_C._Prescott",
"zone": "stale_data",
"idea": {
"en": "'Rules Rather Than Discretion' (Kydland & Prescott, 1977): a plan that is best when announced may be dropped when the time comes, so announcements lose credit.",
"ru": "«Правила, а не усмотрение» (Кидланд и Прескотт, 1977): план, лучший в момент объявления, может быть отброшен в момент исполнения, и объявлениям перестают верить.",
"de": "„Rules Rather Than Discretion“ (Kydland & Prescott, 1977): Ein bei Ankündigung bester Plan kann bei Ausführung fallen gelassen werden; Ankündigungen verlieren Glaubwürdigkeit."
},
"rule": "An announced plan is old once the moment of action arrives; check whether it still stands.",
"needs": {
"code": "covered",
"note": "get_promises already shows signals later changed by the ECB and the Fed",
"covered_by": "promises"
}
},
{
"id": "black_f",
"name": "Fischer Black",
"name_ru": "Фишер Блэк",
"years": "1938–1995",
"wiki": "https://en.wikipedia.org/wiki/Fischer_Black",
"zone": "measurement_error",
"idea": {
"en": "'Noise' (1986): observed prices carry noise that hides the underlying value; the noise can be as large as the signal.",
"ru": "«Шум» (1986): наблюдаемые цены несут шум, скрывающий истинную стоимость; шум может быть так же велик, как сигнал.",
"de": "„Noise“ (1986): Beobachtete Preise tragen Rauschen, das den zugrunde liegenden Wert verdeckt; das Rauschen kann so groß sein wie das Signal."
},
"rule": "Do not read every short move as news; compare the quick wobble with the slow trend first.",
"needs": {
"code": "covered",
"note": "the Polyak sensor already compares the fast wobble with the slow tide of the radar index",
"covered_by": "polyak"
}
},
{
"id": "markowitz_hm",
"name": "Harry Markowitz",
"name_ru": "Гарри Марковиц",
"years": "1927–2023",
"wiki": "https://en.wikipedia.org/wiki/Harry_Markowitz",
"zone": "answer_cost",
"idea": {
"en": "'Portfolio Selection' (1952): combining parts lowers the spread of the whole only as far as the parts do not move together.",
"ru": "«Выбор портфеля» (1952): объединение частей снижает разброс целого лишь настолько, насколько части не движутся вместе.",
"de": "„Portfolio Selection“ (1952): Das Zusammenfassen von Teilen senkt die Streuung des Ganzen nur so weit, wie sich die Teile nicht gemeinsam bewegen."
},
"rule": "More sources help only if they are independent; count independent ones, not names.",
"needs": {
"code": "needs_idea",
"note": "swing of a combined index built from 2 outlets against one built from 10 or more; needs per-outlet series, not defined yet"
}
},
{
"id": "hood_c",
"name": "Christopher Hood",
"name_ru": "Кристофер Худ",
"years": "1947–2025",
"wiki": "https://en.wikipedia.org/wiki/Christopher_Hood",
"zone": "side_effects",
"idea": {
"en": "'Gaming in Targetworld' (2006): when managers are held to targets, they hit the target and miss the point, and reported success rises.",
"ru": "«Игры в мире целей» (2006): когда руководителей оценивают по целевым показателям, они попадают в показатель и промахиваются мимо смысла, а отчётный успех растёт.",
"de": "„Gaming in Targetworld“ (2006): Wer an Zielvorgaben gemessen wird, trifft die Zahl und verfehlt den Sinn, und der gemeldete Erfolg steigt."
},
"rule": "When a figure is a target, ask what was done to reach it before you read it as a result.",
"needs": {
"code": "covered",
"note": "host rule 'how could the reward or ban be gamed' and the Campbell line already cover target gaming",
"covered_by": "campbell_dt"
}
},
{
"id": "duesenberry_js",
"name": "James Duesenberry",
"name_ru": "Джеймс Дьюзенберри",
"years": "1918–2009",
"wiki": "https://en.wikipedia.org/wiki/James_Duesenberry",
"zone": "stale_data",
"idea": {
"en": "'Income, Saving and the Theory of Consumer Behavior' (1949): spending follows the earlier peak, so it rises with income but falls back slowly (the ratchet).",
"ru": "«Доход, сбережения и теория поведения потребителя» (1949): расходы держатся за прежний пик, поэтому растут вместе с доходом, а падают медленно (храповик).",
"de": "„Income, Saving and the Theory of Consumer Behavior“ (1949): Die Ausgaben folgen dem früheren Höchststand: Sie steigen mit dem Einkommen, fallen aber nur langsam zurück (Sperrklinkeneffekt)."
},
"rule": "After a shock the old level lingers; do not read a slow fall as a calm.",
"needs": {
"code": "needs_idea",
"note": "ratio of the fall time to the rise time of a radar index after a shock; computable from ix_hist (30-minute points), thresholds not defined yet"
}
},
{
"id": "leibenstein_h",
"name": "Harvey Leibenstein",
"name_ru": "Харви Лейбенстайн",
"years": "1922–1994",
"wiki": "https://en.wikipedia.org/wiki/Harvey_Leibenstein",
"zone": "look_alike",
"idea": {
"en": "'Bandwagon, Snob and Veblen Effects in the Theory of Consumer Demand' (1950): demand for a thing grows because others are seen to want it.",
"ru": "«Эффекты присоединения к большинству, сноба и Веблена в теории потребительского спроса» (1950): спрос растёт, потому что видно, что этого хотят другие.",
"de": "„Bandwagon, Snob and Veblen Effects in the Theory of Consumer Demand“ (1950): Die Nachfrage wächst, weil andere sichtbar dasselbe wollen."
},
"rule": "Many reports of one story may be a bandwagon; count what each added, not how many.",
"needs": {
"code": "covered",
"note": "the Schmidt sensor already shows whether outlets join a story as a chain or a wave",
"covered_by": "schmidt"
}
},
{
"id": "overton_jp",
"name": "Joseph P. Overton",
"name_ru": "Джозеф П. Овертон",
"years": "1960–2003",
"wiki": "https://en.wikipedia.org/wiki/Joseph_Overton",
"zone": "side_effects",
"idea": {
"en": "The 'Overton window' (mid-1990s; named after his death): at any moment only a range of policies is acceptable to the public, and what lies outside it cannot be won yet.",
"ru": "«Окно Овертона» (середина 1990-х; имя дано после его смерти): в каждый момент общество считает приемлемым лишь некоторый диапазон решений, а то, что лежит за ним, пока нельзя провести.",
"de": "Das „Overton-Fenster“ (Mitte der 1990er; erst nach seinem Tod so benannt): Zu jedem Zeitpunkt hält die Öffentlichkeit nur eine Spanne von Maßnahmen für annehmbar; was außerhalb liegt, ist noch nicht durchsetzbar."
},
"rule": "A cold reaction to an idea may mean it lies outside what the audience will consider at all; do not read it as a verdict on the idea.",
"needs": {
"code": "needs_idea",
"note": "the window is a range of acceptable positions; we have no measure of acceptability, only headlines; the later claim that extreme demands shift the range is not Overton's own and is not used"
}
},
{
"id": "anderson_b",
"name": "Benedict Anderson",
"name_ru": "Бенедикт Андерсон",
"years": "1936–2015",
"wiki": "https://en.wikipedia.org/wiki/Benedict_Anderson",
"zone": "side_effects",
"idea": {
"en": "'Imagined Communities' (1983): a nation is imagined because its members never meet; printed news read by many at the same time lets strangers picture each other doing the same thing.",
"ru": "«Воображаемые сообщества» (1983): нация воображаема, потому что её члены никогда не встречаются; печатные новости, которые многие читают одновременно, позволяют незнакомым людям представлять, что они делают одно и то же.",
"de": "„Imagined Communities“ (1983): Eine Nation ist vorgestellt, weil ihre Mitglieder einander nie begegnen; gleichzeitig gelesene gedruckte Nachrichten lassen Fremde sich beim selben Tun vorstellen."
},
"rule": "Many people reading the same item at the same moment look like one shared opinion; check whether they react alike or only read alike.",
"needs": {
"code": "covered",
"note": "the Howard sensor already reports how many stories start in 3+ outlets, and the Schmidt sensor whether outlets joined at once or one after another",
"covered_by": "howard"
}
},
{
"id": "parfit_d",
"name": "Derek Parfit",
"name_ru": "Дерек Парфит",
"years": "1942–2017",
"wiki": "https://en.wikipedia.org/wiki/Derek_Parfit",
"zone": "side_effects",
"idea": {
"en": "'Reasons and Persons' (1984), on 'moral mathematics': many acts that each make no noticeable difference can together cause a large harm.",
"ru": "«Причины и личности» (1984), о «моральной математике»: множество действий, каждое из которых ничего заметного не меняет, вместе могут причинить большой вред.",
"de": "„Reasons and Persons“ (1984), zur „moralischen Mathematik“: Viele Handlungen, die einzeln nichts Merkliches ändern, können zusammen großen Schaden anrichten."
},
"rule": "A change too small to notice at each step can be large in sum; watch the running total, not only the last step.",
"needs": {
"code": "covered",
"note": "sensor parfit: per radar, days that moved 10+ points with no single half-hour step of 10, and the share of the move from small steps (30 days of ix_hist); bridge small_steps_large_sum",
"covered_by": "parfit"
}
},
{
"id": "fuller_ll",
"name": "Lon L. Fuller",
"name_ru": "Лон Фуллер",
"years": "1902–1978",
"wiki": "https://en.wikipedia.org/wiki/Lon_L._Fuller",
"zone": "side_effects",
"idea": {
"en": "'The Morality of Law' (1964): a legal order fails when its rules are missing, unpublished, retroactive, unclear, contradictory, impossible to follow, changed too often, or not applied as written.",
"ru": "«Мораль права» (1964): правопорядок разрушается, когда правил нет, они не опубликованы, действуют задним числом, неясны, противоречат друг другу, невыполнимы, слишком часто меняются или применяются не так, как написаны.",
"de": "„The Morality of Law“ (1964): Eine Rechtsordnung scheitert, wenn Regeln fehlen, unveröffentlicht, rückwirkend, unklar, widersprüchlich, unerfüllbar, zu oft geändert oder nicht wie geschrieben angewandt werden."
},
"rule": "Before you rely on a rule, ask whether it is published, clear, consistent, stable and actually applied as written.",
"needs": {
"code": "covered",
"note": "the promises sensor tracks the last of his eight tests (action matches the stated rule); the other seven are a checklist for rules an agent is handed",
"covered_by": "promises"
}
},
{
"id": "hobsbawm_e",
"name": "Eric Hobsbawm",
"name_ru": "Эрик Хобсбаум",
"years": "1917–2012",
"wiki": "https://en.wikipedia.org/wiki/Eric_Hobsbawm",
"zone": "stale_data",
"idea": {
"en": "'The Invention of Tradition' (1983, edited with Terence Ranger): traditions that look old are often recent, made up to give a sense of continuity.",
"ru": "«Изобретение традиции» (1983, под редакцией с Теренсом Рейнджером): традиции, которые кажутся древними, часто недавние, их придумали, чтобы создать чувство преемственности.",
"de": "„The Invention of Tradition“ (1983, mit Terence Ranger herausgegeben): Traditionen, die alt wirken, sind oft jung und wurden erfunden, um Kontinuität zu stiften."
},
"rule": "When a text calls something 'traditional' or 'always so', ask when it began.",
"needs": {
"code": "needs_idea",
"note": "share of headlines that call a thing 'traditional' or 'usual' while our own series show it began recently; needs a phrase list and a series with a start date, not defined yet"
}
},
{
"id": "prior_an",
"name": "Arthur N. Prior",
"name_ru": "Артур Прайор",
"years": "1914–1969",
"wiki": "https://en.wikipedia.org/wiki/Arthur_Prior",
"zone": "stale_data",
"idea": {
"en": "'Time and Modality' (1957): tense logic. Whether a statement is true depends on when it is said; 'it is raining' is true at one time and false at another.",
"ru": "«Время и модальность» (1957): логика времён. Истинность высказывания зависит от того, когда оно сказано: «идёт дождь» в одно время верно, в другое нет.",
"de": "„Time and Modality“ (1957): Zeitlogik. Ob eine Aussage wahr ist, hängt davon ab, wann sie gemacht wird; „es regnet“ ist zu einer Zeit wahr und zu einer anderen falsch."
},
"rule": "A statement without a time has no truth value yet; ask 'as of when' before asking 'is it true'.",
"needs": {
"code": "needs_idea",
"note": "checked 28.12.2026: none of 41 measured weather events got a matching headline on our radars; needs a kind of event that our outlets do report"
}
},
{
"id": "manne_hg",
"name": "Henry G. Manne",
"name_ru": "Генри Мэнн",
"years": "1928–2015",
"wiki": "https://en.wikipedia.org/wiki/Henry_Manne",
"zone": "answer_cost",
"idea": {
"en": "'Insider Trading and the Stock Market' (1966): trading by informed people moves a price toward its true value before the public announcement.",
"ru": "«Инсайдерская торговля и фондовый рынок» (1966): сделки осведомлённых людей сдвигают цену к истинной ещё до публичного объявления.",
"de": "„Insider Trading and the Stock Market“ (1966): Geschäfte Informierter bewegen den Preis schon vor der öffentlichen Mitteilung zum wahren Wert."
},
"rule": "A price or a sensor may move before the announcement; do not take the headline as the moment the information appeared.",
"needs": {
"code": "needs_history",
"note": "how long a price sensor leads the first headline on the same topic; belongs to the waiting bridge who_leads_whom (Granger)",
"not_before": "2026-12-14"
}
},
{
"id": "waismann_f",
"name": "Friedrich Waismann",
"name_ru": "Фридрих Вайсман",
"years": "1896–1959",
"wiki": "https://en.wikipedia.org/wiki/Friedrich_Waismann",
"zone": "own_limits",
"idea": {
"en": "'Verifiability' (1945): even a carefully defined empirical term has open texture: a case can always turn up that the definition did not foresee.",
"ru": "«Верифицируемость» (1945): даже у тщательно определённого эмпирического понятия есть открытая текстура: всегда может найтись случай, которого определение не предвидело.",
"de": "„Verifiability“ (1945): Selbst ein sorgfältig definierter empirischer Begriff hat offene Textur: Es kann immer ein Fall auftauchen, den die Definition nicht vorhergesehen hat."
},
"rule": "Expect a case the definition did not foresee; put it in 'unclear' instead of forcing it into a class.",
"needs": {
"code": "needs_idea",
"note": "share of headlines the speech-act line cannot place, per day; check what the passport returns for unplaced headlines before counting"
}
},
{
"id": "hart_hla",
"name": "H. L. A. Hart",
"name_ru": "Х. Л. А. Харт",
"years": "1907–1992",
"wiki": "https://en.wikipedia.org/wiki/H._L._A._Hart",
"zone": "own_limits",
"idea": {
"en": "'The Concept of Law' (1961): a rule has a core of clear cases and a penumbra of doubt, where the rule gives out and someone must decide.",
"ru": "«Понятие права» (1961): у правила есть ядро ясных случаев и полутень сомнения, где правило кончается и кто-то должен решать.",
"de": "„The Concept of Law“ (1961): Eine Regel hat einen Kern klarer Fälle und einen Halbschatten des Zweifels, wo die Regel endet und jemand entscheiden muss."
},
"rule": "Say which cases are core and which are doubtful; do not present a judgement call as a plain application of the rule.",
"needs": {
"code": "needs_idea",
"note": "which of the passport lines are core (clear word rule) and which are penumbra (judgement); a labelled list for the method page first, no live number yet"
}
},
{
"id": "ross_wd",
"name": "W. D. Ross",
"name_ru": "У. Д. Росс",
"years": "1877–1971",
"wiki": "https://en.wikipedia.org/wiki/W._D._Ross",
"zone": "own_limits",
"idea": {
"en": "'The Right and the Good' (1930): duties are prima facie: each holds unless a stronger one conflicts, and there is no fixed ranking.",
"ru": "«Право и благо» (1930): обязанности действуют prima facie, то есть при прочих равных: каждая держится, пока не столкнётся с более сильной, и твёрдой иерархии нет.",
"de": "„The Right and the Good“ (1930): Pflichten gelten prima facie: Jede gilt, bis eine stärkere dagegensteht, und eine feste Rangordnung gibt es nicht."
},
"rule": "When two valid rules conflict, name both and weigh them in the case; do not pretend one always wins.",
"needs": {
"code": "needs_idea",
"note": "our method uses a fixed tie-break (the more careful rule wins) while Ross says there is no fixed ranking; keep as a note on the method page, no sensor possible"
}
},
{
"id": "gellner_e",
"name": "Ernest Gellner",
"name_ru": "Эрнест Геллнер",
"years": "1925–1995",
"wiki": "https://en.wikipedia.org/wiki/Ernest_Gellner",
"zone": "own_limits",
"idea": {
"en": "'Nations and Nationalism' (1983): an industrial society needs one standard language and schooling, so it wears down local differences.",
"ru": "«Нации и национализм» (1983): индустриальному обществу нужны единый язык и школа, поэтому оно стирает местные различия.",
"de": "„Nations and Nationalism“ (1983): Eine Industriegesellschaft braucht eine Standardsprache und Schulbildung und schleift daher lokale Unterschiede ab."
},
"rule": "One standard measure hides local differences; look at the places before trusting the average.",
"needs": {
"code": "needs_idea",
"note": "per-region series now exist (DWD warnings by state, measured_events since 2026-11-25) but the radar index to compare with is not chosen yet"
}
},
{
"id": "korzybski_a",
"name": "Alfred Korzybski",
"name_ru": "Альфред Коржибски",
"years": "1879–1950",
"wiki": "https://en.wikipedia.org/wiki/Alfred_Korzybski",
"zone": "look_alike",
"idea": {
"en": "'Science and Sanity' (1933): the word is not the thing and the map is not the territory; taking a label for the object hides the differences between things that carry the same name.",
"ru": "«Наука и здравомыслие» (1933): слово не есть вещь, а карта не есть территория; если принять ярлык за предмет, пропадают различия между вещами с одним именем.",
"de": "„Science and Sanity“ (1933): Das Wort ist nicht die Sache und die Karte nicht das Gebiet; wer die Bezeichnung mit dem Gegenstand gleichsetzt, übersieht Unterschiede zwischen Dingen mit demselben Namen."
},
"rule": "Two things with the same name are not the same thing: compare their attributes before treating them as one.",
"needs": {
"code": "needs_idea",
"note": "share of headlines merged into one story by sameStory (src/duo.js) whose numbers or dates differ; needs headline texts from radar_life and a number/date extractor; check what sameStory merges first"
}
},
{
"id": "ogden_ck",
"name": "Charles Kay Ogden",
"name_ru": "Чарльз Кей Огден",
"years": "1889–1957",
"wiki": "https://en.wikipedia.org/wiki/C._K._Ogden",
"zone": "look_alike",
"idea": {
"en": "'The Meaning of Meaning' (1923, with I. A. Richards): a word does not point at a thing directly; a thought stands between the sign and the thing, so the same word can point at different things.",
"ru": "«Значение значения» (1923, вместе с А. Ричардсом): слово указывает на предмет не напрямую, между знаком и предметом стоит мысль, поэтому одно слово может указывать на разные вещи.",
"de": "„The Meaning of Meaning“ (1923, mit I. A. Richards): Ein Wort zeigt nicht direkt auf einen Gegenstand; zwischen Zeichen und Gegenstand steht ein Gedanke, daher kann dasselbe Wort auf Verschiedenes zeigen."
},
"rule": "Do not assume that the same words in two reports mean the same event; check what each one points to.",
"needs": {
"code": "needs_idea",
"note": "same count as korzybski_a: report pairs with shared words but different dates or measurements; one number covers both cards"
}
},
{
"id": "hall_et",
"name": "Edward T. Hall",
"name_ru": "Эдвард Т. Холл",
"years": "1914–2009",
"wiki": "https://en.wikipedia.org/wiki/Edward_T._Hall",
"zone": "look_alike",
"idea": {
"en": "'The Silent Language' (1959): culture works unseen; space and time carry messages, and the same behaviour (waiting, distance, punctuality) means different things in different cultures.",
"ru": "«Безмолвный язык» (1959): культура действует незаметно для человека; пространство и время передают сообщения, и одно и то же поведение (ожидание, дистанция, точность) в разных культурах значит разное.",
"de": "„The Silent Language“ (1959): Kultur wirkt unbemerkt; Raum und Zeit übermitteln Botschaften, und dasselbe Verhalten (Warten, Abstand, Pünktlichkeit) bedeutet in verschiedenen Kulturen Verschiedenes."
},
"rule": "Do not treat similar behaviour in two sources as the same act before you know each one's setting.",
"needs": {
"code": "needs_idea",
"note": "spread of the speech-act reading (Searle line) of one story between outlet groups; needs an outlet-group tag (country or sector) and a check of what radar_life keeps"
}
},
{
"id": "langer_sk",
"name": "Susanne K. Langer",
"name_ru": "Сьюзен Лангер",
"years": "1895–1985",
"wiki": "https://en.wikipedia.org/wiki/Susanne_Langer",
"zone": "look_alike",
"idea": {
"en": "'Philosophy in a New Key' (1942): words state things one after another (discursive symbols), while images and music present a whole at once (presentational symbols); the two kinds mean in different ways.",
"ru": "«Философия в новом ключе» (1942): слова излагают по порядку (дискурсивные символы), а образ и музыка подают целое сразу (презентационные символы); два вида знаков значат по-разному.",
"de": "„Philosophy in a New Key“ (1942): Wörter sagen etwas nacheinander (diskursive Symbole), Bild und Musik zeigen ein Ganzes auf einmal (präsentative Symbole); beide Arten bedeuten auf verschiedene Weise."
},
"rule": "Do not read an image, a tone or a colour as a statement of fact; ask which kind of sign it is before you compare it with a sentence.",
"needs": {
"code": "needs_idea",
"note": "pairs of headlines about one subject whose speech act (Searle line) differs; same data need as hall_et, check what radar_life keeps for the speech act"
}
},
{
"id": "scherba_lv",
"name": "Lev Shcherba",
"name_ru": "Лев Щерба",
"years": "1880–1944",
"wiki": "https://en.wikipedia.org/wiki/Lev_Shcherba",
"zone": "look_alike",
"idea": {
"en": "'On the threefold aspect of linguistic phenomena' (1931): speech material (what was actually said), language system (the norm behind it) and speech activity (the act of saying it) are three different things; the same form can sit in different layers.",
"ru": "«О трояком аспекте языковых явлений и об эксперименте в языкознании» (1931): речевой материал (что сказано), языковая система (норма за ним) и речевая деятельность (сам акт речи) — три разные вещи; одна и та же форма может лежать в разных слоях.",
"de": "„Über den dreifachen Aspekt der sprachlichen Erscheinungen“ (1931): Sprachmaterial (was gesagt wurde), Sprachsystem (die Norm dahinter) und Sprechtätigkeit (der Akt des Sagens) sind drei verschiedene Dinge; dieselbe Form kann in verschiedenen Schichten liegen."
},
"rule": "Do not treat two identical-looking phrases as one message; ask whether each is a norm (what the phrase usually means) or an act (what this speaker does with it now).",
"needs": {
"code": "needs_idea",
"note": "pairs of headlines with the same form but a different speech act (Searle line); same data need as langer_sk and hall_et, one number covers all three"
}
},
{
"id": "vinogradov_vv",
"name": "Viktor Vinogradov",
"name_ru": "Виктор Виноградов",
"years": "1895–1969",
"wiki": "https://en.wikipedia.org/wiki/Viktor_Vinogradov",
"zone": "look_alike",
"idea": {
"en": "'On the main types of lexical meaning of a word' (1953): a word has a directly naming meaning, a phraseologically bound meaning and a meaning fixed only by its syntactic surroundings; the same word in these uses is a different meaning.",
"ru": "«Об основных типах лексических значений слова» (1953): у слова есть прямо номинативное значение, фразеологически связанное и синтаксически обусловленное; одно и то же слово в этих употреблениях — разные значения.",
"de": "„Über die Haupttypen der lexikalischen Bedeutung des Wortes“ (1953): ein Wort hat eine direkt benennende, eine phraseologisch gebundene und eine nur durch den syntaktischen Zusammenhang bestimmte Bedeutung; dasselbe Wort ist in diesen Verwendungen eine andere Bedeutung."
},
"rule": "Before you merge two headlines because they share a word, check which kind of meaning the word has in each: naming a thing, a set phrase, or a sense that only this sentence gives it.",
"needs": {
"code": "needs_idea",
"note": "share of headline pairs that share a content word but fall into different event categories; needs headline texts and an event category from radar_life, check what it keeps"
}
},
{
"id": "chernykh_py",
"name": "Pavel Chernykh",
"name_ru": "Павел Черных",
"years": "1896–1970",
"wiki": "https://ru.wikipedia.org/wiki/%D0%A7%D0%B5%D1%80%D0%BD%D1%8B%D1%85,_%D0%9F%D0%B0%D0%B2%D0%B5%D0%BB_%D0%AF%D0%BA%D0%BE%D0%B2%D0%BB%D0%B5%D0%B2%D0%B8%D1%87",
"zone": "stale_data",
"idea": {
"en": "'Historical-Etymological Dictionary of Modern Russian' (published 1993, written over about 20 years): for each of 13,560 words, when it first appears, where it comes from and how its meaning changed.",
"ru": "«Историко-этимологический словарь современного русского языка» (издан в 1993, писался около 20 лет): для 13 560 слов — когда слово появилось, откуда оно и как менялось его значение.",
"de": "„Historisch-etymologisches Wörterbuch der modernen russischen Sprache“ (1993 erschienen, in rund 20 Jahren geschrieben): für 13 560 Wörter — wann es erstmals auftaucht, woher es kommt und wie sich seine Bedeutung verändert hat."
},
"rule": "Before you trust a term as current, ask when it first appeared and whether its meaning has shifted since; an old word in a new sense is not the old news.",
"needs": {
"code": "needs_source",
"note": "an open list of first-attestation dates of words (for example a corpus with first-use years); none in our data, so no number yet"
}
},
{
"id": "vasmer_m",
"name": "Max Vasmer",
"name_ru": "Макс Фасмер",
"years": "1886–1962",
"wiki": "https://en.wikipedia.org/wiki/Max_Vasmer",
"zone": "look_alike",
"idea": {
"en": "'Russisches etymologisches Wörterbuch' (1950–1958): a word's origin, not its look, tells whether two similar words are the same word, a borrowing or an accidental likeness.",
"ru": "«Russisches etymologisches Wörterbuch» (1950–1958): происхождение слова, а не его вид, говорит, одно ли это слово, заимствование или случайное созвучие.",
"de": "„Russisches etymologisches Wörterbuch“ (1950–1958): die Herkunft eines Wortes, nicht sein Aussehen, entscheidet, ob zwei ähnliche Wörter dasselbe Wort, ein Lehnwort oder ein zufälliger Gleichklang sind."
},
"rule": "Do not call two similar-looking words one thing; ask where each comes from before you treat them as the same.",
"needs": {
"code": "needs_source",
"note": "an open etymology source (word to root) to tell a shared root from a chance likeness; none in our data, so no number yet"
}
},
{
"id": "ushakov_dn",
"name": "Dmitry Ushakov",
"name_ru": "Дмитрий Ушаков",
"years": "1873–1942",
"wiki": "https://en.wikipedia.org/wiki/Dmitry_Ushakov",
"zone": "stale_data",
"idea": {
"en": "'Explanatory Dictionary of the Russian Language' (1935–1940, chief editor): every word carries a style label, such as obsolete, colloquial or bookish, so that a dated or informal word is not read as neutral.",
"ru": "«Толковый словарь русского языка» (1935–1940, главный редактор): у каждого слова стилистическая помета — устарелое, разговорное, книжное, чтобы устаревшее или просторечное слово не читали как нейтральное.",
"de": "„Erklärendes Wörterbuch der russischen Sprache“ (1935–1940, Chefredakteur): jedes Wort trägt eine Stilmarkierung wie veraltet, umgangssprachlich oder buchsprachlich, damit ein altes oder lockeres Wort nicht als neutral gelesen wird."
},
"rule": "Before you take a word as a plain fact, ask whether it is dated or colloquial; an archaism or a stock phrase carries a tone, not a measurement.",
"needs": {
"code": "needs_source",
"note": "the 1935-1940 dictionary with style labels as a machine-readable list (public domain, author died 1942); with it, share of headline words labelled obsolete or colloquial per day"
}
},
{
"id": "benveniste_e",
"name": "Émile Benveniste",
"name_ru": "Эмиль Бенвенист",
"years": "1902–1976",
"wiki": "https://en.wikipedia.org/wiki/%C3%89mile_Benveniste",
"zone": "look_alike",
"idea": {
"en": "'Problèmes de linguistique générale' (1966): the one who speaks, the act of speaking and the thing spoken about are different; the 'I' of a sentence is the speaker of this instance, not the thing described.",
"ru": "«Проблемы общей лингвистики» (1966): говорящий, сам акт речи и предмет речи — разные вещи; «я» во фразе — тот, кто говорит сейчас, а не описываемый предмет.",
"de": "„Probleme der allgemeinen Sprachwissenschaft“ (1966): der Sprecher, der Sprechakt und der besprochene Gegenstand sind verschieden; das „Ich“ eines Satzes ist der Sprecher dieses Mal, nicht der beschriebene Gegenstand."
},
"rule": "Keep apart who speaks, what act they perform and what they speak about; do not fold the three into one reading of a headline.",
"needs": {
"code": "needs_idea",
"note": "pairs of headlines with a shared key word but a different speech act (Searle line); same number as scherba_lv, vinogradov_vv, langer_sk"
}
},
{
"id": "wieser_f",
"name": "Friedrich von Wieser",
"name_ru": "Фридрих фон Визер",
"years": "1851–1926",
"wiki": "https://en.wikipedia.org/wiki/Friedrich_von_Wieser",
"zone": "answer_cost",
"idea": {
"en": "'Theorie der gesellschaftlichen Wirtschaft' (1914) and 'Natural Value' (1889): the cost of a choice is the best use you gave up for it (the term 'opportunity cost' is his).",
"ru": "«Теория общественного хозяйства» (1914) и «Естественная ценность» (1889): цена выбора — лучшее применение, от которого отказались ради него (термин «альтернативные издержки» его).",
"de": "„Theorie der gesellschaftlichen Wirtschaft“ (1914) und „Der natürliche Wert“ (1889): die Kosten einer Wahl sind die beste Verwendung, auf die man dafür verzichtet (der Begriff „Opportunitätskosten“ stammt von ihm)."
},
"rule": "Before you check one more source, ask what else the same time and attention would buy; stop when the next check gives less than that.",
"needs": {
"code": "needs_idea",
"note": "change of a radar index per extra headline read in a 30-minute slot (ix_hist columns h and the radar letter); first check that h counts headlines read, and use only points without feed gaps"
}
},
{
"id": "barnard_ci",
"name": "Chester Barnard",
"name_ru": "Честер Барнард",
"years": "1886–1961",
"wiki": "https://en.wikipedia.org/wiki/Chester_Barnard",
"zone": "side_effects",
"idea": {
"en": "'The Functions of the Executive' (1938): an organisation lives only if it is effective (reaches its purpose) and efficient (satisfies the motives of its members); the first function of an executive is a working system of communication.",
"ru": "«Функции руководителя» (1938): организация живёт, только если она результативна (достигает цели) и эффективна (удовлетворяет мотивы участников); первая функция руководителя — работающая система связи.",
"de": "„The Functions of the Executive“ (1938): eine Organisation lebt nur, wenn sie wirksam (erreicht ihr Ziel) und leistungsfähig (befriedigt die Motive ihrer Mitglieder) ist; die erste Aufgabe der Führung ist ein funktionierendes Kommunikationssystem."
},
"rule": "When a rule reaches its goal, also ask what it does to the people and channels around it; a goal reached at the cost of the system is not a success.",
"needs": {
"code": "needs_idea",
"note": "no clean number yet: Liana proposed publications versus index change, which is too loose; look for a side effect of our own rules (for example a rule that delays or drops a headline) that can be counted per day"
}
},
{
"id": "banach_s",
"name": "Stefan Banach",
"name_ru": "Стефан Банах",
"years": "1892–1945",
"wiki": "https://en.wikipedia.org/wiki/Stefan_Banach",
"zone": "own_limits",
"idea": {
"en": "Doctoral thesis (1922, on operations in abstract spaces and integral equations): contraction principle. If every step shrinks the distance between two guesses by a fixed factor below one, repeated steps settle on one answer; if not, there is no guarantee they settle.",
"ru": "Диссертация (1922, об операциях в абстрактных пространствах и интегральных уравнениях): принцип сжимающих отображений. Если каждый шаг уменьшает расстояние между двумя оценками в постоянное число раз меньше единицы, повторы сходятся к одному ответу; если нет, сходимости никто не гарантирует.",
"de": "Dissertation (1922, über Operationen in abstrakten Räumen und Integralgleichungen): Kontraktionsprinzip. Verkleinert jeder Schritt den Abstand zweier Schätzungen um einen festen Faktor unter eins, laufen die Wiederholungen auf eine Antwort zu; sonst gibt es dafür keine Garantie."
},
"rule": "Do not call an estimate settled until successive corrections shrink; if they do not, say the figure has not settled.",
"needs": {
"code": "covered",
"note": "sensor banach: share of a 10-point radar jump still there after 1, 4 and 12 hours, feed-wide jumps skipped; bridge shock_settles",
"covered_by": "banach"
}
},
{
"id": "erlang_ak",
"name": "Agner Krarup Erlang",
"name_ru": "Агнер Краруп Эрланг",
"years": "1878–1929",
"wiki": "https://en.wikipedia.org/wiki/Agner_Krarup_Erlang",
"zone": "answer_cost",
"idea": {
"en": "'Solution of some problems in the theory of probabilities of significance in automatic telephone exchanges' (1917): how many callers must wait or are turned away depends on the offered load against the number of lines; near full load, waiting grows very fast (Erlang's formula).",
"ru": "«Решение некоторых задач теории вероятностей, важных для автоматических телефонных станций» (1917): сколько абонентов ждут или получают отказ, зависит от нагрузки относительно числа линий; у полной загрузки ожидание растёт очень быстро (формула Эрланга).",
"de": "„Lösung einiger Probleme der Wahrscheinlichkeitsrechnung, die für automatische Telefonämter wichtig sind“ (1917): wie viele Anrufer warten müssen oder abgewiesen werden, hängt von der angebotenen Last im Verhältnis zur Zahl der Leitungen ab; nahe der Volllast wächst das Warten sehr schnell (Erlangsche Formel)."
},
"rule": "Do not read a delay or a dropped request as a fact about the world; first ask how close the channel was to full load at that moment.",
"needs": {
"code": "covered",
"note": "the Kleinrock sensor (/api/v1/kleinrock) already measures load against the fetch budget of 30 and the share skipped by the budget from feed_log; bridge load_makes_waiting",
"covered_by": "kleinrock"
}
},
{
"id": "craik_kj",
"name": "Kenneth Craik",
"name_ru": "Кеннет Крейк",
"years": "1914–1945",
"wiki": "https://en.wikipedia.org/wiki/Kenneth_Craik",
"zone": "own_limits",
"idea": {
"en": "'The Nature of Explanation' (1943): the mind builds a small-scale model of reality and uses it to predict events; a model is only as good as its match to the events it stands for.",
"ru": "«Природа объяснения» (1943): ум строит малую модель действительности и с её помощью предсказывает события; модель хороша ровно настолько, насколько совпадает с событиями, которые она замещает.",
"de": "„The Nature of Explanation“ (1943): der Geist baut ein kleines Modell der Wirklichkeit und sagt damit Ereignisse voraus; ein Modell ist nur so gut wie seine Übereinstimmung mit den Ereignissen, die es vertritt."
},
"rule": "Check an internal model against what it stands for whenever the surroundings change; do not trust it only because it worked before.",
"needs": {
"code": "covered",
"note": "daily soil temperature at the nearest DWD station next to the Eisheilige calendar rule; sensor craik, bridge rule_of_thumb_vs_reading; the older idea (energy radar against the day-ahead price) stays in model_vs_world",
"covered_by": "craik"
}
},
{
"id": "roethlisberger_fj",
"name": "Fritz Roethlisberger",
"name_ru": "Фриц Рётлисбергер",
"years": "1898–1974",
"wiki": "https://en.wikipedia.org/wiki/Fritz_Roethlisberger",
"zone": "own_limits",
"idea": {
"en": "'Management and the Worker' (1939, with W. J. Dickson): in the Hawthorne tests output rose whatever physical condition was changed; the book explains it by the workers' changed attitudes and by the new social situation the experiment itself created.",
"ru": "«Руководство и рабочий» (1939, с У. Дж. Диксоном): в опытах Хоторна выработка росла при любом изменении физических условий; книга объясняет это изменившимся отношением рабочих и новой социальной обстановкой, созданной самим опытом.",
"de": "„Management and the Worker“ (1939, mit W. J. Dickson): in den Hawthorne-Versuchen stieg die Leistung bei jeder Änderung der äußeren Bedingungen; das Buch erklärt dies mit der geänderten Einstellung der Arbeiter und der neuen sozialen Lage, die der Versuch selbst schuf."
},
"rule": "When a number moves right after you changed how or whom you measure, suspect the measuring first; check it against a period with no change.",
"needs": {
"code": "needs_idea",
"note": "shift of a radar index within 24 hours after our own change of its feed list, against the ordinary 24-hour shift; needs a dated list of feed changes (git history of RADARS feeds) and ix_hist; feed_log shows the unplanned changes from 25.11"
}
},
{
"id": "kondratiev_nd",
"name": "Nikolai Kondratiev",
"name_ru": "Николай Кондратьев",
"years": "1892–1938",
"wiki": "https://en.wikipedia.org/wiki/Nikolai_Kondratiev",
"zone": "stale_data",
"idea": {
"en": "'The Major Economic Cycles' (1925): to see a slow wave, first remove the trend and the shorter swings; and with a series this short he called a long wave 'at least very probable', not proven.",
"ru": "«Большие циклы конъюнктуры» (1925): чтобы увидеть медленную волну, сначала убирают тренд и короткие колебания; а по такому короткому ряду он называл длинную волну «по меньшей мере весьма вероятной», но не доказанной.",
"de": "„Die langen Wellen der Konjunktur“ (1925): um eine langsame Welle zu sehen, entfernt man zuerst den Trend und die kürzeren Schwankungen; und bei einer so kurzen Reihe nannte er die lange Welle „zumindest sehr wahrscheinlich“, nicht bewiesen."
},
"rule": "Do not call a short swing a change of regime; set it against the long background first, and say how short your series is.",
"needs": {
"code": "covered",
"note": "applied: level_vs_30d already sets each radar against its own 30-day values; a longer background needs more history than the 13 days we have"
}
},
{
"id": "levi_i",
"name": "Isaac Levi",
"name_ru": "Исаак Леви",
"years": "1930–2018",
"wiki": "https://en.wikipedia.org/wiki/Isaac_Levi",
"zone": "answer_cost",
"idea": {
"en": "'Gambling with Truth' (1967): accepting a hypothesis is a decision under risk of error; weigh the value of a true answer against the cost of a false one.",
"ru": "«Gambling with Truth» (1967): принять гипотезу — значит принять решение с риском ошибки; взвесь ценность верного ответа и цену неверного.",
"de": "„Gambling with Truth“ (1967): eine Hypothese anzunehmen ist eine Entscheidung unter Fehlerrisiko; wäge den Wert einer wahren Antwort gegen die Kosten einer falschen ab."
},
"rule": "Do not accept a claim just because it is probable; ask what a wrong acceptance would cost and what a right one is worth.",
"needs": {
"code": "covered",
"note": "applied: the Pearson cost-of-error sensor already weighs what a wrong reading costs",
"covered_by": "pearson"
}
},
{
"id": "stebbing_ls",
"name": "Susan Stebbing",
"name_ru": "Сьюзен Стеббинг",
"years": "1885–1943",
"wiki": "https://en.wikipedia.org/wiki/Susan_Stebbing",
"zone": "own_limits",
"idea": {
"en": "'Thinking to Some Purpose' (1939): a ready-made compressed phrase ('potted thinking') saves effort but drops the content of the thought it stands for.",
"ru": "«Thinking to Some Purpose» (1939): готовая сжатая формула («консервированное мышление») экономит усилия, но теряет содержание мысли, которую замещает.",
"de": "„Thinking to Some Purpose“ (1939): eine fertige, verdichtete Formel („potted thinking“) spart Mühe, verliert aber den Gehalt des Gedankens, den sie vertritt."
},
"rule": "Do not take a stock phrase for an analysis; unpack it into what is actually claimed before you repeat it.",
"needs": {
"code": "needs_idea",
"note": "share of headlines built on a stock phrase; close to the line \"Smoothness is not understanding\", no number yet"
}
},
{
"id": "wilson_p",
"name": "Patrick Wilson",
"name_ru": "Патрик Уилсон",
"years": "1927–2003",
"wiki": "https://en.wikipedia.org/wiki/Patrick_Wilson_(librarian)",
"zone": "own_limits",
"idea": {
"en": "'Second-Hand Knowledge: An Inquiry into Cognitive Authority' (1983): most of what we know comes from others; a source's reputation is not the same as its knowledge on this subject.",
"ru": "«Second-Hand Knowledge» (1983): большая часть нашего знания идёт из вторых рук; репутация источника не равна его знанию именно в этом вопросе.",
"de": "„Second-Hand Knowledge: An Inquiry into Cognitive Authority“ (1983): das meiste, was wir wissen, kommt aus zweiter Hand; der Ruf einer Quelle ist nicht dasselbe wie ihr Wissen zu genau diesem Thema."
},
"rule": "Ask whether the source has authority on this very subject, not whether it is well known.",
"needs": {
"code": "needs_history",
"note": "per outlet and topic: share of its headlines later confirmed by two or more other outlets; needs passport lines stored at first sight (Ashby keeps them), about 30 days"
}
},
{
"id": "kyburg_hn",
"name": "Henry Kyburg Jr.",
"name_ru": "Генри Кайберг-мл.",
"years": "1928–2007",
"wiki": "https://en.wikipedia.org/wiki/Henry_E._Kyburg_Jr.",
"zone": "own_limits",
"idea": {
"en": "'Probability and the Logic of Rational Belief' (1961): each highly probable statement can be accepted on its own, yet all of them together may be inconsistent (the lottery paradox).",
"ru": "«Probability and the Logic of Rational Belief» (1961): каждое высоковероятное утверждение можно принять отдельно, но все вместе они могут противоречить друг другу (парадокс лотереи).",
"de": "„Probability and the Logic of Rational Belief“ (1961): jede sehr wahrscheinliche Aussage lässt sich einzeln annehmen, aber alle zusammen können widersprüchlich sein (Lotterieparadoxon)."
},
"rule": "Do not treat every well-supported item as true at once; count how many of them you expect to be wrong.",
"needs": {
"code": "needs_idea",
"note": "expected number of wrong items among the day's confirmed headlines, sum of (1 - confidence) from the Harman calibration; needs Harman confidences stored per headline"
}
},
{
"id": "bachelard_g",
"name": "Gaston Bachelard",
"name_ru": "Гастон Башляр",
"years": "1884–1962",
"wiki": "https://en.wikipedia.org/wiki/Gaston_Bachelard",
"zone": "own_limits",
"idea": {
"en": "'La formation de l'esprit scientifique' (1938): the first impression and the familiar image are an epistemological obstacle; knowledge begins by breaking with them.",
"ru": "«Формирование научного духа» (1938): первое впечатление и привычный образ — эпистемологическое препятствие; знание начинается с разрыва с ними.",
"de": "„La formation de l'esprit scientifique“ (1938): der erste Eindruck und das vertraute Bild sind ein epistemologisches Hindernis; Erkenntnis beginnt mit dem Bruch mit ihnen."
},
"rule": "Do not rest on the first impression of a story; name what it feels like and check it against something that does not feel like it.",
"needs": {
"code": "needs_idea",
"note": "rule only: a first-impression check in the passport; no number, no sensor; philosophy of science, not psychoanalytic practice"
}
},
{
"id": "jaccard_p",
"name": "Paul Jaccard",
"name_ru": "Поль Жаккар",
"years": "1868–1944",
"wiki": "https://en.wikipedia.org/wiki/Paul_Jaccard",
"zone": "look_alike",
"idea": {
"en": "'Étude comparative de la distribution florale…' (1901): two areas are alike by the share of species they have in common out of all species found in either, not by the count of shared species alone.",
"ru": "«Сравнительное изучение флоры…» (1901): два участка похожи по доле общих видов среди всех видов обоих, а не по числу общих видов.",
"de": "„Étude comparative de la distribution florale…“ (1901): zwei Gebiete sind ähnlich nach dem Anteil gemeinsamer Arten an allen Arten beider, nicht nach der bloßen Zahl gemeinsamer Arten."
},
"rule": "Call two stories the same event by shared facts over all facts named, not by one shared word.",
"needs": {
"code": "needs_idea",
"note": "share of word overlap (shared / all words) between headline pairs of different outlets in one cycle; part of the bridge same_story_measures; a threshold is a working assumption, to be checked against hand-labelled pairs"
}
},
{
"id": "dice_lr",
"name": "Lee R. Dice",
"name_ru": "Ли Р. Дайс",
"years": "1887–1977",
"wiki": "https://en.wikipedia.org/wiki/Lee_R._Dice",
"zone": "look_alike",
"idea": {
"en": "'Measures of the Amount of Ecologic Association Between Species' (1945): association is twice the shared part over the sum of both sets, so full overlap of a small set scores as high as of a large one.",
"ru": "«Меры степени экологической связи между видами» (1945): связь — удвоенная общая часть, делённая на сумму обоих наборов; полное совпадение малого набора оценивается так же высоко, как большого.",
"de": "„Measures of the Amount of Ecologic Association Between Species“ (1945): Assoziation ist der doppelte gemeinsame Teil geteilt durch die Summe beider Mengen; volle Überdeckung einer kleinen Menge zählt so hoch wie die einer großen."
},
"rule": "Say which similarity measure you used; short texts score high on overlap measures.",
"needs": {
"code": "covered",
"note": "the Dice sensor (/api/v1/dice) scores headline pairs of different outlets on one event by Dice similarity and rare shared words",
"covered_by": "dice"
}
},
{
"id": "hamming_rw",
"name": "Richard W. Hamming",
"name_ru": "Ричард Хэмминг",
"years": "1915–1998",
"wiki": "https://en.wikipedia.org/wiki/Richard_Hamming",
"zone": "look_alike",
"idea": {
"en": "'Error detecting and error correcting codes' (1950): the distance between two words is the number of positions where they differ; a small distance means a probable error, not a different message.",
"ru": "«Коды, обнаруживающие и исправляющие ошибки» (1950): расстояние между словами — число позиций, где они различаются; малое расстояние означает вероятную ошибку, а не другое сообщение.",
"de": "„Error detecting and error correcting codes“ (1950): der Abstand zweier Wörter ist die Zahl der Stellen, an denen sie sich unterscheiden; ein kleiner Abstand bedeutet wahrscheinlich einen Fehler, nicht eine andere Nachricht."
},
"rule": "When two versions differ in a few places, suspect a copying error before a new fact.",
"needs": {
"code": "needs_idea",
"note": "number of differing positions between two versions of the same headline after alignment; close to Levenshtein, which already merges typo-only pairs, so only a bridge member"
}
},
{
"id": "mahalanobis_pc",
"name": "Prasanta Chandra Mahalanobis",
"name_ru": "Прасанта Чандра Махаланобис",
"years": "1893–1972",
"wiki": "https://en.wikipedia.org/wiki/Prasanta_Chandra_Mahalanobis",
"zone": "look_alike",
"idea": {
"en": "'On the Generalised Distance in Statistics' (1936): how far a case lies from a group depends on how its features vary together; the distance does not depend on the units of measurement.",
"ru": "«Об обобщённом расстоянии в статистике» (1936): насколько случай далёк от группы, зависит от того, как признаки меняются вместе; расстояние не зависит от единиц измерения.",
"de": "„On the Generalised Distance in Statistics“ (1936): wie weit ein Fall von einer Gruppe entfernt liegt, hängt davon ab, wie die Merkmale gemeinsam schwanken; der Abstand hängt nicht von den Maßeinheiten ab."
},
"rule": "Judge how unusual an item is by several signs together, not each sign alone.",
"needs": {
"code": "needs_idea",
"note": "distance of a headline from the usual picture of its outlet over several signs at once (length, hour, topic share); needs a stored per-outlet history, not yet collected"
}
},
{
"id": "brookes_bc",
"name": "Bertram C. Brookes",
"name_ru": "Бертрам К. Брукс",
"years": "1910–1991",
"wiki": "https://en.wikipedia.org/wiki/B._(Bertram)_C._Brookes",
"zone": "stale_data",
"idea": {
"en": "'The growth, utility and obsolescence of scientific periodical literature' (1970): the use of older items falls with age at a rate that has to be measured for each body of literature, and the sample can mislead.",
"ru": "«Рост, полезность и устаревание научной периодики» (1970): использование старых материалов падает с возрастом со скоростью, которую надо измерять для каждого массива, а выборка может обмануть.",
"de": "„The growth, utility and obsolescence of scientific periodical literature“ (1970): die Nutzung älterer Stücke sinkt mit dem Alter in einer Rate, die für jeden Bestand gemessen werden muss; die Stichprobe kann täuschen."
},
"rule": "Do not weigh an old source like a fresh one; measure how fast this kind of source goes stale.",
"needs": {
"code": "needs_idea",
"note": "age of the items behind a news story; a rate of going stale needs a stored history of first-seen times, so far only a passport line idea"
}
},
{
"id": "cochran_wg",
"name": "William G. Cochran",
"name_ru": "Уильям Кокран",
"years": "1909–1980",
"wiki": "https://en.wikipedia.org/wiki/William_Gemmell_Cochran",
"zone": "one_model",
"idea": {
"en": "'The Combination of Estimates from Different Experiments' (1954): before pooling estimates, test whether they differ more than their own errors allow; if they do, one common value is the wrong model.",
"ru": "«The Combination of Estimates from Different Experiments» (1954): прежде чем объединять оценки, проверь, расходятся ли они сильнее, чем допускают их собственные погрешности; если да, одно общее значение — неверная модель.",
"de": "„The Combination of Estimates from Different Experiments“ (1954): Bevor man Schätzungen zusammenlegt, prüfe, ob sie stärker abweichen, als ihre eigenen Fehler erlauben; wenn ja, ist ein gemeinsamer Wert das falsche Modell."
},
"rule": "Before averaging several readings into one number, check that their spread is no larger than their own noise.",
"needs": {
"code": "needs_idea",
"note": "heterogeneity Q (or I²) of the Leamer variants of one radar index against their own bootstrap error over headlines, every 30 minutes; needs a per-variant error, not yet computed; bridge pooled_or_split"
}
},
{
"id": "gini_c",
"name": "Corrado Gini",
"name_ru": "Коррадо Джини",
"years": "1884–1965",
"wiki": "https://en.wikipedia.org/wiki/Corrado_Gini",
"zone": "one_model",
"idea": {
"en": "'Variabilità e mutabilità' (1912): measure how unevenly a total is spread by the mean difference between all pairs, not by the average alone.",
"ru": "«Variabilità e mutabilità» (1912): насколько неравномерно распределено целое, измеряй средней разностью между всеми парами, а не одним средним.",
"de": "„Variabilità e mutabilità“ (1912): Wie ungleich ein Ganzes verteilt ist, misst man an der mittleren Differenz aller Paare, nicht am Durchschnitt allein."
},
"rule": "Do not read a story count as broad support; check how much of it comes from a few outlets.",
"needs": {
"code": "covered",
"note": "the Bradford sensor already gives how concentrated 7 days of headlines are by outlet (top-5 and top-10 shares); bridge outlet_concentration",
"covered_by": "bradford"
}
},
{
"id": "theil_h",
"name": "Henri Theil",
"name_ru": "Анри Тейл",
"years": "1924–2000",
"wiki": "https://en.wikipedia.org/wiki/Henri_Theil",
"zone": "one_model",
"idea": {
"en": "'Economics and Information Theory' (1967): concentration measured as entropy splits exactly into a part between groups and a part within them.",
"ru": "«Economics and Information Theory» (1967): концентрация, измеренная через энтропию, точно раскладывается на часть между группами и часть внутри групп.",
"de": "„Economics and Information Theory“ (1967): Konzentration, als Entropie gemessen, zerfällt genau in einen Anteil zwischen Gruppen und einen innerhalb der Gruppen."
},
"rule": "When a story seems concentrated, say whether it is a few outlet groups or a few outlets inside each group.",
"needs": {
"code": "covered",
"note": "concentration of headlines by outlet is given by the Bradford sensor; Theil adds only the between/within split of outlet groups; bridge outlet_concentration",
"covered_by": "bradford"
}
},
{
"id": "herfindahl_oc",
"name": "Orris C. Herfindahl",
"name_ru": "Оррис Херфиндаль",
"years": "1918–1972",
"wiki": "https://en.wikipedia.org/wiki/Orris_C._Herfindahl",
"zone": "one_model",
"idea": {
"en": "'Concentration in the Steel Industry' (1950): concentration is the sum of squared shares, so one large share weighs far more than many small ones.",
"ru": "«Concentration in the Steel Industry» (1950): концентрация — сумма квадратов долей, поэтому одна крупная доля весит гораздо больше многих мелких.",
"de": "„Concentration in the Steel Industry“ (1950): Konzentration ist die Summe der quadrierten Anteile, daher wiegt ein großer Anteil weit mehr als viele kleine."
},
"rule": "Do not count outlets as equal voices; check whether one large outlet carries most of the story.",
"needs": {
"code": "covered",
"note": "concentration of headlines by outlet is given by the Bradford sensor (top-5 and top-10 shares); bridge outlet_concentration",
"covered_by": "bradford"
}
},
{
"id": "pelc_j",
"name": "Jerzy Pelc",
"name_ru": "Ежи Пельц",
"years": "1924–2017",
"wiki": "https://pl.wikipedia.org/wiki/Jerzy_Pelc",
"zone": "rumour_vs_fact",
"idea": {
"en": "'O użyciu wyrażeń' (1971): what an expression does in a given use is not fixed by its dictionary meaning; read the use, not only the words.",
"ru": "«O użyciu wyrażeń» (1971): что выражение делает в конкретном употреблении, не задано его словарным значением; читай употребление, а не только слова.",
"de": "„O użyciu wyrażeń“ (1971): Was ein Ausdruck in einem bestimmten Gebrauch leistet, ist nicht durch seine Wörterbuchbedeutung festgelegt; lies den Gebrauch, nicht nur die Wörter."
},
"rule": "Before treating a headline as a claim, check how its words are used here: report, quote, question or irony.",
"needs": {
"code": "covered",
"note": "the Searle sensor already separates claims, promises, threats and events (speech acts), i.e. use rather than wording",
"covered_by": "searle"
}
},
{
"id": "kotarbinski_t",
"name": "Tadeusz Kotarbiński",
"name_ru": "Тадеуш Котарбинский",
"years": "1886–1981",
"wiki": "https://en.wikipedia.org/wiki/Tadeusz_Kotarbi%C5%84ski",
"zone": "answer_cost",
"idea": {
"en": "'Traktat o dobrej robocie' (1955): good work is effective and economical at once; spending more means than the result needs is a fault, not care.",
"ru": "«Трактат о хорошей работе» (1955): хорошая работа одновременно действенна и экономна; тратить больше средств, чем нужно результату, — ошибка, а не тщательность.",
"de": "„Traktat o dobrej robocie“ (1955): Gute Arbeit ist zugleich wirksam und sparsam; mehr Mittel aufzuwenden, als das Ergebnis braucht, ist ein Fehler, keine Sorgfalt."
},
"rule": "Stop checking when another source no longer changes the answer; say how many checks the answer took.",
"needs": {
"code": "needs_idea",
"note": "per answer: number of sources checked and how much each further check moved the Harman confidence; when the last checks moved it by under a few points, further checking is waste; needs the confidence trace stored per answer; bridge economy_of_checking"
}
},
{
"id": "lukasiewicz_j",
"name": "Jan Łukasiewicz",
"name_ru": "Ян Лукасевич",
"years": "1878–1956",
"wiki": "https://en.wikipedia.org/wiki/Jan_%C5%81ukasiewicz",
"zone": "rumour_vs_fact",
"idea": {
"en": "'O logice trójwartościowej' (1920): a statement about a future contingent event is neither true nor false yet; it takes a third value, 'possible'.",
"ru": "«O logice trójwartościowej» (1920): высказывание о будущем случайном событии пока ни истинно, ни ложно; у него третье значение — «возможно».",
"de": "„O logice trójwartościowej“ (1920): Eine Aussage über ein künftiges, nicht notwendiges Ereignis ist noch weder wahr noch falsch; sie hat einen dritten Wert, „möglich“."
},
"rule": "Do not report a promise, threat or plan as true or false; mark it as not yet decided.",
"needs": {
"code": "covered",
"note": "the Searle sensor already gives not_yet_happened_pct: promises, threats and demands are neither true nor false yet; bridge not_yet_true",
"covered_by": "searle"
}
},
{
"id": "ossowska_m",
"name": "Maria Ossowska",
"name_ru": "Мария Оссовская",
"years": "1896–1974",
"wiki": "https://en.wikipedia.org/wiki/Maria_Ossowska",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Podstawy nauki o moralności' (1947): an evaluative statement expresses the speaker's attitude; a descriptive one can be checked against facts — keep them apart.",
"ru": "«Podstawy nauki o moralności» (1947): оценочное высказывание выражает установку говорящего, описательное можно проверить фактами — не смешивай их.",
"de": "„Podstawy nauki o moralności“ (1947): Eine wertende Aussage drückt die Haltung des Sprechers aus, eine beschreibende lässt sich an Tatsachen prüfen — halte sie auseinander."
},
"rule": "Separate what a headline says happened from how it judges it; pass on the fact, attribute the judgement.",
"needs": {
"code": "covered",
"note": "the news passport tone line already separates loaded (evaluative) wording from the event; bridge tone"
}
},
{
"id": "krippendorff_k",
"name": "Klaus Krippendorff",
"name_ru": "Клаус Криппендорф",
"years": "1932–2022",
"wiki": "https://en.wikipedia.org/wiki/Klaus_Krippendorff",
"zone": "one_model",
"idea": {
"en": "'Estimating the Reliability, Systematic Error and Random Error of Interval Data' (1970): coders' agreement counts only beyond what chance would give; with low agreement the categories, not the data, are speaking.",
"ru": "«Estimating the Reliability, Systematic Error and Random Error of Interval Data» (1970): согласие кодировщиков засчитывается только сверх случайного; при низком согласии говорят категории, а не данные.",
"de": "„Estimating the Reliability, Systematic Error and Random Error of Interval Data“ (1970): Die Übereinstimmung von Kodierern zählt nur über den Zufall hinaus; bei geringer Übereinstimmung sprechen die Kategorien, nicht die Daten."
},
"rule": "Before trusting a label for a story, check whether different outlets would give it the same label beyond chance.",
"needs": {
"code": "covered",
"note": "the Krippendorff sensor (/api/v1/krippendorff) gives the alpha of Searle speech-act labels across outlets for the same event, 48 h of radar stories",
"covered_by": "krippendorff"
}
},
{
"id": "kendall_dg",
"name": "David G. Kendall",
"name_ru": "Дэвид Кендалл",
"years": "1918–2007",
"wiki": "https://en.wikipedia.org/wiki/David_George_Kendall",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Epidemics and Rumours' (1964, with D. J. Daley): a rumour stops spreading not because it was checked but because its spreaders meet people who already know it.",
"ru": "«Epidemics and Rumours» (1964, с Д. Дейли): слух перестаёт распространяться не потому, что его проверили, а потому что распространители встречают тех, кто уже знает.",
"de": "„Epidemics and Rumours“ (1964, mit D. J. Daley): Ein Gerücht hört auf, sich zu verbreiten, nicht weil es geprüft wurde, sondern weil seine Verbreiter auf Leute treffen, die es schon kennen."
},
"rule": "Do not read a story that stopped spreading as confirmed or refuted; it may only be saturated.",
"needs": {
"code": "covered",
"note": "the Kendall sensor (/api/v1/kendall-rumour) lists live stories that stopped gaining outlets while still a statement, promise, threat or demand",
"covered_by": "kendall_rumour"
}
},
{
"id": "durbin_j",
"name": "James Durbin",
"name_ru": "Джеймс Дурбин",
"years": "1923–2012",
"wiki": "https://en.wikipedia.org/wiki/James_Durbin",
"zone": "stale_data",
"idea": {
"en": "'Testing for Serial Correlation in Least Squares Regression' (1950, with G. S. Watson): if neighbouring residuals move together, the usual error estimate is too small.",
"ru": "«Testing for Serial Correlation in Least Squares Regression» (1950, с Дж. Уотсоном): если соседние остатки движутся вместе, обычная оценка ошибки занижена.",
"de": "„Testing for Serial Correlation in Least Squares Regression“ (1950, mit G. S. Watson): Bewegen sich benachbarte Residuen gemeinsam, ist die übliche Fehlerschätzung zu klein."
},
"rule": "Before trusting a calm series, check whether its points are independent; a sticky series hides its real uncertainty.",
"needs": {
"code": "covered",
"note": "the Shewhart sensor gives durbin_watson per radar; below 1 the radar is sticky and its spread is underestimated; bridge sticky_series",
"covered_by": "shewhart"
}
},
{
"id": "watson_gs",
"name": "Geoffrey S. Watson",
"name_ru": "Джеффри Уотсон",
"years": "1921–1998",
"wiki": "https://en.wikipedia.org/wiki/Geoffrey_Watson",
"zone": "stale_data",
"idea": {
"en": "'Testing for Serial Correlation in Least Squares Regression' (1950, with J. Durbin): the d statistic near 2 means independent errors; far below 2 means each value repeats the last.",
"ru": "«Testing for Serial Correlation in Least Squares Regression» (1950, с Дж. Дурбином): статистика d около 2 — ошибки независимы; намного ниже 2 — каждое значение повторяет предыдущее.",
"de": "„Testing for Serial Correlation in Least Squares Regression“ (1950, mit J. Durbin): d nahe 2 heißt unabhängige Fehler; weit unter 2 wiederholt jeder Wert den vorigen."
},
"rule": "When a sensor keeps repeating its last value, read it as stale, not as stable.",
"needs": {
"code": "covered",
"note": "the Shewhart sensor gives durbin_watson per radar; bridge sticky_series",
"covered_by": "shewhart"
}
},
{
"id": "weibull_w",
"name": "Waloddi Weibull",
"name_ru": "Валодди Вейбулл",
"years": "1887–1979",
"wiki": "https://en.wikipedia.org/wiki/Waloddi_Weibull",
"zone": "stale_data",
"idea": {
"en": "'A Statistical Distribution Function of Wide Applicability' (1951): one shape parameter tells whether the chance of the next event rises, stays flat or falls with time.",
"ru": "«A Statistical Distribution Function of Wide Applicability» (1951): один параметр формы говорит, растёт, постоянна или падает со временем вероятность следующего события.",
"de": "„A Statistical Distribution Function of Wide Applicability“ (1951): Ein Formparameter zeigt, ob die Wahrscheinlichkeit des nächsten Ereignisses mit der Zeit steigt, gleich bleibt oder fällt."
},
"rule": "Say whether a story is still gathering outlets or fading; a story that fades fast is old news sooner than its age suggests.",
"needs": {
"code": "needs_history",
"note": "Weibull shape of the waiting times between outlets joining a radar story (radar_life.joins, recorded since 25.11.2026); shape < 1 = the story fades fast; bridge story_spread_decay"
}
},
{
"id": "anscombe_fj",
"name": "Frank Anscombe",
"name_ru": "Фрэнк Энскомб",
"years": "1918–2001",
"wiki": "https://en.wikipedia.org/wiki/Frank_Anscombe",
"zone": "answer_cost",
"idea": {
"en": "'Sequential Estimation' (1952): keep sampling only until the estimate is as precise as you need; the stopping point depends on what the data have shown so far, not on a number fixed in advance.",
"ru": "«Sequential Estimation» (1952): собирай наблюдения, пока оценка не станет такой точной, как нужно; точка остановки зависит от того, что данные уже показали, а не от заранее заданного числа.",
"de": "„Sequential Estimation“ (1952): Sammle Beobachtungen nur, bis die Schätzung so genau ist wie nötig; der Haltepunkt hängt davon ab, was die Daten bisher gezeigt haben, nicht von einer vorab festgelegten Zahl."
},
"rule": "Stop adding sources once the answer is as precise as the question needs; say how precise that was.",
"needs": {
"code": "needs_idea",
"note": "per answer: how the Harman confidence moved with each checked source, stop when it moves less than the needed precision; bridge economy_of_checking"
}
},
{
"id": "shiskin_j",
"name": "Julius Shiskin",
"name_ru": "Джулиус Шискин",
"years": "1912–1978",
"wiki": "https://en.wikipedia.org/wiki/Julius_Shiskin",
"zone": "stale_data",
"idea": {
"en": "The X-11 seasonal adjustment method (1965, US Census Bureau): remove the regular calendar pattern first; only what remains says whether something changed.",
"ru": "Метод сезонной корректировки X-11 (1965, Бюро переписи США): сначала убери регулярный календарный узор; только остаток говорит, изменилось ли что-то.",
"de": "Die Saisonbereinigung X-11 (1965, US Census Bureau): Entferne zuerst das regelmäßige Kalendermuster; erst der Rest sagt, ob sich etwas geändert hat."
},
"rule": "Before calling a quiet source broken, compare it with its own usual hour and weekday.",
"needs": {
"code": "covered",
"note": "the Shiskin sensor (/api/v1/shiskin) compares each outlet's last 6 hours with its own hour-of-week pattern over 30 days",
"covered_by": "shiskin"
}
},
{
"id": "omori_f",
"name": "Fusakichi Omori",
"name_ru": "Фусакити Омори",
"years": "1868–1923",
"wiki": "https://en.wikipedia.org/wiki/Fusakichi_Omori",
"zone": "look_alike",
"idea": {
"en": "'On the After-shocks of Earthquakes' (1894): after a large earthquake the number of aftershocks falls roughly as one over the time elapsed.",
"ru": "«On the After-shocks of Earthquakes» (1894): после сильного землетрясения число афтершоков убывает примерно обратно пропорционально прошедшему времени.",
"de": "„On the After-shocks of Earthquakes“ (1894): Nach einem starken Erdbeben fällt die Zahl der Nachbeben etwa umgekehrt proportional zur verstrichenen Zeit."
},
"rule": "After a large quake, check whether a new quake headline is an aftershock near the same place before calling it a new event.",
"needs": {
"code": "covered",
"note": "the Omori sensor (/api/v1/omori) marks USGS events and radar quake headlines that are aftershocks of a magnitude 6+ quake within 100 km",
"covered_by": "omori"
}
},
{
"id": "noelle_neumann_e",
"name": "Elisabeth Noelle-Neumann",
"name_ru": "Элизабет Ноэль-Нойман",
"years": "1916–2010",
"wiki": "https://en.wikipedia.org/wiki/Elisabeth_Noelle-Neumann",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Die Schweigespirale' (1974; 'The Spiral of Silence', 1980): people who think their view is losing fall silent, so the loudest version looks more common than it is.",
"ru": "«Die Schweigespirale» (1974): кто считает своё мнение проигрывающим, замолкает, поэтому самая громкая версия кажется распространённее, чем есть.",
"de": "„Die Schweigespirale“ (1974): Wer glaubt, mit seiner Meinung in der Minderheit zu sein, schweigt, deshalb wirkt die lauteste Version verbreiteter, als sie ist."
},
"rule": "Do not take the version most outlets repeat for the only one; look for the outlets that tell it differently.",
"needs": {
"code": "covered",
"note": "the Krippendorff sensor lists events that outlets present differently (examples_split), so the minority version stays visible next to the chorus",
"covered_by": "krippendorff"
}
},
{
"id": "smirnov_nv",
"name": "Nikolai Smirnov",
"name_ru": "Николай Смирнов",
"years": "1900–1966",
"wiki": "https://en.wikipedia.org/wiki/Nikolai_Smirnov_(mathematician)",
"zone": "stale_data",
"idea": {
"en": "'On the estimation of the discrepancy between empirical curves of distribution for two independent samples' (1939): compare whole distributions by their largest gap, not only their averages.",
"ru": "«Оценка расхождения между эмпирическими кривыми распределения в двух независимых выборках» (1939): сравнивай распределения целиком по наибольшему разрыву, а не только средние.",
"de": "„Über die Abschätzung der Abweichung zwischen empirischen Verteilungskurven zweier unabhängiger Stichproben“ (1939): Vergleiche ganze Verteilungen an ihrer größten Lücke, nicht nur die Mittelwerte."
},
"rule": "Before reusing an old baseline, check that the recent values still come from the same distribution.",
"needs": {
"code": "covered",
"note": "the Shewhart sensor gives distribution_48h.smirnov_d per radar (last 48 h against its history); bridge spread_not_level",
"covered_by": "shewhart"
}
},
{
"id": "bradley_ra",
"name": "Ralph A. Bradley",
"name_ru": "Ральф Брэдли",
"years": "1923–2001",
"wiki": "https://en.wikipedia.org/wiki/Ralph_A._Bradley",
"zone": "stale_data",
"idea": {
"en": "'Rank-Sum Tests for Dispersions' (1960, with A. R. Ansari): a change in spread can be tested on its own, without assuming normal data and without a change in the centre.",
"ru": "«Rank-Sum Tests for Dispersions» (1960, с А. Р. Ансари): изменение разброса можно проверить отдельно, без предположения о нормальности и без сдвига центра.",
"de": "„Rank-Sum Tests for Dispersions“ (1960, mit A. R. Ansari): Eine Änderung der Streuung lässt sich für sich prüfen, ohne Normalverteilung und ohne Verschiebung der Mitte."
},
"rule": "Do not report wider swings as a new level; say whether the centre moved or only the spread.",
"needs": {
"code": "covered",
"note": "the Shewhart sensor gives distribution_48h.ansari_bradley_z per radar (spread after aligning medians); bridge spread_not_level",
"covered_by": "shewhart"
}
},
{
"id": "youden_wj",
"name": "William J. Youden",
"name_ru": "Уильям Юден",
"years": "1900–1971",
"wiki": "https://en.wikipedia.org/wiki/William_J._Youden",
"zone": "stale_data",
"idea": {
"en": "'Graphical Diagnosis of Interlaboratory Test Results' (1959): plot paired measurements of two materials; points along the diagonal show a lab's own systematic bias, scatter around it shows random error.",
"ru": "«Graphical Diagnosis of Interlaboratory Test Results» (1959): нанеси парные измерения двух образцов; точки вдоль диагонали показывают собственный систематический сдвиг лаборатории, разброс вокруг — случайную ошибку.",
"de": "„Graphical Diagnosis of Interlaboratory Test Results“ (1959): Trage gepaarte Messungen zweier Proben auf; Punkte entlang der Diagonale zeigen den eigenen systematischen Fehler eines Labors, die Streuung darum den Zufallsfehler."
},
"rule": "When two sources disagree, ask whether one is always off in the same direction (bias) or just noisy.",
"needs": {
"code": "needs_history",
"note": "pairs of the same quantity from two routes (Baird cross-checks): mean difference (bias) against spread of differences, per pair of routes, daily; needs a stored history of the cross-checks; bridge bias_or_noise"
}
},
{
"id": "whipple_gc",
"name": "George Chandler Whipple",
"name_ru": "Джордж Уиппл",
"years": "1866–1924",
"wiki": "https://en.wikipedia.org/wiki/George_C._Whipple",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Vital Statistics' (1919): when reported numbers heap on figures ending in 0 or 5, they are estimates, not counts; the index measures how strong the heaping is.",
"ru": "«Vital Statistics» (1919): если числа скучиваются на значениях, оканчивающихся на 0 или 5, это оценки, а не подсчёт; индекс измеряет силу скучивания.",
"de": "„Vital Statistics“ (1919): Häufen sich gemeldete Zahlen auf Werten mit 0 oder 5 am Ende, sind es Schätzungen, keine Zählungen; der Index misst, wie stark die Häufung ist."
},
"rule": "A round number in a headline is usually an estimate; say so when you repeat it.",
"needs": {
"code": "covered",
"note": "the Newcomb sensor gives whipple.index for whole numbers in radar headlines (30 days); bridge round_numbers_are_estimates",
"covered_by": "newcomb"
}
},
{
"id": "renyi_a",
"name": "Alfréd Rényi",
"name_ru": "Альфред Реньи",
"years": "1921–1970",
"wiki": "https://en.wikipedia.org/wiki/Alfr%C3%A9d_R%C3%A9nyi",
"zone": "one_model",
"idea": {
"en": "'On Measures of Entropy and Information' (1961): one family of entropies weighs rare and dominant categories differently by its order; order 2 is minus the log of the sum of squared shares.",
"ru": "«On Measures of Entropy and Information» (1961): одно семейство энтропий по-разному взвешивает редкие и доминирующие категории в зависимости от порядка; порядок 2 — минус логарифм суммы квадратов долей.",
"de": "„On Measures of Entropy and Information“ (1961): Eine Familie von Entropien gewichtet seltene und dominante Kategorien je nach Ordnung verschieden; Ordnung 2 ist minus der Logarithmus der Summe der quadrierten Anteile."
},
"rule": "Say whether a story looks diverse only because of many tiny outlets while one large outlet carries most of it.",
"needs": {
"code": "covered",
"note": "order-2 Renyi entropy is minus log of the Herfindahl sum the Bradford sensor concentration stands for; bridge outlet_concentration",
"covered_by": "bradford"
}
},
{
"id": "birnbaum_a",
"name": "Allan Birnbaum",
"name_ru": "Аллан Бирнбаум",
"years": "1923–1976",
"wiki": "https://en.wikipedia.org/wiki/Allan_Birnbaum",
"zone": "answer_cost",
"idea": {
"en": "'On the Foundations of Statistical Inference' (1962): all the evidence the data give about a hypothesis is in the likelihood; a new observation that leaves the likelihood ratio unchanged adds no evidence.",
"ru": "«On the Foundations of Statistical Inference» (1962): всё, что данные говорят о гипотезе, содержится в функции правдоподобия; новое наблюдение, не меняющее отношение правдоподобий, не добавляет свидетельства.",
"de": "„On the Foundations of Statistical Inference“ (1962): Alles, was die Daten über eine Hypothese aussagen, steckt in der Likelihood; eine neue Beobachtung, die das Likelihood-Verhältnis nicht ändert, fügt keinen Beleg hinzu."
},
"rule": "A repeat of the same report is not new evidence; count it only if it changes what the evidence says.",
"needs": {
"code": "needs_idea",
"note": "per answer: does a further retelling change the likelihood ratio (Harman confidence trace); bridge economy_of_checking"
}
},
{
"id": "flesch_r",
"name": "Rudolf Flesch",
"name_ru": "Рудольф Флеш",
"years": "1911–1986",
"wiki": "https://en.wikipedia.org/wiki/Rudolf_Flesch",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Measuring the Level of Abstraction' (1950): count the concrete words — names, numbers, dates, places — per hundred words; a text with few of them is harder to check.",
"ru": "«Measuring the Level of Abstraction» (1950): считай конкретные слова — имена, числа, даты, места — на сотню слов; текст, где их мало, труднее проверить.",
"de": "„Measuring the Level of Abstraction“ (1950): Zähle die konkreten Wörter — Namen, Zahlen, Daten, Orte — pro hundert Wörter; ein Text mit wenigen davon ist schwerer zu prüfen."
},
"rule": "A headline without who, where, when or how many is a retelling, not a report; look for the detailed version.",
"needs": {
"code": "covered",
"note": "the Searle sensor gives concreteness_by_act: share of numbers, dates and names per headline by speech act; bridge details_not_repeats",
"covered_by": "searle"
}
},
{
"id": "kish_l",
"name": "Leslie Kish",
"name_ru": "Лесли Киш",
"years": "1910–2000",
"wiki": "https://en.wikipedia.org/wiki/Leslie_Kish",
"zone": "one_model",
"idea": {
"en": "'Survey Sampling' (1965): clustered observations carry less information than their number suggests; the design effect says how many independent ones they are worth.",
"ru": "«Survey Sampling» (1965): наблюдения из одного кластера несут меньше информации, чем их число; эффект дизайна говорит, скольким независимым они равны.",
"de": "„Survey Sampling“ (1965): Gebündelte Beobachtungen tragen weniger Information, als ihre Zahl vermuten lässt; der Designeffekt sagt, wie vielen unabhängigen sie entsprechen."
},
"rule": "Do not count twenty headlines from one wire as twenty sources; say how many independent ones they are.",
"needs": {
"code": "needs_history",
"note": "effective number of independent outlets per radar story: outlets that joined within 30 minutes of each other count as one cluster (radar_life.joins, since 25.11.2026), n_eff = n / design effect; bridge independent_voices"
}
},
{
"id": "dempster_ap",
"name": "Arthur P. Dempster",
"name_ru": "Артур Демпстер",
"years": "1929–2026",
"wiki": "https://en.wikipedia.org/wiki/Arthur_P._Dempster",
"zone": "answer_cost",
"idea": {
"en": "'Upper and Lower Probabilities Induced by a Multivalued Mapping' (1967): evidence may support a claim only between a lower and an upper probability; the gap between them is what we do not know.",
"ru": "«Upper and Lower Probabilities Induced by a Multivalued Mapping» (1967): свидетельства могут поддерживать утверждение лишь в пределах между нижней и верхней вероятностью; разрыв между ними — то, чего мы не знаем.",
"de": "„Upper and Lower Probabilities Induced by a Multivalued Mapping“ (1967): Belege stützen eine Aussage oft nur zwischen einer unteren und einer oberen Wahrscheinlichkeit; die Lücke dazwischen ist, was wir nicht wissen."
},
"rule": "When the low and high readings fall on different sides of a label, say \"not known\" instead of picking one.",
"needs": {
"code": "covered",
"note": "the Hagenauer sensor marks published labels on_edge and uses the Leamer low-high range of each index: a label inside the range of ignorance is not stated firmly; bridge say_not_known",
"covered_by": "hagenauer"
}
},
{
"id": "chafe_w",
"name": "Wallace Chafe",
"name_ru": "Уоллес Чейф",
"years": "1927–2019",
"wiki": "https://en.wikipedia.org/wiki/Wallace_Chafe",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Evidentiality: The Linguistic Coding of Epistemology' (1986, ed. with J. Nichols): languages mark how the speaker knows — seen, inferred or heard from others; the mark tells how much the claim is worth.",
"ru": "«Evidentiality: The Linguistic Coding of Epistemology» (1986, ред. с Й. Николс): языки помечают, откуда говорящий знает — видел, вывел или слышал от других; эта пометка говорит, сколько стоит утверждение.",
"de": "„Evidentiality: The Linguistic Coding of Epistemology“ (1986, hg. mit J. Nichols): Sprachen markieren, woher der Sprecher etwas weiß — gesehen, erschlossen oder von anderen gehört; die Markierung sagt, was die Aussage wert ist."
},
"rule": "Pass on a claim from unnamed sources as hearsay, and name the source when the headline names one.",
"needs": {
"code": "covered",
"note": "the Searle sensor gives attribution: shares of radar headlines with an unnamed source, a named source or none, with examples",
"covered_by": "searle"
}
},
{
"id": "palmer_fr",
"name": "Frank R. Palmer",
"name_ru": "Фрэнк Палмер",
"years": "1922–2019",
"wiki": "https://en.wikipedia.org/wiki/Frank_R._Palmer",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Mood and Modality' (1986): speakers mark how sure they are — epistemic modality ('may', 'must', 'probably') turns a statement of fact into a judgement about its possibility.",
"ru": "«Mood and Modality» (1986): говорящие помечают, насколько уверены, — эпистемическая модальность («может», «должно быть», «вероятно») превращает утверждение факта в суждение о его возможности.",
"de": "„Mood and Modality“ (1986): Sprecher markieren, wie sicher sie sind — epistemische Modalität („kann“, „muss“, „wahrscheinlich“) macht aus einer Tatsachenaussage ein Urteil über ihre Möglichkeit."
},
"rule": "Keep the hedge when you retell: \"could raise rates\" is a possibility, not a decision.",
"needs": {
"code": "covered",
"note": "the Searle sensor gives hedged: share of radar headlines with epistemic markers (could, may, likely, könnte, вероятно), by speech act; bridge hedged_not_stated",
"covered_by": "searle"
}
},
{
"id": "adams_ew",
"name": "Ernest W. Adams",
"name_ru": "Эрнест Адамс",
"years": "1926–2009",
"wiki": "https://en.wikipedia.org/wiki/Ernest_W._Adams",
"zone": "rumour_vs_fact",
"idea": {
"en": "'The Logic of Conditionals' (1965): 'if A then B' is acceptable to the degree that B is probable given A; it reports a dependence, not that B happened.",
"ru": "«The Logic of Conditionals» (1965): «если A, то B» приемлемо в той мере, в какой B вероятно при A; это сообщение о зависимости, а не о том, что B случилось.",
"de": "„The Logic of Conditionals“ (1965): „Wenn A, dann B“ ist in dem Maß annehmbar, in dem B gegeben A wahrscheinlich ist; es meldet eine Abhängigkeit, nicht dass B geschah."
},
"rule": "Retell an \"if\" headline with its condition; do not drop the \"if\".",
"needs": {
"code": "covered",
"note": "the Searle sensor gives conditional: share of radar headlines with if / would / wenn / falls / если / бы; bridge if_is_not_did",
"covered_by": "searle"
}
},
{
"id": "zellner_a",
"name": "Arnold Zellner",
"name_ru": "Арнольд Зеллнер",
"years": "1927–2010",
"wiki": "https://en.wikipedia.org/wiki/Arnold_Zellner",
"zone": "answer_cost",
"idea": {
"en": "'Bayesian Estimation and Prediction Using Asymmetric Loss Functions' (1986): when an error in one direction costs more than in the other, the best answer leans away from the costly side.",
"ru": "«Bayesian Estimation and Prediction Using Asymmetric Loss Functions» (1986): если ошибка в одну сторону дороже, чем в другую, лучший ответ смещается прочь от дорогой стороны.",
"de": "„Bayesian Estimation and Prediction Using Asymmetric Loss Functions“ (1986): Kostet ein Fehler in eine Richtung mehr als in die andere, liegt die beste Antwort weg von der teuren Seite."
},
"rule": "When a false alarm costs more than a missed signal, lean towards the cautious label and say why.",
"needs": {
"code": "covered",
"note": "the Hagenauer sensor marks labels on_edge; with an asymmetric cost the cautious label is chosen there; bridge say_not_known",
"covered_by": "hagenauer"
}
},
{
"id": "gutenberg_b",
"name": "Beno Gutenberg",
"name_ru": "Бено Гутенберг",
"years": "1889–1960",
"wiki": "https://en.wikipedia.org/wiki/Beno_Gutenberg",
"zone": "look_alike",
"idea": {
"en": "'Frequency of Earthquakes in California' (1944, with C. F. Richter): the number of quakes falls tenfold with each unit of magnitude (log N = a - bM, b near 1).",
"ru": "«Frequency of Earthquakes in California» (1944, с Ч. Рихтером): число землетрясений падает примерно в 10 раз с каждой единицей магнитуды (log N = a − bM, b около 1).",
"de": "„Frequency of Earthquakes in California“ (1944, mit C. F. Richter): Die Zahl der Beben sinkt mit jeder Magnitudeneinheit etwa auf ein Zehntel (log N = a − bM, b nahe 1)."
},
"rule": "Before calling a quake rare, say how many of that size the month usually has worldwide.",
"needs": {
"code": "covered",
"note": "the Omori sensor gives gutenberg_richter: b-value of the 30-day USGS feed from M4.5 and how many quakes of M5, M6, M7 that implies per 30 days",
"covered_by": "omori"
}
},
{
"id": "aki_k",
"name": "Keiiti Aki",
"name_ru": "Кэйити Аки",
"years": "1930–2005",
"wiki": "https://en.wikipedia.org/wiki/Keiiti_Aki",
"zone": "look_alike",
"idea": {
"en": "'Maximum likelihood estimate of b in the formula log N = a - bM and its confidence limits' (1965): estimate the slope from the mean magnitude above the completeness level, with its error, instead of fitting a line by eye.",
"ru": "«Maximum likelihood estimate of b…» (1965): оценивай наклон по средней магнитуде выше порога полноты каталога, вместе с погрешностью, а не проводя прямую на глаз.",
"de": "„Maximum likelihood estimate of b…“ (1965): Schätze die Steigung aus der mittleren Magnitude oberhalb der Vollständigkeitsschwelle, mit ihrem Fehler, statt eine Gerade nach Augenmaß zu legen."
},
"rule": "Say how rare a quake is from the catalogue itself, and only above the magnitude the catalogue records completely.",
"needs": {
"code": "covered",
"note": "the Omori sensor computes the Gutenberg-Richter b-value with Aki's maximum likelihood formula from M4.5; bridge how_rare_is_this_quake",
"covered_by": "omori"
}
},
{
"id": "line_mb",
"name": "Maurice B. Line",
"name_ru": "Морис Лайн",
"years": "1928–2010",
"wiki": "https://en.wikipedia.org/wiki/Maurice_Line",
"zone": "stale_data",
"idea": {
"en": "''Obsolescence' and Changes in the Use of Literature with Time' (1974, with A. Sandison): apparent ageing must be corrected for the growth of the whole literature; an old item may look forgotten only because everything grew.",
"ru": "«‘Obsolescence’ and Changes in the Use of Literature with Time» (1974, с А. Сэндисоном): кажущееся старение надо поправлять на рост всего потока; старое может казаться забытым лишь потому, что вырос весь поток.",
"de": "„‘Obsolescence’ and Changes in the Use of Literature with Time“ (1974, mit A. Sandison): Scheinbares Veralten muss um das Wachstum des ganzen Bestands bereinigt werden; Altes wirkt vielleicht nur vergessen, weil alles gewachsen ist."
},
"rule": "Before calling a story faded, check whether it shrank or whether a busy news day simply buried it.",
"needs": {
"code": "needs_history",
"note": "a story's share of all radar headlines per 6 hours against its raw count (radar_life, joins since 25.11.2026): faded or just drowned by a busy day; bridge story_spread_decay"
}
},
{
"id": "ruge_mh",
"name": "Mari Holmboe Ruge",
"name_ru": "Мари Хольмбу Руге",
"years": "1934–2025",
"wiki": "https://no.wikipedia.org/wiki/Mari_Holmboe_Ruge",
"zone": "one_model",
"idea": {
"en": "'The Structure of Foreign News' (1965, with J. Galtung): events become news more easily when they concern elite nations and elite people and are negative; coverage reflects this selection, not the size of the event.",
"ru": "«The Structure of Foreign News» (1965, с Й. Гальтунгом): событие легче становится новостью, если касается элитных стран и людей и негативно; освещение отражает этот отбор, а не масштаб события.",
"de": "„The Structure of Foreign News“ (1965, mit J. Galtung): Ereignisse werden leichter zur Nachricht, wenn sie Elitenationen und Elitepersonen betreffen und negativ sind; die Berichterstattung spiegelt diese Auswahl, nicht die Größe des Ereignisses."
},
"rule": "Do not read heavy coverage as importance; ask whether the story is about an elite country or person.",
"needs": {
"code": "needs_idea",
"note": "share of radar headlines naming one of the largest powers or a head of state/government, per radar per day; coverage reflects selection, not size; bridge elite_lens"
}
},
{
"id": "sichel_h",
"name": "Herbert Sichel",
"name_ru": "Герберт Сихель",
"years": "1915–1995",
"wiki": "https://en.wikipedia.org/wiki/Herbert_Sichel",
"zone": "look_alike",
"idea": {
"en": "'On a Distribution Law for Word Frequencies' (1975): one distribution fits both the common words and the long tail of rare ones, and so measures how rich a vocabulary really is.",
"ru": "«On a Distribution Law for Word Frequencies» (1975): одно распределение описывает и частые слова, и длинный хвост редких — и тем измеряет, насколько богат словарь на самом деле.",
"de": "„On a Distribution Law for Word Frequencies“ (1975): Eine Verteilung beschreibt die häufigen Wörter und den langen Schwanz der seltenen und misst so, wie reich ein Wortschatz wirklich ist."
},
"rule": "Many headlines with the same few words are one wording repeated, not many reports.",
"needs": {
"code": "needs_idea",
"note": "vocabulary richness of the headlines of one story across outlets (distinct words / words, or a Sichel fit), from radar headlines, daily; bridge same_words_many_copies"
}
},
{
"id": "shibutani_t",
"name": "Tamotsu Shibutani",
"name_ru": "Тамоцу Шибутани",
"years": "1920–2004",
"wiki": "https://en.wikipedia.org/wiki/Tamotsu_Shibutani",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Improvised News: A Sociological Study of Rumor' (1966): rumour is news improvised by a group when the demand for information exceeds what institutional channels supply.",
"ru": "«Improvised News: A Sociological Study of Rumor» (1966): слух — это новости, которые группа импровизирует, когда спрос на сведения превышает то, что дают официальные каналы.",
"de": "„Improvised News: A Sociological Study of Rumor“ (1966): Ein Gerücht ist von einer Gruppe improvisierte Nachricht, wenn der Bedarf an Information größer ist als das, was die offiziellen Kanäle liefern."
},
"rule": "When a story rests on unnamed sources and no official statement exists yet, treat it as improvised news and say what is missing.",
"needs": {
"code": "covered",
"note": "the Searle sensor gives attribution: share of radar headlines resting on unnamed sources; bridge named_or_anonymous",
"covered_by": "searle"
}
},
{
"id": "nyquist_h",
"name": "Harry Nyquist",
"name_ru": "Гарри Найквист",
"years": "1889–1976",
"wiki": "https://en.wikipedia.org/wiki/Harry_Nyquist",
"zone": "stale_data",
"idea": {
"en": "'Certain Topics in Telegraph Transmission Theory' (1928): to follow a signal, sample it at least twice as often as it can change; slower sampling invents changes that are not there.",
"ru": "«Certain Topics in Telegraph Transmission Theory» (1928): чтобы следить за сигналом, опрашивай его хотя бы вдвое чаще, чем он может меняться; редкий опрос выдумывает изменения, которых нет.",
"de": "„Certain Topics in Telegraph Transmission Theory“ (1928): Um einem Signal zu folgen, taste es mindestens doppelt so oft ab, wie es sich ändern kann; seltenere Abtastung erfindet Änderungen, die es nicht gibt."
},
"rule": "Do not read a trend into a series polled more slowly than it moves; say how often it was read.",
"needs": {
"code": "covered",
"note": "the Nyquist sensor (/api/v1/nyquist) gives each radar's share of half-hour records that differ; above 0.5 it is below the Nyquist rate",
"covered_by": "nyquist"
}
},
{
"id": "ogburn_wf",
"name": "William F. Ogburn",
"name_ru": "Уильям Огберн",
"years": "1886–1959",
"wiki": "https://en.wikipedia.org/wiki/William_Fielding_Ogburn",
"zone": "one_model",
"idea": {
"en": "'Are Inventions Inevitable?' (1922, with D. S. Thomas): the same invention often appears independently in several places at once; simultaneity alone does not prove copying.",
"ru": "«Are Inventions Inevitable?» (1922, с Д. С. Томас): одно и то же изобретение часто появляется независимо в нескольких местах одновременно; одновременность сама по себе не доказывает копирования.",
"de": "„Are Inventions Inevitable?“ (1922, mit D. S. Thomas): Dieselbe Erfindung erscheint oft unabhängig an mehreren Orten zugleich; Gleichzeitigkeit allein beweist kein Abschreiben."
},
"rule": "Outlets reporting at the same moment may be independent or copying; check whether they add different details.",
"needs": {
"code": "needs_history",
"note": "outlets that joined a story within minutes of each other: independent (different details, Flesch concreteness) or copied (same words); bridge independent_voices"
}
},
{
"id": "mosteller_f",
"name": "Frederick Mosteller",
"name_ru": "Фредерик Мостеллер",
"years": "1916–2006",
"wiki": "https://en.wikipedia.org/wiki/Frederick_Mosteller",
"zone": "look_alike",
"idea": {
"en": "'Inference and Disputed Authorship: The Federalist' (1964, with D. L. Wallace): the rates of small function words ('upon', 'whilst', 'by') identify who wrote a text far better than its topic words.",
"ru": "«Inference and Disputed Authorship: The Federalist» (1964, с Д. Л. Уоллесом): частоты мелких служебных слов («upon», «whilst», «by») определяют автора текста гораздо лучше, чем тематические слова.",
"de": "„Inference and Disputed Authorship: The Federalist“ (1964, mit D. L. Wallace): Die Häufigkeit kleiner Funktionswörter („upon“, „whilst“, „by“) verrät den Autor eines Textes weit besser als seine Themenwörter."
},
"rule": "Two outlets with the same topic words may still be two writers; the same small words in the same order point to one text copied.",
"needs": {
"code": "needs_idea",
"note": "per same-event group (Krippendorff grouping): share of headline pairs from different outlets with the same function-word sequence (copied wording) against different wording; bridge same_words_many_copies"
}
},
{
"id": "wallace_dl",
"name": "David L. Wallace",
"name_ru": "Дэвид Уоллес",
"years": "1928–2017",
"wiki": "https://news.uchicago.edu/story/david-l-wallace-statistician-who-helped-identify-federalist-papers-authors-1928-2017",
"zone": "look_alike",
"idea": {
"en": "'Inference and Disputed Authorship: The Federalist' (1964, with F. Mosteller): Bayesian odds from function-word rates settled the authorship of the disputed Federalist papers.",
"ru": "«Inference and Disputed Authorship: The Federalist» (1964, с Ф. Мостеллером): байесовские шансы по частотам служебных слов решили спор об авторстве статей «Федералиста».",
"de": "„Inference and Disputed Authorship: The Federalist“ (1964, mit F. Mosteller): Bayessche Chancen aus Funktionswort-Häufigkeiten klärten die Autorschaft der umstrittenen Federalist-Artikel."
},
"rule": "Weigh evidence of shared authorship by how unusual the shared words are, not by how many words are shared.",
"needs": {
"code": "needs_idea",
"note": "same as Mosteller: function-word sequences of headlines in one event group; bridge same_words_many_copies"
}
},
{
"id": "robbins_h",
"name": "Herbert Robbins",
"name_ru": "Герберт Роббинс",
"years": "1915–2001",
"wiki": "https://en.wikipedia.org/wiki/Herbert_Robbins",
"zone": "answer_cost",
"idea": {
"en": "'Some Aspects of the Sequential Design of Experiments' (1952): choosing which option to try next is a trade between learning about new options and using the best known one.",
"ru": "«Some Aspects of the Sequential Design of Experiments» (1952): выбор, что пробовать дальше, — это обмен между изучением новых вариантов и использованием лучшего известного.",
"de": "„Some Aspects of the Sequential Design of Experiments“ (1952): Die Wahl, was als Nächstes versucht wird, ist ein Tausch zwischen dem Kennenlernen neuer Optionen und der Nutzung der besten bekannten."
},
"rule": "Keep one slot for a source you have not checked before, but lean on the ones that proved right.",
"needs": {
"code": "needs_idea",
"note": "per answer: share of checks spent on sources not used before against proven ones (Harman track record per outlet); bridge economy_of_checking"
}
},
{
"id": "hoeffding_w",
"name": "Wassily Hoeffding",
"name_ru": "Василий Хёфдинг",
"years": "1914–1991",
"wiki": "https://en.wikipedia.org/wiki/Wassily_Hoeffding",
"zone": "answer_cost",
"idea": {
"en": "'Probability Inequalities for Sums of Bounded Random Variables' (1963): with n independent bounded observations the average is within ε of the truth except with probability at most 2·exp(−2nε²).",
"ru": "«Probability Inequalities for Sums of Bounded Random Variables» (1963): при n независимых ограниченных наблюдениях среднее отклоняется от истины больше чем на ε с вероятностью не выше 2·exp(−2nε²).",
"de": "„Probability Inequalities for Sums of Bounded Random Variables“ (1963): Bei n unabhängigen beschränkten Beobachtungen weicht der Mittelwert höchstens mit Wahrscheinlichkeit 2·exp(−2nε²) um mehr als ε von der Wahrheit ab."
},
"rule": "Say how many independent sources the answer rests on and how far off that few could be.",
"needs": {
"code": "needs_history",
"note": "Hoeffding bound for a share estimated from the Kish effective number of independent outlets of a story; bridge independent_voices"
}
},
{
"id": "weinreich_u",
"name": "Uriel Weinreich",
"name_ru": "Уриэль Вайнрайх",
"years": "1926–1967",
"wiki": "https://en.wikipedia.org/wiki/Uriel_Weinreich",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Languages in Contact' (1953): in contact, one language copies the structures and word-for-word expressions of another (interference, calques); the copy shows where a text came from.",
"ru": "«Languages in Contact» (1953): при контакте один язык перенимает структуры и пословные выражения другого (интерференция, кальки); калька показывает, откуда пришёл текст.",
"de": "„Languages in Contact“ (1953): Im Kontakt übernimmt eine Sprache Strukturen und wörtliche Wendungen einer anderen (Interferenz, Lehnübersetzungen); die Lehnübersetzung zeigt, woher ein Text kam."
},
"rule": "A headline that reads like a word-for-word translation is a retelling of a foreign report; name the original.",
"needs": {
"code": "needs_idea",
"note": "for a story carried in two languages (Reiss pairs): share of word-for-word aligned tokens between versions (calque) against free rewording; bridge calque_not_report"
}
},
{
"id": "jakobson_r",
"name": "Roman Jakobson",
"name_ru": "Роман Якобсон",
"years": "1896–1982",
"wiki": "https://en.wikipedia.org/wiki/Roman_Jakobson",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Closing Statement: Linguistics and Poetics' (1960): every message has six functions — referential, emotive, conative, phatic, metalingual, poetic; one of them dominates.",
"ru": "«Closing Statement: Linguistics and Poetics» (1960): у каждого сообщения шесть функций — референтивная, эмотивная, конативная, фатическая, метаязыковая, поэтическая; одна из них ведущая.",
"de": "„Closing Statement: Linguistics and Poetics“ (1960): Jede Nachricht hat sechs Funktionen — referentiell, emotiv, konativ, phatisch, metasprachlich, poetisch; eine davon dominiert."
},
"rule": "Ask which function a headline serves first: to inform, to move feelings or to make you act.",
"needs": {
"code": "covered",
"note": "the Searle sensor and the tone line separate event, claim and loaded wording; bridge message_functions",
"covered_by": "searle"
}
},
{
"id": "voloshinov_vn",
"name": "Valentin Voloshinov",
"name_ru": "Валентин Волошинов",
"years": "1895–1936",
"wiki": "https://en.wikipedia.org/wiki/Valentin_Voloshinov",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Marxism and the Philosophy of Language' (1929; authorship with M. Bakhtin is disputed): direct, indirect and quasi-direct speech show how far the reporter stands from someone else's words.",
"ru": "«Марксизм и философия языка» (1929; соавторство Бахтина спорно): прямая, косвенная и несобственно-прямая речь показывают, насколько передающий отделяет себя от чужого слова.",
"de": "„Marxismus und Sprachphilosophie“ (1929; Mitautorschaft Bachtins umstritten): direkte, indirekte und erlebte Rede zeigen, wie weit der Berichtende von fremden Worten Abstand hält."
},
"rule": "Prefer the speaker's own quoted words to the outlet's paraphrase, and say which one you are giving.",
"needs": {
"code": "covered",
"note": "the Searle sensor gives direct_quote_pct: share of radar headlines with the speaker's own words quoted; bridge named_or_anonymous",
"covered_by": "searle"
}
},
{
"id": "akaike_h",
"name": "Hirotugu Akaike",
"name_ru": "Хиротугу Акаике",
"years": "1927–2009",
"wiki": "https://en.wikipedia.org/wiki/Hirotugu_Akaike",
"zone": "one_model",
"idea": {
"en": "'Information Theory and an Extension of the Maximum Likelihood Principle' (1973): compare models by fit penalised for the number of parameters; the best fit to the past is not the best model.",
"ru": "«Information Theory and an Extension of the Maximum Likelihood Principle» (1973): сравнивай модели по точности со штрафом за число параметров; лучшая подгонка к прошлому — не лучшая модель.",
"de": "„Information Theory and an Extension of the Maximum Likelihood Principle“ (1973): Vergleiche Modelle nach Güte mit Strafe für die Zahl der Parameter; die beste Anpassung an die Vergangenheit ist nicht das beste Modell."
},
"rule": "Prefer the simpler explanation that fits almost as well; say how many knobs the complex one needs.",
"needs": {
"code": "covered",
"note": "the Leamer sensor recomputes indices under reasonable alternative choices; a simpler choice that moves the index little is preferred; bridge robust_conclusion",
"covered_by": "leamer"
}
},
{
"id": "hinkley_dv",
"name": "David Hinkley",
"name_ru": "Дэвид Хинкли",
"years": "1944–2019",
"wiki": "https://en.wikipedia.org/wiki/David_Hinkley",
"zone": "stale_data",
"idea": {
"en": "'Inference about the change-point in a sequence of random variables' (Biometrika, 1970): estimate the point where a series' mean changed, and how sure we are of that date.",
"ru": "«Inference about the change-point in a sequence of random variables» (Biometrika, 1970): оценивай точку, где у ряда сменился средний уровень, и насколько мы уверены в этой дате.",
"de": "„Inference about the change-point in a sequence of random variables“ (Biometrika, 1970): Schätze den Punkt, an dem sich der Mittelwert einer Reihe geändert hat, und wie sicher dieses Datum ist."
},
"rule": "When a series has shifted, say since when, and how wide the doubt about that moment is.",
"needs": {
"code": "needs_idea",
"note": "the Shewhart sensor flags a lasting shift (CUSUM) but gives no date; the Hinkley estimate of the change point from ix_hist would give \"since when\" and a doubt range for each radar"
}
},
{
"id": "bhattacharyya_ak",
"name": "Anil Kumar Bhattacharyya",
"name_ru": "Анил Кумар Бхаттачарья",
"years": "1915–1996",
"wiki": "https://en.wikipedia.org/wiki/Anil_Kumar_Bhattacharyya",
"zone": "stale_data",
"idea": {
"en": "'On a measure of divergence between two statistical populations defined by their probability distributions' (1943): the overlap of two distributions as one number from 0 to 1, with no assumption of a bell curve.",
"ru": "«On a measure of divergence between two statistical populations defined by their probability distributions» (1943): перекрытие двух распределений одним числом от 0 до 1, без предположения о колоколе.",
"de": "„On a measure of divergence between two statistical populations defined by their probability distributions“ (1943): Die Überlappung zweier Verteilungen als eine Zahl von 0 bis 1, ohne Annahme einer Glockenkurve."
},
"rule": "Say how much of the recent values still look like the earlier ones, as a share, not a verdict.",
"needs": {
"code": "needs_idea",
"note": "overlap (Bhattacharyya coefficient, 0–1) between a radar's hourly values of the last 48 h and its earlier history; from ix_hist, every 30 minutes; not computed yet (Smirnov D already does a similar job)"
}
},
{
"id": "schreider_ya",
"name": "Yulii Shreider",
"name_ru": "Юлий Шрейдер",
"years": "1927–1998",
"wiki": "https://en.wikipedia.org/wiki/Julius_Anatolyevich_Schrader",
"zone": "rumour_vs_fact",
"idea": {
"en": "Thesaurus measure of semantic information (1965, 'On semantic aspects of information theory'): a message is information only as far as it changes what the receiver already knows.",
"ru": "Тезаурусная мера семантической информации (1965, «О семантических аспектах теории информации»): сообщение — информация лишь настолько, насколько оно меняет то, что получатель уже знает.",
"de": "Thesaurus-Maß der semantischen Information (1965, „Über semantische Aspekte der Informationstheorie“): Eine Nachricht ist nur so weit Information, wie sie ändert, was der Empfänger schon weiß."
},
"rule": "Count what a new headline adds (names, numbers, places) that earlier headlines of the story lacked; no additions means a retelling.",
"needs": {
"code": "needs_idea",
"note": "share of names, numbers and places in each new headline of a story that no earlier headline of that story had; from the radar feeds, every 30 minutes; not computed yet"
}
},
{
"id": "wadati_k",
"name": "Kiyoo Wadati",
"name_ru": "Киё Вадати",
"years": "1902–1995",
"wiki": "https://en.wikipedia.org/wiki/Kiyoo_Wadati",
"zone": "look_alike",
"idea": {
"en": "'On the activity of deep-focus earthquakes in the Japan Islands and neighbourhoods' (1928): earthquakes differ by depth; read the depth before treating two quakes as the same kind of event.",
"ru": "«Shallow and Deep Earthquakes» (1928): толчки различаются по глубине; прежде чем считать два толчка событиями одного рода, прочти глубину.",
"de": "„Shallow and Deep Earthquakes“ (1928): Beben unterscheiden sich nach Tiefe; lies die Tiefe, bevor du zwei Beben als gleichartig behandelst."
},
"rule": "Do not compare a deep quake and a shallow one as the same kind of event.",
"needs": {
"code": "needs_idea",
"note": "USGS depth field of the 30-day feed (already read by the Omori sensor): aftershock counts split by depth class (shallow under 70 km vs deeper); hypothesis to check on our data, not a stated result; every 30 minutes"
}
},
{
"id": "spjotvoll_e",
"name": "Emil Spjøtvoll",
"name_ru": "Эмиль Спьётволл",
"years": "1940–2002",
"wiki": "https://en.wikipedia.org/wiki/Emil_Spj%C3%B8tvoll",
"zone": "answer_cost",
"idea": {
"en": "Schweder and Spjøtvoll, 'Plots of P-values to evaluate many tests simultaneously' (Biometrika, 1982): when many checks run at once, look at all their p-values together and estimate how many of the checked hypotheses are true nulls.",
"ru": "Швейдер и Спьётволл, «Plots of P-values to evaluate many tests simultaneously» (Biometrika, 1982): когда много проверок идёт разом, смотри на все их p-значения вместе и оценивай, сколько из проверяемых гипотез на самом деле нулевые.",
"de": "Schweder und Spjøtvoll, „Plots of P-values to evaluate many tests simultaneously“ (Biometrika, 1982): Wenn viele Prüfungen gleichzeitig laufen, betrachte alle p-Werte zusammen und schätze, wie viele der Nullhypothesen wahr sind."
},
"rule": "Among many checks run at once, some will look like signals by luck; say how many.",
"needs": {
"code": "needs_idea",
"note": "per radar update: how many shift checks ran at once and how many pass the 2-hour rule; the share expected from noise alone from the distribution of all p-values; from ix_hist, every 30 minutes"
}
},
{
"id": "altmann_g",
"name": "Gabriel Altmann",
"name_ru": "Габриэль Альтманн",
"years": "1931–2020",
"wiki": "https://en.wikipedia.org/wiki/Gabriel_Altmann",
"zone": "look_alike",
"idea": {
"en": "Altmann's 'Prolegomena to Menzerath's law' (1980): the longer the whole (sentence), the shorter its parts (words); length of a text unit and length of its parts move together.",
"ru": "Альтманн, «Prolegomena to Menzerath's law» (1980): чем длиннее целое (предложение), тем короче его части (слова); длина единицы текста и длина её частей связаны.",
"de": "Altmann, „Prolegomena to Menzerath's law“ (1980): Je länger das Ganze (Satz), desto kürzer seine Teile (Wörter); Länge der Texteinheit und ihrer Teile hängen zusammen."
},
"rule": "A long headline with long words is a different object than a long one with short words.",
"needs": {
"code": "needs_idea",
"note": "per headline: length in words and mean word length (radar feeds, every 30 minutes); slope of mean word length against headline length per outlet"
}
},
{
"id": "schwarz_g",
"name": "Gideon Schwarz",
"name_ru": "Гидеон Шварц",
"years": "1933–2007",
"wiki": "https://de.wikipedia.org/wiki/Gideon_E._Schwarz",
"zone": "one_model",
"idea": {
"en": "'Estimating the Dimension of a Model' (Annals of Statistics, 1978): choose among models with a penalty for the number of parameters; a model that fits only slightly better with more parameters is not better.",
"ru": "«Estimating the Dimension of a Model» (Annals of Statistics, 1978): выбирай модель со штрафом за число параметров; модель, которая лишь чуть точнее при большем числе параметров, не лучше.",
"de": "„Estimating the Dimension of a Model“ (Annals of Statistics, 1978): Wähle ein Modell mit Strafe für die Parameterzahl; ein Modell, das mit mehr Parametern kaum besser passt, ist nicht besser."
},
"rule": "A more complex model must earn its extra parameters.",
"needs": {
"code": "covered",
"note": "the Leamer sensor recomputes indices under reasonable alternative choices; Schwarz adds that a choice with more parameters must earn them; bridge robust_conclusion",
"covered_by": "leamer"
}
},
{
"id": "mccall_jj",
"name": "John J. McCall",
"name_ru": "Джон Дж. Маккол",
"years": "1933–2018",
"wiki": "https://economics.ucla.edu/person/john-j-mccall",
"zone": "answer_cost",
"idea": {
"en": "'The Economics of Information and Optimal Stopping Rules' (Journal of Business, 1965): stop collecting when the expected gain from one more look is lower than its cost.",
"ru": "«The Economics of Information and Optimal Stopping Rules» (Journal of Business, 1965): прекращай добор, когда ожидаемая выгода от ещё одного взгляда меньше его цены.",
"de": "„The Economics of Information and Optimal Stopping Rules“ (Journal of Business, 1965): Höre auf zu sammeln, wenn der erwartete Gewinn eines weiteren Blicks unter seinen Kosten liegt."
},
"rule": "Stop adding sources when the next one would change the picture less than it costs.",
"needs": {
"code": "needs_idea",
"note": "per story: how much each further outlet headline moves the story index (radar feeds, every 30 minutes); stop point where the last few move it under a threshold; not computed yet"
}
},
{
"id": "dynkin_eb",
"name": "Eugene Dynkin",
"name_ru": "Евгений Дынкин",
"years": "1924–2014",
"wiki": "https://en.wikipedia.org/wiki/Eugene_Dynkin",
"zone": "answer_cost",
"idea": {
"en": "'The optimum choice of the instant for stopping a Markov process' (Doklady Akademii Nauk SSSR, 1963): the best moment to stop is when the value of stopping now is at least the value of continuing.",
"ru": "«Оптимальный выбор момента остановки марковского процесса» (ДАН СССР, 1963): лучший момент остановки — когда ценность остановки сейчас не меньше ценности продолжения.",
"de": "„Die optimale Wahl des Zeitpunkts zum Stoppen eines Markov-Prozesses“ (Doklady AN SSSR, 1963): Der beste Zeitpunkt zum Stoppen ist, wenn der Wert des Stoppens jetzt mindestens so groß ist wie der des Weitermachens."
},
"rule": "Stop when stopping now is worth at least as much as going on.",
"needs": {
"code": "needs_idea",
"note": "same measure as McCall: the point where continuing to read more headlines of a story stops being worth more than stopping; not computed yet"
}
},
{
"id": "tuldava_j",
"name": "Juhan Tuldava",
"name_ru": "Юхан Тулдава",
"years": "1922–2003",
"wiki": "https://et.wikipedia.org/wiki/Juhan_Tuldava",
"zone": "look_alike",
"idea": {
"en": "'Quantitative Relations between the Size of Text and the Size of Vocabulary' (Tartu school of quantitative linguistics, 1970s): the richness of a vocabulary depends on text length, so compare texts only at equal length or through the length-adjusted relation.",
"ru": "«Quantitative Relations between the Size of Text and the Size of Vocabulary» (тартуская школа квантитативной лингвистики, 1970-е): богатство словаря зависит от длины текста, поэтому сравнивай тексты только при равной длине или через поправку на длину.",
"de": "„Quantitative Relations between the Size of Text and the Size of Vocabulary“ (Tartuer Schule der quantitativen Linguistik, 1970er): Der Wortschatzreichtum hängt von der Textlänge ab; vergleiche Texte nur bei gleicher Länge oder mit Längenkorrektur."
},
"rule": "Do not compare word variety of a short and a long text without correcting for length.",
"needs": {
"code": "needs_idea",
"note": "per story: distinct words over headline words, corrected for the number of headlines (length-adjusted richness) against stories of other sizes; radar feeds, every 30 minutes; the exact index form to be taken from the original source"
}
},
{
"id": "rotemberg_jj",
"name": "Julio Rotemberg",
"name_ru": "Хулио Ротемберг",
"years": "1953–2017",
"wiki": "https://en.wikipedia.org/wiki/Julio_Rotemberg",
"zone": "stale_data",
"idea": {
"en": "'Sticky Prices in the United States' (Journal of Political Economy, 1982): when changing a price has a cost, prices move in small slow steps; a jump in the cost of inputs does not show up at once in the prices people see.",
"ru": "«Sticky Prices in the United States» (Journal of Political Economy, 1982): если смена цены чего-то стоит, цены двигаются малыми медленными шагами; скачок издержек не виден сразу в ценах, которые видят люди.",
"de": "„Sticky Prices in the United States“ (Journal of Political Economy, 1982): Wenn eine Preisänderung Kosten verursacht, bewegen sich Preise in kleinen, langsamen Schritten; ein Kostensprung zeigt sich nicht sofort in den sichtbaren Preisen."
},
"rule": "A jump in the market does not mean the price on the shelf has already caught up.",
"needs": {
"code": "needs_idea",
"note": "share of bank and energy tariffs unchanged between weekly checks (public/data/tariffs.json history) and the size of a step when they do change; set against the moves of the market price; not computed yet"
}
},
{
"id": "garcia_molina_h",
"name": "Héctor García-Molina",
"name_ru": "Эктор Гарсиа-Молина",
"years": "1953–2019",
"wiki": "https://en.wikipedia.org/wiki/H%C3%A9ctor_Garc%C3%ADa-Molina",
"zone": "stale_data",
"idea": {
"en": "Cho and García-Molina, 'The Evolution of the Web and Implications for an Incremental Crawler' (VLDB, 2000): pages change at very different rates; measure each page's own rate of change and revisit fast-changing ones more often.",
"ru": "Чо и Гарсиа-Молина, «The Evolution of the Web and Implications for an Incremental Crawler» (VLDB, 2000): страницы меняются с очень разной скоростью; измеряй собственную скорость изменений каждой страницы и заходи чаще на быстро меняющиеся.",
"de": "Cho und García-Molina, „The Evolution of the Web and Implications for an Incremental Crawler“ (VLDB, 2000): Seiten ändern sich unterschiedlich schnell; miss die eigene Änderungsrate jeder Seite und besuche schnell wechselnde öfter."
},
"rule": "Every source has its own rhythm of change; judge its silence against that rhythm.",
"needs": {
"code": "needs_idea",
"note": "per outlet and per radar source: estimated rate of change from the history of polls (every 30 minutes) and the time since its last change against its own usual interval; not computed yet"
}
},
{
"id": "naroll_r",
"name": "Raoul Naroll",
"name_ru": "Рауль Нарролл",
"years": "1920–1985",
"wiki": "https://en.wikipedia.org/wiki/Raoul_Naroll",
"zone": "one_model",
"idea": {
"en": "'Two Solutions to Galton's Problem' (Philosophy of Science, 1961): similar cases are not independent samples if they could have copied from one another; test for borrowing before counting them as separate confirmations.",
"ru": "«Two Solutions to Galton's Problem» (Philosophy of Science, 1961): похожие случаи не независимые выборки, если могли перенять друг у друга; проверь заимствование, прежде чем считать их отдельными подтверждениями.",
"de": "„Two Solutions to Galton's Problem“ (Philosophy of Science, 1961): Ähnliche Fälle sind keine unabhängigen Stichproben, wenn sie voneinander übernommen haben können; prüfe Entlehnung, bevor du sie als getrennte Bestätigungen zählst."
},
"rule": "Matching reports may be copies; check for a common source before counting them twice.",
"needs": {
"code": "needs_idea",
"note": "share of headline pairs from different outlets within 30 minutes that share a common first source or one is a reprint of the other; radar feeds, every 30 minutes; with Kish effective number of outlets; not computed yet"
}
},
{
"id": "degroot_mh",
"name": "Morris H. DeGroot",
"name_ru": "Моррис Х. ДеГроот",
"years": "1931–1989",
"wiki": "https://en.wikipedia.org/wiki/Morris_H._DeGroot",
"zone": "answer_cost",
"idea": {
"en": "'Optimal Statistical Decisions' (McGraw-Hill, 1970): the value of more information is the expected improvement of the decision; keep collecting only while that is more than the cost of one more step.",
"ru": "«Optimal Statistical Decisions» (McGraw-Hill, 1970): ценность дополнительной информации — ожидаемое улучшение решения; продолжай сбор, пока оно больше цены ещё одного шага.",
"de": "„Optimal Statistical Decisions“ (McGraw-Hill, 1970): Der Wert zusätzlicher Information ist die erwartete Verbesserung der Entscheidung; sammle nur weiter, solange sie mehr als ein weiterer Schritt kostet."
},
"rule": "More information is worth it only while it improves the decision by more than it costs.",
"needs": {
"code": "needs_idea",
"note": "per story: expected change of the story index from one more outlet headline against the threshold cost of a step; same measure as the McCall bridge; not computed yet"
}
},
{
"id": "chernoff_h",
"name": "Herman Chernoff",
"name_ru": "Герман Чернов",
"years": "1923–2026",
"wiki": "https://en.wikipedia.org/wiki/Herman_Chernoff",
"zone": "answer_cost",
"idea": {
"en": "'Sequential Design of Experiments' (Annals of Mathematical Statistics, 1959): choose each next observation for the most information per unit cost, and stop when the confidence needed is reached.",
"ru": "«Sequential Design of Experiments» (Annals of Mathematical Statistics, 1959): выбирай каждое следующее наблюдение по наибольшей информации на единицу затрат и останавливайся, когда достигнута нужная уверенность.",
"de": "„Sequential Design of Experiments“ (Annals of Mathematical Statistics, 1959): Wähle jede nächste Beobachtung nach größtem Informationsgewinn je Kosteneinheit und höre auf, wenn die nötige Sicherheit erreicht ist."
},
"rule": "Pick the next source for the most new information per cost, and stop at the needed confidence.",
"needs": {
"code": "needs_idea",
"note": "per story: which next outlet adds the most new information per cost and the point where the story index is steady; radar feeds, every 30 minutes; not computed yet"
}
},
{
"id": "terada",
"name": "Torahiko Terada",
"name_ru": "Торахико Терада",
"years": "1878–1935",
"wiki": "https://en.wikipedia.org/wiki/Torahiko_Terada",
"zone": "measurement_error",
"idea": {
"en": "Essay on Tokyo trams (1922): a passenger arriving at a random moment waits longer than half the average gap, because long gaps are hit more often (English translation: arXiv 2004.14081).",
"ru": "Эссе о токийских трамваях (1922): пассажир, пришедший в случайный момент, ждёт дольше половины среднего интервала, потому что в длинные интервалы попадают чаще (английский перевод: arXiv 2004.14081).",
"de": "Essay über Tokioter Straßenbahnen (1922): wer zufällig ankommt, wartet länger als die halbe mittlere Lücke, weil man häufiger in lange Lücken gerät."
},
"rule": "A jam you see by chance lasts longer than the average jam: set the buffer by the long ones, not the mean.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "feller_w",
"name": "William Feller",
"name_ru": "Уильям Феллер",
"years": "1906–1970",
"wiki": "https://en.wikipedia.org/wiki/William_Feller",
"zone": "measurement_error",
"idea": {
"en": "'An Introduction to Probability Theory and Its Applications', vol. 2 (1966): a random moment falls more often into a long interval, so the interval you observe is longer than the average one.",
"ru": "«Введение в теорию вероятностей и её приложения», т. 2 (1966): случайный момент чаще попадает в длинный интервал, поэтому наблюдаемый интервал длиннее среднего.",
"de": "„An Introduction to Probability Theory and Its Applications“, Bd. 2 (1966): ein zufälliger Zeitpunkt fällt häufiger in ein langes Intervall."
},
"rule": "What you observe at a random moment is biased towards the long cases; ask how it was sampled before trusting the average.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "little_jdc",
"name": "John D. C. Little",
"name_ru": "Джон Литтл",
"years": "1928–2024",
"wiki": "https://en.wikipedia.org/wiki/John_Little_(academic)",
"zone": "own_limits",
"idea": {
"en": "'A Proof for the Queuing Formula: L = λW' (Operations Research, 1961): in a stable system the average number inside equals the arrival rate times the average time spent.",
"ru": "«Доказательство формулы очередей L = λW» (Operations Research, 1961): в устойчивой системе среднее число внутри равно темпу прихода на среднее время пребывания.",
"de": "„A Proof for the Queuing Formula: L = λW“ (Operations Research, 1961): im stabilen System gilt mittlere Anzahl = Ankunftsrate mal mittlere Verweilzeit."
},
"rule": "If two of the three numbers (count inside, arrival rate, time spent) are known, the third is fixed: check that they agree.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "wardrop",
"name": "John Glen Wardrop",
"name_ru": "Джон Гленн Уордроп",
"years": "1922–1989",
"wiki": "https://en.wikipedia.org/wiki/John_Glen_Wardrop",
"zone": "own_limits",
"idea": {
"en": "'Some Theoretical Aspects of Road Traffic Research' (1952): when drivers choose freely, all routes in use end up with equal travel times, and an unused route is no faster.",
"ru": "«Некоторые теоретические аспекты исследований дорожного движения» (1952): при свободном выборе все используемые маршруты получают одинаковое время в пути, а неиспользуемый не быстрее.",
"de": "„Some Theoretical Aspects of Road Traffic Research“ (1952): bei freier Routenwahl haben alle genutzten Wege dieselbe Fahrzeit, ein ungenutzter ist nicht schneller."
},
"rule": "If one route is jammed and an alternative looks free, the alternative fills up: do not promise the saving, compare both times now.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "lynch_k",
"name": "Kevin Lynch",
"name_ru": "Кевин Линч",
"years": "1918–1984",
"wiki": "https://en.wikipedia.org/wiki/Kevin_A._Lynch",
"zone": "look_alike",
"idea": {
"en": "'The Image of the City' (1960): people hold a place in mind by paths, edges, districts, nodes and landmarks.",
"ru": "«Образ города» (1960): люди удерживают место в голове через пути, границы, районы, узлы и ориентиры.",
"de": "„The Image of the City“ (1960): Menschen merken sich einen Ort über Wege, Kanten, Viertel, Knoten und Landmarken."
},
"rule": "Give directions by landmarks and entrances a person can see, not by street names alone, and check that the named landmark is the right one.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "smeed",
"name": "Reuben Smeed",
"name_ru": "Рубен Смид",
"years": "1909–1976",
"wiki": "https://en.wikipedia.org/wiki/Reuben_Smeed",
"zone": "own_limits",
"idea": {
"en": "'The Traffic Problem in Towns' (1961): in a congested city faster flow draws more traffic, so the speed people actually get stays about the same.",
"ru": "«Транспортная проблема в городах» (1961): в загруженном городе более быстрый поток привлекает больше машин, поэтому реальная скорость почти не растёт.",
"de": "„The Traffic Problem in Towns“ (1961): in überlasteten Städten zieht schnellerer Verkehr mehr Verkehr an, die tatsächliche Geschwindigkeit bleibt ähnlich."
},
"rule": "Do not promise that a new faster road or a cleared jam will stay fast: more traffic fills it, so give the time now, not a saving.",
"needs": {
"code": "needs_idea",
"note": "no live measurable form found yet"
}
},
{
"id": "pollaczek_f",
"name": "Félix Pollaczek",
"name_ru": "Феликс Поллачек",
"years": "1892–1981",
"wiki": "https://en.wikipedia.org/wiki/F%C3%A9lix_Pollaczek",
"zone": "answer_cost",
"idea": {
"en": "'Über eine Aufgabe der Wahrscheinlichkeitstheorie' (Mathematische Zeitschrift 32, 1930): with one server the mean wait grows with the variance of the service time, not only with its average, and rises steeply as the server gets busier.",
"ru": "«Über eine Aufgabe der Wahrscheinlichkeitstheorie» (Mathematische Zeitschrift 32, 1930): при одном обслуживающем среднее ожидание растёт вместе с разбросом времени обслуживания, а не только со средним, и резко растёт, когда он занят всё больше.",
"de": "„Über eine Aufgabe der Wahrscheinlichkeitstheorie“ (Mathematische Zeitschrift 32, 1930): bei einem Schalter wächst die mittlere Wartezeit mit der Streuung der Bedienzeit, nicht nur mit ihrem Mittel, und steigt stark, wenn der Schalter fast voll ist."
},
"rule": "Do not judge a wait by the average service time: ask how much it varies and how busy the server is.",
"needs": {
"code": "covered",
"note": "the wait-paradox sensor (/api/v1/wait-paradox) already gives 1 + CV² of the gaps at a stop, which is the Pollaczek-Khinchine factor",
"covered_by": "terada"
}
},
{
"id": "khinchin_a",
"name": "Aleksandr Khinchin",
"name_ru": "Александр Хинчин",
"years": "1894–1959",
"wiki": "https://en.wikipedia.org/wiki/Aleksandr_Khinchin",
"zone": "answer_cost",
"idea": {
"en": "Queueing paper of 1932 (title still to be confirmed): the same mean-wait formula derived independently in probabilistic terms; the wait is (1 + CV²)/2 times a busy-factor times the average service time.",
"ru": "Работа 1932 года об очередях (точное название ещё надо подтвердить): та же формула среднего ожидания, выведенная независимо в вероятностных терминах; ожидание равно (1 + CV²)/2, умноженному на коэффициент занятости и на среднее время обслуживания.",
"de": "Arbeit von 1932 zur Warteschlangentheorie (genauer Titel noch zu bestätigen): dieselbe Formel der mittleren Wartezeit unabhängig und wahrscheinlichkeitstheoretisch hergeleitet; Wartezeit = (1 + CV²)/2 mal Auslastungsfaktor mal mittlere Bedienzeit."
},
"rule": "The spread of times (CV²) multiplies the wait: two lines with the same average can feel very different.",
"needs": {
"code": "covered",
"note": "the wait-paradox sensor (/api/v1/wait-paradox) already gives 1 + CV² of the gaps at a stop, which is the Pollaczek-Khinchine factor",
"covered_by": "terada"
}
},
{
"id": "griffith_b",
"name": "Belver Griffith",
"name_ru": "Бельвер Гриффит",
"years": "1931–1999",
"wiki": "https://en.wikipedia.org/wiki/Belver_C._Griffith",
"zone": "one_model",
"idea": {
"en": "With Howard White, 'Author cocitation: a literature measure of intellectual structure' (1981): two works that keep being cited together share a hidden basis, so count them as related, not as independent.",
"ru": "С Говардом Уайтом, «Совместное цитирование авторов: мера интеллектуальной структуры по литературе» (1981): две работы, которые постоянно цитируют вместе, имеют скрытую общую основу, поэтому считай их связанными, а не независимыми.",
"de": "Mit Howard White, „Author cocitation: a literature measure of intellectual structure“ (1981): zwei Werke, die ständig zusammen zitiert werden, teilen eine verborgene Grundlage; sie gelten als verwandt, nicht als unabhängig."
},
"rule": "Do not count two outlets as independent confirmation if they lean on the same first source: ask what they share.",
"needs": {
"code": "needs_idea",
"note": "per story: share of outlet pairs whose headlines lean on the same first source (agency or named original); needs a marker list of first sources; not computed yet"
}
},
{
"id": "maron_me",
"name": "Melvin Earl Maron",
"name_ru": "Мелвин Эрл Марон",
"years": "1924–2016",
"wiki": "https://en.wikipedia.org/wiki/Melvin_Earl_Maron",
"zone": "answer_cost",
"idea": {
"en": "With David Blair, 'An evaluation of retrieval effectiveness for a full-text document-retrieval system' (1985, a civil lawsuit case): the searchers were sure they had found nearly everything relevant, and a check showed they had found only a small part.",
"ru": "С Дэвидом Блэром, «Оценка эффективности поиска в полнотекстовой системе» (1985, материалы гражданского дела): искавшие были уверены, что нашли почти всё нужное, а проверка показала, что найдена лишь небольшая часть.",
"de": "Mit David Blair, „An evaluation of retrieval effectiveness for a full-text document-retrieval system“ (1985, ziviler Rechtsstreit): die Suchenden waren sicher, fast alles Relevante gefunden zu haben; die Prüfung zeigte nur einen kleinen Teil."
},
"rule": "Do not say an answer is complete because it feels complete: check a sample against what exists.",
"needs": {
"code": "needs_idea",
"note": "claimed completeness against a checked sample: share of what a tool answer says it covers that a spot check finds; needs a ground-truth sample (spot-check sensor); not computed yet"
}
},
{
"id": "hansen_mh",
"name": "Morris Hansen",
"name_ru": "Моррис Хансен",
"years": "1910–1990",
"wiki": "https://en.wikipedia.org/wiki/Morris_H._Hansen",
"zone": "answer_cost",
"idea": {
"en": "With William Hurwitz and William Madow, 'Sample Survey Methods and Theory' (1953): to know how complete a count is, check a small random sample against it instead of trusting the count's own claim of coverage.",
"ru": "С Уильямом Гурвицем и Уильямом Мэдоу, «Методы и теория выборочных обследований» (1953): чтобы узнать, насколько полон подсчёт, сверь его с небольшой случайной выборкой, а не верь собственному утверждению подсчёта о полноте.",
"de": "Mit William Hurwitz und William Madow, „Sample Survey Methods and Theory“ (1953): wie vollständig eine Zählung ist, zeigt der Abgleich mit einer kleinen Zufallsstichprobe, nicht die eigene Behauptung der Zählung."
},
"rule": "Check how complete an answer is with a random sample, not with its own claim.",
"needs": {
"code": "needs_idea",
"note": "a random spot-check sample of tool answers against their own stated coverage; needs the spot-check sensor as ground truth; not computed yet"
}
},
{
"id": "horvitz_dg",
"name": "Daniel Horvitz",
"name_ru": "Дэниел Хорвиц",
"years": "1921–2008",
"wiki": "https://en.wikipedia.org/wiki/Daniel_G._Horvitz",
"zone": "answer_cost",
"idea": {
"en": "With Donovan Thompson, 'A Generalization of Sampling Without Replacement from a Finite Universe' (1952): when some items are checked more often than others, weight each checked item by the inverse of its chance of being picked, or the easy cases inflate the result.",
"ru": "С Донованом Томпсоном, «Обобщение выборки без возвращения из конечной совокупности» (1952): если одни элементы проверяют чаще других, вес каждой проверки обратно пропорционален шансу попасть в выборку, иначе лёгкие случаи завышают итог.",
"de": "Mit Donovan Thompson, „A Generalization of Sampling Without Replacement from a Finite Universe“ (1952): werden manche Elemente öfter geprüft als andere, zählt jede Prüfung mit dem Kehrwert ihrer Auswahlchance, sonst blähen die leichten Fälle das Ergebnis auf."
},
"rule": "When spot checks favour some feeds, weight them back, or the share of correct answers looks better than it is.",
"needs": {
"code": "needs_idea",
"note": "inverse-probability weighting of spot checks across rare and frequent feeds; same ground-truth sample as the Hansen card; not computed yet"
}
},
{
"id": "schuman_h",
"name": "Howard Schuman",
"name_ru": "Говард Шуман",
"years": "1928–2021",
"wiki": "https://en.wikipedia.org/wiki/Howard_Schuman",
"zone": "look_alike",
"idea": {
"en": "With Stanley Presser, 'Questions and Answers in Attitude Surveys' (1981): experiments showed that the form, wording and order of a question change the answers, so two surveys with different wording cannot be compared as one trend.",
"ru": "С Стэнли Прессером, «Вопросы и ответы в опросах об установках» (1981): эксперименты показали, что форма, формулировка и порядок вопроса меняют ответы, поэтому два опроса с разной формулировкой нельзя сравнивать как один тренд.",
"de": "Mit Stanley Presser, „Questions and Answers in Attitude Surveys“ (1981): Form, Wortlaut und Reihenfolge einer Frage verändern die Antworten; zwei Umfragen mit anderem Wortlaut sind kein gemeinsamer Trend."
},
"rule": "Before saying a poll figure rose or fell, check that the question text and answer options are the same in both polls.",
"needs": {
"code": "needs_idea",
"note": "a list of poll-based headlines with the question text of each poll; our data has headlines only, not poll questions; joins the question wording bridge"
}
},
{
"id": "dalenius_t",
"name": "Tore Dalenius",
"name_ru": "Туре Далениус",
"years": "1917–2002",
"wiki": "https://en.wikipedia.org/wiki/Tore_Dalenius",
"zone": "own_limits",
"idea": {
"en": "'Towards a methodology for statistical disclosure control' (1977): a published table may hide small cells on purpose, so that nobody can be identified from it.",
"ru": "«К методологии контроля раскрытия статистических данных» (1977): в опубликованной таблице малые ячейки могут быть скрыты намеренно, чтобы по ней нельзя было опознать человека.",
"de": "„Towards a methodology for statistical disclosure control“ (1977): Eine veröffentlichte Tabelle kann kleine Zellen absichtlich verbergen, damit niemand erkennbar wird."
},
"rule": "A dash, star or blank in a table may be a deliberately hidden small count, not a zero; say which it is before using the figure.",
"needs": {
"code": "needs_idea",
"note": "which of our official tables carry suppression marks (Destatis, Eurostat) and how a parser reads them; joins the suppressed small cell bridge"
}
},
{
"id": "labov_w",
"name": "William Labov",
"name_ru": "Уильям Лабов",
"years": "1927–2024",
"wiki": "https://en.wikipedia.org/wiki/William_Labov",
"zone": "look_alike",
"idea": {
"en": "Martha's Vineyard study (1963) and New York City study (1966): differences between age groups at one moment (apparent time) are not yet change over time; real time needs the same group measured again.",
"ru": "Исследование Мартас-Винъярд (1963) и нью-йоркское (1966): различия между возрастными группами в один момент («кажущееся время») ещё не изменение во времени; для реального времени ту же группу нужно измерить снова.",
"de": "Martha’s-Vineyard-Studie (1963) und New-York-Studie (1966): Unterschiede zwischen Altersgruppen zu einem Zeitpunkt (scheinbare Zeit) sind noch kein Wandel; echte Zeit braucht eine erneute Messung derselben Gruppe."
},
"rule": "Before writing that something changed over years, check that the same group was measured twice, not two different groups once.",
"needs": {
"code": "needs_idea",
"note": "headlines that infer a trend from one cross-section of groups; joins the apparent versus real bridge with the source-ageing check; no number yet"
}
},
{
"id": "dornbusch_r",
"name": "Rudi Dornbusch",
"name_ru": "Рюдигер Дорнбуш",
"years": "1942–2002",
"wiki": "https://en.wikipedia.org/wiki/Rudi_Dornbusch",
"zone": "side_effects",
"idea": {
"en": "'Expectations and Exchange-Rate Dynamics' (1976): after a shock, a fast-moving price (an exchange rate) first overshoots its final level and then drifts back while slow prices (goods, wages) catch up.",
"ru": "«Ожидания и динамика обменного курса» (1976): после шока быстро меняющаяся цена (курс) сначала перелетает свой итоговый уровень и затем возвращается, пока медленные цены (товары, зарплаты) догоняют.",
"de": "„Expectations and Exchange-Rate Dynamics“ (1976): Nach einem Schock schießt ein schneller Preis (Wechselkurs) über sein Endniveau hinaus und läuft zurück, während langsame Preise nachziehen."
},
"rule": "A big first move in a fast number may be an overshoot; wait for the slow numbers before calling it the new level.",
"needs": {
"code": "needs_idea",
"note": "a fast series (radar index) and a slow series for the same topic to see overshoot then return; joins the spiral or bounce bridge, waits for its history from 14.12"
}
},
{
"id": "locard_e",
"name": "Edmond Locard",
"name_ru": "Эдмон Локар",
"years": "1877–1966",
"wiki": "https://en.wikipedia.org/wiki/Edmond_Locard",
"zone": "one_model",
"idea": {
"en": "'L'enquête criminelle et les méthodes scientifiques' (1920): every contact leaves a trace, so whoever copies something carries a trace of what was copied.",
"ru": "«L'enquête criminelle et les méthodes scientifiques» (1920): каждый контакт оставляет след, поэтому тот, кто копирует, уносит след того, что скопировал.",
"de": "„L'enquête criminelle et les méthodes scientifiques“ (1920): Jeder Kontakt hinterlässt eine Spur; wer etwas übernimmt, trägt eine Spur des Übernommenen."
},
"rule": "When several outlets say the same thing, look for the trace of the copy (shared wording, shared first source) before counting them as independent.",
"needs": {
"code": "needs_idea",
"note": "per same-event group of 3+ headlines: rare words or word pairs that two outlets share beyond what the topic needs, with the order of first appearance; radar feeds, every 30 minutes; joins the copy-trace bridge; not computed yet"
}
},
{
"id": "bertillon_a",
"name": "Alphonse Bertillon",
"name_ru": "Альфонс Бертильон",
"years": "1853–1914",
"wiki": "https://en.wikipedia.org/wiki/Alphonse_Bertillon",
"zone": "look_alike",
"idea": {
"en": "'Identification anthropométrique' (1893): one measurement is not enough to tell two people apart; a combination of several independent measurements is.",
"ru": "«Identification anthropométrique» (1893): одного измерения мало, чтобы отличить двоих; различает сочетание нескольких независимых измерений.",
"de": "„Identification anthropométrique“ (1893): Ein einzelnes Maß reicht nicht, um zwei Personen zu unterscheiden; erst die Kombination mehrerer unabhängiger Maße."
},
"rule": "Do not call two reports the same (or different) on one feature; compare several independent ones: time, wording, first source.",
"needs": {
"code": "needs_idea",
"note": "a match of two headlines on several independent features at once (publication time, shared rare words, first source named); joins the copy-trace bridge; not computed yet"
}
},
{
"id": "herdan_g",
"name": "Gustav Herdan",
"name_ru": "Густав Хердан",
"years": "1897–1968",
"wiki": "https://de.wikipedia.org/wiki/Gustav_Herdan",
"zone": "look_alike",
"idea": {
"en": "'Type-Token Mathematics' (1960): the number of different words grows with text length by a power law (later called Heaps' or Herdan's law); a text with fewer different words than its length predicts is repeating itself.",
"ru": "«Type-Token Mathematics» (1960): число разных слов растёт с длиной текста по степенному закону (позже — закон Хипса, или Хердана); текст с меньшим числом разных слов, чем даёт длина, повторяет сам себя.",
"de": "„Type-Token Mathematics“ (1960): Die Zahl verschiedener Wörter wächst mit der Textlänge nach einem Potenzgesetz (später Heaps- oder Herdan-Gesetz); wenig verschiedene Wörter für die Länge bedeuten Wiederholung."
},
"rule": "If many headlines about one event use far fewer different words than their number predicts, say they look like copies.",
"needs": {
"code": "needs_idea",
"note": "per same-event group: distinct words against all words, compared with the fitted power law of all radar headlines (Herdan-Heaps); joins the same-words bridge; not computed yet"
}
},
{
"id": "undeutsch_u",
"name": "Udo Undeutsch",
"name_ru": "Удо Ундойч",
"years": "1917–2013",
"wiki": "https://de.wikipedia.org/wiki/Udo_Undeutsch",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Forensische Psychologie' (1967): the Undeutsch hypothesis: an account of something really experienced differs in quality (concrete detail, context, unexpected particulars) from an invented one.",
"ru": "«Forensische Psychologie» (1967): гипотеза Ундойча: рассказ о действительно пережитом отличается по качеству (конкретные детали, контекст, неожиданные частности) от выдуманного.",
"de": "„Forensische Psychologie“ (1967): Undeutsch-Hypothese: Der Bericht über Erlebtes unterscheidet sich in der Qualität (konkrete Einzelheiten, Zusammenhang, unerwartete Details) vom erfundenen."
},
"rule": "Count concrete checkable details (who, where, when, how much) and say it as a count, never as a verdict that someone lies.",
"needs": {
"code": "needs_idea",
"note": "per headline: count of concrete details (named person, place, time, figure) against vague wording; may already be partly covered by the checkability line of the passport (Frankfurt): compare first; never a verdict that someone lies"
}
},
{
"id": "le_bon_g",
"name": "Gustave Le Bon",
"name_ru": "Гюстав Лебон",
"years": "1841–1931",
"wiki": "https://en.wikipedia.org/wiki/Gustave_Le_Bon",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Psychologie des foules' (1895): a crowd takes a claim on through bare affirmation, repetition and contagion, not through proof.",
"ru": "«Psychologie des foules» (1895): толпа принимает утверждение через простое утверждение, повторение и заражение, а не через доказательства.",
"de": "„Psychologie des foules“ (1895): Eine Menge übernimmt eine Behauptung durch bloße Behauptung, Wiederholung und Ansteckung, nicht durch Beweis."
},
"rule": "Repetition across outlets is not proof: ask what was added between the first and the tenth telling.",
"needs": {
"code": "covered",
"note": "the Kasperson sensor already shows which stories were repeated by many outlets; the rule adds: repetition is not proof; bridge familiar_true",
"covered_by": "kasperson"
}
},
{
"id": "walton_d",
"name": "Douglas Walton",
"name_ru": "Дуглас Уолтон",
"years": "1942–2020",
"wiki": "https://en.wikipedia.org/wiki/Douglas_N._Walton",
"zone": "one_model",
"idea": {
"en": "'Appeal to Expert Opinion' (1997): an argument from an expert is presumptive and is tested with critical questions: is the expert named, in this field, do other experts agree, is there evidence.",
"ru": "«Appeal to Expert Opinion» (1997): довод «так сказал эксперт» — презумпция, которую проверяют критическими вопросами: назван ли эксперт, его ли это область, согласны ли другие, есть ли доказательства.",
"de": "„Appeal to Expert Opinion“ (1997): Das Expertenargument ist eine Vermutung und wird mit kritischen Fragen geprüft: Ist der Experte genannt, im Fach, stimmen andere zu, gibt es Belege."
},
"rule": "When the only support is \"an expert says\", name what is missing: the name, the field, the second opinion, the evidence.",
"needs": {
"code": "needs_idea",
"note": "headlines that rest on \"an expert / analyst / official says\" without a name: share of them, by outlet; extends the evidential word rules of the Searle sensor; joins the expert-questions bridge; not computed yet"
}
},
{
"id": "tullock_g",
"name": "Gordon Tullock",
"name_ru": "Гордон Таллок",
"years": "1922–2014",
"wiki": "https://en.wikipedia.org/wiki/Gordon_Tullock",
"zone": "side_effects",
"idea": {
"en": "'The Politics of Bureaucracy' (1965): in a chain of levels, information is changed a little at each step, so what reaches the top differs from what was said at the bottom.",
"ru": "«The Politics of Bureaucracy» (1965): в цепочке ступеней сведения чуть меняются на каждом шаге, поэтому до верха доходит не то, что сказали внизу.",
"de": "„The Politics of Bureaucracy“ (1965): In einer Kette von Ebenen verändert sich die Information bei jedem Schritt etwas; oben kommt nicht an, was unten gesagt wurde."
},
"rule": "The longer the chain of retellings, the less the last version says about the first; go back to the first one.",
"needs": {
"code": "covered",
"note": "the Kasperson sensor already counts retellings of a story; the rule adds: the longer the chain, the more the last version drifts from the first; bridge amplification",
"covered_by": "kasperson"
}
},
{
"id": "duncan_od",
"name": "Otis Dudley Duncan",
"name_ru": "Отис Дадли Дункан",
"years": "1921–2004",
"wiki": "https://en.wikipedia.org/wiki/Otis_Dudley_Duncan",
"zone": "one_model",
"idea": {
"en": "With Beverly Duncan, 'A Methodological Analysis of Segregation Indices' (1955): the index of dissimilarity D is the share of one group that would have to move to make two distributions equal.",
"ru": "С Беверли Дункан, «A Methodological Analysis of Segregation Indices» (1955): индекс несходства D — доля одной группы, которую пришлось бы переместить, чтобы два распределения стали одинаковыми.",
"de": "Mit Beverly Duncan, „A Methodological Analysis of Segregation Indices“ (1955): Der Unähnlichkeitsindex D ist der Anteil einer Gruppe, der umziehen müsste, damit zwei Verteilungen gleich werden."
},
"rule": "To say two groups of outlets cover different things, give D: the share of attention that would have to move to make them equal.",
"needs": {
"code": "needs_idea",
"note": "a topic label per headline (feed section or keyword groups) for 7 days; D = half the sum of absolute differences of topic shares between two groups of outlets (state media against the rest); radar feeds, daily; sensor candidate, needs the owner yes"
}
},
{
"id": "bass_f",
"name": "Frank Bass",
"name_ru": "Фрэнк Басс",
"years": "1926–2006",
"wiki": "https://en.wikipedia.org/wiki/Frank_Bass",
"zone": "side_effects",
"idea": {
"en": "'A New Product Growth Model for Consumer Durables' (1969): spread has two parts, those who act on their own (innovation) and those who follow others already acting (imitation); the curve shows which dominates.",
"ru": "«A New Product Growth Model for Consumer Durables» (1969): распространение складывается из тех, кто действует сам (новаторы), и тех, кто идёт за уже действующими (подражатели); кривая показывает, что преобладает.",
"de": "„A New Product Growth Model for Consumer Durables“ (1969): Die Verbreitung besteht aus Eigenhandelnden (Innovation) und Nachahmern; die Kurve zeigt, was überwiegt."
},
"rule": "For a story that spread fast, say how many outlets found it themselves and how many followed.",
"needs": {
"code": "needs_idea",
"note": "per fast-spreading story: outlets in order of first appearance; share that appeared after the first three (followers) against the first three; radar feeds, every 30 minutes; not computed yet"
}
},
{
"id": "cressey_d",
"name": "Donald Cressey",
"name_ru": "Дональд Крессей",
"years": "1919–1987",
"wiki": "https://en.wikipedia.org/wiki/Donald_Cressey",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Other People's Money' (1953): interviews with embezzlers: trusted people steal when three things meet — a pressure they cannot share, an opportunity and a way to justify it (later called the fraud triangle).",
"ru": "«Other People's Money» (1953): интервью с растратчиками: доверенные люди воруют, когда сходятся три вещи — давление, которым не с кем поделиться, возможность и способ оправдать себя (позже «треугольник мошенничества»).",
"de": "„Other People's Money“ (1953): Interviews mit Veruntreuern: Vertrauenspersonen stehlen, wenn drei Dinge zusammenkommen — ein nicht teilbarer Druck, eine Gelegenheit und eine Rechtfertigung (später „Betrugsdreieck“)."
},
"rule": "A fraud story is plausible only if it names pressure, opportunity and excuse; say which of the three the article gives and which is missing.",
"needs": {
"code": "needs_idea",
"note": "crime-desk items with fraud or embezzlement words: which of pressure, opportunity and excuse the text names (word rules in English, German, Russian); not computed yet"
}
},
{
"id": "vansina_j",
"name": "Jan Vansina",
"name_ru": "Ян Вансина",
"years": "1929–2017",
"wiki": "https://en.wikipedia.org/wiki/Jan_Vansina",
"zone": "stale_data",
"idea": {
"en": "'De la tradition orale' (1961), later 'Oral Tradition as History' (1985): an oral tale is shaped by the present of the teller and its listeners; to use it as a source, ask who told it, when, and what the present needed from it.",
"ru": "«De la tradition orale» (1961), позже «Oral Tradition as History» (1985): устный рассказ формируется настоящим рассказчика и слушателей; чтобы взять его как источник, спроси, кто рассказал, когда и что было нужно настоящему.",
"de": "„De la tradition orale“ (1961), später „Oral Tradition as History“ (1985): Eine mündliche Erzählung wird von der Gegenwart von Erzähler und Hörern geformt; als Quelle fragt man, wer sie wann erzählte und was die Gegenwart brauchte."
},
"rule": "An old story retold today is a story shaped by today: ask when it was first told and what has changed around it.",
"needs": {
"code": "needs_idea",
"note": "first appearance of a story in our radar history against today, and what changed around it; needs the history to grow; joins the old-story-retold bridge"
}
},
{
"id": "goody_j",
"name": "Jack Goody",
"name_ru": "Джек Гуди",
"years": "1919–2015",
"wiki": "https://en.wikipedia.org/wiki/Jack_Goody",
"zone": "stale_data",
"idea": {
"en": "With Ian Watt, 'The Consequences of Literacy' (1963): in oral cultures what no longer suits the present is forgotten and the rest is told as if it had always been so; writing lets a later reader check what was said before.",
"ru": "С Иэном Уоттом, «The Consequences of Literacy» (1963): в устных культурах то, что не подходит настоящему, забывается, а остальное рассказывают так, будто так было всегда; письмо позволяет позднему читателю сверить с тем, что говорили раньше.",
"de": "Mit Ian Watt, „The Consequences of Literacy“ (1963): In mündlichen Kulturen wird vergessen, was nicht zur Gegenwart passt; der Rest wird erzählt, als sei es immer so gewesen; Schrift erlaubt späteren Lesern den Abgleich."
},
"rule": "Check the retelling against the written first version; do not trust that it has always been told this way.",
"needs": {
"code": "needs_idea",
"note": "a retelling compared with the first written version (first-seen headline of the same story); needs the history to grow; joins the old-story-retold bridge"
}
},
{
"id": "halbwachs_m",
"name": "Maurice Halbwachs",
"name_ru": "Морис Хальбвакс",
"years": "1877–1945",
"wiki": "https://en.wikipedia.org/wiki/Maurice_Halbwachs",
"zone": "stale_data",
"idea": {
"en": "'Les cadres sociaux de la mémoire' (1925): memory of the past is rebuilt inside the frames of the present; an old event is retold in today's names and concerns, and the marks of its own time drop out.",
"ru": "«Les cadres sociaux de la mémoire» (1925): память о прошлом перестраивается в рамках настоящего; старое событие пересказывают сегодняшними названиями и заботами, а приметы его времени выпадают.",
"de": "„Les cadres sociaux de la mémoire“ (1925): Die Erinnerung wird im Rahmen der Gegenwart neu gebaut; ein altes Ereignis wird mit heutigen Namen und Anliegen erzählt, die Merkmale seiner Zeit fallen weg."
},
"rule": "A retold old story may carry today's names for things that did not exist then: look for the anachronism before you trust the date.",
"needs": {
"code": "needs_idea",
"note": "names of institutions, tariffs, currencies or routes in a retold story that did not exist on the date of its first appearance; needs the first-seen record and a list of dated names; joins the old-story-retold bridge; not computed yet"
}
},
{
"id": "wagenaar_wa",
"name": "Willem Albert Wagenaar",
"name_ru": "Виллем Альберт Вагенаар",
"years": "1941–2011",
"wiki": "https://en.wikipedia.org/wiki/Willem_Albert_Wagenaar",
"zone": "stale_data",
"idea": {
"en": "Study of his own autobiographical memory over six years (1986): of what, who, where and when, the date of an event was the detail least often kept; a retelling without a document may carry a wrong date.",
"ru": "Исследование собственной автобиографической памяти за шесть лет (1986): из «что, кто, где, когда» хуже всего сохранялась дата события; пересказ без документа может нести неверную дату.",
"de": "Studie zum eigenen autobiografischen Gedächtnis über sechs Jahre (1986): Von Was, Wer, Wo und Wann blieb das Datum am schlechtesten erhalten; eine Nacherzählung ohne Dokument kann ein falsches Datum tragen."
},
"rule": "When a retelling has no dated document behind it, say the date is the weakest part and check it against the first record.",
"needs": {
"code": "needs_idea",
"note": "a retelling that gives a date: difference between that date and the date of the first-seen record of the same story; needs the history to grow; joins the old-story-retold bridge"
}
},
{
"id": "maas_p",
"name": "Paul Maas",
"name_ru": "Пауль Маас",
"years": "1880–1964",
"wiki": "https://en.wikipedia.org/wiki/Paul_Maas_(classical_scholar)",
"zone": "one_model",
"idea": {
"en": "'Textkritik' (1927): when two texts share the same specific error, they come from one common source; shared errors, not shared correct wording, show kinship, and a copy adds errors of its own.",
"ru": "«Textkritik» (1927): когда у двух текстов одна и та же частная ошибка, они восходят к общему источнику; родство показывают общие ошибки, а не общие верные слова, и копия добавляет собственные.",
"de": "„Textkritik“ (1927): Teilen zwei Texte denselben besonderen Fehler, stammen sie aus einer gemeinsamen Quelle; Verwandtschaft zeigen gemeinsame Fehler, nicht gemeinsame richtige Wörter; die Kopie fügt eigene hinzu."
},
"rule": "Five sites with the same typo are one source, not five: count shared errors before you count confirmations.",
"needs": {
"code": "needs_idea",
"note": "per same-event group: odd spellings, wrong numbers or wrong names that two or more outlets share, with the earliest outlet; radar feeds, every 30 minutes; joins the copy-trace bridge; not computed yet"
}
},
{
"id": "ellegard_a",
"name": "Alvar Ellegård",
"name_ru": "Альвар Эллегорд",
"years": "1919–2008",
"wiki": "https://en.wikipedia.org/wiki/Alvar_Elleg%C3%A5rd",
"zone": "rumour_vs_fact",
"idea": {
"en": "'A Statistical Method for Determining Authorship: The Junius Letters, 1769–1772' (1962): an author or a source shows in words he uses much more (plus words) or much less (minus words) than a reference body of texts.",
"ru": "«A Statistical Method for Determining Authorship: The Junius Letters, 1769–1772» (1962): автора или источник выдают слова, которые он употребляет заметно чаще (плюс-слова) или реже (минус-слова), чем эталонный корпус текстов.",
"de": "„A Statistical Method for Determining Authorship: The Junius Letters, 1769–1772“ (1962): Ein Autor oder eine Quelle verrät sich durch Wörter, die er viel öfter (Plus-Wörter) oder viel seltener (Minus-Wörter) nutzt als ein Vergleichskorpus."
},
"rule": "If several reports share unusual words that the rest of the news does not use, say they probably come from one text.",
"needs": {
"code": "needs_idea",
"note": "per same-event group: words in a headline much more frequent than in all radar headlines (ratio above 2); two outlets sharing several such words are flagged as one text; joins the copy-trace bridge; not computed yet"
}
},
{
"id": "svartvik_j",
"name": "Jan Svartvik",
"name_ru": "Ян Свартвик",
"years": "1931–2024",
"wiki": "https://en.wikipedia.org/wiki/Jan_Svartvik",
"zone": "look_alike",
"idea": {
"en": "'The Evans Statements: A Case for Forensic Linguistics' (1968): the grammar of a statement can show that parts of it were written by another hand than the person it is attributed to.",
"ru": "«The Evans Statements: A Case for Forensic Linguistics» (1968): по грамматике показания можно увидеть, что часть написана другой рукой, а не тем, кому её приписывают.",
"de": "„The Evans Statements: A Case for Forensic Linguistics“ (1968): An der Grammatik einer Aussage lässt sich erkennen, dass Teile von anderer Hand stammen als von der Person, der sie zugeschrieben werden."
},
"rule": "When a quoted statement changes style inside, say that parts may come from another writer; it is a sign to check, not a verdict.",
"needs": {
"code": "needs_idea",
"note": "quoted statements: a change of style inside one quote (sentence length, inversion, time format); needs a source with full quotes, radar headlines are too short; joins the copy-trace bridge as a flag to check, not a verdict"
}
},
{
"id": "sutherland_eh",
"name": "Edwin Sutherland",
"name_ru": "Эдвин Сазерленд",
"years": "1883–1950",
"wiki": "https://en.wikipedia.org/wiki/Edwin_Sutherland",
"zone": "rumour_vs_fact",
"idea": {
"en": "'White Collar Crime' (1949): offences by people in respected jobs follow learned, repeated patterns, so a new case is best read against the known earlier cases.",
"ru": "«White Collar Crime» (1949): правонарушения людей на уважаемых должностях идут по выученным, повторяющимся схемам, поэтому новый случай лучше читать на фоне известных прежних.",
"de": "„White Collar Crime“ (1949): Delikte von Personen in angesehenen Berufen folgen gelernten, wiederholten Mustern; ein neuer Fall wird am besten an bekannten früheren gelesen."
},
"rule": "Say which earlier case this one resembles and how; do not call a scheme new before you have looked for the old one.",
"needs": {
"code": "needs_idea",
"note": "crime-desk items with fraud or embezzlement words matched to earlier items by scheme words (same trick, same kind of victim); needs the crime-desk history to grow; joins the fraud-conditions bridge"
}
},
{
"id": "shaw_dl",
"name": "Donald Lewis Shaw",
"name_ru": "Дональд Льюис Шоу",
"years": "1936–2021",
"wiki": "https://en.wikipedia.org/wiki/Donald_Lewis_Shaw",
"zone": "one_model",
"idea": {
"en": "With Maxwell McCombs, 'The Agenda-Setting Function of Mass Media' (1972): the order of topics in the media matches the order that people give; compared as rank order of topics between two sets.",
"ru": "С Максвеллом Маккомбсом, «The Agenda-Setting Function of Mass Media» (1972): порядок тем в СМИ совпадает с порядком, который называют люди; сравнение — по ранговому порядку тем в двух наборах.",
"de": "Mit Maxwell McCombs, „The Agenda-Setting Function of Mass Media“ (1972): Die Reihenfolge der Themen in den Medien deckt sich mit der, die Menschen nennen; verglichen wird die Rangordnung der Themen in zwei Mengen."
},
"rule": "To say two groups of outlets set different agendas, compare the rank order of their topics and give the number.",
"needs": {
"code": "needs_idea",
"note": "a topic label per headline for 7 days; Spearman rank correlation of topic order between state media and the rest; sensor candidate with the Duncan index, needs the owner yes; joins the outlet-topic-gap bridge"
}
},
{
"id": "hagerstrand_t",
"name": "Torsten Hägerstrand",
"name_ru": "Торстен Хегерстранд",
"years": "1916–2004",
"wiki": "https://en.wikipedia.org/wiki/Torsten_H%C3%A4gerstrand",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Innovationsförloppet ur korologisk synpunkt' (1953): a new thing spreads by contact, nearby places first, and the lag grows with distance from the source.",
"ru": "«Innovationsförloppet ur korologisk synpunkt» (1953): новое распространяется через контакты, сначала ближние места, а задержка растёт с расстоянием от источника.",
"de": "„Innovationsförloppet ur korologisk synpunkt“ (1953): Neues breitet sich über Kontakte aus, zuerst nahe Orte, und die Verzögerung wächst mit der Entfernung von der Quelle."
},
"rule": "If a story reached far outlets before near ones, ask why: a normal spread goes by neighbours first, so a jump over distance points to a shared feed.",
"needs": {
"code": "needs_idea",
"note": "per same-event group: delay of each later outlet after the first, against the home country and language of the outlets; needs a list of outlet countries; joins the copy-wave bridge; not computed yet"
}
},
{
"id": "kruskal_w",
"name": "William Kruskal",
"name_ru": "Уильям Краскел",
"years": "1919–2005",
"wiki": "https://en.wikipedia.org/wiki/William_Kruskal",
"zone": "one_model",
"idea": {
"en": "With W. Allen Wallis, 'Use of Ranks in One-Criterion Variance Analysis' (1952): to ask whether several groups differ, compare the ranks of their values, not the size of the numbers.",
"ru": "С У. Алленом Уоллисом, «Use of Ranks in One-Criterion Variance Analysis» (1952): чтобы понять, различаются ли несколько групп, сравнивай ранги их значений, а не величину чисел.",
"de": "Mit W. Allen Wallis, „Use of Ranks in One-Criterion Variance Analysis“ (1952): Um zu prüfen, ob mehrere Gruppen sich unterscheiden, vergleiche die Ränge ihrer Werte, nicht die Größe der Zahlen."
},
"rule": "When outlets give different numbers for one event, say how far apart they are and how many outlets stand behind each; do not average them.",
"needs": {
"code": "needs_idea",
"note": "per same-event group of 3+ outlets whose headlines carry a number with the same unit (minutes, euros, counts): the spread of the numbers by outlet and how many outlets stand behind each value; no test statistic until we see how often such groups occur; joins the numbers-differ bridge"
}
},
{
"id": "jaynes_et",
"name": "Edwin T. Jaynes",
"name_ru": "Эдвин Т. Джейнс",
"years": "1922–1998",
"wiki": "https://en.wikipedia.org/wiki/Edwin_Thompson_Jaynes",
"zone": "one_model",
"idea": {
"en": "'Information Theory and Statistical Mechanics' (1957): among all versions that fit what you know, take the one that assumes the least; do not add certainty the evidence does not give.",
"ru": "«Information Theory and Statistical Mechanics» (1957): из всех версий, согласных с тем, что известно, бери ту, что предполагает меньше всего; не добавляй уверенности, которой не даёт свидетельство.",
"de": "„Information Theory and Statistical Mechanics“ (1957): Unter allen Versionen, die zum Bekannten passen, nimm die, die am wenigsten annimmt; füge keine Sicherheit hinzu, die der Beleg nicht gibt."
},
"rule": "When versions disagree, keep the spread in your answer and do not pick one version above what the evidence fixes.",
"needs": {
"code": "needs_idea",
"note": "same groups as the Kruskal card: Shannon entropy of the distribution of reported values across outlets (one value = 0, many values = high); joins the numbers-differ bridge"
}
},
{
"id": "weitzman_ml",
"name": "Martin Weitzman",
"name_ru": "Мартин Вейцман",
"years": "1942–2019",
"wiki": "https://en.wikipedia.org/wiki/Martin_Weitzman",
"zone": "answer_cost",
"idea": {
"en": "'Optimal Search for the Best Alternative' (Econometrica, 1979): give each unopened option a reservation value, open them in that order, and stop when the best found beats every value that is left.",
"ru": "«Optimal Search for the Best Alternative» (Econometrica, 1979): дай каждому неоткрытому варианту резервную ценность, открывай по её порядку и остановись, когда лучшее найденное выше всех оставшихся.",
"de": "„Optimal Search for the Best Alternative“ (Econometrica, 1979): Gib jeder ungeöffneten Option einen Reservationswert, öffne sie in dieser Reihenfolge und höre auf, wenn das beste Gefundene jeden übrigen Wert übertrifft."
},
"rule": "Check first the source most likely to change your answer, and stop when the answer in hand beats what the unchecked sources could add.",
"needs": {
"code": "needs_idea",
"note": "per story: how much the answer moved after each added source against the time that source costs; needs the check order stored; joins the when-to-stop-reading bridge; not computed yet"
}
},
{
"id": "mendenhall_tc",
"name": "Thomas Corwin Mendenhall",
"name_ru": "Томас Корвин Менденхолл",
"years": "1841–1924",
"wiki": "https://en.wikipedia.org/wiki/Thomas_Corwin_Mendenhall",
"zone": "rumour_vs_fact",
"idea": {
"en": "'The Characteristic Curves of Composition' (Science, 1887): count how many words of each length a text uses; the curve of one author stays steady, so a different curve hints at another hand.",
"ru": "«The Characteristic Curves of Composition» (Science, 1887): считай, сколько слов каждой длины в тексте; кривая одного автора устойчива, поэтому иная кривая намекает на другую руку.",
"de": "„The Characteristic Curves of Composition“ (Science, 1887): Zähle, wie viele Wörter jeder Länge ein Text nutzt; die Kurve eines Autors bleibt stabil, eine andere Kurve deutet auf eine andere Hand."
},
"rule": "A text that does not fit the usual word-length curve of its feed may come from another hand; flag it to check, not as a verdict.",
"needs": {
"code": "covered",
"note": "the Mendenhall sensor (/api/v1/mendenhall) shows, per outlet, the word-length distance of its last 24 h of headlines from its own other days and the ratio to its usual spread",
"covered_by": "mendenhall"
}
},
{
"id": "markov_a",
"name": "Andrey Markov",
"name_ru": "Андрей Марков",
"years": "1856–1922",
"wiki": "https://en.wikipedia.org/wiki/Andrey_Markov",
"zone": "rumour_vs_fact",
"idea": {
"en": "Markov chains (from 1906; 1913 study of the text of 'Eugene Onegin'): in a chain the next state depends on the present one, and the transitions between states can be counted as a matrix.",
"ru": "Цепи Маркова (с 1906; исследование текста «Евгения Онегина», 1913): в цепи следующее состояние зависит от нынешнего, а переходы между состояниями считаются матрицей.",
"de": "Markow-Ketten (ab 1906; Untersuchung des Textes „Eugen Onegin“, 1913): In einer Kette hängt der nächste Zustand vom jetzigen ab, die Übergänge lassen sich als Matrix zählen."
},
"rule": "To see who follows whom, count how often outlet B comes right after outlet A across many events, not only who was first once.",
"needs": {
"code": "needs_idea",
"note": "per same-event group: the order of outlets by first-seen time; the matrix of how often outlet B follows outlet A directly over 30 days; needs the history to grow; joins the copy-wave bridge; not computed yet"
}
},
{
"id": "mansfield_e",
"name": "Edwin Mansfield",
"name_ru": "Эдвин Мэнсфилд",
"years": "1930–1997",
"wiki": "https://en.wikipedia.org/wiki/Edwin_Mansfield",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Technical Change and the Rate of Imitation' (Econometrica, 1961): imitation speeds up as more have already adopted, and slows when adopting is costly.",
"ru": "«Technical Change and the Rate of Imitation» (Econometrica, 1961): подражание ускоряется, чем больше уже переняли, и замедляется, когда перенимать дорого.",
"de": "„Technical Change and the Rate of Imitation“ (Econometrica, 1961): Nachahmung beschleunigt sich, je mehr schon übernommen haben, und bremst, wenn die Übernahme teuer ist."
},
"rule": "A story picked up by almost every outlet within hours is spreading by imitation: do not count each pick-up as new evidence.",
"needs": {
"code": "needs_idea",
"note": "per same-event group of 4+ outlets: share of outlets that had picked up the story against hours since the first outlet; fit of a logistic curve; joins the copy-wave bridge; not computed yet"
}
},
{
"id": "guiraud_p",
"name": "Pierre Guiraud",
"name_ru": "Пьер Гиро",
"years": "1912–1983",
"wiki": "https://fr.wikipedia.org/wiki/Pierre_Guiraud",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Les caractères statistiques du vocabulaire' (1954): richness of vocabulary is the number of different words divided by the square root of the text length, so texts of different length can be compared.",
"ru": "«Les caractères statistiques du vocabulaire» (1954): богатство словаря — число разных слов, делённое на корень из длины текста, так что тексты разной длины можно сравнивать.",
"de": "„Les caractères statistiques du vocabulaire“ (1954): Wortschatzreichtum ist die Zahl verschiedener Wörter geteilt durch die Wurzel der Textlänge, so sind Texte verschiedener Länge vergleichbar."
},
"rule": "Compare vocabulary richness with V over the square root of length, not V over length, so a short batch can be set beside a long one.",
"needs": {
"code": "needs_idea",
"note": "per outlet: R = distinct words / square root of all words in the headlines of the last 24 h, against the same outlet 7-day baseline; radar feeds every 30 minutes; joins the wrong-hand bridge next to the Mendenhall distance"
}
},
{
"id": "muller_c",
"name": "Charles Muller",
"name_ru": "Шарль Мюллер",
"years": "1909–2015",
"wiki": "https://de.wikipedia.org/wiki/Charles_Muller_(Romanist)",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Initiation à la statistique linguistique' (1968): to compare the vocabulary of texts of different length, reduce them to one length with the expected number of distinct words (binomial reduction).",
"ru": "«Initiation à la statistique linguistique» (1968): чтобы сравнить словарь текстов разной длины, приведи их к одной длине через ожидаемое число разных слов (биномиальная редукция).",
"de": "„Initiation à la statistique linguistique“ (1968): Um den Wortschatz verschieden langer Texte zu vergleichen, bringe sie über die erwartete Zahl verschiedener Wörter auf eine Länge (binomiale Reduktion)."
},
"rule": "Before you say one batch uses fewer different words than another, bring both to the same length.",
"needs": {
"code": "needs_idea",
"note": "per outlet: expected number of distinct words at a fixed length (binomial reduction) of the last 24 h against its 7-day baseline; needs the stored word counts; joins the wrong-hand bridge; not computed yet"
}
},
{
"id": "wilcoxon_f",
"name": "Frank Wilcoxon",
"name_ru": "Фрэнк Уилкоксон",
"years": "1892–1965",
"wiki": "https://en.wikipedia.org/wiki/Frank_Wilcoxon",
"zone": "one_model",
"idea": {
"en": "'Individual Comparisons by Ranking Methods' (Biometrics Bulletin, 1945): to compare two groups of numbers, rank all values together and add up the ranks of one group; no assumption about the shape of the numbers.",
"ru": "«Individual Comparisons by Ranking Methods» (Biometrics Bulletin, 1945): чтобы сравнить две группы чисел, ранжируй все значения вместе и сложи ранги одной группы; о форме распределения ничего не предполагается.",
"de": "„Individual Comparisons by Ranking Methods“ (Biometrics Bulletin, 1945): Um zwei Zahlengruppen zu vergleichen, ordne alle Werte gemeinsam und addiere die Ränge einer Gruppe; über die Form der Verteilung wird nichts angenommen."
},
"rule": "When primary sources and re-reporters give different numbers, compare their ranks and say so; with few numbers say that the sample is small.",
"needs": {
"code": "needs_idea",
"note": "per same-event group with numbers of the same unit from a primary source and from re-reporting outlets: rank-sum statistic; needs groups of 3+ numbers per side; joins the numbers-differ bridge; not computed yet"
}
},
{
"id": "lempel_a",
"name": "Abraham Lempel",
"name_ru": "Авраам Лемпель",
"years": "1936–2023",
"wiki": "https://en.wikipedia.org/wiki/Abraham_Lempel",
"zone": "stale_data",
"idea": {
"en": "With Jacob Ziv, 'A Universal Algorithm for Sequential Data Compression' (1977): a text can be written as pointers to what came before plus a few new pieces; the number of new pieces shows how much of it is new.",
"ru": "С Яковом Зивом, «A Universal Algorithm for Sequential Data Compression» (1977): текст можно записать ссылками на то, что было раньше, и немногими новыми кусками; число новых кусков показывает, сколько в нём нового.",
"de": "Mit Jacob Ziv, „A Universal Algorithm for Sequential Data Compression“ (1977): Ein Text lässt sich als Verweise auf Früheres plus wenige neue Stücke schreiben; die Zahl neuer Stücke zeigt, wie viel neu ist."
},
"rule": "A headline built almost only from phrases the archive already holds adds little that is new: say it repeats earlier reports.",
"needs": {
"code": "needs_idea",
"note": "per new headline: share of its phrases (word 3-grams) already in the radar archive of the last 30 days; radar feeds every 30 minutes; joins the old-story-retold bridge; not computed yet"
}
},
{
"id": "utsu_t",
"name": "Tokuji Utsu",
"name_ru": "Токудзи Уцу",
"years": "1928–2004",
"wiki": "https://en.wikipedia.org/wiki/Tokuji_Utsu",
"zone": "stale_data",
"idea": {
"en": "'A Statistical Study on the Occurrence of Aftershocks' (1961): the rate of aftershocks falls as K/(t+c)^p after the main shock; the exponent p differs between sequences and is estimated from the data.",
"ru": "«A Statistical Study on the Occurrence of Aftershocks» (1961): частота афтершоков падает как K/(t+c)^p после главного толчка; показатель p различается между сериями и оценивается по данным.",
"de": "„A Statistical Study on the Occurrence of Aftershocks“ (1961): Die Rate der Nachbeben fällt nach dem Hauptbeben wie K/(t+c)^p; der Exponent p unterscheidet sich je Serie und wird aus den Daten geschätzt."
},
"rule": "Fit the decay of a story to its own exponent; a rise that breaks that decay without a new main event is a new cause, not an echo.",
"needs": {
"code": "needs_idea",
"note": "per live story with 3+ outlets: count of new headlines per 30 minutes from the first one, fitted to K/(t+c)^p; needs 48 h of per-story counts; joins the story-spread-decay bridge, which waits for the Weibull history"
}
},
{
"id": "schlaifer_r",
"name": "Robert Schlaifer",
"name_ru": "Роберт Шлейфер",
"years": "1914–1994",
"wiki": "https://en.wikipedia.org/wiki/Robert_Schlaifer",
"zone": "answer_cost",
"idea": {
"en": "'Probability and Statistics for Business Decisions' (1959; with H. Raiffa, 'Applied Statistical Decision Theory', 1961): ask for more data only when the expected drop in loss from the answer is larger than the cost of asking.",
"ru": "«Probability and Statistics for Business Decisions» (1959; с Г. Райфой, «Applied Statistical Decision Theory», 1961): запрашивай больше данных, только когда ожидаемое снижение потерь от ответа больше цены вопроса.",
"de": "„Probability and Statistics for Business Decisions“ (1959; mit H. Raiffa, „Applied Statistical Decision Theory“, 1961): Frage nur dann nach mehr Daten, wenn der erwartete Verlustrückgang größer ist als die Kosten der Frage."
},
"rule": "Ask one more source only if what it could change in your answer is worth more than the time it costs.",
"needs": {
"code": "needs_idea",
"note": "per story: the change of the answer after each added source against the time that source costs; needs the check order stored; joins the when-to-stop-reading bridge; not computed yet"
}
},
{
"id": "barzel_y",
"name": "Yoram Barzel",
"name_ru": "Йорам Барцель",
"years": "1931–2022",
"wiki": "https://en.wikipedia.org/wiki/Yoram_Barzel",
"zone": "answer_cost",
"idea": {
"en": "'Measurement Cost and the Organization of Markets' (Journal of Law and Economics, 1982): where a quality is costly to measure, people rely on guarantees, brands and reputation instead of measuring it themselves.",
"ru": "«Measurement Cost and the Organization of Markets» (Journal of Law and Economics, 1982): где качество дорого измерять, люди полагаются на гарантии, марки и репутацию вместо собственного измерения.",
"de": "„Measurement Cost and the Organization of Markets“ (Journal of Law and Economics, 1982): Wo eine Qualität teuer zu messen ist, verlässt man sich auf Garantien, Marken und Ruf statt selbst zu messen."
},
"rule": "A source you cannot check cheaply is weighed by its track record; say that you rely on its record, not on a check.",
"needs": {
"code": "needs_idea",
"note": "per source: share of its claims later confirmed (track record) against how cheaply its claims can be checked; needs the follow-up history to grow; joins the cheap-to-say bridge; not computed yet"
}
},
{
"id": "luce_rd",
"name": "R. Duncan Luce",
"name_ru": "Р. Дункан Льюс",
"years": "1925–2012",
"wiki": "https://en.wikipedia.org/wiki/R._Duncan_Luce",
"zone": "one_model",
"idea": {
"en": "'Individual Choice Behavior' (1959): the choice axiom - the odds of choosing one option over another do not depend on which other options are on offer.",
"ru": "«Individual Choice Behavior» (1959): аксиома выбора - шансы выбрать один вариант вместо другого не зависят от того, какие ещё варианты предложены.",
"de": "„Individual Choice Behavior“ (1959): Das Wahlaxiom - die Chance, eine Option gegenüber einer anderen zu wählen, hängt nicht davon ab, welche weiteren Optionen angeboten werden."
},
"rule": "When you rank sources, check whether the order of two of them changes once a third is added; if it does, the ranking is not stable.",
"needs": {
"code": "needs_idea",
"note": "per radar pair of outlets A, B: share of stories where A is first, recomputed with and without a third outlet C; ranking stable if the ratio holds; needs the history; joins the who-leads-whom bridge, which waits for ~14.12"
}
},
{
"id": "burrows_jf",
"name": "John F. Burrows",
"name_ru": "Джон Ф. Бэрроуз",
"years": "1928–2019",
"wiki": "https://humanist.kdl.kcl.ac.uk/volume/33/493",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Delta: a Measure of Stylistic Difference and a Guide to Likely Authorship' (2002): the distance between two texts is the mean absolute difference of standardised frequencies of the most common words.",
"ru": "«Delta: a Measure of Stylistic Difference and a Guide to Likely Authorship» (2002): расстояние между текстами - средняя абсолютная разница стандартизованных частот самых частых слов.",
"de": "„Delta: a Measure of Stylistic Difference and a Guide to Likely Authorship“ (2002): Der Abstand zweier Texte ist die mittlere absolute Differenz standardisierter Häufigkeiten der häufigsten Wörter."
},
"rule": "A batch that sits far from its outlet's usual word habits is a reason to check the source, not a verdict on who wrote it.",
"needs": {
"code": "needs_idea",
"note": "per outlet: Delta between its last 24 h of headlines (z-scored frequencies of its 30 commonest words) and its own 7-day baseline; radar feeds every 30 minutes; joins the wrong-hand bridge next to the Mendenhall sensor; not computed yet"
}
},
{
"id": "bar_hillel_y",
"name": "Yehoshua Bar-Hillel",
"name_ru": "Иехошуа Бар-Хиллел",
"years": "1915–1975",
"wiki": "https://en.wikipedia.org/wiki/Yehoshua_Bar-Hillel",
"zone": "stale_data",
"idea": {
"en": "'Semantic Information' (1953, with R. Carnap): a statement carries more information the more possibilities it rules out; a statement that excludes nothing new says nothing.",
"ru": "«Semantic Information» (1953, с Р. Карнапом): утверждение несёт тем больше информации, чем больше возможностей оно исключает; утверждение, не исключающее ничего нового, ничего не сообщает.",
"de": "„Semantic Information“ (1953, mit R. Carnap): Eine Aussage trägt umso mehr Information, je mehr Möglichkeiten sie ausschließt; was nichts Neues ausschließt, sagt nichts."
},
"rule": "A retold old story that excludes nothing the first telling did not exclude adds no news; say so.",
"needs": {
"code": "needs_idea",
"note": "per retold headline: whether it excludes anything the first-seen headline of the same story did not (new numbers, names, places); needs the radar history to grow; joins the old-story-retold bridge"
}
},
{
"id": "jost_a",
"name": "Adolf Jost",
"name_ru": "Адольф Йост",
"years": "1874–1908",
"wiki": "https://de.wikipedia.org/wiki/Adolf_Jost",
"zone": "stale_data",
"idea": {
"en": "Jost's law (dissertation 1897, 'Die Assoziationsfestigkeit in ihrer Abhängigkeit von der Verteilung der Wiederholungen'): of two memories equally strong now, the older one decays more slowly.",
"ru": "Закон Йоста (диссертация 1897, «Die Assoziationsfestigkeit in ihrer Abhängigkeit von der Verteilung der Wiederholungen»): из двух одинаково сильных на сегодня следов памяти старый угасает медленнее.",
"de": "Jostsches Gesetz (Dissertation 1897, „Die Assoziationsfestigkeit in ihrer Abhängigkeit von der Verteilung der Wiederholungen“): Von zwei jetzt gleich starken Gedächtnisspuren verblasst die ältere langsamer."
},
"rule": "A story that has been around for days fades more slowly than one that appeared an hour ago; compare their ages, not only their current counts.",
"needs": {
"code": "needs_idea",
"note": "per story: age at first-seen against the pace of new headlines per hour; old stories should fade more slowly; needs 48 h of per-story counts; joins the story-spread-decay bridge, which waits for ~10.12"
}
},
{
"id": "damerau_fj",
"name": "Fred J. Damerau",
"name_ru": "Фред Дж. Дамерау",
"years": "1931–2009",
"wiki": "https://en.wikipedia.org/wiki/Frederick_J._Damerau",
"zone": "stale_data",
"idea": {
"en": "'A technique for computer detection and correction of spelling errors' (Communications of the ACM, 1964): most misspellings are one insertion, deletion, substitution or swap of two neighbouring letters away from the right word.",
"ru": "«A technique for computer detection and correction of spelling errors» (Communications of the ACM, 1964): большинство опечаток отстоят от верного слова на одну вставку, удаление, замену или перестановку двух соседних букв.",
"de": "„A technique for computer detection and correction of spelling errors“ (Communications of the ACM, 1964): Die meisten Tippfehler liegen eine Einfügung, Löschung, Ersetzung oder Vertauschung zweier Nachbarbuchstaben vom richtigen Wort entfernt."
},
"rule": "A headline that differs from its earlier version by one edit is a correction, not a new story; count edits before calling it new.",
"needs": {
"code": "needs_idea",
"note": "per same-event pair of headlines: Damerau-Levenshtein edit count between the earlier and the later wording; 1-2 edits = correction; radar feeds every 30 minutes; joins the revisions bridge; not computed yet"
}
},
{
"id": "fano_rm",
"name": "Robert M. Fano",
"name_ru": "Роберт М. Фано",
"years": "1917–2016",
"wiki": "https://en.wikipedia.org/wiki/Robert_Fano",
"zone": "answer_cost",
"idea": {
"en": "'Transmission of Information' (1961): Fano's inequality - the error probability of any guess of a value is bounded from below by the uncertainty that remains about it after the evidence.",
"ru": "«Transmission of Information» (1961): неравенство Фано - вероятность ошибки любой догадки о величине ограничена снизу неопределённостью, которая остаётся после свидетельств.",
"de": "„Transmission of Information“ (1961): Fanosche Ungleichung - die Fehlerwahrscheinlichkeit jeder Schätzung ist nach unten durch die nach den Belegen verbleibende Unsicherheit begrenzt."
},
"rule": "When outlets give different values for one number, the leftover spread is the least error to expect in whichever value you pick.",
"needs": {
"code": "needs_idea",
"note": "per same-event group with numbers of the same unit: entropy of the reported values gives the lower bound on the error of a guess; joins the numbers-differ bridge; not computed yet"
}
},
{
"id": "nerlove_m",
"name": "Marc Nerlove",
"name_ru": "Марк Нерлов",
"years": "1933–2024",
"wiki": "https://en.wikipedia.org/wiki/Marc_Nerlove",
"zone": "stale_data",
"idea": {
"en": "'The Dynamics of Supply' (1958): a series moves toward its desired level only a fraction of the gap each period, so today's value still carries yesterday's shock.",
"ru": "«The Dynamics of Supply» (1958): ряд движется к желаемому уровню лишь на долю разрыва за период, поэтому сегодняшнее значение ещё несёт вчерашний шок.",
"de": "„The Dynamics of Supply“ (1958): Eine Reihe nähert sich ihrem Sollwert pro Periode nur um einen Bruchteil der Lücke, der heutige Wert trägt also noch den gestrigen Schock."
},
"rule": "A slow series (a tariff, a price on a sign) shows only part of a fresh shock; say how fast it usually catches up before you call it current.",
"needs": {
"code": "needs_idea",
"note": "per bank or energy tariff: share of the gap to the market price closed between weekly checks (delta of the partial-adjustment model); needs a market price series and the tariffs history to grow; joins the shelf-price bridge; not computed yet"
}
},
{
"id": "reiter_r",
"name": "Raymond Reiter",
"name_ru": "Рэймонд Рейтер",
"years": "1939–2002",
"wiki": "https://en.wikipedia.org/wiki/Raymond_Reiter",
"zone": "stale_data",
"idea": {
"en": "'On Closed World Data Bases' (1978) and 'A Logic for Default Reasoning' (1980): reading a missing report as 'nothing changed' is a default assumption, dropped as soon as a contradicting fact appears.",
"ru": "«On Closed World Data Bases» (1978) и «A Logic for Default Reasoning» (1980): читать отсутствие сообщения как «ничего не изменилось» - допущение по умолчанию, оно снимается с первым противоречащим фактом.",
"de": "„On Closed World Data Bases“ (1978) und „A Logic for Default Reasoning“ (1980): Das Fehlen einer Meldung als „nichts hat sich geändert“ zu lesen ist eine Standardannahme, die beim ersten widersprechenden Fakt fällt."
},
"rule": "No new report is not proof that the old status holds; say how long ago the last confirmed reading was.",
"needs": {
"code": "needs_idea",
"note": "per outlet or sensor: hours since the last confirmed non-empty reading, shown next to the status; radar feeds every 30 minutes; joins the quiet-or-broken bridge next to the Shiskin sensor; not computed yet"
}
},
{
"id": "woodbury_ma",
"name": "Max A. Woodbury",
"name_ru": "Макс А. Вудбери",
"years": "1917–2010",
"wiki": "https://en.wikipedia.org/wiki/Max_A._Woodbury",
"zone": "stale_data",
"idea": {
"en": "'A Missing Information Principle: Theory and Applications' (1972, with T. Orchard): the information in what you observed equals the information in the complete data minus the information lost to the gaps.",
"ru": "«A Missing Information Principle: Theory and Applications» (1972, с Т. Орчардом): информация в наблюдаемом равна информации в полных данных минус информация, потерянная в пропусках.",
"de": "„A Missing Information Principle: Theory and Applications“ (1972, mit T. Orchard): Die Information im Beobachteten ist die der vollständigen Daten minus die in den Lücken verlorene."
},
"rule": "Filling a gap with the last known value hides what the gap cost; report the share of missing readings next to the number.",
"needs": {
"code": "needs_idea",
"note": "per series: share of empty readings in the last 24 h (null is not zero) and the share of information left, 1 minus that share; radar feeds every 30 minutes; joins the quiet-or-broken bridge; not computed yet"
}
},
{
"id": "pielou_ec",
"name": "E. C. Pielou",
"name_ru": "Э. К. Пилу",
"years": "1924–2016",
"wiki": "https://en.wikipedia.org/wiki/Evelyn_Chrystalla_Pielou",
"zone": "one_model",
"idea": {
"en": "'The measurement of diversity in different types of biological collections' (Journal of Theoretical Biology, 1966): evenness J' = H' / ln S separates an even spread over S kinds from the dominance of one.",
"ru": "«The measurement of diversity in different types of biological collections» (Journal of Theoretical Biology, 1966): выровненность J' = H' / ln S отделяет равномерный разброс по S видам от господства одного.",
"de": "„The measurement of diversity in different types of biological collections“ (Journal of Theoretical Biology, 1966): Die Gleichverteilung J' = H' / ln S trennt eine gleichmäßige Verteilung auf S Arten von der Dominanz einer einzigen."
},
"rule": "Many headlines from few outlets look like many voices; give the evenness of the outlets behind a story, not only their count.",
"needs": {
"code": "needs_idea",
"note": "per radar story: evenness J = H / ln S of the outlet shares of its headlines, S outlets; radar feeds every 30 minutes; joins the outlet-concentration bridge, whose Bradford sensor already counts the largest outlets; not computed yet"
}
},
{
"id": "openshaw_s",
"name": "Stan Openshaw",
"name_ru": "Стэн Опеншоу",
"years": "1946–2022",
"wiki": "https://en.wikipedia.org/wiki/Stan_Openshaw",
"zone": "one_model",
"idea": {
"en": "'The Modifiable Areal Unit Problem' (1984): the same data summed into different zones or at different scales give different correlations and levels, so a result is checked at more than one grid.",
"ru": "«The Modifiable Areal Unit Problem» (1984): одни и те же данные, сложенные в разные зоны или в другом масштабе, дают разные корреляции и уровни, поэтому результат проверяют минимум на двух сетках.",
"de": "„The Modifiable Areal Unit Problem“ (1984): Dieselben Daten, in andere Zonen oder in anderem Maßstab zusammengefasst, ergeben andere Korrelationen und Niveaus; ein Ergebnis wird auf mehr als einem Raster geprüft."
},
"rule": "A relation seen at 30 minutes may vanish at 6 hours; state the grid you used.",
"needs": {
"code": "needs_idea",
"note": "per radar index pair: correlation or mean at the 30-minute grid against the 2 h and 6 h grids; radar feeds every 30 minutes; joins the grain-changes-the-answer bridge next to the Simpson sensor; not computed yet"
}
},
{
"id": "atkinson_ab",
"name": "Anthony B. Atkinson",
"name_ru": "Энтони Б. Аткинсон",
"years": "1944–2017",
"wiki": "https://en.wikipedia.org/wiki/Tony_Atkinson",
"zone": "one_model",
"idea": {
"en": "'On the Measurement of Inequality' (Journal of Economic Theory, 1970): an index with a parameter of aversion to inequality shows which end of the distribution drives the picture.",
"ru": "«On the Measurement of Inequality» (Journal of Economic Theory, 1970): индекс с параметром неприятия неравенства показывает, какой конец распределения определяет картину.",
"de": "„On the Measurement of Inequality“ (Journal of Economic Theory, 1970): Ein Index mit einem Ungleichheitsaversions-Parameter zeigt, welches Ende der Verteilung das Bild bestimmt."
},
"rule": "Say whether the concentration of sources is driven by the few big outlets or by the long tail of small ones.",
"needs": {
"code": "needs_idea",
"note": "per 7 days of radar headlines: Atkinson index at epsilon 0.5 and 2 over the outlet shares, to show whether the big or the small outlets drive the concentration; joins the outlet-concentration bridge; not computed yet"
}
},
{
"id": "tobin_j",
"name": "James Tobin",
"name_ru": "Джеймс Тобин",
"years": "1918–2002",
"wiki": "https://en.wikipedia.org/wiki/James_Tobin",
"zone": "one_model",
"idea": {
"en": "'Estimation of Relationships for Limited Dependent Variables' (Econometrica, 1958): when a measure is cut off at the ends of its scale, an ordinary straight-line fit gives a biased slope and mean.",
"ru": "«Estimation of Relationships for Limited Dependent Variables» (Econometrica, 1958): когда мера обрезана краями шкалы, обычная прямая даёт смещённые наклон и среднее.",
"de": "„Estimation of Relationships for Limited Dependent Variables“ (Econometrica, 1958): Ist ein Maß an den Skalenenden abgeschnitten, liefert eine gewöhnliche Gerade eine verzerrte Steigung und einen verzerrten Mittelwert."
},
"rule": "An index stuck at 0 or 100 says \"at least\", not \"exactly\"; count how often it sits on the edge.",
"needs": {
"code": "needs_idea",
"note": "per radar: share of 30-minute index readings sitting at 0 or at 100 over the last 24 h; needs the stored index values; joins the model-not-world bridge; not computed yet"
}
},
{
"id": "vendler_z",
"name": "Zeno Vendler",
"name_ru": "Зено Вендлер",
"years": "1921–2004",
"wiki": "https://en.wikipedia.org/wiki/Zeno_Vendler",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Verbs and Times' (The Philosophical Review, 1957): verbs fall into states, activities, accomplishments and achievements; only the last two name a reached endpoint.",
"ru": "«Verbs and Times» (The Philosophical Review, 1957): глаголы делятся на состояния, деятельности, свершения и достижения; конечную точку называют только два последних класса.",
"de": "„Verbs and Times“ (The Philosophical Review, 1957): Verben teilen sich in Zustände, Tätigkeiten, Abschlüsse und Erreichungen; nur die letzten beiden nennen einen erreichten Endpunkt."
},
"rule": "\"Is negotiating\" or \"is expected to leave\" names a process, not a result; do not report it as done.",
"needs": {
"code": "needs_idea",
"note": "per live radar headline: whether its main verb names a reached endpoint (accomplishment, achievement) or a process or state; splits the hedge share of the Searle sensor; word lists in de/en/ru needed; not computed yet"
}
},
{
"id": "holsti_or",
"name": "Ole R. Holsti",
"name_ru": "Оле Р. Холсти",
"years": "1933–2020",
"wiki": "https://en.wikipedia.org/wiki/Ole_Holsti",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Content Analysis for the Social Sciences and Humanities' (1969): the agreement of two coders is CR = 2M / (N1 + N2), M being the judgements they share.",
"ru": "«Content Analysis for the Social Sciences and Humanities» (1969): согласие двух кодировщиков CR = 2M / (N1 + N2), где M - общие суждения.",
"de": "„Content Analysis for the Social Sciences and Humanities“ (1969): Die Übereinstimmung zweier Codierer ist CR = 2M / (N1 + N2), M sind die gemeinsamen Urteile."
},
"rule": "Count how often two outlets put the same story in the same class; the raw agreement comes first, chance correction after.",
"needs": {
"code": "needs_idea",
"note": "per same-event group: raw share of outlet pairs that give the story the same speech-act label (2M / (N1 + N2)) next to the Krippendorff alpha; radar feeds every 30 minutes; joins the outlets-agree bridge"
}
},
{
"id": "houthakker_hs",
"name": "Hendrik S. Houthakker",
"name_ru": "Хендрик С. Хаутаккер",
"years": "1924–2008",
"wiki": "https://en.wikipedia.org/wiki/Hendrik_S._Houthakker",
"zone": "stale_data",
"idea": {
"en": "'Consumer Demand in the United States' (1966, with L. D. Taylor): demand reacts to a price change slowly because past consumption builds a habit and a stock, so the short-run response is smaller than the long-run one.",
"ru": "«Consumer Demand in the United States» (1966, с Л. Д. Тейлором): спрос на изменение цены откликается медленно, потому что прошлое потребление создаёт привычку и запас, поэтому отклик в краткосрочном периоде меньше долгосрочного.",
"de": "„Consumer Demand in the United States“ (1966, mit L. D. Taylor): Die Nachfrage reagiert auf eine Preisänderung langsam, weil früherer Verbrauch Gewohnheit und Bestand aufbaut; die kurzfristige Reaktion ist kleiner als die langfristige."
},
"rule": "After a price jump, the first week shows only part of the final change in use; do not read a quiet week as no effect.",
"needs": {
"code": "needs_idea",
"note": "per bank or energy tariff: share of the long-run move to the market price seen after 1 week, 4 weeks and 12 weeks (short-run against long-run response); needs a market price series and the tariffs history to grow; joins the shelf-price bridge next to Nerlove; not computed yet"
}
},
{
"id": "okun_am",
"name": "Arthur M. Okun",
"name_ru": "Артур М. Окун",
"years": "1928–1980",
"wiki": "https://en.wikipedia.org/wiki/Arthur_Melvin_Okun",
"zone": "one_model",
"idea": {
"en": "'Potential GNP: Its Measurement and Significance' (1962): Okun's law is an observed regularity, and he said it holds only inside the range of unemployment rates (about 3 to 7.5 percent) on which it was measured.",
"ru": "«Potential GNP: Its Measurement and Significance» (1962): закон Окуна - наблюдаемая закономерность, и он сам оговорил, что она верна только в диапазоне безработицы (примерно от 3 до 7,5 процента), на котором измерена.",
"de": "„Potential GNP: Its Measurement and Significance“ (1962): Das Okunsche Gesetz ist eine beobachtete Regelmäßigkeit, und er sagte selbst, dass es nur innerhalb des Bereichs der Arbeitslosenquote (etwa 3 bis 7,5 Prozent) gilt, in dem es gemessen wurde."
},
"rule": "A relation measured on one range of values is not a rule for values outside it; name the range it was fitted on.",
"needs": {
"code": "needs_idea",
"note": "per radar: share of the last 24 h of 30-minute index readings that lie outside the minimum-maximum range of the same radar over the previous 30 days (the range on which a typical-day comparison was fitted); radar feeds every 30 minutes; joins the outside-the-fitted-range bridge; not computed yet"
}
},
{
"id": "bakhtin_mm",
"name": "Mikhail Bakhtin",
"name_ru": "Михаил Бахтин",
"years": "1895–1975",
"wiki": "https://en.wikipedia.org/wiki/Mikhail_Bakhtin",
"zone": "one_model",
"idea": {
"en": "'Problems of Dostoevsky's Poetics' (1929, revised 1963): a polyphonic work keeps autonomous voices side by side; when one author's voice sets the frame for all the others, it is monological.",
"ru": "«Проблемы поэтики Достоевского» (1929, переработано 1963): полифоническое произведение сохраняет рядом самостоятельные голоса; когда голос одного автора задаёт рамку всем остальным, оно монологично.",
"de": "„Probleme der Poetik Dostojewskijs“ (1929, überarbeitet 1963): Ein polyphones Werk lässt selbständige Stimmen nebeneinander bestehen; setzt die Stimme eines Autors den Rahmen für alle anderen, ist es monologisch."
},
"rule": "Many outlets are many voices only when each speaks for itself; a story whose outlets share one framing is one voice.",
"needs": {
"code": "needs_idea",
"note": "per radar story: share of outlet pairs whose headlines share the same framing words (Dice sensor, common stems) against the Kish effective number of outlets; radar feeds every 30 minutes; joins the independent-voices bridge, which waits for ~10.12"
}
},
{
"id": "bogatyrev_pg",
"name": "Pyotr Bogatyrev",
"name_ru": "Пётр Богатырёв",
"years": "1893–1971",
"wiki": "https://ru.wikipedia.org/wiki/%D0%91%D0%BE%D0%B3%D0%B0%D1%82%D1%8B%D1%80%D1%91%D0%B2,_%D0%9F%D1%91%D1%82%D1%80_%D0%93%D1%80%D0%B8%D0%B3%D0%BE%D1%80%D1%8C%D0%B5%D0%B2%D0%B8%D1%87",
"zone": "stale_data",
"idea": {
"en": "'Folklore as a Special Form of Creation' (1929, with R. Jakobson): a work of folklore exists only after the community has adopted and sanctioned it, so each retelling is shaped by what the community accepts.",
"ru": "«Фольклор как особая форма творчества» (1929, с Р. Якобсоном): произведение фольклора существует только после того, как община его приняла и санкционировала, поэтому каждый пересказ формируется тем, что община принимает.",
"de": "„Die Folklore als eine besondere Form des Schaffens“ (1929, mit R. Jakobson): Ein folkloristisches Werk existiert erst, nachdem die Gemeinschaft es angenommen und gebilligt hat; jede Nacherzählung wird von dem geformt, was die Gemeinschaft akzeptiert."
},
"rule": "A story passed from outlet to outlet is shaped by what the next outlet will accept; compare it with the first telling.",
"needs": {
"code": "needs_idea",
"note": "per retold story: edit distance (Damerau count) of each later outlet headline from the earliest one, by outlet order of appearance; radar feeds every 30 minutes; joins the old-story-retold bridge"
}
},
{
"id": "bally_c",
"name": "Charles Bally",
"name_ru": "Шарль Балли",
"years": "1865–1947",
"wiki": "https://en.wikipedia.org/wiki/Charles_Bally",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Linguistique générale et linguistique française' (1932): a sentence carries a dictum, the content that is reported, and a modus, the speaker's attitude to it; the same dictum can come with opposite modus.",
"ru": "«Linguistique générale et linguistique française» (1932): в предложении есть диктум - то, что сообщается, и модус - отношение говорящего к нему; один и тот же диктум может идти с противоположным модусом.",
"de": "„Linguistique générale et linguistique française“ (1932): Ein Satz trägt ein Dictum, den berichteten Inhalt, und einen Modus, die Haltung des Sprechers dazu; dasselbe Dictum kann mit entgegengesetztem Modus auftreten."
},
"rule": "Separate what is reported from how the outlet feels about it; two outlets with the same facts and opposite attitude add no new facts.",
"needs": {
"code": "needs_idea",
"note": "per same-event group (Krippendorff grouping): outlet pairs whose headlines share the same numbers and names (dictum) while one carries a hedge or evaluation marker the other lacks (modus); radar feeds every 30 minutes; joins the same-fact-other-attitude bridge; not computed yet"
}
},
{
"id": "mathesius_v",
"name": "Vilém Mathesius",
"name_ru": "Вилем Матезиус",
"years": "1882–1945",
"wiki": "https://en.wikipedia.org/wiki/Vil%C3%A9m_Mathesius",
"zone": "stale_data",
"idea": {
"en": "'O tak zvaném aktuálním členění větném' (1939): a sentence has a theme, what is already known, and a rheme, the new core that the speaker puts forward.",
"ru": "«O tak zvaném aktuálním členění větném» (1939): в предложении есть тема - уже известное, и рема - новое ядро, которое говорящий выдвигает.",
"de": "„O tak zvaném aktuálním členění větném“ (1939): Ein Satz hat ein Thema, das schon Bekannte, und ein Rhema, den neuen Kern, den der Sprecher vorbringt."
},
"rule": "If the part a headline presents as new already stood in earlier headlines of the story, it is a retelling, not news.",
"needs": {
"code": "needs_idea",
"note": "per later headline of a story: share of its stems (words beyond the shared ones in the first headline) that already stood in earlier headlines of the same story in the radar history; radar feeds every 30 minutes; joins the old-story-retold bridge; not computed yet"
}
},
{
"id": "karcevskij_s",
"name": "Sergej Karcevskij",
"name_ru": "Сергей Карцевский",
"years": "1884–1955",
"wiki": "https://en.wikipedia.org/wiki/Sergei_Kartsevski",
"zone": "look_alike",
"idea": {
"en": "'Du dualisme asymétrique du signe linguistique' (1929): a word form takes on new meanings next to its basic one, and a meaning attaches to other forms, so one form can name several things and one thing can have several names.",
"ru": "«Du dualisme asymétrique du signe linguistique» (1929): форма слова получает новые значения рядом с основным, а значение прикрепляется к другим формам, поэтому одна форма может называть разное, а одна вещь - иметь разные названия.",
"de": "„Du dualisme asymétrique du signe linguistique“ (1929): Eine Wortform nimmt neben ihrer Grundbedeutung neue Bedeutungen an, und eine Bedeutung heftet sich an andere Formen; eine Form kann also Verschiedenes bezeichnen und ein Ding mehrere Namen haben."
},
"rule": "Two outlets with different words may describe one event, and one word in a headline may stand for two events; check the numbers and names, not the label.",
"needs": {
"code": "needs_idea",
"note": "per same-event group: pairs of outlets with the same numbers but low Dice overlap of their other words (one event, several labels), and headlines where one word covers events with different numbers; radar feeds every 30 minutes; joins the one-event-many-labels bridge; not computed yet"
}
},
{
"id": "arutyunova_nd",
"name": "Nina Arutyunova",
"name_ru": "Нина Арутюнова",
"years": "1923–2018",
"wiki": "https://ru.wikipedia.org/wiki/Арутюнова,_Нина_Давидовна",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Типы языковых значений: Оценка. Событие. Факт' (1988): the book treats evaluation, event and fact as different types of meaning and studies how the speaker's modus relates to the proposition.",
"ru": "«Типы языковых значений: Оценка. Событие. Факт» (1988): книга рассматривает оценку, событие и факт как разные типы значений и изучает отношение модуса говорящего к пропозиции.",
"de": "„Типы языковых значений: Оценка. Событие. Факт“ (1988): Das Buch behandelt Bewertung, Ereignis und Tatsache als verschiedene Bedeutungstypen und untersucht, wie sich der Modus des Sprechers zur Proposition verhält."
},
"rule": "An evaluation, an event report and a verified fact are three different things; label which one a headline gives.",
"needs": {
"code": "needs_idea",
"note": "per live headline: whether it reports an observation (witness, footage), an evaluation or a verified fact (official or documentary source named); extends the Searle speech-act labels; word lists in de/en/ru needed; joins the same-fact-other-attitude bridge; not computed yet"
}
},
{
"id": "tobler_w",
"name": "Waldo R. Tobler",
"name_ru": "Уолдо Тоблер",
"years": "1930–2018",
"wiki": "https://en.wikipedia.org/wiki/Waldo_R._Tobler",
"zone": "stale_data",
"idea": {
"en": "'A Computer Movie Simulating Urban Growth in the Detroit Region' (1970): everything is related to everything else, but near things are more related than distant things.",
"ru": "«A Computer Movie Simulating Urban Growth in the Detroit Region» (1970): всё связано со всем, но близкое связано сильнее далёкого.",
"de": "„A Computer Movie Simulating Urban Growth in the Detroit Region“ (1970): Alles hängt mit allem zusammen, aber Nahes stärker als Fernes."
},
"rule": "A reading from a nearby place says more about here than one from far away; check how fast agreement falls with distance before using a neighbour as a stand-in.",
"needs": {
"code": "needs_idea",
"note": "per station pair (river gauges, price zones): correlation of hourly changes against distance in km; needs station coordinates; joins near_things_agree; not computed yet"
}
},
{
"id": "birge_rt",
"name": "Raymond Thayer Birge",
"name_ru": "Реймонд Тейер Бирдж",
"years": "1887–1980",
"wiki": "https://en.wikipedia.org/wiki/Raymond_Thayer_Birge",
"zone": "one_model",
"idea": {
"en": "'The Calculation of Errors by the Method of Least Squares' (1932): if the spread between sources is much larger than the error each source states, there is a systematic error and one common value with the stated errors does not hold.",
"ru": "«The Calculation of Errors by the Method of Least Squares» (1932): если разброс между источниками намного больше заявленной каждым погрешности, есть систематическая ошибка, и одно общее значение с заявленными погрешностями не годится.",
"de": "„The Calculation of Errors by the Method of Least Squares“ (1932): Ist die Streuung zwischen den Quellen viel größer als der von jeder angegebene Fehler, liegt ein systematischer Fehler vor."
},
"rule": "When sources disagree by more than their own stated errors, do not average them into one value; say that the stated errors are too small.",
"needs": {
"code": "needs_idea",
"note": "per event with at least 3 values: Birge ratio r_e/r_i of earthquake magnitudes from several agencies against the uncertainty each states; joins stated_error_too_small; not computed yet"
}
},
{
"id": "hazen_a",
"name": "Allen Hazen",
"name_ru": "Аллен Хейзен",
"years": "1869–1930",
"wiki": "https://en.wikipedia.org/wiki/Allen_Hazen",
"zone": "rumour_vs_fact",
"idea": {
"en": "'Storage to be provided in impounding reservoirs for municipal water supply' (1914): the probability of the k-th ranked value among n years is (k − 0.5)/n.",
"ru": "«Storage to be provided in impounding reservoirs for municipal water supply» (1914): вероятность k-го по рангу значения из n лет оценивается как (k − 0,5)/n.",
"de": "„Storage to be provided in impounding reservoirs for municipal water supply“ (1914): Die Wahrscheinlichkeit des k-ten Wertes aus n Jahren ist (k − 0,5)/n."
},
"rule": "A \"once in a century\" claim is only as good as the record behind it: count the years of data and the rank of this value.",
"needs": {
"code": "needs_idea",
"note": "per headline with \"record flood\" or \"once in a century\": return period T = n/(k - 0.5) of the current river level from the gauge archive; joins century_claim_check; not computed yet"
}
},
{
"id": "newell_gf",
"name": "Gordon F. Newell",
"name_ru": "Гордон Ньюэлл",
"years": "1925–2001",
"wiki": "https://en.wikipedia.org/wiki/Gordon_F._Newell",
"zone": "side_effects",
"idea": {
"en": "'Maintaining a bus schedule' (Newell and Potts, 1964): a small delay feeds itself, since a late bus collects more passengers and falls further behind, the next one catches up, and buses run in pairs.",
"ru": "«Maintaining a bus schedule» (Ньюэлл и Поттс, 1964): небольшая задержка подпитывает себя: опоздавший автобус собирает больше пассажиров и отстаёт ещё сильнее, следующий его догоняет, и автобусы идут парами.",
"de": "„Maintaining a bus schedule“ (Newell und Potts, 1964): Eine kleine Verspätung verstärkt sich selbst, die Busse fahren bald paarweise."
},
"rule": "When a line runs late, expect the next vehicle close behind it: the gap before the pair grows, not shrinks.",
"needs": {
"code": "needs_idea",
"note": "per line: coefficient of variation of headways at the end of the line divided by that at the start, every 30 minutes; joins bunching_feeds_itself; not computed yet"
}
},
{
"id": "matern_b",
"name": "Bertil Matérn",
"name_ru": "Бертиль Матерн",
"years": "1917–2007",
"wiki": "https://en.wikipedia.org/wiki/Bertil_Mat%C3%A9rn",
"zone": "look_alike",
"idea": {
"en": "'Spatial Variation' (1960): the correlation between two points falls with distance, so nearby points look alike through proximity alone.",
"ru": "«Spatial Variation» (1960): корреляция между двумя точками убывает с расстоянием, поэтому близкие точки похожи просто из-за соседства.",
"de": "„Spatial Variation“ (1960): Die Korrelation zwischen zwei Punkten nimmt mit der Entfernung ab, Nahes ähnelt sich schon durch die Nachbarschaft."
},
"rule": "Two nearby readings agreeing is not independent confirmation; measure how fast agreement drops with distance.",
"needs": {
"code": "needs_idea",
"note": "distance in km at which the correlation of daily gauge changes drops below 0.5; needs gauge coordinates; joins near_things_agree; not computed yet"
}
},
{
"id": "thiessen_ah",
"name": "Alfred H. Thiessen",
"name_ru": "Альфред Тиссен",
"years": "1872–1956",
"wiki": "https://en.wikipedia.org/wiki/Alfred_H._Thiessen",
"zone": "own_limits",
"idea": {
"en": "'Precipitation averages for large areas' (1911): each station is given the area closer to it than to any other, and the area average is weighted by these areas.",
"ru": "«Precipitation averages for large areas» (1911): каждой станции приписывается площадь, которая ближе к ней, чем к любой другой, и среднее по области считается с весами этих площадей.",
"de": "„Precipitation averages for large areas“ (1911): Jeder Station wird die Fläche zugeordnet, die ihr näher liegt als jeder anderen."
},
"rule": "Say how much of the area rests on a single station or on one with a gap.",
"needs": {
"code": "needs_idea",
"note": "share of a basin area resting on a gauge with a gap or on a single gauge, every 30 minutes; joins place_air_nearest_station and near_things_agree; not computed yet"
}
},
{
"id": "boiteux_m",
"name": "Marcel Boiteux",
"name_ru": "Марсель Буато",
"years": "1922–2023",
"wiki": "https://en.wikipedia.org/wiki/Marcel_Boiteux",
"zone": "answer_cost",
"idea": {
"en": "'La tarification des demandes en pointe' (1949): at peak hours, when capacity is fully used, the price covers running cost plus the cost of capacity; off peak it covers running cost only.",
"ru": "«La tarification des demandes en pointe» (1949): в часы пика, когда мощность загружена полностью, цена покрывает текущие затраты плюс стоимость мощности, а вне пика только текущие затраты.",
"de": "„La tarification des demandes en pointe“ (1949): In Spitzenzeiten deckt der Preis laufende Kosten plus Kapazitätskosten, außerhalb der Spitze nur die laufenden Kosten."
},
"rule": "A high price at the peak is not a sign of a broken market: it pays for the capacity that only the peak needs.",
"needs": {
"code": "covered",
"note": "the Boiteux sensor (/api/v1/boiteux) shows, per price zone, the day-ahead price at peak hours against off peak",
"covered_by": "boiteux"
}
},
{
"id": "steiner_po",
"name": "Peter O. Steiner",
"name_ru": "Питер Штайнер",
"years": "1922–2010",
"wiki": "https://en.wikipedia.org/wiki/Peter_O._Steiner",
"zone": "side_effects",
"idea": {
"en": "'Peak Loads and Efficient Pricing' (1957): if the off-peak price is too low, demand moves there and the peak shifts; then both periods run at the limit and the cost of capacity is shared between them.",
"ru": "«Peak Loads and Efficient Pricing» (1957): если цена вне пика слишком низкая, спрос перетекает туда и пик сдвигается; тогда оба периода работают на пределе, и стоимость мощности делится между ними.",
"de": "„Peak Loads and Efficient Pricing“ (1957): Ist der Preis außerhalb der Spitze zu niedrig, wandert die Nachfrage dorthin und die Spitze verschiebt sich."
},
"rule": "A cheap off-peak hour can become the new peak: watch where the highest price moves, not only how high it is.",
"needs": {
"code": "covered",
"note": "the Boiteux sensor (/api/v1/boiteux) counts the days in which the highest-price hour moved to another block of the day",
"covered_by": "boiteux"
}
},
{
"id": "junge_c",
"name": "Christian Junge",
"name_ru": "Кристиан Юнге",
"years": "1912–1996",
"wiki": "https://de.wikipedia.org/wiki/Christian_Junge",
"zone": "stale_data",
"idea": {
"en": "'Residence time and variability of tropospheric trace gases' (1974): the relative spread of a substance's concentration falls as its lifetime in the air grows (about 0.14 divided by the lifetime in years).",
"ru": "«Residence time and variability of tropospheric trace gases» (1974): относительный разброс концентрации вещества падает с ростом времени его жизни в воздухе (около 0,14, делённого на срок жизни в годах).",
"de": "„Residence time and variability of tropospheric trace gases“ (1974): Die relative Streuung der Konzentration sinkt mit der Lebensdauer des Stoffes in der Luft."
},
"rule": "How fast a reading goes stale depends on how long the substance lives: a jumpy value lives briefly, a steady one long.",
"needs": {
"code": "needs_idea",
"note": "UBA hourly values per station and pollutant: coefficient of variation sigma/C, daily, and from it a lifetime of the reading tau = 0.14/(sigma/C); joins reading_lifetime_from_spread; not computed yet"
}
},
{
"id": "strickler_a",
"name": "Albert Strickler",
"name_ru": "Альберт Штриклер",
"years": "1887–1963",
"wiki": "https://en.wikipedia.org/wiki/Albert_Strickler",
"zone": "one_model",
"idea": {
"en": "Report on 34 flow formulas (1923): roughness of a channel can be described by one coefficient tied to the grain size of its bed (the Gauckler-Manning-Strickler formula).",
"ru": "Работа о 34 формулах течения (1923): шероховатость русла описывается одним коэффициентом, связанным с размером зёрен дна (формула Гоклера — Мэннинга — Штриклера).",
"de": "Bericht über 34 Fließformeln (1923): Die Rauheit eines Gerinnes lässt sich mit einem Beiwert beschreiben, der an die Korngröße der Sohle gebunden ist."
},
"rule": "One roughness coefficient describes a channel only while the bed stays the same; when the level-flow relation drifts, the model no longer fits.",
"needs": {
"code": "needs_idea",
"note": "gauges that publish both level and discharge: slope of log discharge against log level, weekly (about 5/3 for a wide channel); a drift away means one coefficient no longer fits; joins rating_curve_slope; not computed yet"
}
},
{
"id": "dale_e",
"name": "Edgar Dale",
"name_ru": "Эдгар Дейл",
"years": "1900–1985",
"wiki": "https://en.wikipedia.org/wiki/Edgar_Dale",
"zone": "answer_cost",
"idea": {
"en": "'A Formula for Predicting Readability' (Dale and Chall, 1948): the difficulty of a text comes from the share of words outside a list of familiar words and from the average sentence length.",
"ru": "«A Formula for Predicting Readability» (Дейл и Чолл, 1948): трудность текста складывается из доли слов, которых нет в списке знакомых слов, и средней длины предложения.",
"de": "„A Formula for Predicting Readability“ (Dale und Chall, 1948): Die Schwierigkeit eines Textes ergibt sich aus dem Anteil unbekannter Wörter und der mittleren Satzlänge."
},
"rule": "A headline full of uncommon words costs the reader more; say how hard it is to read, not only what it says.",
"needs": {
"code": "needs_idea",
"note": "share of headline words outside the 3000 most frequent words of the language (our stand-in for the Dale list), per outlet, daily; joins headline_hard_words; not computed yet"
}
},
{
"id": "busemann_ap",
"name": "Adolf Busemann (Psychologe)",
"name_ru": "Адольф Буземан (психолог)",
"years": "1887–1967",
"wiki": "https://de.wikipedia.org/wiki/Adolf_Busemann_(Psychologe)",
"zone": "rumour_vs_fact",
"idea": {
"en": "Aktionsquotient (Busemann): the ratio of verbs to adjectives in a text; more verbs make a text active, more adjectives make it descriptive.",
"ru": "Коэффициент действия, Aktionsquotient (Буземан): отношение числа глаголов к числу прилагательных в тексте; больше глаголов — текст активный, больше прилагательных — описательный.",
"de": "Aktionsquotient (Busemann): Verhältnis von Verben zu Adjektiven in einem Text; mehr Verben wirken aktiv, mehr Adjektive beschreibend."
},
"rule": "When headlines about one event shift from verbs to adjectives, the event is being replaced by a judgement.",
"needs": {
"code": "needs_idea",
"note": "verbs divided by adjectives in headlines of different outlets about one event, daily; a shift to adjectives means the event is replaced by a judgement; joins verbs_or_adjectives; not computed yet"
}
},
{
"id": "kade_o",
"name": "Otto Kade",
"name_ru": "Отто Каде",
"years": "1927–1980",
"wiki": "https://en.wikipedia.org/wiki/Otto_Adolf_Wenzel_Kade",
"zone": "look_alike",
"idea": {
"en": "'Zufall und Gesetzmäßigkeit in der Übersetzung' (1968): four kinds of equivalence between languages: total 1:1, optional 1:many, approximate 1:part and zero 1:0.",
"ru": "«Zufall und Gesetzmäßigkeit in der Übersetzung» (1968): четыре типа эквивалентности между языками: полная 1:1, факультативная 1:много, приблизительная 1:часть и нулевая 1:0.",
"de": "„Zufall und Gesetzmäßigkeit in der Übersetzung“ (1968): vier Äquivalenztypen zwischen Sprachen: total 1:1, fakultativ 1:viele, approximativ 1:Teil und null 1:0."
},
"rule": "Names and numbers carry over 1:1 between languages; if a headline in another language lacks them, it is not the same report.",
"needs": {
"code": "needs_idea",
"note": "per same-event group: share of meaningful headline words (names, numbers, places, key words) with no full 1:1 counterpart in the headline in another language, daily; joins one_event_many_labels; not computed yet"
}
},
{
"id": "hand_l",
"name": "Learned Hand",
"name_ru": "Лёрнед Хэнд",
"years": "1872–1961",
"wiki": "https://en.wikipedia.org/wiki/Learned_Hand",
"zone": "answer_cost",
"idea": {
"en": "United States v. Carroll Towing Co. (1947, a judicial opinion, not a research paper): a precaution is owed when its burden B is less than the probability of harm P times the harm L.",
"ru": "United States v. Carroll Towing Co. (1947, судебное решение, а не научная статья): предосторожность обязательна, если её цена B меньше вероятности ущерба P, умноженной на ущерб L.",
"de": "United States v. Carroll Towing Co. (1947, ein Urteil, keine Forschungsarbeit): Vorsorge ist geschuldet, wenn ihr Aufwand B kleiner ist als Schadenswahrscheinlichkeit P mal Schaden L."
},
"rule": "Leave early only if the cost of leaving early is less than the chance of a missed connection times what missing it costs.",
"needs": {
"code": "needs_idea",
"note": "per interchange: share where the arrival delay eats the minimum transfer time, P from the line cancellation and delay share over 30 days, L from minutes to the next departure; HVV, VBB, rail realtime, every 30 minutes; joins connection_holds; not computed yet"
}
},
{
"id": "duncan_aj",
"name": "Acheson J. Duncan",
"name_ru": "Ачесон Дж. Дункан",
"years": "1904–1995",
"wiki": "https://en.wikipedia.org/wiki/Acheson_J._Duncan",
"zone": "answer_cost",
"idea": {
"en": "'The Economic Design of X-bar Charts Used to Maintain Current Control of a Process' (JASA, 1956): choose sample size and check interval to maximise net income, counting checks, false alarms and time spent out of control.",
"ru": "«The Economic Design of X-bar Charts Used to Maintain Current Control of a Process» (JASA, 1956): размер выборки и интервал проверок выбирают по максимуму чистого дохода с учётом проверок, ложных тревог и времени в разладке.",
"de": "„The Economic Design of X-bar Charts Used to Maintain Current Control of a Process“ (JASA, 1956): Stichprobengröße und Prüfintervall nach maximalem Nettoertrag, mit Kosten für Prüfungen, Fehlalarme und Zeit außer Kontrolle."
},
"rule": "Check as often as the cost of checking is repaid by the time a fault stays unseen, not as often as possible.",
"needs": {
"code": "needs_idea",
"note": "mean time from the start of a null run or outlier in a radar or sensor series to its detection, against checks per day; needs a stored detection time; joins missing_run_vs_check; not computed yet"
}
},
{
"id": "peterson_ww",
"name": "W. Wesley Peterson",
"name_ru": "У. Уэсли Питерсон",
"years": "1924–2009",
"wiki": "https://en.wikipedia.org/wiki/W._Wesley_Peterson",
"zone": "answer_cost",
"idea": {
"en": "'Cyclic Codes for Error Detection' (Peterson and Brown, Proceedings of the IRE, 1961): r check bits detect every burst of errors up to length r; longer bursts slip through with probability about 2^-r.",
"ru": "«Cyclic Codes for Error Detection» (Питерсон и Браун, Proceedings of the IRE, 1961): r контрольных бит ловят любую пачку ошибок длиной до r; более длинные ускользают с вероятностью около 2^−r.",
"de": "„Cyclic Codes for Error Detection“ (Peterson und Brown, Proceedings of the IRE, 1961): r Prüfbits erkennen jedes Fehlerbündel bis zur Länge r; längere entgehen mit Wahrscheinlichkeit etwa 2^−r."
},
"rule": "A check catches gaps shorter than its window; a longer gap needs a wider check, or it passes unseen.",
"needs": {
"code": "needs_idea",
"note": "share of null runs in radar and sensor series that are longer than the check window, daily; joins missing_run_vs_check; not computed yet"
}
},
{
"id": "hirshleifer_j",
"name": "Jack Hirshleifer",
"name_ru": "Джек Хиршлейфер",
"years": "1925–2005",
"wiki": "https://en.wikipedia.org/wiki/Jack_Hirshleifer",
"zone": "answer_cost",
"idea": {
"en": "'The Private and Social Value of Information and the Reward to Inventive Activity' (AER, 1971): knowing something earlier than others pays privately but adds nothing for society, and resources are spent on the race.",
"ru": "«The Private and Social Value of Information and the Reward to Inventive Activity» (AER, 1971): знать раньше других выгодно частно, но не даёт пользы обществу, и на гонку уходят лишние ресурсы.",
"de": "„The Private and Social Value of Information and the Reward to Inventive Activity“ (AER, 1971): früher als andere zu wissen lohnt privat, nützt der Gesellschaft aber nicht, und für das Rennen werden Mittel verbraucht."
},
"rule": "The first headline pays its outlet, not the reader; check what the later headlines add, not how early they came.",
"needs": {
"code": "covered",
"note": "share of outlets within 15 minutes of the first headline about one event, last 24 hours; sensor hirshleifer, bridge race_to_publish",
"covered_by": "hirshleifer"
}
},
{
"id": "walters_a",
"name": "Alan Walters",
"name_ru": "Алан Уолтерс",
"years": "1926–2009",
"wiki": "https://en.wikipedia.org/wiki/Alan_Walters",
"zone": "answer_cost",
"idea": {
"en": "'The Theory and Measurement of Private and Social Cost of Highway Congestion' (Econometrica, 1961): each extra vehicle in a jam slows the others, so the social cost of a trip is above the private cost.",
"ru": "«The Theory and Measurement of Private and Social Cost of Highway Congestion» (Econometrica, 1961): каждая лишняя машина в пробке задерживает других, поэтому общественная цена поездки выше частной.",
"de": "„The Theory and Measurement of Private and Social Cost of Highway Congestion“ (Econometrica, 1961): jedes zusätzliche Fahrzeug im Stau bremst die anderen, die gesellschaftlichen Kosten einer Fahrt liegen über den privaten."
},
"rule": "One delay costs more than its own minutes: count what it adds to the departures behind it.",
"needs": {
"code": "needs_idea",
"note": "minutes of delay of the next departures of a line in the hour after one delay, divided by minutes of that delay; HVV, VBB, rail realtime, every 30 minutes; joins bunching_feeds_itself; not computed yet"
}
},
{
"id": "slutsky_ee",
"name": "Eugen Slutsky",
"name_ru": "Евгений Слуцкий",
"years": "1880–1948",
"wiki": "https://en.wikipedia.org/wiki/Eugen_Slutsky",
"zone": "measurement_error",
"idea": {
"en": "'The summation of random causes as the source of cyclic processes' (Problems of Economic Conditions, 1927): averaging purely random numbers produces smooth waves that look like real cycles.",
"ru": "«Суммирование случайных причин как источник циклических процессов» (1927): усреднение чисто случайных чисел даёт гладкие волны, похожие на настоящие циклы.",
"de": "„Die Summation zufälliger Ursachen als Quelle zyklischer Prozesse“ (1927): Das Mitteln rein zufälliger Zahlen erzeugt glatte Wellen, die echten Zyklen ähneln."
},
"rule": "Before you report a cycle in a smoothed series, look for it in the raw series: if it is not there, the smoothing made it.",
"needs": {
"code": "needs_idea",
"note": "per radar: strongest wave period of the 24-hour moving average of the hourly index against the same measure on the raw hourly index; bridge smoothing_makes_waves; not computed yet"
}
},
{
"id": "cronbach_lj",
"name": "Lee Cronbach",
"name_ru": "Ли Кронбах",
"years": "1916–2001",
"wiki": "https://en.wikipedia.org/wiki/Lee_Cronbach",
"zone": "measurement_error",
"idea": {
"en": "'Coefficient alpha and the internal structure of tests' (Psychometrika, 1951): before adding several measures into one score, check that they move together; alpha says how much of the score is shared.",
"ru": "«Коэффициент альфа и внутренняя структура тестов» (1951): прежде чем складывать несколько мер в один балл, проверь, движутся ли они вместе; альфа показывает, какая часть общая.",
"de": "„Coefficient alpha and the internal structure of tests“ (1951): Bevor mehrere Messwerte zu einer Zahl addiert werden, prüfen, ob sie sich gemeinsam bewegen; Alpha zeigt den gemeinsamen Anteil."
},
"rule": "Do not add measures into one number until you know how much they move together.",
"needs": {
"code": "needs_idea",
"note": "Cronbach alpha of the hourly index of the radars over the last 30 days: do the radars move together enough to be added into one reading; bridge radars_one_scale; ix_hist has the series; not computed yet"
}
},
{
"id": "theis_cv",
"name": "Charles Theis",
"name_ru": "Чарльз Тейс",
"years": "1900–1987",
"wiki": "https://en.wikipedia.org/wiki/Charles_V._Theis",
"zone": "stale_data",
"idea": {
"en": "'The relation between the lowering of the piezometric surface and the rate and duration of discharge of a well using ground-water storage' (1935): water level responds to a disturbance late and fades slowly, not at once.",
"ru": "«Связь между понижением пьезометрической поверхности и расходом и длительностью откачки» (1935): уровень воды отвечает на возмущение с запозданием и затухает медленно, а не сразу.",
"de": "„The relation between the lowering of the piezometric surface and the rate and duration of discharge of a well“ (1935): Der Wasserstand reagiert verzögert auf eine Störung und klingt langsam ab."
},
"rule": "A water level that has not moved yet may still be about to: look for the delay before you say nothing happened.",
"needs": {
"code": "needs_idea",
"note": "hours between the end of heavy rain and the peak of the river level at a gauge; needs a rain series next to PEGELONLINE; bridge rain_to_river_lag; not computed yet"
}
},
{
"id": "horton_re",
"name": "Robert Horton",
"name_ru": "Роберт Хортон",
"years": "1875–1945",
"wiki": "https://en.wikipedia.org/wiki/Robert_E._Horton",
"zone": "stale_data",
"idea": {
"en": "'The role of infiltration in the hydrologic cycle' (Transactions AGU, 1933): rain runs off only when its intensity exceeds what the soil can absorb, so the same rain can raise a river or not.",
"ru": "«Роль инфильтрации в гидрологическом цикле» (1933): вода стекает только когда интенсивность дождя превышает то, что впитывает почва, поэтому один и тот же дождь может поднять реку или нет.",
"de": "„The role of infiltration in the hydrologic cycle“ (1933): Regen fließt nur ab, wenn seine Intensität die Aufnahmefähigkeit des Bodens übersteigt; derselbe Regen kann einen Fluss heben oder nicht."
},
"rule": "Rain alone does not tell you the river will rise: compare how hard it rains with what the ground has already absorbed.",
"needs": {
"code": "needs_idea",
"note": "rain intensity (mm/h) against the rise of the level at a gauge in the next 24 hours: share of heavy-rain hours with no rise; bridge rain_to_river_lag; needs a rain series; not computed yet"
}
},
{
"id": "bartlett_ms",
"name": "Maurice S. Bartlett",
"name_ru": "Морис С. Бартлетт",
"years": "1910–2002",
"wiki": "https://en.wikipedia.org/wiki/M._S._Bartlett",
"zone": "stale_data",
"idea": {
"en": "Bartlett's formula (1946): the sample autocorrelation of white noise has variance about 1/n, so values within ±2/√n are noise; the lag where a series stops standing out shows how long a reading remembers itself.",
"ru": "Формула Бартлетта (1946): выборочная автокорреляция белого шума имеет дисперсию около 1/n, поэтому значения внутри ±2/√n — шум; лаг, на котором ряд перестаёт выделяться, показывает, как долго показание помнит себя.",
"de": "Bartletts Formel (1946): Die Stichproben-Autokorrelation von weißem Rauschen hat etwa die Varianz 1/n, Werte innerhalb ±2/√n sind Rauschen; der Lag, ab dem eine Reihe nicht mehr auffällt, zeigt, wie lange ein Messwert sich selbst «erinnert»."
},
"rule": "Count the hours until a station's hourly air series stops being distinguishable from noise before treating an old reading as current.",
"needs": {
"code": "needs_idea",
"note": "first lag where |r_k| < 2/sqrt(n) of an hourly UBA series (station x substance), once a day; bridge reading_lifetime_from_spread; not computed yet"
}
},
{
"id": "nash_je",
"name": "J. Eamonn Nash",
"name_ru": "Дж. Имонн Нэш",
"years": "1927–2000",
"wiki": "https://en.wikipedia.org/wiki/Nash%E2%80%93Sutcliffe_model_efficiency_coefficient",
"zone": "one_model",
"idea": {
"en": "Nash–Sutcliffe efficiency (1970): NSE = 1 − Σ(observed − model)² / Σ(observed − mean)²; below 0 the model is worse than just the average of what was measured.",
"ru": "Коэффициент Нэша–Сатклиффа (1970): NSE = 1 − Σ(замер − модель)² / Σ(замер − среднее)²; ниже 0 модель хуже простого среднего по замерам.",
"de": "Nash-Sutcliffe-Effizienz (1970): NSE = 1 − Σ(Messung − Modell)² / Σ(Messung − Mittel)²; unter 0 ist das Modell schlechter als der bloße Mittelwert der Messungen."
},
"rule": "Before quoting a model value, ask whether it beats the plain average of what was measured over the same hours.",
"needs": {
"code": "needs_idea",
"note": "NSE of the last 24 h: Open-Meteo hourly rain (model) against DWD CDC 01975 R1 (measured); bridge rain_model_vs_gauge; Open-Meteo licence is non-commercial, not computed yet"
}
},
{
"id": "krige_dg",
"name": "Danie G. Krige",
"name_ru": "Дани Г. Криге",
"years": "1919–2013",
"wiki": "https://en.wikipedia.org/wiki/Danie_G._Krige",
"zone": "one_model",
"idea": {
"en": "Krige's mine-valuation work (1951): estimate a value between measuring points as a weighted mix of its neighbours, weights from how strongly nearby points resemble each other (later called kriging).",
"ru": "Работа Криге об оценке рудников (1951): значение между точками измерения оценивают как взвешенную смесь соседей, веса — по тому, насколько близкие точки похожи друг на друга (позже названо кригингом).",
"de": "Kriges Arbeit zur Erzbewertung (1951): Ein Wert zwischen Messpunkten wird als gewichtete Mischung der Nachbarn geschätzt, die Gewichte folgen aus der Ähnlichkeit naher Punkte (später Kriging)."
},
"rule": "A value for a place without a sensor is an estimate from neighbours; check it by hiding one station and predicting it from the others.",
"needs": {
"code": "needs_idea",
"note": "hourly NO2 of one UBA station against an estimate from the other stations of the same city (and against the nearest one), error in ug/m3; bridge station_from_neighbours; not computed yet"
}
},
{
"id": "bamberger_r",
"name": "Richard Bamberger",
"name_ru": "Рихард Бамбергер",
"years": "1911–2007",
"wiki": "https://de.wikipedia.org/wiki/Richard_Bamberger",
"zone": "answer_cost",
"idea": {
"en": "Wiener Sachtextformel (with Vanecek, 1984): reading level = 0.1935·MS + 0.1672·SL + 0.1297·IW − 0.0327·ES − 0.875 (share of 3+ syllable words, sentence length, share of long words, share of one-syllable words).",
"ru": "Венская формула текста Sachtextformel (с Ванечеком, 1984): ступень чтения = 0,1935·MS + 0,1672·SL + 0,1297·IW − 0,0327·ES − 0,875 (доля слов от 3 слогов, длина предложения, доля длинных слов, доля односложных).",
"de": "Wiener Sachtextformel (mit Vanecek, 1984): Lesestufe = 0,1935·MS + 0,1672·SL + 0,1297·IW − 0,0327·ES − 0,875 (Anteil dreisilbiger Wörter, Satzlänge, Anteil langer Wörter, Anteil einsilbiger Wörter)."
},
"rule": "How hard a German text is to read is a number; answer in the reading level of the person asking, not of the source.",
"needs": {
"code": "needs_idea",
"note": "WSTF1 reading level of German headlines per outlet, once a day; bridge headline_reading_level; needs German headline text per outlet; not computed yet"
}
},
{
"id": "huffman_da",
"name": "David A. Huffman",
"name_ru": "Дэвид А. Хаффман",
"years": "1925–1999",
"wiki": "https://en.wikipedia.org/wiki/David_A._Huffman",
"zone": "answer_cost",
"idea": {
"en": "Minimum-redundancy codes (1952): the shortest prefix code has average length at least the entropy and less than one bit above it; the gap is the price of saying it in words instead of the ideal code.",
"ru": "Коды минимальной избыточности (1952): кратчайший префиксный код имеет среднюю длину не меньше энтропии и меньше чем на бит выше; разрыв — цена того, что сказано словами, а не идеальным кодом.",
"de": "Codes minimaler Redundanz (1952): Der kürzeste Präfixcode hat eine mittlere Länge von mindestens der Entropie und weniger als ein Bit darüber; die Lücke ist der Preis des Sagens in Worten."
},
"rule": "What a message costs is bounded below by the entropy of what it can say; compare the day's mix of speech acts with that bound.",
"needs": {
"code": "needs_idea",
"note": "average Huffman code length (bits per headline) for the day's mix of five speech-act classes against its entropy, once a day; bridge day_message_cost; not computed yet"
}
},
{
"id": "mann_hb",
"name": "Henry B. Mann",
"name_ru": "Генри Б. Манн",
"years": "1905–2000",
"wiki": "https://en.wikipedia.org/wiki/Henry_Mann",
"zone": "rumour_vs_fact",
"idea": {
"en": "Nonparametric tests against trend (Econometrica, 1945): rank correlation of values with time, null hypothesis no trend; a headline that says 'rising' or 'falling' can be tested against the series it is about.",
"ru": "Непараметрические критерии тренда (Econometrica, 1945): ранговая корреляция значений со временем, нулевая гипотеза — тренда нет; заголовок «растёт» или «падает» проверяется по ряду, о котором он.",
"de": "Nichtparametrische Tests auf Trend (Econometrica, 1945): Rangkorrelation der Werte mit der Zeit, Nullhypothese kein Trend; eine Schlagzeile «steigt» oder «fällt» lässt sich an der zugehörigen Reihe prüfen."
},
"rule": "'Rising' or 'falling' in a headline is a claim about a series; test the series for trend before repeating it.",
"needs": {
"code": "needs_idea",
"note": "tau and p of Mann trend over 7 days for the series a 'rising/falling' headline is about (water level, price, NO2), once a day; bridge headline_trend_check; not computed yet"
}
},
{
"id": "daley_dj",
"name": "Daryl J. Daley",
"name_ru": "Дэрил Дж. Дэйли",
"years": "1939–2023",
"wiki": "https://en.wikipedia.org/wiki/Rumor_spread_in_social_network",
"zone": "side_effects",
"idea": {
"en": "Daley–Kendall rumour model (Nature 1964, 'Stochastic rumours' 1965): the spreader goes quiet on meeting someone who already knows, so the story stops spreading before everyone has heard it; the final share who heard is about 0.8 almost whatever the start.",
"ru": "Модель слуха Дэйли–Кендалла (Nature 1964, «Stochastic rumours» 1965): рассказчик замолкает, встретив того, кто уже знает, поэтому история перестаёт расходиться раньше, чем её услышат все; итоговая доля узнавших около 0,8 почти при любом старте.",
"de": "Daley-Kendall-Gerüchtmodell (Nature 1964, „Stochastic rumours“ 1965): Wer weitererzählt, verstummt beim Treffen auf einen Wissenden, die Geschichte endet vor allen Hörern; der Endanteil der Wissenden liegt bei etwa 0,8 fast unabhängig vom Start."
},
"rule": "A story that stops far below the share a rumour would reach was put down early; compare the outlets that carried it with that figure.",
"needs": {
"code": "needs_idea",
"note": "share of tracked outlets that carried a radar story against 0.8; stopped far below means put down early; bridge rumour_stops_early; not computed yet"
}
},
{
"id": "hick_we",
"name": "William E. Hick",
"name_ru": "Уильям Э. Хик",
"years": "1912–1974",
"wiki": "https://en.wikipedia.org/wiki/W._E._Hick",
"zone": "answer_cost",
"idea": {
"en": "Hick's law ('On the rate of gain of information', 1952): the time to choose grows with the logarithm of the number of alternatives, about log2(n+1); every extra option costs the reader a little, but fewer than a linear count suggests.",
"ru": "Закон Хика («On the rate of gain of information», 1952): время выбора растёт как логарифм числа вариантов, около log2(n+1); каждый лишний вариант стоит читателю немного, но меньше, чем подсказывает линейный счёт.",
"de": "Hick'sches Gesetz („On the rate of gain of information“, 1952): Die Wahlzeit wächst mit dem Logarithmus der Zahl der Alternativen, etwa log2(n+1); jede weitere Option kostet den Leser etwas, aber weniger als ein linearer Zähler vermuten lässt."
},
"rule": "Price of a choice in bits is log2(n+1): offer few, ranked options instead of a long list.",
"needs": {
"code": "needs_idea",
"note": "log2(n+1) for the number of separate stories in a radar summary or options in a check_place answer, every call; bridge headline_choice_cost; not computed yet"
}
},
{
"id": "ezekiel_m",
"name": "Mordecai Ezekiel",
"name_ru": "Мордехай Эзекиел",
"years": "1899–1974",
"wiki": "https://en.wikipedia.org/wiki/Mordecai_Ezekiel",
"zone": "side_effects",
"idea": {
"en": "The Cobweb Theorem (Quarterly Journal of Economics, 1938): when supply answers last period's price, the price can swing around its balance from one period to the next, steadily, shrinking or growing.",
"ru": "Теорема паутины (Quarterly Journal of Economics, 1938): когда предложение отвечает на цену прошлого периода, цена может качаться вокруг равновесия от периода к периоду — ровно, затухая или раскачиваясь.",
"de": "Das Spinnwebtheorem (Quarterly Journal of Economics, 1938): Antwortet das Angebot auf den Preis der Vorperiode, kann der Preis von Periode zu Periode um das Gleichgewicht schwingen, gleichmäßig, abklingend oder aufschaukelnd."
},
"rule": "A price that swings day to day after every move can be an echo of last day's price, not news; check the sign of daily changes.",
"needs": {
"code": "needs_idea",
"note": "lag-1 autocorrelation and share of sign changes of daily changes of the average day-ahead price DE-LU over 30 days, once a day; bridge cobweb_price_swing; not computed yet"
}
},
{
"id": "brehm_jw",
"name": "Jack W. Brehm",
"name_ru": "Джек У. Брем",
"years": "1928–2009",
"wiki": "https://de.wikipedia.org/wiki/Jack_W._Brehm",
"zone": "side_effects",
"idea": {
"en": "A theory of psychological reactance (1966): a threat to a person's freedom of choice makes them push back and want the blocked option more; a demand can raise the very behaviour it forbids.",
"ru": "Теория психологической реактивности (1966): угроза свободе выбора вызывает противодействие и желание именно запрещённого; требование может усилить то, что оно запрещает.",
"de": "Theorie der psychologischen Reaktanz (1966): Eine Bedrohung der Wahlfreiheit löst Gegenwehr aus und steigert den Wunsch nach der versperrten Option; eine Forderung kann das Verbotene verstärken."
},
"rule": "A demand followed by a threat in the same story is a sign of pushback, not of obedience; count how often that sequence appears.",
"needs": {
"code": "needs_idea",
"note": "share of radar stories where a 'demand' speech act is followed by a 'threat' within 24 h; bridge demand_then_threat; needs speech-act order per story; not computed yet"
}
},
{
"id": "hannan_ej",
"name": "Edward J. Hannan",
"name_ru": "Эдвард Дж. Ханнан",
"years": "1921–1994",
"wiki": "https://en.wikipedia.org/wiki/Edward_J._Hannan",
"zone": "one_model",
"idea": {
"en": "Hannan–Quinn criterion (with Quinn, 1979): the order of an autoregression is chosen with a penalty of 2k·log log n, between AIC and BIC; different criteria can pick different models from the same data.",
"ru": "Критерий Ханнана–Куинна (с Куинном, 1979): порядок авторегрессии выбирают со штрафом 2k·log log n, между AIC и BIC; разные критерии могут выбрать разные модели по тем же данным.",
"de": "Hannan-Quinn-Kriterium (mit Quinn, 1979): Die Ordnung einer Autoregression wird mit Strafterm 2k·log log n gewählt, zwischen AIC und BIC; verschiedene Kriterien können aus denselben Daten verschiedene Modelle wählen."
},
"rule": "If AIC, BIC and Hannan-Quinn pick different model orders for the same series, the model is a choice, not a fact.",
"needs": {
"code": "needs_idea",
"note": "share of stations whose AR order for hourly UBA NO2 over 7 days differs between HQ, AIC and BIC, once a day; bridge order_criteria_disagree; not computed yet"
}
},
{
"id": "quenouille_mh",
"name": "Maurice H. Quenouille",
"name_ru": "Морис Г. Кенуй",
"years": "1924–1973",
"wiki": "https://en.wikipedia.org/wiki/Maurice_Quenouille",
"zone": "one_model",
"idea": {
"en": "Jackknife ('Notes on bias in estimation', 1956): recompute an estimate leaving out one observation at a time; how far the result moves shows how much of it rests on any single one.",
"ru": "Складной нож («Notes on bias in estimation», 1956): пересчитывать оценку, по очереди убирая по одному наблюдению; насколько сдвигается результат, настолько он держится на одном источнике.",
"de": "Jackknife („Notes on bias in estimation“, 1956): Eine Schätzung wird jeweils ohne eine Beobachtung neu berechnet; die Verschiebung zeigt, wie stark sie an einer einzelnen hängt."
},
"rule": "Drop each source in turn and recompute; if the number jumps, it stands on one source.",
"needs": {
"code": "needs_idea",
"note": "radar index 0-100 recomputed leaving out each outlet in turn: largest shift in points, every 30 min; bridge one_outlet_holds_index; data exists, not computed yet"
}
},
{
"id": "almon_s",
"name": "Shirley M. Almon",
"name_ru": "Ширли М. Алмон",
"years": "1935–1975",
"wiki": "https://en.wikipedia.org/wiki/Shirley_Montag_Almon",
"zone": "stale_data",
"idea": {
"en": "The distributed lag between capital appropriations and expenditures (Econometrica, 1965): the effect of a past value is spread over several periods with weights on a smooth polynomial; the period of greatest weight is the typical delay.",
"ru": "Распределённый лаг между ассигнованиями и расходами (Econometrica, 1965): эффект прошлого значения растягивается на несколько периодов с весами на гладком многочлене; период с наибольшим весом — типичная задержка.",
"de": "Die verteilte Verzögerung zwischen Bewilligungen und Ausgaben (Econometrica, 1965): Die Wirkung eines früheren Wertes verteilt sich mit Gewichten auf einem glatten Polynom über mehrere Perioden; die Periode mit dem größten Gewicht ist die übliche Verzögerung."
},
"rule": "A reading upstream leads the one downstream by a typical number of hours; know that delay before calling the downstream value stale.",
"needs": {
"code": "needs_idea",
"note": "lag weights 0-96 h of discharge Q at a lower Elbe gauge on an upper one (e.g. DRESDEN to MAGDEBURG-STROMBRUECKE, PEGELONLINE, non-tidal), hour of greatest weight, once a week; bridge upstream_lead_hours; not computed yet"
}
},
{
"id": "schreiber_w",
"name": "Wilfrid Schreiber",
"name_ru": "Вильфрид Шрайбер",
"years": "1904–1975",
"wiki": "https://de.wikipedia.org/wiki/Wilfrid_Schreiber",
"zone": "stale_data",
"idea": {
"en": "Schreiber-Plan ('Existenzsicherheit in der industriellen Gesellschaft', 1955): pensions are tied to the development of average earnings (dynamic pension), so a social benchmark moves with the wage level rather than staying fixed.",
"ru": "План Шрайбера («Existenzsicherheit in der industriellen Gesellschaft», 1955): пенсии привязаны к развитию среднего заработка (динамическая пенсия), поэтому социальный ориентир движется вместе с уровнем зарплат, а не стоит на месте.",
"de": "Schreiber-Plan („Existenzsicherheit in der industriellen Gesellschaft“, 1955): Renten werden an die Entwicklung der Durchschnittslöhne gebunden (dynamische Rente); eine soziale Richtgröße wandert mit dem Lohnniveau."
},
"rule": "A social limit stated in euros is only valid for its year; compare it with the average wage of that year and note when it was last updated.",
"needs": {
"code": "needs_idea",
"note": "Beitragsbemessungsgrenze 2026 (69 750 EUR a year, our social-insurance data) divided by the average annual earnings of the same year; needs an official source for the average earnings; bridge limit_follows_average_wage; not computed yet"
}
},
{
"id": "billings_ce",
"name": "Charles E. Billings",
"name_ru": "Чарльз Э. Биллингс",
"years": "1929–2010",
"wiki": "https://en.wikipedia.org/wiki/Aviation_Safety_Reporting_System",
"zone": "answer_cost",
"idea": {
"en": "Aviation Automation: The Search for a Human-Centered Approach (1997): problems with automation come from complexity, coupling, autonomy and opacity; the person must stay in the loop and be told plainly what the system is doing.",
"ru": "Aviation Automation: The Search for a Human-Centered Approach (1997): проблемы автоматики растут из сложности, связанности, самостоятельности и непрозрачности; человек должен оставаться в контуре и ясно знать, что делает система.",
"de": "Aviation Automation: The Search for a Human-Centered Approach (1997): Probleme der Automatisierung entstehen aus Komplexität, Kopplung, Autonomie und Undurchsichtigkeit; der Mensch muss im Regelkreis bleiben und klar erfahren, was das System tut."
},
"rule": "When a source is switched or a value is missing, say so; an unexplained switch leaves the reader out of the loop.",
"needs": {
"code": "needs_idea",
"note": "share of null values and inconsistent status when the source of a value is switched in airport/route data, every 30 min; bridge unexplained_source_switch; not computed yet"
}
},
{
"id": "parasuraman_r",
"name": "Raja Parasuraman",
"name_ru": "Раджа Парасураман",
"years": "1950–2015",
"wiki": "https://humanfactors.gmu.edu/articles/8945",
"zone": "side_effects",
"idea": {
"en": "Humans and Automation: Use, Misuse, Disuse, Abuse (with Riley, 1997): people trust a reliable aid and stop watching it, so the rare failure is the one they miss.",
"ru": "Humans and Automation: Use, Misuse, Disuse, Abuse (с Райли, 1997): люди доверяют надёжной подсказке и перестают за ней следить, поэтому редкий отказ они и пропускают.",
"de": "Humans and Automation: Use, Misuse, Disuse, Abuse (mit Riley, 1997): Menschen vertrauen einer zuverlässigen Hilfe und hören auf, sie zu beobachten; der seltene Ausfall wird deshalb übersehen."
},
"rule": "After a long run of stable values, a sudden jump is the likeliest to be missed; flag it.",
"needs": {
"code": "needs_idea",
"note": "share of jumps missed after a long run of stable hourly values (air, water, price), every 30 min; bridge calm_hides_the_jump; not computed yet"
}
},
{
"id": "moray_n",
"name": "Neville Moray",
"name_ru": "Невилл Морей",
"years": "1935–2017",
"wiki": "https://en.wikipedia.org/wiki/Neville_Moray",
"zone": "answer_cost",
"idea": {
"en": "Attention: Selective Processes in Vision and Hearing (1970): with many channels at once a listener follows the busy ones and misses a rare event on a quiet one.",
"ru": "Attention: Selective Processes in Vision and Hearing (1970): при многих каналах сразу слушатель следит за оживлёнными и пропускает редкое событие на тихом.",
"de": "Attention: Selective Processes in Vision and Hearing (1970): Bei vielen Kanälen gleichzeitig folgt man den lebhaften und verpasst ein seltenes Ereignis auf einem ruhigen."
},
"rule": "In a busy stream a rare event on a quiet source is easy to miss; count it separately.",
"needs": {
"code": "needs_idea",
"note": "share of updates on rare events in the whole headline stream, every 30 min; bridge rare_channel_missed; not computed yet"
}
},
{
"id": "helmreich_rl",
"name": "Robert L. Helmreich",
"name_ru": "Роберт Л. Хелмрайх",
"years": "1937–2012",
"wiki": "https://en.wikipedia.org/wiki/Crew_resource_management",
"zone": "rumour_vs_fact",
"idea": {
"en": "Threat and error management (Line Operations Safety Audit, 1990s): errors are normal; they are caught by explicit cross-checks and open communication between people, not by hoping nobody errs.",
"ru": "Управление угрозами и ошибками (Line Operations Safety Audit, 1990-е): ошибки неизбежны; их ловят явные перекрёстные проверки и открытое общение, а не надежда, что никто не ошибётся.",
"de": "Threat and Error Management (Line Operations Safety Audit, 1990er): Fehler sind normal; sie werden durch ausdrückliche Gegenprüfung und offene Kommunikation abgefangen, nicht durch die Hoffnung, dass niemand irrt."
},
"rule": "Successive versions of one event differ; count the differences and the corrections instead of trusting the latest one.",
"needs": {
"code": "needs_idea",
"note": "share of corrections and differences between successive summaries of one event, every 30 min; bridge versions_differ; not computed yet"
}
},
{
"id": "fitts_pm",
"name": "Paul M. Fitts",
"name_ru": "Пол Фиттс",
"years": "1912–1965",
"wiki": "https://en.wikipedia.org/wiki/Paul_Fitts",
"zone": "one_model",
"idea": {
"en": "Human Engineering for an Effective Air Navigation and Traffic Control System (1951): people and machines are each better at different jobs; assign each step to the one that does it better, not to whichever is at hand.",
"ru": "Human Engineering for an Effective Air Navigation and Traffic Control System (1951): люди и машины лучше справляются с разными делами; каждый шаг отдавай тому, кто делает его лучше, а не тому, кто под рукой.",
"de": "Human Engineering for an Effective Air Navigation and Traffic Control System (1951): Menschen und Maschinen sind bei verschiedenen Aufgaben besser; jeden Schritt dem geben, der ihn besser kann, nicht dem, der gerade zur Hand ist."
},
"rule": "Say which step the agent did by number and which needs a person to judge; do not let one model do both.",
"needs": {
"code": "covered",
"note": "the Baltic GPS sensor (/api/v1/gps-jam) hands satellite-position steps to a person or a second source when interference is raised; bridge gps_trust; also human_or_agent_step",
"covered_by": "gps_jam"
}
},
{
"id": "jeffs_jgh",
"name": "Jimmy Jeffs",
"name_ru": "Джимми Джеффс",
"years": "1900–1996",
"wiki": "https://en.wikipedia.org/wiki/Jimmy_Jeffs",
"zone": "answer_cost",
"idea": {
"en": "Civil air traffic officer at Croydon from 1922 and holder of ATC licence No. 1; credited with developing early procedures for preventing aircraft collisions.",
"ru": "Гражданский диспетчер в Кройдоне с 1922 года, обладатель лицензии УВД № 1; ему приписывают первые процедуры предотвращения столкновений самолётов.",
"de": "Ziviler Flugverkehrsleiter in Croydon ab 1922, Inhaber der ATC-Lizenz Nr. 1; ihm werden frühe Verfahren zur Kollisionsverhütung zugeschrieben."
},
"rule": "Do not give a go until the check has actually been read; if it was not, say hold.",
"needs": {
"code": "needs_idea",
"note": "a go answer only after the passport check was read; bridge hold_until_checked; rule without number"
}
},
{
"id": "league_aw",
"name": "Archie W. League",
"name_ru": "Арчи Лиг",
"years": "1907–1986",
"wiki": "https://en.wikipedia.org/wiki/Archie_League",
"zone": "answer_cost",
"idea": {
"en": "First US air traffic controller (St. Louis, 1929); directed aircraft with a red flag for hold and a checkered flag for go.",
"ru": "Первый диспетчер США (Сент-Луис, 1929); управлял самолётами красным флагом «ждать» и клетчатым «можно».",
"de": "Erster US-Fluglotse (St. Louis, 1929); lenkte Flugzeuge mit roter Flagge für Halten und karierter für Los."
},
"rule": "End the answer with one plain state, go or hold, not a paragraph the reader must decode.",
"needs": {
"code": "needs_idea",
"note": "a plain go/hold state at the end of an answer; bridge hold_until_checked; rule without number"
}
},
{
"id": "kerckhoffs_a",
"name": "Auguste Kerckhoffs",
"name_ru": "Огюст Керкгоффс",
"years": "1835–1903",
"wiki": "https://en.wikipedia.org/wiki/Auguste_Kerckhoffs",
"zone": "measurement_error",
"idea": {
"en": "Dutch linguist, professor at HEC Paris; in \"La cryptographie militaire\" (1883) he wrote that a system must not need secrecy of its design, only of the key.",
"ru": "Голландский лингвист, профессор HEC Paris; в «La cryptographie militaire» (1883) писал, что система не должна требовать секретности устройства, только ключа.",
"de": "Niederländischer Linguist, Professor an der HEC Paris; schrieb 1883 in \"La cryptographie militaire\", ein System dürfe nur den Schlüssel geheim halten müssen, nicht seinen Aufbau."
},
"rule": "Show how a check was made and keep secret only what must stay secret; a check that works only while its method is hidden is not a check.",
"needs": {
"code": "needs_idea",
"note": "open method, secret only the key; bridge open_method_only_key; rule without number"
}
},
{
"id": "vernam_gs",
"name": "Gilbert Vernam",
"name_ru": "Гилберт Вернам",
"years": "1890–1960",
"wiki": "https://en.wikipedia.org/wiki/Gilbert_Vernam",
"zone": "measurement_error",
"idea": {
"en": "AT&T engineer; in 1917 invented the stream cipher that combines a message with a key tape character by character (patent 1919); with Mauborgne it became the one-time pad.",
"ru": "Инженер AT&T; в 1917 изобрёл потоковый шифр, где сообщение складывается с лентой ключа символ за символом (патент 1919); вместе с Моборном стал одноразовым блокнотом.",
"de": "AT&T-Ingenieur; erfand 1917 die Stromchiffre, die Nachricht und Schlüsselband Zeichen für Zeichen verbindet (Patent 1919); mit Mauborgne wurde daraus das One-Time-Pad."
},
"rule": "A value that repeats is not a second proof: the same key, headline or hash seen twice counts once.",
"needs": {
"code": "needs_idea",
"note": "repeated value counts once; bridge hash_before_count; the once-only key rule is joint with Mauborgne"
}
},
{
"id": "johnson_nl",
"name": "Norman L. Johnson",
"name_ru": "Норман Л. Джонсон",
"years": "1917–2004",
"wiki": "https://en.wikipedia.org/wiki/Norman_Lloyd_Johnson",
"zone": "measurement_error",
"idea": {
"en": "British-American statistician; in his 1949 Biometrika paper on systems of frequency curves he described skewed, heavy-tailed data by transforming the normal curve (Johnson SU).",
"ru": "Британо-американский статистик; в статье 1949 года (Biometrika) описал скошенные данные с тяжёлыми хвостами преобразованием нормальной кривой (Johnson SU).",
"de": "Britisch-amerikanischer Statistiker; beschrieb 1949 in Biometrika schiefe Daten mit schweren Rändern durch Umformung der Normalkurve (Johnson SU)."
},
"rule": "Do not assume a bell curve: say how skewed the numbers are and how heavy the tails, then judge a jump against that shape.",
"needs": {
"code": "covered",
"note": "shape of series: skew and tail weight; bridge heavy_tails"
}
},
{
"id": "jones_rc",
"name": "R. Clark Jones",
"name_ru": "Р. Кларк Джонс",
"years": "1916–2004",
"wiki": "https://en.wikipedia.org/wiki/Robert_Clark_Jones",
"zone": "measurement_error",
"idea": {
"en": "American physicist (Bell Labs, then Polaroid 1944-1982); in \"Factors of Merit for Radiation Detectors\" (1949) he proposed comparing detectors by their signal against their own noise, not by raw output.",
"ru": "Американский физик (Bell Labs, затем Polaroid 1944–1982); в «Factors of Merit for Radiation Detectors» (1949) предложил сравнивать детекторы по сигналу относительно собственного шума, а не по сырому отклику.",
"de": "Amerikanischer Physiker (Bell Labs, dann Polaroid 1944-1982); schlug 1949 in \"Factors of Merit for Radiation Detectors\" vor, Detektoren am Signal im Verhältnis zu ihrem eigenen Rauschen zu messen, nicht am rohen Ausschlag."
},
"rule": "Compare two sources by the signal against each one's own noise, not by the raw size of the change.",
"needs": {
"code": "covered",
"note": "jump size against the series own usual wobble; bridge radar_noise"
}
},
{
"id": "basu_d",
"name": "Debabrata Basu",
"name_ru": "Дебабрата Басу",
"years": "1924–2001",
"wiki": "https://en.wikipedia.org/wiki/Debabrata_Basu",
"zone": "one_model",
"idea": {
"en": "Indian statistician (Indian Statistical Institute); in his 1971 circus example a formally unbiased weighted estimate of 50 elephants gives absurd totals because one unit gets almost all the weight.",
"ru": "Индийский статистик (Индийский статистический институт); в примере 1971 года с цирком формально несмещённая взвешенная оценка веса 50 слонов даёт нелепые суммы, потому что почти весь вес у одной единицы.",
"de": "Indischer Statistiker (Indian Statistical Institute); in seinem Zirkusbeispiel von 1971 liefert eine formal erwartungstreue gewichtete Schätzung für 50 Elefanten absurde Summen, weil eine Einheit fast das ganze Gewicht trägt."
},
"rule": "A correct formula is not enough: if one source carries almost all the weight, say so and check the total without it.",
"needs": {
"code": "needs_idea",
"note": "index with and without the outlet that carries most weight; bridge one_outlet_holds_index"
}
},
{
"id": "rosen_s",
"name": "Sherwin Rosen",
"name_ru": "Шервин Розен",
"years": "1938–2001",
"wiki": "https://en.wikipedia.org/wiki/Sherwin_Rosen",
"zone": "one_model",
"idea": {
"en": "American labor economist (University of Chicago); in \"The Economics of Superstars\" (1981) showed how small differences in quality turn into a large concentration of income and attention at the top.",
"ru": "Американский экономист труда (Чикагский университет); в «The Economics of Superstars» (1981) показал, как малые различия в качестве превращаются в сильную концентрацию дохода и внимания наверху.",
"de": "Amerikanischer Arbeitsökonom (University of Chicago); zeigte 1981 in \"The Economics of Superstars\", wie kleine Qualitätsunterschiede zu starker Konzentration von Einkommen und Aufmerksamkeit an der Spitze führen."
},
"rule": "When a few names take most of the attention, do not read their share as proof that they are much better or more true.",
"needs": {
"code": "covered",
"note": "share of attention held by the top names; bridge outlet_concentration"
}
},
{
"id": "kucera_h",
"name": "Henry Kučera",
"name_ru": "Генри Кучера",
"years": "1925–2010",
"wiki": "https://en.wikipedia.org/wiki/Henry_Ku%C4%8Dera",
"zone": "measurement_error",
"idea": {
"en": "Czech-American linguist at Brown University; with W. Nelson Francis built the Brown Corpus and in \"Computational Analysis of Present-Day American English\" (1967) measured word frequencies on a balanced sample of genres.",
"ru": "Чешско-американский лингвист из Брауновского университета; с У. Нельсоном Фрэнсисом собрал Брауновский корпус и в «Computational Analysis of Present-Day American English» (1967) измерил частоты слов на сбалансированной выборке жанров.",
"de": "Tschechisch-amerikanischer Linguist an der Brown University; baute mit W. Nelson Francis das Brown-Korpus und maß 1967 in \"Computational Analysis of Present-Day American English\" Worthäufigkeiten an einer ausgewogenen Auswahl von Textsorten."
},
"rule": "Judge a word as frequent only against a balanced reference, not against one feed or one genre.",
"needs": {
"code": "covered",
"note": "word rank against a balanced reference; bridge word_climbs_rank"
}
},
{
"id": "treisman_a",
"name": "Anne Treisman",
"name_ru": "Энн Трейсман",
"years": "1935–2018",
"wiki": "https://en.wikipedia.org/wiki/Anne_Treisman",
"zone": "answer_cost",
"idea": {
"en": "English cognitive psychologist (Princeton); in the feature integration theory (1980, with Garry Gelade) single features such as colour are seen at once, but combinations must be checked object by object and can be wrongly glued together.",
"ru": "Английский когнитивный психолог (Принстон); в теории интеграции признаков (1980, с Гэрри Гелейдом) отдельные признаки вроде цвета видны сразу, а их сочетания проверяются объект за объектом и могут склеиться неверно.",
"de": "Englische Kognitionspsychologin (Princeton); nach der Merkmalsintegrationstheorie (1980, mit Garry Gelade) werden einzelne Merkmale wie Farbe sofort gesehen, Kombinationen aber nur Objekt für Objekt geprüft und können falsch verbunden werden."
},
"rule": "One detail can be checked at a glance; a fact built from several details must be checked as a whole, source by source, or the details may come from different stories.",
"needs": {
"code": "needs_idea",
"note": "place, time and size of one event: from one outlet or glued from several; bridge glued_details"
}
},
{
"id": "hardin_g",
"name": "Garrett Hardin",
"name_ru": "Гаррет Хардин",
"years": "1915–2003",
"wiki": "https://en.wikipedia.org/wiki/Garrett_Hardin",
"zone": "side_effects",
"idea": {
"en": "American ecologist (UC Santa Barbara); in \"The Tragedy of the Commons\" (Science, 1968) showed how a free shared resource is worn out when each user gains from one more use and all share the damage.",
"ru": "Американский эколог (Калифорнийский университет в Санта-Барбаре); в «The Tragedy of the Commons» (Science, 1968) показал, как общий бесплатный ресурс истощается, когда каждому выгодно ещё одно использование, а ущерб делят все.",
"de": "Amerikanischer Ökologe (UC Santa Barbara); zeigte 1968 in \"The Tragedy of the Commons\" (Science), wie eine freie gemeinsame Ressource verbraucht wird, wenn jeder von einer weiteren Nutzung profitiert und alle den Schaden teilen."
},
"rule": "A free shared source is not endless: poll it as often as the data changes, not as often as you can.",
"needs": {
"code": "needs_idea",
"note": "calls to free upstream sources that hit limits; bridge shared_free_source"
}
},
{
"id": "illich_i",
"name": "Ivan Illich",
"name_ru": "Иван Иллич",
"years": "1926–2002",
"wiki": "https://en.wikipedia.org/wiki/Ivan_Illich",
"zone": "side_effects",
"idea": {
"en": "Austrian philosopher and social critic; in \"Energy and Equity\" (1974) argued that past a threshold faster transport costs more time than it saves, and called this counterproductivity.",
"ru": "Австрийский философ и социальный критик; в «Energy and Equity» (1974) доказывал, что за порогом более быстрый транспорт отнимает больше времени, чем экономит, и назвал это контрпродуктивностью.",
"de": "Österreichischer Philosoph und Gesellschaftskritiker; vertrat 1974 in \"Energy and Equity\", dass schnellerer Verkehr jenseits einer Schwelle mehr Zeit kostet, als er spart, und nannte das Kontraproduktivität."
},
"rule": "Judge a route by the whole time door to door, with waiting, parking and transfers, not by its top speed.",
"needs": {
"code": "needs_idea",
"note": "door-to-door time against moving time; bridge door_to_door_time"
}
},
{
"id": "lichtenstein_s",
"name": "Sarah Lichtenstein",
"name_ru": "Сара Лихтенштейн",
"years": "1933–2017",
"wiki": "https://pubmed.ncbi.nlm.nih.gov/31580114/",
"zone": "own_limits",
"idea": {
"en": "American decision researcher (Oregon Research Institute, Decision Research); with Fischhoff and Phillips reviewed \"Calibration of Probabilities\" (1977): people sure of an answer are right far less often than they say.",
"ru": "Американский исследователь решений (Oregon Research Institute, Decision Research); с Фишхоффом и Филлипсом написала обзор «Calibration of Probabilities» (1977): люди, уверенные в ответе, правы гораздо реже, чем говорят.",
"de": "Amerikanische Entscheidungsforscherin (Oregon Research Institute, Decision Research); zeigte mit Fischhoff und Phillips 1977 in \"Calibration of Probabilities\", dass Menschen, die sich sicher sind, viel seltener recht haben, als sie sagen."
},
"rule": "Keep score of how often \"sure\" was right; if it is right less often than said, lower the word, not only the number.",
"needs": {
"code": "covered",
"note": "calibration of sure answers; bridge own_confidence (Harman)"
}
},
{
"id": "luft_j",
"name": "Joseph Luft",
"name_ru": "Джозеф Луфт",
"years": "1916–2014",
"wiki": "https://en.wikipedia.org/wiki/Johari_window",
"zone": "own_limits",
"idea": {
"en": "American psychologist; with Harrington Ingham drew the Johari window (UCLA, 1955): what is known to oneself and to others, and the blind spot known to others but not to oneself.",
"ru": "Американский психолог; вместе с Харрингтоном Ингемом нарисовал окно Джохари (UCLA, 1955): что известно себе и другим, и слепое пятно, видное другим, но не себе.",
"de": "Amerikanischer Psychologe; zeichnete mit Harrington Ingham 1955 an der UCLA das Johari-Fenster: was man selbst und andere wissen, und den blinden Fleck, den nur andere sehen."
},
"rule": "Ask what others see in your answer that you do not; the blind spot is found only from outside.",
"needs": {
"code": "needs_idea",
"note": "objections other models raise that the author missed; bridge blind_spot_from_outside"
}
},
{
"id": "ingham_h",
"name": "Harrington Ingham",
"name_ru": "Харрингтон Ингем",
"years": "1916–1995",
"wiki": "https://en.wikipedia.org/wiki/Johari_window",
"zone": "own_limits",
"idea": {
"en": "American psychologist; co-author of the Johari window (UCLA, 1955), a four-cell map of what is known to oneself and to others.",
"ru": "Американский психолог; соавтор окна Джохари (UCLA, 1955) — четырёхклеточной карты того, что известно себе и другим.",
"de": "Amerikanischer Psychologe; Mitautor des Johari-Fensters (UCLA, 1955), einer Vier-Felder-Karte dessen, was man selbst und andere wissen."
},
"rule": "Keep a cell for what others know about you and you do not; leave it empty only after asking.",
"needs": {
"code": "needs_idea",
"note": "same as luft_j; bridge blind_spot_from_outside"
}
},
{
"id": "michotte_a",
"name": "Albert Michotte",
"name_ru": "Альбер Мишотт",
"years": "1881–1965",
"wiki": "https://en.wikipedia.org/wiki/Albert_Michotte",
"zone": "look_alike",
"idea": {
"en": "Belgian experimental psychologist (Louvain); in \"La perception de la causalité\" (1946) showed that when one moving square stops and another starts right after, people see a push: timing alone makes the impression of cause.",
"ru": "Бельгийский экспериментальный психолог (Лёвен); в «La perception de la causalité» (1946) показал: если один квадрат останавливается, а другой сразу трогается, люди видят толчок — одна лишь последовательность создаёт впечатление причины.",
"de": "Belgischer Experimentalpsychologe (Löwen); zeigte 1946 in \"La perception de la causalité\": Hält ein Quadrat an und fährt ein anderes gleich los, sehen Menschen einen Stoß – allein die zeitliche Folge erzeugt den Eindruck einer Ursache."
},
"rule": "Right after is not because of: a headline just before a jump is not its cause until the timing is compared with ordinary hours.",
"needs": {
"code": "covered",
"note": "the Michotte sensor (/api/v1/michotte) gives the lift of headlines before radar jumps"
}
},
{
"id": "kelley_hh",
"name": "Harold H. Kelley",
"name_ru": "Гарольд Келли",
"years": "1921–2003",
"wiki": "https://en.wikipedia.org/wiki/Harold_Kelley",
"zone": "look_alike",
"idea": {
"en": "American social psychologist (UCLA); his covariation model (1967) says an effect is put down to the cause with which it varies over time, judged by consensus, distinctiveness and consistency.",
"ru": "Американский социальный психолог (UCLA); его модель ковариации (1967): следствие приписывают той причине, с которой оно меняется во времени, судя по согласию, особенности и постоянству.",
"de": "Amerikanischer Sozialpsychologe (UCLA); nach seinem Kovariationsmodell (1967) wird eine Wirkung der Ursache zugeschrieben, mit der sie über die Zeit variiert, beurteilt nach Konsens, Distinktheit und Konsistenz."
},
"rule": "Name a cause only if the effect follows it again and again, and not just as often without it.",
"needs": {
"code": "covered",
"note": "the Michotte sensor (/api/v1/michotte) compares headlines before jumps with ordinary half-hours"
}
},
{
"id": "winsor_cp",
"name": "Charles P. Winsor",
"name_ru": "Чарльз Уинзор",
"years": "1895–1951",
"wiki": "https://en.wikipedia.org/wiki/Charles_Winsor",
"zone": "measurement_error",
"idea": {
"en": "American engineer and biostatistician (Johns Hopkins); gave his name to winsorizing: extreme values are pulled in to a chosen percentile instead of being thrown away, so one spike cannot run the average.",
"ru": "Американский инженер и биостатистик (Университет Джонса Хопкинса); его именем названа винзоризация: крайние значения подтягивают к выбранному процентилю, а не выбрасывают, чтобы один выброс не управлял средним.",
"de": "Amerikanischer Ingenieur und Biostatistiker (Johns Hopkins); nach ihm ist die Winsorisierung benannt: Extremwerte werden auf ein gewähltes Perzentil gezogen statt verworfen, damit ein Ausreißer den Mittelwert nicht bestimmt."
},
"rule": "Report the average next to its winsorized version; if they differ a lot, one spike is speaking, not the whole series.",
"needs": {
"code": "covered",
"note": "the Winsor sensor (/api/v1/winsor) gives each radar's plain vs winsorized mean"
}
},
{
"id": "sen_pk",
"name": "Pranab K. Sen",
"name_ru": "Пранаб Кумар Сен",
"years": "1937–2023",
"wiki": "https://en.wikipedia.org/wiki/Pranab_K._Sen",
"zone": "measurement_error",
"idea": {
"en": "Indian-American statistician (University of North Carolina); in 1968 gave the Theil-Sen estimator: the slope of a trend is the median of slopes between pairs of points, so a few wild points do not tilt it.",
"ru": "Индийско-американский статистик (Университет Северной Каролины); в 1968 году дал оценку Тейла–Сена: наклон тренда — медиана наклонов между парами точек, и несколько диких точек его не перекашивают.",
"de": "Indisch-amerikanischer Statistiker (University of North Carolina); gab 1968 den Theil-Sen-Schätzer an: die Steigung eines Trends ist der Median der Steigungen zwischen Punktpaaren, sodass wenige wilde Punkte sie nicht kippen."
},
"rule": "Before saying a trend is rising, check the median-of-slopes trend too; if only the ordinary line rises, a few points are doing it.",
"needs": {
"code": "covered",
"note": "the Winsor sensor (/api/v1/winsor) gives each radar's least-squares vs Theil-Sen slope"
}
},
{
"id": "geisser_s",
"name": "Seymour Geisser",
"name_ru": "Сеймур Гайссер",
"years": "1929–2004",
"wiki": "https://en.wikipedia.org/wiki/Seymour_Geisser",
"zone": "one_model",
"idea": {
"en": "American statistician (University of Minnesota); in \"The predictive sample reuse method with applications\" (JASA, 1975) judged a model by how well it predicts data it was not fitted on, an early form of cross-validation.",
"ru": "Американский статистик (Университет Миннесоты); в «The predictive sample reuse method with applications» (JASA, 1975) оценивал модель по тому, как она предсказывает данные, на которых её не подгоняли, — ранняя форма перекрёстной проверки.",
"de": "Amerikanischer Statistiker (University of Minnesota); beurteilte 1975 in \"The predictive sample reuse method with applications\" (JASA) ein Modell danach, wie gut es Daten vorhersagt, an die es nicht angepasst wurde – eine frühe Form der Kreuzvalidierung."
},
"rule": "Judge a threshold on stories it was not tuned on; a rule that only fits the week it was made from has not been tested.",
"needs": {
"code": "needs_idea",
"note": "calibration on held-out stories; bridge check_on_unseen"
}
},
{
"id": "platt_jr",
"name": "John R. Platt",
"name_ru": "Джон Р. Платт",
"years": "1918–1992",
"wiki": "https://en.wikipedia.org/wiki/John_R._Platt",
"zone": "one_model",
"idea": {
"en": "American physicist and biophysicist (University of Chicago); in \"Strong Inference\" (Science, 1964) asked for alternative hypotheses and a crucial test that excludes some of them, instead of defending one idea.",
"ru": "Американский физик и биофизик (Чикагский университет); в «Strong Inference» (Science, 1964) требовал выдвигать альтернативные гипотезы и решающий опыт, который исключает часть из них, а не защищать одну идею.",
"de": "Amerikanischer Physiker und Biophysiker (University of Chicago); forderte 1964 in \"Strong Inference\" (Science) alternative Hypothesen und einen entscheidenden Test, der einige ausschließt, statt eine Idee zu verteidigen."
},
"rule": "Name at least two explanations and the one check that would tell them apart; run that check before choosing.",
"needs": {
"code": "needs_idea",
"note": "two explanations and a deciding check; bridge check_on_unseen"
}
},
{
"id": "bonferroni_ce",
"name": "Carlo Emilio Bonferroni",
"name_ru": "Карло Эмилио Бонферрони",
"years": "1892–1960",
"wiki": "https://en.wikipedia.org/wiki/Carlo_Emilio_Bonferroni",
"zone": "answer_cost",
"idea": {
"en": "Italian mathematician (University of Florence); his 1936 inequalities bound the chance that at least one of many events happens, the basis of the Bonferroni correction for many tests at once.",
"ru": "Итальянский математик (Флорентийский университет); его неравенства 1936 года ограничивают вероятность того, что произойдёт хотя бы одно из многих событий, — основа поправки Бонферрони для многих проверок сразу.",
"de": "Italienischer Mathematiker (Universität Florenz); seine Ungleichungen von 1936 begrenzen die Wahrscheinlichkeit, dass mindestens eines von vielen Ereignissen eintritt – Grundlage der Bonferroni-Korrektur für viele Tests zugleich."
},
"rule": "The more checks run at once, the stricter each must be; with twenty checks, one alarm a day is what luck alone gives.",
"needs": {
"code": "needs_idea",
"note": "expected false alarms among many checks; bridge many_checks_some_lucky"
}
},
{
"id": "sidak_z",
"name": "Zbyněk Šidák",
"name_ru": "Збынек Шидак",
"years": "1933–1999",
"wiki": "https://en.wikipedia.org/wiki/Zbyn%C4%9Bk_%C5%A0id%C3%A1k",
"zone": "answer_cost",
"idea": {
"en": "Czech mathematician (Czechoslovak Academy of Sciences); his 1967 paper gave the Šidák correction, the exact level per test for independent tests that keeps the chance of any false alarm at the chosen level.",
"ru": "Чешский математик (Чехословацкая академия наук); его статья 1967 года дала поправку Шидака — точный уровень на одну проверку для независимых проверок, при котором шанс хоть одной ложной тревоги остаётся заданным.",
"de": "Tschechischer Mathematiker (Tschechoslowakische Akademie der Wissenschaften); seine Arbeit von 1967 gab die Šidák-Korrektur, das exakte Niveau je Test bei unabhängigen Tests, das die Chance irgendeines Fehlalarms auf dem gewählten Niveau hält."
},
"rule": "For independent checks set each level so that the chance of any false alarm in the whole set stays at the chosen one.",
"needs": {
"code": "needs_idea",
"note": "same; bridge many_checks_some_lucky"
}
},
{
"id": "kotelnikov_va",
"name": "Vladimir Kotelnikov",
"name_ru": "Владимир Котельников",
"years": "1908–2005",
"wiki": "https://en.wikipedia.org/wiki/Vladimir_Kotelnikov",
"zone": "stale_data",
"idea": {
"en": "Soviet radio engineer; in his 1933 paper on the transmission capacity of ether and cables he proved that a signal is fully recovered only if it is sampled at least twice as often as its fastest change.",
"ru": "Советский радиоинженер; в докладе 1933 года о пропускной способности эфира и проволоки доказал, что сигнал восстанавливается полностью, только если отсчёты берут не реже чем вдвое чаще его самого быстрого изменения.",
"de": "Sowjetischer Funkingenieur; bewies 1933 in seiner Arbeit über die Übertragungskapazität von Äther und Kabel, dass ein Signal nur dann vollständig rekonstruiert wird, wenn es mindestens doppelt so oft abgetastet wird wie seine schnellste Änderung."
},
"rule": "Poll a source at least twice as often as it changes; slower polling does not just miss changes, it invents slow ones.",
"needs": {
"code": "covered",
"note": "polling rate against rate of change; bridge poll_fast_enough (Nyquist sensor)"
}
},
{
"id": "slepian_d",
"name": "David Slepian",
"name_ru": "Дэвид Слепиан",
"years": "1923–2007",
"wiki": "https://en.wikipedia.org/wiki/David_Slepian",
"zone": "one_model",
"idea": {
"en": "American mathematician (Bell Labs); with Jack K. Wolf in \"Noiseless coding of correlated information sources\" (1973) showed that two correlated sources need together only their joint information, not the sum of both.",
"ru": "Американский математик (Bell Labs); с Джеком Вольфом в «Noiseless coding of correlated information sources» (1973) показал: двум коррелированным источникам вместе нужна лишь их общая информация, а не сумма обеих.",
"de": "Amerikanischer Mathematiker (Bell Labs); zeigte 1973 mit Jack K. Wolf in \"Noiseless coding of correlated information sources\", dass zwei korrelierte Quellen zusammen nur ihre gemeinsame Information brauchen, nicht die Summe beider."
},
"rule": "Count what an outlet adds beyond the others, not its volume; two outlets that echo each other carry little more than one.",
"needs": {
"code": "covered",
"note": "the Slepian-Wolf sensor (/api/v1/slepian) gives what each outlet adds by compression"
}
},
{
"id": "wolf_jk",
"name": "Jack Keil Wolf",
"name_ru": "Джек Кейл Вольф",
"years": "1935–2011",
"wiki": "https://en.wikipedia.org/wiki/Jack_Wolf",
"zone": "one_model",
"idea": {
"en": "American information theorist (UC San Diego); co-author of the Slepian-Wolf theorem (1973) on coding correlated sources separately and decoding them together.",
"ru": "Американский теоретик информации (Калифорнийский университет в Сан-Диего); соавтор теоремы Слепиана–Вольфа (1973) о раздельном кодировании коррелированных источников и совместном декодировании.",
"de": "Amerikanischer Informationstheoretiker (UC San Diego); Mitautor des Slepian-Wolf-Theorems (1973) über getrennte Kodierung korrelierter Quellen und gemeinsame Dekodierung."
},
"rule": "Read several sources together before counting them: what they share is said once.",
"needs": {
"code": "covered",
"note": "the Slepian-Wolf sensor (/api/v1/slepian) gives what each outlet adds by compression"
}
},
{
"id": "cover_tm",
"name": "Thomas M. Cover",
"name_ru": "Томас Кавер",
"years": "1938–2012",
"wiki": "https://en.wikipedia.org/wiki/Thomas_M._Cover",
"zone": "one_model",
"idea": {
"en": "American information theorist (Stanford); in \"The Best Two Independent Measurements Are Not the Two Best\" (1974) showed that the two individually best measurements can make a worse pair than weaker ones; with Hart (1967) bounded the nearest-neighbour rule.",
"ru": "Американский теоретик информации (Стэнфорд); в «The Best Two Independent Measurements Are Not the Two Best» (1974) показал, что два по отдельности лучших измерения могут дать пару хуже, чем более слабые; с Хартом (1967) оценил правило ближайшего соседа.",
"de": "Amerikanischer Informationstheoretiker (Stanford); zeigte 1974 in \"The Best Two Independent Measurements Are Not the Two Best\", dass die zwei einzeln besten Messungen ein schlechteres Paar bilden können als schwächere; begrenzte mit Hart (1967) die Nächste-Nachbarn-Regel."
},
"rule": "Choose checks as a set: two strong checks that say the same thing are worth less than one strong and one different.",
"needs": {
"code": "needs_idea",
"note": "how often two passport lines fire together; bridge pair_not_two_best"
}
},
{
"id": "cherry_ec",
"name": "Colin Cherry",
"name_ru": "Колин Черри",
"years": "1914–1979",
"wiki": "https://en.wikipedia.org/wiki/Colin_Cherry",
"zone": "answer_cost",
"idea": {
"en": "British telecommunications engineer and cognitive scientist (Imperial College); in \"Some experiments on the recognition of speech, with one and with two ears\" (1953) named the cocktail party problem: a listener follows one voice and takes in very little of the others.",
"ru": "Британский инженер связи и когнитивист (Имперский колледж); в «Some experiments on the recognition of speech, with one and with two ears» (1953) назвал проблему вечеринки: слушатель следит за одним голосом и почти ничего не берёт из остальных.",
"de": "Britischer Nachrichtentechniker und Kognitionswissenschaftler (Imperial College); benannte 1953 in \"Some experiments on the recognition of speech, with one and with two ears\" das Cocktailparty-Problem: Man folgt einer Stimme und nimmt von den anderen kaum etwas auf."
},
"rule": "When many stories arrive at once, say which ones you did not follow; silence about them is not a finding.",
"needs": {
"code": "covered",
"note": "many stories at once, weaker response; bridge more_flow_less_response (Simmel sensor)"
}
},
{
"id": "zohary_m",
"name": "Michael Zohary",
"name_ru": "Михаэль Зохари",
"years": "1898–1983",
"wiki": "https://en.wikipedia.org/wiki/Michael_Zohary",
"zone": "rumour_vs_fact",
"idea": {
"en": "Israeli botanist (Hebrew University); introduced the principle of antitelechory: seeds of desert plants fall near the parent plant, so new plants grow where the old one already survived. Israel Prize 1954.",
"ru": "Израильский ботаник (Еврейский университет); ввёл принцип антителехории: семена пустынных растений падают рядом с материнским, и новое растение встаёт там, где старое уже выжило. Премия Израиля 1954.",
"de": "Israelischer Botaniker (Hebräische Universität); führte das Prinzip der Antitelechorie ein: Samen von Wüstenpflanzen fallen nahe der Mutterpflanze, sodass neue Pflanzen dort wachsen, wo die alte schon überlebt hat. Israel-Preis 1954."
},
"rule": "A story that stays where it was born is told by one community only; before calling it widely reported, check whether another language carries it.",
"needs": {
"code": "covered",
"note": "the Zohary sensor (/api/v1/zohary) gives the share of events that stay in their first language for 6 hours"
}
},
{
"id": "reichert_i",
"name": "Israel Reichert",
"name_ru": "Исраэль Райхерт",
"years": "1891–1975",
"wiki": "https://en.wikipedia.org/wiki/Israel_Reichert",
"zone": "own_limits",
"idea": {
"en": "Israeli plant pathologist and mycologist (Volcani Institute, Hebrew University); founded phytopathology in Israel and applied biogeographical principles to fungi. Israel Prize 1955.",
"ru": "Израильский фитопатолог и миколог (Институт Вулкани, Еврейский университет); основал фитопатологию в Израиле и применял принципы биогеографии к грибам. Премия Израиля 1955.",
"de": "Israelischer Pflanzenpathologe und Mykologe (Volcani-Institut, Hebräische Universität); begründete die Phytopathologie in Israel und übertrug Prinzipien der Biogeografie auf Pilze. Israel-Preis 1955."
},
"rule": "Set a pickers' rule of thumb next to the measured rain and temperature; the rule is a reason to look, the measurement is what happened.",
"needs": {
"code": "covered",
"note": "the page /de/pilzwetter-hamburg and /api/v1/pilzwetter set pickers' rules of thumb next to DWD rain"
}
},
{
"id": "fraenkel_a",
"name": "Abraham Fraenkel",
"name_ru": "Авраам Френкель",
"years": "1891–1965",
"wiki": "https://en.wikipedia.org/wiki/Abraham_Fraenkel",
"zone": "look_alike",
"idea": {
"en": "German-born Israeli mathematician (Hebrew University); with Zermelo gave the Zermelo-Fraenkel axioms of set theory, whose axiom of extensionality says two sets are equal exactly when they have the same members. Israel Prize 1956.",
"ru": "Немецко-израильский математик (Еврейский университет); вместе с Цермело дал аксиомы теории множеств Цермело–Френкеля; аксиома объёмности: два множества равны, когда у них одни и те же элементы. Премия Израиля 1956.",
"de": "Deutsch-israelischer Mathematiker (Hebräische Universität); formulierte mit Zermelo die Zermelo-Fraenkel-Axiome; das Extensionalitätsaxiom sagt, zwei Mengen sind gleich, wenn sie dieselben Elemente haben."
},
"rule": "Two reports are the same story when they carry the same facts, not when they use the same words.",
"needs": {
"code": "needs_idea",
"note": "same facts, not same words; bridges same_story_measures, hash_before_count"
}
},
{
"id": "goldberg_e",
"name": "Emanuel Goldberg",
"name_ru": "Эмануэль Гольдберг",
"years": "1881–1970",
"wiki": "https://en.wikipedia.org/wiki/Emanuel_Goldberg",
"zone": "own_limits",
"idea": {
"en": "Russian-born Israeli physicist and inventor (Zeiss Ikon, later El-Op); his Statistical Machine (US patent 1931) searched index codes recorded next to microfilmed documents, an early electronic search engine. Israel Prize 1968.",
"ru": "Российско-израильский физик и изобретатель (Zeiss Ikon, затем El-Op); его «статистическая машина» (патент США 1931) искала коды, записанные рядом с документами на микрофильме, — ранняя электронная поисковая машина. Премия Израиля 1968.",
"de": "In Russland geborener israelischer Physiker und Erfinder (Zeiss Ikon, später El-Op); seine Statistische Maschine (US-Patent 1931) suchte Indexcodes neben verfilmten Dokumenten, eine frühe elektronische Suchmaschine."
},
"rule": "A search finds only what was indexed; when nothing is found, say which index was searched, not that nothing exists.",
"needs": {
"code": "needs_idea",
"note": "name the index searched when nothing is found; bridge not_found_not_absent"
}
},
{
"id": "dvoretzky_a",
"name": "Aryeh Dvoretzky",
"name_ru": "Арье Дворецкий",
"years": "1916–2008",
"wiki": "https://en.wikipedia.org/wiki/Aryeh_Dvoretzky",
"zone": "measurement_error",
"idea": {
"en": "Israeli mathematician (Hebrew University, Weizmann Institute); with Kiefer and Wolfowitz proved in 1956 a bound on how far a distribution measured from n readings can be from the true one (DKW inequality). Israel Prize 1973.",
"ru": "Израильский математик (Еврейский университет, Институт Вейцмана); с Кифером и Вольфовицем в 1956 году доказал оценку того, насколько распределение, измеренное по n показаниям, может отличаться от истинного (неравенство ДКВ). Премия Израиля 1973.",
"de": "Israelischer Mathematiker (Hebräische Universität, Weizmann-Institut); bewies 1956 mit Kiefer und Wolfowitz eine Schranke dafür, wie weit eine aus n Messungen bestimmte Verteilung von der wahren abweichen kann (DKW-Ungleichung)."
},
"rule": "Before quoting a percentile of a series, say how many readings it rests on; with few readings the whole curve can be off by a wide band.",
"needs": {
"code": "covered",
"note": "the Dvoretzky sensor (/api/v1/dvoretzky) gives effective readings and the DKW band per radar"
}
},
{
"id": "lindenstrauss_j",
"name": "Joram Lindenstrauss",
"name_ru": "Йорам Линденштраус",
"years": "1936–2012",
"wiki": "https://en.wikipedia.org/wiki/Joram_Lindenstrauss",
"zone": "look_alike",
"idea": {
"en": "Israeli mathematician (Hebrew University); the Johnson-Lindenstrauss lemma (1984) shows that points in a high-dimensional space can be mapped to few dimensions while nearly keeping their distances. Israel Prize 1981.",
"ru": "Израильский математик (Еврейский университет); лемма Джонсона–Линденштрауса (1984): точки многомерного пространства можно перенести в немногие измерения, почти сохранив расстояния между ними. Премия Израиля 1981.",
"de": "Israelischer Mathematiker (Hebräische Universität); das Johnson-Lindenstrauss-Lemma (1984) zeigt, dass Punkte eines hochdimensionalen Raums in wenige Dimensionen abgebildet werden können und ihre Abstände fast behalten."
},
"rule": "A short fingerprint of a headline can keep how alike two headlines are; compare fingerprints first, read in full only the close pairs.",
"needs": {
"code": "needs_idea",
"note": "short fingerprints of headlines keep similarity; bridge same_story_measures"
}
},
{
"id": "samuel_cahn_e",
"name": "Ester Samuel-Cahn",
"name_ru": "Эстер Самуэль-Кан",
"years": "1933–2015",
"wiki": "https://en.wikipedia.org/wiki/Ester_Samuel-Cahn",
"zone": "answer_cost",
"idea": {
"en": "Norwegian-born Israeli statistician (Hebrew University); in 1984 showed that a single threshold set in advance, stopping at the first value above it, wins on average at least half of what a prophet who knows all values would get (prophet inequality). Israel Prize 2004.",
"ru": "Норвежско-израильский статистик (Еврейский университет); в 1984 году показала, что один заранее заданный порог (остановиться на первом значении выше него) даёт в среднем не меньше половины того, что получил бы пророк, знающий все значения (неравенство пророка). Премия Израиля 2004.",
"de": "In Norwegen geborene israelische Statistikerin (Hebräische Universität); zeigte 1984, dass eine im Voraus gesetzte Schwelle – beim ersten Wert darüber anhalten – im Mittel mindestens die Hälfte dessen bringt, was ein allwissender Prophet erhielte."
},
"rule": "Set the bar for stopping before you start reading sources, and stop at the first source that clears it; a fixed bar set in advance does at least half as well as knowing everything.",
"needs": {
"code": "needs_idea",
"note": "stop threshold set in advance; bridge economy_of_checking"
}
},
{
"id": "koriat_a",
"name": "Asher Koriat",
"name_ru": "Ашер Кориат",
"years": "1939–",
"wiki": "https://en.wikipedia.org/wiki/List_of_Israel_Prize_recipients",
"zone": "own_limits",
"idea": {
"en": "Israeli cognitive psychologist (University of Haifa), living; in \"The Self-Consistency Model of Subjective Confidence\" (Psychological Review, 2012) confidence tracks how consistently an answer comes back across samples, not whether it is correct. Israel Prize 2002.",
"ru": "Израильский когнитивный психолог (Хайфский университет), жив; в «The Self-Consistency Model of Subjective Confidence» (Psychological Review, 2012) уверенность отражает, насколько устойчиво ответ возвращается при повторных выборках, а не верен ли он. Премия Израиля 2002.",
"de": "Israelischer Kognitionspsychologe (Universität Haifa), lebt; nach seinem Selbstkonsistenzmodell (Psychological Review, 2012) misst Zuversicht, wie beständig eine Antwort bei wiederholtem Abrufen kommt, nicht ob sie stimmt."
},
"rule": "Asking yourself again and getting the same answer raises confidence, not correctness; check a consistent answer against the world too.",
"living": true,
"needs": {
"code": "covered",
"note": "consistency versus correctness of confidence; bridge own_confidence (Harman sensor)"
}
},
{
"id": "aumann_r",
"name": "Robert Aumann",
"name_ru": "Роберт Ауман",
"years": "1930–",
"wiki": "https://en.wikipedia.org/wiki/Robert_Aumann",
"zone": "own_limits",
"idea": {
"en": "Israeli-American mathematician (Hebrew University), living; in \"Agreeing to Disagree\" (1976) showed that people with common priors whose estimates are common knowledge cannot agree to disagree. Nobel 2005, Israel Prize 1994.",
"ru": "Израильско-американский математик (Еврейский университет), жив; в «Agreeing to Disagree» (1976) показал: люди с общими исходными убеждениями, чьи оценки известны друг другу, не могут «согласиться не соглашаться». Нобелевская премия 2005, премия Израиля 1994.",
"de": "Israelisch-amerikanischer Mathematiker (Hebräische Universität), lebt; zeigte 1976 in \"Agreeing to Disagree\", dass Menschen mit gemeinsamen Ausgangsannahmen, deren Schätzungen allen bekannt sind, nicht dauerhaft uneins bleiben können."
},
"rule": "If two models see the same facts and still disagree after hearing each other, they do not share the same information or the same starting assumptions; find which.",
"living": true,
"needs": {
"code": "needs_idea",
"note": "persistent disagreement between models with the same facts; bridge blind_spot_from_outside"
}
},
{
"id": "yaari_m",
"name": "Menahem Yaari",
"name_ru": "Менахем Яари",
"years": "1935–",
"wiki": "https://en.wikipedia.org/wiki/Menahem_Yaari",
"zone": "own_limits",
"idea": {
"en": "Israeli economist (Hebrew University), living; in \"The Dual Theory of Choice under Risk\" (Econometrica, 1987) moved the non-linearity from payoffs to probabilities: people weigh chances, not only amounts. Israel Prize 1987.",
"ru": "Израильский экономист (Еврейский университет), жив; в «The Dual Theory of Choice under Risk» (Econometrica, 1987) перенёс нелинейность с выигрышей на вероятности: люди взвешивают шансы, а не только суммы. Премия Израиля 1987.",
"de": "Israelischer Ökonom (Hebräische Universität), lebt; verlegte 1987 in \"The Dual Theory of Choice under Risk\" die Nichtlinearität von den Beträgen auf die Wahrscheinlichkeiten: Menschen gewichten Chancen, nicht nur Beträge."
},
"rule": "When a small chance is described, say the plain probability next to it; readers weigh chances unevenly.",
"living": true,
"needs": {
"code": "needs_idea",
"note": "plain probability next to described small chances; bridge sure_thing_weight"
}
},
{
"id": "benjamini_y",
"name": "Yoav Benjamini",
"name_ru": "Йоав Беньямини",
"years": "1949–",
"wiki": "https://en.wikipedia.org/wiki/Yoav_Benjamini",
"zone": "answer_cost",
"idea": {
"en": "Israeli statistician (Tel Aviv University), living; with Yosef Hochberg introduced the false discovery rate (1995): among many checks, control the share of alarms that are false rather than the chance of any false alarm. Israel Prize 2012.",
"ru": "Израильский статистик (Тель-Авивский университет), жив; с Йосефом Хохбергом ввёл долю ложных открытий (1995): при многих проверках держать под контролем долю ложных среди сработавших, а не шанс хоть одной ложной тревоги. Премия Израиля 2012.",
"de": "Israelischer Statistiker (Universität Tel Aviv), lebt; führte 1995 mit Yosef Hochberg die False Discovery Rate ein: bei vielen Prüfungen den Anteil falscher unter den Alarmen kontrollieren, nicht die Chance auf irgendeinen Fehlalarm."
},
"rule": "When many sensors fire at once, report how many of the alarms are expected to be false, not just that some fired.",
"living": true,
"needs": {
"code": "covered",
"note": "the Benjamini sensor (/api/v1/benjamini) gives raw alarms, the chance count and the FDR survivors"
}
},
{
"id": "eldar_y",
"name": "Yonina Eldar",
"name_ru": "Йонина Эльдар",
"years": "1973–",
"wiki": "https://en.wikipedia.org/wiki/Yonina_Eldar",
"zone": "stale_data",
"idea": {
"en": "Canadian-born Israeli engineer (Weizmann Institute), living; known for sub-Nyquist sampling: when a signal has few active parts, it can be recovered from far fewer samples than the Nyquist rate. Israel Prize 2025.",
"ru": "Канадско-израильский инженер (Институт Вейцмана), жива; известна выборкой ниже частоты Найквиста: если в сигнале мало активных частей, его можно восстановить по гораздо меньшему числу отсчётов. Премия Израиля 2025.",
"de": "In Kanada geborene israelische Ingenieurin (Weizmann-Institut), lebt; bekannt für Abtastung unterhalb der Nyquist-Rate: hat ein Signal nur wenige aktive Teile, lässt es sich aus viel weniger Abtastwerten rekonstruieren."
},
"rule": "A sparse source can be polled less often than its fastest change if you know where its activity is; say which assumption allows the slower polling.",
"living": true,
"needs": {
"code": "covered",
"note": "polling rate against rate of change; bridge poll_fast_enough (Nyquist sensor)"
}
},
{
"id": "goldreich_o",
"name": "Oded Goldreich",
"name_ru": "Одед Гольдрейх",
"years": "1957–",
"wiki": "https://en.wikipedia.org/wiki/Oded_Goldreich",
"zone": "answer_cost",
"idea": {
"en": "Israeli computer scientist (Weizmann Institute), living; with Goldwasser and Ron founded property testing (1998): decide whether a large object has a property, or is far from it, by looking at a small random sample. Israel Prize 2021.",
"ru": "Израильский информатик (Институт Вейцмана), жив; с Голдвассер и Рон основал проверку свойств (1998): решать, обладает ли большой объект свойством или далёк от него, глядя на малую случайную выборку. Премия Израиля 2021.",
"de": "Israelischer Informatiker (Weizmann-Institut), lebt; begründete 1998 mit Goldwasser und Ron das Property Testing: an einer kleinen Zufallsstichprobe entscheiden, ob ein großes Objekt eine Eigenschaft hat oder weit davon entfernt ist."
},
"rule": "To check a long answer or a large list, test a random sample and say how far from correct the whole can still be; do not claim it is fully correct.",
"living": true,
"needs": {
"code": "needs_idea",
"note": "random sample check of a long answer; bridge claimed_vs_found_complete"
}
},
{
"id": "shechtman_d",
"name": "Dan Shechtman",
"name_ru": "Дан Шехтман",
"years": "1941–",
"wiki": "https://en.wikipedia.org/wiki/Dan_Shechtman",
"zone": "own_limits",
"idea": {
"en": "Israeli materials scientist (Technion), living; discovered quasicrystals in 1982, a structure textbooks said was impossible, and was asked to leave his research group before it was accepted. Nobel 2011, Israel Prize 1998.",
"ru": "Израильский материаловед (Технион), жив; в 1982 году открыл квазикристаллы — структуру, невозможную по учебникам, и был вынужден уйти из исследовательской группы, прежде чем открытие признали. Нобелевская премия 2011, премия Израиля 1998.",
"de": "Israelischer Materialwissenschaftler (Technion), lebt; entdeckte 1982 Quasikristalle, eine laut Lehrbuch unmögliche Struktur, und musste seine Forschungsgruppe verlassen, bevor die Entdeckung anerkannt wurde."
},
"rule": "A measurement that contradicts the textbook is a reason to check the measurement, not to throw it away; say both.",
"living": true,
"needs": {
"code": "needs_idea",
"note": "a reading against the textbook is checked, not discarded; bridge first_look_is_obstacle"
}
},
{
"id": "dwork_c",
"name": "Cynthia Dwork",
"name_ru": "Синтия Дворк",
"years": "1958–",
"wiki": "https://en.wikipedia.org/wiki/Cynthia_Dwork",
"zone": "one_model",
"idea": {
"en": "American computer scientist (Microsoft Research, Harvard); with McSherry, Nissim and Smith defined differential privacy (2006): an answer should change little whether any one record is in the data or not. Hamming Medal 2020.",
"ru": "Американский информатик (Microsoft Research, Гарвард); с Макшерри, Ниссимом и Смитом определила дифференциальную приватность (2006): ответ должен мало меняться от того, есть ли в данных одна конкретная запись. Медаль Хэмминга 2020.",
"de": "Amerikanische Informatikerin (Microsoft Research, Harvard); definierte 2006 mit McSherry, Nissim und Smith die Differential Privacy: eine Antwort soll sich kaum ändern, ob ein einzelner Datensatz enthalten ist oder nicht."
},
"rule": "Before trusting an index, leave each source out in turn; if one source moves the answer a lot, say the index rests on it.",
"living": true,
"needs": {
"code": "covered",
"note": "the Dwork sensor (/api/v1/dwork) recomputes each radar index with each outlet left out"
}
},
{
"id": "glavieux_a",
"name": "Alain Glavieux",
"name_ru": "Ален Главьё",
"years": "1949–2004",
"wiki": "https://en.wikipedia.org/wiki/Alain_Glavieux",
"zone": "one_model",
"idea": {
"en": "French electrical engineer (ENST Bretagne); with Claude Berrou published turbo codes (1993), where two decoders improve each other by exchanging only extrinsic information - what each adds beyond what the other already knows. Hamming Medal 2003.",
"ru": "Французский инженер-электрик (ENST Bretagne); вместе с Клодом Берру опубликовал турбокоды (1993): два декодера улучшают друг друга, обмениваясь только внешней информацией — тем, что каждый добавляет сверх уже известного другому. Медаль Хэмминга 2003.",
"de": "Französischer Elektroingenieur (ENST Bretagne); veröffentlichte 1993 mit Claude Berrou die Turbo-Codes: zwei Decoder verbessern sich gegenseitig, indem sie nur extrinsische Information austauschen - was jeder über das dem anderen Bekannte hinaus beiträgt."
},
"rule": "When two sources confirm each other, count only what each adds beyond the other; an echo of your own input is not new evidence.",
"needs": {
"code": "covered",
"note": "the Slepian sensor (/api/v1/slepian) measures what each outlet adds beyond the others"
}
},
{
"id": "elias_p",
"name": "Peter Elias",
"name_ru": "Питер Элиас",
"years": "1923–2001",
"wiki": "https://en.wikipedia.org/wiki/Peter_Elias",
"zone": "one_model",
"idea": {
"en": "American information theorist (MIT); proposed list decoding (1957): when noise is high, the decoder returns a short list of candidate messages instead of forcing one answer. Hamming Medal 2002.",
"ru": "Американский теоретик информации (MIT); предложил списочное декодирование (1957): при сильном шуме декодер выдаёт короткий список возможных сообщений, а не навязывает один ответ. Медаль Хэмминга 2002.",
"de": "Amerikanischer Informationstheoretiker (MIT); schlug 1957 die Listendecodierung vor: bei starkem Rauschen gibt der Decoder eine kurze Liste möglicher Nachrichten aus, statt eine Antwort zu erzwingen."
},
"rule": "When the signal is noisy, give the two or three readings that fit, not one forced answer.",
"needs": {
"code": "needs_idea",
"note": "return a short list of fitting readings when noise is high; bridge several_hypotheses"
}
},
{
"id": "willems_f",
"name": "Frans Willems",
"name_ru": "Франс Виллемс",
"years": "1954–",
"wiki": "https://en.wikipedia.org/wiki/Frans_Willems",
"zone": "one_model",
"idea": {
"en": "Dutch information theorist (Eindhoven University of Technology); with Shtarkov and Tjalkens proposed context-tree weighting (1995), which averages the predictions of all tree models of a sequence instead of choosing one. Hamming Medal 2025.",
"ru": "Нидерландский теоретик информации (Технический университет Эйндховена); с Штарковым и Тьялкенсом предложил взвешивание по дереву контекстов (1995): прогнозы всех древесных моделей последовательности усредняются, а не выбирается одна. Медаль Хэмминга 2025.",
"de": "Niederländischer Informationstheoretiker (TU Eindhoven); schlug 1995 mit Schtarkow und Tjalkens die Context-Tree-Weighting-Methode vor, die die Vorhersagen aller Baummodelle einer Folge mittelt, statt eines auszuwählen."
},
"rule": "If several models of the same series are plausible, weigh them all and say how far they disagree, instead of picking one.",
"living": true,
"needs": {
"code": "needs_idea",
"note": "weigh all plausible models, report their spread; bridge several_hypotheses"
}
},
{
"id": "clark_dd",
"name": "David D. Clark",
"name_ru": "Дэвид Д. Кларк",
"years": "1944–",
"wiki": "https://en.wikipedia.org/wiki/David_D._Clark",
"zone": "answer_cost",
"idea": {
"en": "American computer scientist (MIT); with Saltzer and Reed stated the end-to-end argument (1981/1984): a check can be done completely only at the ends of a system, so checks inside it are just performance aids. Hamming Medal 1998.",
"ru": "Американский информатик (MIT); с Зальцером и Ридом сформулировал сквозной принцип (1981/1984): проверку можно сделать полностью только на концах системы, проверки внутри — лишь ускорение. Медаль Хэмминга 1998.",
"de": "Amerikanischer Informatiker (MIT); formulierte mit Saltzer und Reed das End-to-End-Argument (1981/1984): eine Prüfung ist nur an den Enden eines Systems vollständig möglich, Prüfungen im Inneren dienen nur der Leistung."
},
"rule": "Checks along the way do not replace one check at the end: compare the final answer with the original source.",
"living": true,
"needs": {
"code": "needs_idea",
"note": "final answer checked against the original source; bridge end_to_end_check"
}
},
{
"id": "thompson_k",
"name": "Ken Thompson",
"name_ru": "Кен Томпсон",
"years": "1943–",
"wiki": "https://en.wikipedia.org/wiki/Ken_Thompson",
"zone": "rumour_vs_fact",
"idea": {
"en": "American computer scientist (Bell Labs), co-creator of Unix; in his Turing lecture Reflections on Trusting Trust (1984) showed that a compiler can insert a hidden change that no source code shows. Hamming Medal 1990.",
"ru": "Американский информатик (Bell Labs), соавтор Unix; в тьюринговской лекции «Размышления о доверии к доверию» (1984) показал, что компилятор может вставить скрытое изменение, которого не видно ни в одном исходнике. Медаль Хэмминга 1990.",
"de": "Amerikanischer Informatiker (Bell Labs), Mitschöpfer von Unix; zeigte in seiner Turing-Vorlesung Reflections on Trusting Trust (1984), dass ein Compiler eine versteckte Änderung einfügen kann, die kein Quelltext zeigt."
},
"rule": "A relay can change a text without a trace; quote from the original, not from a retelling you cannot check.",
"living": true,
"needs": {
"code": "needs_idea",
"note": "quote the original, not a retelling; bridges chain_retelling, end_to_end_check"
}
},
{
"id": "pinsker_ms",
"name": "Mark Pinsker",
"name_ru": "Марк Пинскер",
"years": "1925–2003",
"wiki": "https://en.wikipedia.org/wiki/Mark_Pinsker",
"zone": "stale_data",
"idea": {
"en": "Russian mathematician (Institute for Information Transmission Problems, Moscow); Pinsker's inequality bounds how far two distributions can differ in shares (total variation) by their information divergence. Hamming Medal 1996.",
"ru": "Российский математик (ИППИ РАН, Москва); неравенство Пинскера ограничивает, насколько две доли-распределения могут разойтись (вариационное расстояние), через их информационную дивергенцию. Медаль Хэмминга 1996.",
"de": "Russischer Mathematiker (Institut für Probleme der Informationsübertragung, Moskau); die Pinsker-Ungleichung begrenzt, wie weit sich zwei Verteilungen in ihren Anteilen (Totalvariation) unterscheiden können, durch ihre Informationsdivergenz."
},
"rule": "Before saying today's news talks about something else, measure how far today's word mix is from the usual one and turn it into a share of words that moved.",
"needs": {
"code": "covered",
"note": "the Pinsker sensor (/api/v1/pinsker) measures how far each radar word mix moved from its usual 30 days"
}
},
{
"id": "arikan_e",
"name": "Erdal Arıkan",
"name_ru": "Эрдал Арыкан",
"years": "1958–",
"wiki": "https://en.wikipedia.org/wiki/Erdal_Ar%C4%B1kan",
"zone": "one_model",
"idea": {
"en": "Turkish information theorist (Bilkent University); channel polarization and polar codes (2009): many copies of a noisy channel can be split into nearly perfect and nearly useless ones, and data is sent only through the good ones. Hamming Medal 2018.",
"ru": "Турецкий теоретик информации (Университет Билкент); поляризация каналов и полярные коды (2009): копии шумного канала расщепляются на почти идеальные и почти бесполезные, и данные идут только через хорошие. Медаль Хэмминга 2018.",
"de": "Türkischer Informationstheoretiker (Bilkent-Universität); Kanalpolarisation und Polar-Codes (2009): Kopien eines verrauschten Kanals spalten sich in fast perfekte und fast nutzlose, und Daten laufen nur über die guten."
},
"rule": "Track which sources were later confirmed by others; lean on those that keep being confirmed and treat the rest as hints, not evidence.",
"living": true,
"needs": {
"code": "needs_idea",
"note": "per outlet share of headlines confirmed by 2+ other outlets over 30 days; bridge sources_polarize"
}
},
{
"id": "kleinrock_l",
"name": "Leonard Kleinrock",
"name_ru": "Леонард Клейнрок",
"years": "1934–",
"wiki": "https://en.wikipedia.org/wiki/Leonard_Kleinrock",
"zone": "answer_cost",
"idea": {
"en": "American computer scientist (UCLA); his MIT thesis Information Flow in Large Communication Nets (1962) applied queueing theory to message delays in networks: as a line nears full load, the delay grows without bound. Marconi Prize 1986.",
"ru": "Американский информатик (UCLA); в диссертации MIT «Поток информации в больших сетях связи» (1962) применил теорию очередей к задержкам сообщений: когда линия подходит к полной загрузке, задержка растёт без предела. Премия Маркони 1986.",
"de": "Amerikanischer Informatiker (UCLA); wandte in seiner MIT-Dissertation (1962) die Warteschlangentheorie auf Nachrichtenverzögerungen in Netzen an: nähert sich eine Leitung der Volllast, wächst die Verzögerung ohne Grenze."
},
"rule": "When our fetch budget runs near full, expect late and missing headlines; say the data may be late before saying the news is quiet.",
"living": true,
"needs": {
"code": "covered",
"note": "the Kleinrock sensor (/api/v1/kleinrock) measures how near our feed fetching runs to full load"
}
},
{
"id": "viterbi_aj",
"name": "Andrew Viterbi",
"name_ru": "Эндрю Витерби",
"years": "1935–",
"wiki": "https://en.wikipedia.org/wiki/Andrew_Viterbi",
"zone": "measurement_error",
"idea": {
"en": "Italian-born American engineer (UCLA, USC, co-founder of Qualcomm); the Viterbi algorithm (1967) finds the most likely sequence of hidden states behind noisy observations, so one odd reading does not flip the whole path. Marconi Prize 1990.",
"ru": "Американский инженер итальянского происхождения (UCLA, USC, сооснователь Qualcomm); алгоритм Витерби (1967) находит самую вероятную цепочку скрытых состояний за шумными наблюдениями, и одно странное показание не переворачивает весь путь. Премия Маркони 1990.",
"de": "In Italien geborener amerikanischer Ingenieur (UCLA, USC, Mitgründer von Qualcomm); der Viterbi-Algorithmus (1967) findet die wahrscheinlichste Folge verborgener Zustände hinter verrauschten Beobachtungen, sodass ein einzelner Ausreißer nicht den ganzen Pfad umwirft."
},
"rule": "Before announcing that a regime changed, ask whether the most likely path changes too, or only one reading flickered.",
"living": true,
"needs": {
"code": "covered",
"note": "the Viterbi sensor (/api/v1/viterbi) separates real crypto regime changes from flicker"
}
},
{
"id": "massey_jl",
"name": "James Massey",
"name_ru": "Джеймс Мэсси",
"years": "1934–2013",
"wiki": "https://en.wikipedia.org/wiki/James_Massey",
"zone": "one_model",
"idea": {
"en": "American information theorist (Notre Dame, ETH Zurich); introduced directed information (1990), which measures information flowing from one sequence to another over time, so feedback and the direction of influence can be told apart. Marconi Prize 1999.",
"ru": "Американский теоретик информации (Нотр-Дам, ETH Цюрих); ввёл направленную информацию (1990): сколько информации течёт от одной последовательности к другой во времени, так что обратную связь и направление влияния можно различить. Премия Маркони 1999.",
"de": "Amerikanischer Informationstheoretiker (Notre Dame, ETH Zürich); führte 1990 die gerichtete Information ein, die den Informationsfluss von einer Folge zu einer anderen über die Zeit misst, sodass Rückkopplung und Einflussrichtung unterscheidbar werden."
},
"rule": "When two radars move together, measure which one tells more about the other later; correlation alone does not say who leads.",
"needs": {
"code": "needs_idea",
"note": "directed information between radar series over half-hours; bridge who_leads_whom"
}
},
{
"id": "brandenburg_k",
"name": "Karlheinz Brandenburg",
"name_ru": "Карлхайнц Бранденбург",
"years": "1954–",
"wiki": "https://en.wikipedia.org/wiki/Karlheinz_Brandenburg",
"zone": "one_model",
"idea": {
"en": "German electrical engineer and mathematician (Fraunhofer IIS, TU Ilmenau), called the father of MP3; perceptual audio coding uses masking: a loud sound raises the threshold below which nearby weaker sounds are not heard. Eduard Rhein Technology Award 2015.",
"ru": "Немецкий инженер-электрик и математик (Fraunhofer IIS, ТУ Ильменау), «отец MP3»; перцептивное кодирование звука опирается на маскировку: громкий звук поднимает порог, ниже которого соседние тихие звуки не слышны. Технологическая премия Эдуарда Рейна 2015.",
"de": "Deutscher Elektroingenieur und Mathematiker (Fraunhofer IIS, TU Ilmenau), Vater des MP3; die wahrnehmungsbasierte Audiocodierung nutzt die Verdeckung: ein lauter Ton hebt die Schwelle, unter der benachbarte leisere Töne nicht gehört werden. Eduard-Rhein-Technologiepreis 2015."
},
"rule": "When one story is loud, quieter stories next to it in time drop below notice; after a big jump, look at what the other radars stopped carrying.",
"living": true,
"needs": {
"code": "covered",
"note": "the Brandenburg sensor (/api/v1/brandenburg) counts new stories on other radars after a jump"
}
},
{
"id": "bennett_ch",
"name": "Charles H. Bennett",
"name_ru": "Чарльз Беннетт",
"years": "1943–",
"wiki": "https://en.wikipedia.org/wiki/Charles_H._Bennett_(physicist)",
"zone": "rumour_vs_fact",
"idea": {
"en": "American physicist (IBM Research); with Gilles Brassard proposed BB84 (1984), the first quantum key distribution protocol: the parties compare a random sample of their bits, and an error rate above the expected level shows that someone listened. Eduard Rhein Technology Award.",
"ru": "Американский физик (IBM Research); вместе с Жилем Брассаром предложил BB84 (1984), первый протокол квантового распределения ключа: стороны сверяют случайную выборку битов, и доля ошибок выше ожидаемой показывает, что канал кто-то прослушивал. Технологическая премия Эдуарда Рейна.",
"de": "Amerikanischer Physiker (IBM Research); schlug mit Gilles Brassard 1984 BB84 vor, das erste Protokoll der Quantenschlüsselverteilung: die Parteien vergleichen eine Zufallsstichprobe ihrer Bits, und eine Fehlerrate über dem Erwarteten zeigt, dass jemand mitgehört hat."
},
"rule": "Check a random sample of quoted facts against their originals; when the error rate in the sample is higher than usual, the chain that carried them changed something.",
"living": true,
"needs": {
"code": "needs_idea",
"note": "error rate in a random sample of quoted facts against originals; bridge claimed_vs_found_complete"
}
},
{
"id": "schroeder_mr",
"name": "Manfred R. Schroeder",
"name_ru": "Манфред Шрёдер",
"years": "1926–2009",
"wiki": "https://en.wikipedia.org/wiki/Manfred_R._Schroeder",
"zone": "one_model",
"idea": {
"en": "German physicist and acoustician (Bell Labs, University of Göttingen); with Atal and Hall showed in 1979 (Optimizing digital speech coders by exploiting masking properties of the human ear) that sounds near the masking threshold of a louder sound are not heard. Eduard Rhein Technology Award 2004.",
"ru": "Немецкий физик и акустик (Bell Labs, Гёттингенский университет); с Аталом и Холлом показал в 1979 году («Оптимизация цифровых кодеров речи с учётом маскирующих свойств уха»), что звуки у порога маскировки более громкого звука не слышны. Технологическая премия Эдуарда Рейна 2004.",
"de": "Deutscher Physiker und Akustiker (Bell Labs, Universität Göttingen); zeigte 1979 mit Atal und Hall, dass Laute nahe der Verdeckungsschwelle eines lauteren Lauts nicht gehört werden. Eduard-Rhein-Technologiepreis 2004."
},
"rule": "A quiet story next to a loud one is not absent, only below notice; before saying nothing else happened, list what the loud story covered.",
"needs": {
"code": "covered",
"note": "the Brandenburg sensor (/api/v1/brandenburg) counts new stories on other radars after a jump"
}
},
{
"id": "abramson_n",
"name": "Norman Abramson",
"name_ru": "Норман Абрамсон",
"years": "1932–2020",
"wiki": "https://en.wikipedia.org/wiki/Norman_Abramson",
"zone": "answer_cost",
"idea": {
"en": "American engineer (University of Hawaii); led ALOHAnet (1971), the radio network where stations send at will and collide; its throughput rises with offered traffic only up to a point and then falls as collisions grow. Eduard Rhein Technology Award 2000.",
"ru": "Американский инженер (Гавайский университет); руководил ALOHAnet (1971) — радиосетью, где станции передают когда хотят и сталкиваются; пропускная способность растёт с нагрузкой лишь до предела, а потом падает от столкновений. Технологическая премия Эдуарда Рейна 2000.",
"de": "Amerikanischer Ingenieur (Universität Hawaii); leitete ALOHAnet (1971), das Funknetz, in dem Stationen beliebig senden und kollidieren; der Durchsatz steigt mit dem Verkehr nur bis zu einer Grenze und fällt dann durch Kollisionen."
},
"rule": "When many stories arrive at once, fewer of them get through to the reader; more flow past a point means less taken in, not more.",
"needs": {
"code": "covered",
"note": "the Simmel sensor (/api/v1/simmel) checks whether radar indices move less when many stories arrive at once"
}
},
{
"id": "daubechies_i",
"name": "Ingrid Daubechies",
"name_ru": "Ингрид Добеши",
"years": "1954–",
"wiki": "https://en.wikipedia.org/wiki/Ingrid_Daubechies",
"zone": "measurement_error",
"idea": {
"en": "Belgian-American mathematician (Princeton, Duke); her compactly supported wavelets (1988) split a series into scales, so a short spike and a slow trend show up in different layers. Eduard Rhein Basic Research Award 2000.",
"ru": "Бельгийско-американский математик (Принстон, Дьюк); её вейвлеты с компактным носителем (1988) раскладывают ряд по масштабам, и короткий всплеск и медленный тренд оказываются в разных слоях. Премия Эдуарда Рейна за фундаментальные исследования 2000.",
"de": "Belgisch-amerikanische Mathematikerin (Princeton, Duke); ihre Wavelets mit kompaktem Träger (1988) zerlegen eine Reihe nach Skalen, sodass ein kurzer Ausschlag und ein langsamer Trend in verschiedenen Schichten erscheinen."
},
"rule": "Before calling a move a trend, look at it at two scales: a spike lives in the short layer, a trend in the long one.",
"living": true,
"needs": {
"code": "covered",
"note": "the Winsor sensor (/api/v1/winsor) separates one or two spikes from a real trend"
}
},
{
"id": "pearl_j",
"name": "Judea Pearl",
"name_ru": "Иудея Перл",
"years": "1936–",
"wiki": "https://en.wikipedia.org/wiki/Judea_Pearl",
"zone": "one_model",
"idea": {
"en": "Israeli-American computer scientist (UCLA); Causality (2000) separates seeing from doing: an association in data becomes a cause only after the paths through common causes are blocked. BBVA Frontiers of Knowledge Award 2021, Turing Award 2011.",
"ru": "Израильско-американский информатик (UCLA); в книге «Причинность» (2000) разделил «видеть» и «делать»: связь в данных становится причиной, только когда перекрыты пути через общие причины. Премия BBVA «Границы знания» 2021, премия Тьюринга 2011.",
"de": "Israelisch-amerikanischer Informatiker (UCLA); Causality (2000) trennt Sehen und Tun: ein Zusammenhang in Daten wird erst zur Ursache, wenn die Wege über gemeinsame Ursachen blockiert sind."
},
"rule": "When a headline comes just before a jump, name a common cause that could drive both before saying one caused the other.",
"living": true,
"needs": {
"code": "covered",
"note": "the Michotte sensor (/api/v1/michotte) reports headlines before jumps as association in time, never cause"
}
},
{
"id": "broder_az",
"name": "Andrei Broder",
"name_ru": "Андрей Бродер",
"years": "1953–",
"wiki": "https://en.wikipedia.org/wiki/Andrei_Broder",
"zone": "look_alike",
"idea": {
"en": "Romanian-born American computer scientist (DEC, AltaVista, Yahoo, Google); On the resemblance and containment of documents (1997): two texts are near-duplicates when their sets of word shingles overlap strongly, measured with small sketches. Paris Kanellakis Award 2012.",
"ru": "Американский информатик румынского происхождения (DEC, AltaVista, Yahoo, Google); «О сходстве и вложенности документов» (1997): два текста — почти дубли, если сильно пересекаются их множества словесных «черепиц», что меряется по маленьким отпечаткам. Премия Канеллакиса 2012.",
"de": "In Rumänien geborener amerikanischer Informatiker (DEC, AltaVista, Yahoo, Google); On the resemblance and containment of documents (1997): zwei Texte sind Beinahe-Duplikate, wenn sich ihre Wort-Schindeln stark überschneiden, gemessen mit kleinen Skizzen."
},
"rule": "Count two headlines as one report when most of their word triples are shared; a reprint is not a second source.",
"living": true,
"needs": {
"code": "needs_idea",
"note": "shingle resemblance between headlines of one event; bridge same_story_measures"
}
},
{
"id": "shenker_s",
"name": "Scott Shenker",
"name_ru": "Скотт Шенкер",
"years": "1956–",
"wiki": "https://en.wikipedia.org/wiki/Scott_Shenker",
"zone": "one_model",
"idea": {
"en": "American computer scientist (UC Berkeley, ICSI); with Demers and Keshav gave the first practical fair queueing algorithm (SIGCOMM 1989): bandwidth is shared fairly across senders so one heavy sender cannot crowd out the rest. Paris Kanellakis Award 2017.",
"ru": "Американский информатик (UC Berkeley, ICSI); с Демерсом и Кешавом предложил первый практичный алгоритм справедливой очереди (SIGCOMM 1989): полоса делится поровну между отправителями, и один тяжёлый не вытесняет остальных. Премия Канеллакиса 2017.",
"de": "Amerikanischer Informatiker (UC Berkeley, ICSI); gab mit Demers und Keshav 1989 den ersten praktischen Fair-Queueing-Algorithmus: die Bandbreite wird fair auf die Sender verteilt, sodass ein schwerer Sender die anderen nicht verdrängt."
},
"rule": "Give each outlet a fair share of the top headlines; when one outlet fills the list, the index tells you about that outlet, not the news.",
"living": true,
"needs": {
"code": "covered",
"note": "the Dwork sensor (/api/v1/dwork) shows when one outlet carries a radar index"
}
},
{
"id": "fleiss_jl",
"name": "Joseph L. Fleiss",
"name_ru": "Джозеф Флайсс",
"years": "1937–2003",
"wiki": "https://en.wikipedia.org/wiki/Joseph_L._Fleiss",
"zone": "one_model",
"idea": {
"en": "'Measuring nominal scale agreement among many raters' (1971): agreement among many raters is judged against the agreement chance alone would give, category by category.",
"ru": "«Measuring nominal scale agreement among many raters» (1971): согласие многих оценщиков сравнивается с тем, что дал бы один случай, по каждой категории отдельно.",
"de": "„Measuring nominal scale agreement among many raters“ (1971): Die Übereinstimmung vieler Beurteiler wird an der zufälligen Übereinstimmung gemessen, Kategorie für Kategorie."
},
"rule": "When many outlets label one story, check per label whether they agree beyond chance; agreement on one label does not mean agreement on all.",
"needs": {
"code": "covered",
"note": "the Krippendorff sensor (/api/v1/krippendorff) already measures chance-corrected agreement of speech-act labels across many outlets; Fleiss adds the per-label reading",
"covered_by": "krippendorff"
}
},
{
"id": "brown_w",
"name": "William Brown",
"name_ru": "Уильям Браун",
"years": "1881–1952",
"wiki": "https://en.wikipedia.org/wiki/William_Brown_(psychologist)",
"zone": "one_model",
"idea": {
"en": "'Some experimental results in the correlation of mental abilities' (1910), the Spearman-Brown formula: n parallel measures each with reliability r combine to n·r / (1 + (n−1)·r), so adding sources helps a lot at first and then less and less.",
"ru": "«Some experimental results in the correlation of mental abilities» (1910), формула Спирмена–Брауна: n параллельных измерений с надёжностью r дают вместе n·r / (1 + (n−1)·r) — новые источники сперва сильно добавляют надёжности, потом всё меньше.",
"de": "„Some experimental results in the correlation of mental abilities“ (1910), Spearman-Brown-Formel: n parallele Messungen mit Reliabilität r ergeben zusammen n·r / (1 + (n−1)·r); weitere Quellen helfen erst viel, dann immer weniger."
},
"rule": "Before trusting the combined reading of several outlets, ask how well they agree pairwise: many weakly agreeing outlets can be worth less than a few that agree.",
"needs": {
"code": "covered",
"note": "the Krippendorff sensor now returns a 'brown' block: Spearman-Brown reliability n*r/(1+(n-1)*r) of the combined outlets' reading and how many outlets are needed for 0.8; bridge 'how many outlets make a reliable reading'",
"covered_by": "krippendorff"
}
},
{
"id": "kemeny_jg",
"name": "John G. Kemeny",
"name_ru": "Джон Кемени",
"years": "1926–1992",
"wiki": "https://en.wikipedia.org/wiki/John_G._Kemeny",
"zone": "one_model",
"idea": {
"en": "'Mathematics without numbers' (Daedalus, 1959): the consensus of several rankings is the order with the smallest total number of pairwise disagreements with all of them (the Kemeny median).",
"ru": "«Mathematics without numbers» (Daedalus, 1959): согласованный порядок нескольких ранжирований — тот, у которого меньше всего попарных расхождений со всеми ними (медиана Кемени).",
"de": "„Mathematics without numbers“ (Daedalus, 1959): Der Konsens mehrerer Rangfolgen ist die Ordnung mit der kleinsten Gesamtzahl paarweiser Widersprüche zu allen (Kemeny-Median)."
},
"rule": "When sources rank the same items differently, report the consensus order and how far each source is from it, not one source's order.",
"needs": {
"code": "needs_idea",
"note": "bridge 'consensus order of several rankings' (Kemeny + Kendall + Arrow): needs orderings of the same items by several sources"
}
},
{
"id": "mcnemar_q",
"name": "Quinn McNemar",
"name_ru": "Куинн Макнемар",
"years": "1900–1986",
"wiki": "https://en.wikipedia.org/wiki/Quinn_McNemar",
"zone": "one_model",
"idea": {
"en": "'Note on the sampling error of the difference between correlated proportions or percentages' (Psychometrika, 1947), McNemar's test: when two judges label the same items, only the items where they disagree tell you whether one of them leans one way; compare b (A yes, B no) with c (A no, B yes) by (b−c)²/(b+c).",
"ru": "«Note on the sampling error of the difference between correlated proportions or percentages» (Psychometrika, 1947), тест Макнемара: когда двое оценивают одни и те же объекты, о перекосе одного из них говорят только расхождения; сравни b (A да, B нет) с c (A нет, B да) по (b−c)²/(b+c).",
"de": "„Note on the sampling error of the difference between correlated proportions or percentages“ (Psychometrika, 1947), McNemar-Test: Bewerten zwei dieselben Fälle, zeigen nur die Abweichungen, ob einer in eine Richtung neigt; vergleiche b mit c über (b−c)²/(b+c)."
},
"rule": "When two outlets disagree about the same stories, check whether the disagreements run one way: an outlet that is always the one calling it a threat is tilting, not just noisy.",
"needs": {
"code": "covered",
"note": "the McNemar sensor (/api/v1/mcnemar) tests, for each pair of outlets on the same radar events, whether their event-versus-claim framing differences run one way (exact McNemar test, 7 days)",
"covered_by": "mcnemar"
}
},
{
"id": "scott_wa",
"name": "William A. Scott",
"name_ru": "Уильям Скотт",
"years": "1926–1991",
"wiki": "https://en.wikipedia.org/wiki/William_A._Scott_(psychologist)",
"zone": "one_model",
"idea": {
"en": "'Reliability of Content Analysis: The Case of Nominal Scale Coding' (1955): agreement between coders counts only beyond what chance would give, with chance taken from how often each category is used.",
"ru": "«Reliability of Content Analysis: The Case of Nominal Scale Coding» (1955): согласие кодировщиков засчитывается только сверх случайного, а случайное берётся из того, как часто встречается каждая категория.",
"de": "„Reliability of Content Analysis: The Case of Nominal Scale Coding“ (1955): Die Übereinstimmung von Kodierern zählt nur über den Zufall hinaus; der Zufall ergibt sich aus der Häufigkeit jeder Kategorie."
},
"rule": "When one label dominates, raw agreement between outlets looks high by itself; correct for how common the label is before calling it agreement.",
"needs": {
"code": "covered",
"note": "the Krippendorff sensor (/api/v1/krippendorff) gives chance-corrected agreement of speech-act labels across outlets; Scott pi is its two-coder ancestor",
"covered_by": "krippendorff"
}
},
{
"id": "lilliefors_hw",
"name": "Hubert Lilliefors",
"name_ru": "Хьюберт Лиллиефорс",
"years": "1928–2008",
"wiki": "https://en.wikipedia.org/wiki/Hubert_Lilliefors",
"zone": "measurement_error",
"idea": {
"en": "'On the Kolmogorov-Smirnov Test for Normality with Mean and Variance Unknown' (1967): when the mean and spread are estimated from the same data, the ordinary Kolmogorov-Smirnov limits are too lenient; normality needs its own, stricter table.",
"ru": "«On the Kolmogorov-Smirnov Test for Normality with Mean and Variance Unknown» (1967): если среднее и разброс оценены по тем же данным, обычные пороги Колмогорова–Смирнова слишком мягкие; для проверки нормальности нужна своя, более строгая таблица.",
"de": "„On the Kolmogorov-Smirnov Test for Normality with Mean and Variance Unknown“ (1967): Werden Mittelwert und Streuung aus denselben Daten geschätzt, sind die üblichen Kolmogorow-Smirnow-Grenzen zu großzügig; für Normalität braucht es eine eigene, strengere Tabelle."
},
"rule": "Before calling a jump unusual by a normal-curve rule (sigma, z-score), check that the series is normal at all, with limits for estimated mean and spread.",
"needs": {
"code": "covered",
"note": "the Shewhart sensor gives distribution_48h.smirnov_d per radar; Lilliefors adds the stricter limit when mean and spread come from the same 48 h",
"covered_by": "shewhart"
}
},
{
"id": "fagin_r",
"name": "Ronald Fagin",
"name_ru": "Рональд Фейгин",
"years": "1945–",
"wiki": "https://en.wikipedia.org/wiki/Ronald_Fagin",
"zone": "answer_cost",
"idea": {
"en": "'Optimal Aggregation Algorithms for Middleware' (2001, with Amnon Lotem and Moni Naor; Gödel Prize 2014): the threshold algorithm reads several ranked lists side by side and stops as soon as no item it has not yet seen can beat the current top k.",
"ru": "«Optimal Aggregation Algorithms for Middleware» (2001, с Амноном Лотемом и Мони Наором; премия Гёделя 2014): пороговый алгоритм читает несколько упорядоченных списков параллельно и останавливается, как только ни один ещё не прочитанный элемент уже не может обойти текущую первую k-ку.",
"de": "„Optimal Aggregation Algorithms for Middleware“ (2001, mit Lotem und Naor; Gödel-Preis 2014): der Schwellenalgorithmus hört auf, sobald kein ungelesenes Element die Top k noch schlagen kann."
},
"rule": "Stop collecting sources once the remaining ones can no longer change the answer.",
"living": true,
"needs": {
"code": "covered",
"note": "applied: rule enough_reading (stop when unread sources cannot change the answer)"
}
},
{
"id": "goldwasser_s",
"name": "Shafi Goldwasser",
"name_ru": "Шафи Гольдвассер",
"years": "1959–",
"wiki": "https://en.wikipedia.org/wiki/Shafi_Goldwasser",
"zone": "answer_cost",
"idea": {
"en": "'The Knowledge Complexity of Interactive Proof Systems' (1985, with Silvio Micali and Charles Rackoff; Gödel Prize 1993): a verifier who asks randomly chosen questions can be convinced of a claim to any chosen certainty without redoing all the work.",
"ru": "«The Knowledge Complexity of Interactive Proof Systems» (1985, с Сильвио Микали и Чарльзом Ракоффом; премия Гёделя 1993): проверяющий, задающий случайно выбранные вопросы, может убедиться в утверждении с любой нужной уверенностью, не переделывая всю работу.",
"de": "„The Knowledge Complexity of Interactive Proof Systems“ (1985, mit Micali und Rackoff; Gödel-Preis 1993): zufällig gewählte Fragen genügen, um eine Behauptung mit gewünschter Sicherheit zu prüfen."
},
"rule": "Check a long text by a few randomly chosen claims, not by the first ones.",
"living": true,
"needs": {
"code": "covered",
"note": "applied: rule spot_check_random"
}
},
{
"id": "micali_s",
"name": "Silvio Micali",
"name_ru": "Сильвио Микали",
"years": "1954–",
"wiki": "https://en.wikipedia.org/wiki/Silvio_Micali",
"zone": "answer_cost",
"idea": {
"en": "Interactive proofs (1985, with Shafi Goldwasser and Charles Rackoff; Gödel Prize 1993; Turing Award 2012): randomness in the questions is what makes a short check trustworthy — a prover cannot prepare for questions it cannot predict.",
"ru": "Интерактивные доказательства (1985, с Шафи Гольдвассер и Чарльзом Ракоффом; премия Гёделя 1993; премия Тьюринга 2012): короткой проверке можно верить благодаря случайности вопросов — к непредсказуемому вопросу не подготовишься.",
"de": "Interaktive Beweise (1985; Gödel-Preis 1993; Turing-Preis 2012): erst der Zufall in den Fragen macht eine kurze Prüfung verlässlich."
},
"rule": "Choose what to check at random, so the text cannot be polished only where you look.",
"living": true,
"needs": {
"code": "covered",
"note": "applied: rule spot_check_random"
}
},
{
"id": "motwani_r",
"name": "Rajeev Motwani",
"name_ru": "Раджив Мотвани",
"years": "1962–2009",
"wiki": "https://en.wikipedia.org/wiki/Rajeev_Motwani",
"zone": "answer_cost",
"idea": {
"en": "PCP theorem ('Proof verification and the hardness of approximation problems', 1992, with Arora, Lund, Sudan and Szegedy; Gödel Prize 2001): a proof can be written so that reading a few randomly chosen bits catches any error with high probability; co-author of 'Randomized Algorithms' (1995).",
"ru": "Теорема PCP («Proof verification and the hardness of approximation problems», 1992, с Аророй, Лундом, Суданом и Сегеди; премия Гёделя 2001): доказательство можно записать так, что чтение нескольких случайно выбранных битов ловит любую ошибку с высокой вероятностью; соавтор книги «Randomized Algorithms» (1995).",
"de": "PCP-Theorem (1992; Gödel-Preis 2001): wenige zufällig gelesene Stellen eines Beweises finden jeden Fehler mit hoher Wahrscheinlichkeit."
},
"rule": "A few random spot checks catch an error that is spread through a text; checking the first lines does not.",
"needs": {
"code": "covered",
"note": "applied: rule spot_check_random"
}
},
{
"id": "roughgarden_t",
"name": "Tim Roughgarden",
"name_ru": "Тим Рафгарден",
"years": "1975–",
"wiki": "https://en.wikipedia.org/wiki/Tim_Roughgarden",
"zone": "side_effects",
"idea": {
"en": "'How Bad is Selfish Routing?' (2002, with Éva Tardos; Gödel Prize 2012 with Koutsoupias, Papadimitriou and others): when every driver takes the route best for himself, the total delay can exceed the best possible — the price of anarchy, at most 4/3 for linear delays.",
"ru": "«How Bad is Selfish Routing?» (2002, с Евой Тардош; премия Гёделя 2012 вместе с Куцупиасом, Пападимитриу и др.): когда каждый водитель выбирает лучший для себя путь, общая задержка больше наилучшей возможной — «цена анархии», для линейных задержек не больше 4/3.",
"de": "„How Bad is Selfish Routing?“ (2002, mit Éva Tardos; Gödel-Preis 2012): wählt jeder die für ihn beste Route, steigt die Gesamtverzögerung über das Optimum — der Preis der Anarchie."
},
"rule": "Do not send everyone the same detour: name several, and say that a detour fills up too.",
"living": true,
"needs": {
"code": "covered",
"note": "applied: rule one_detour_for_all (Vor der Fahrt, road tips)"
}
},
{
"id": "lamport_l",
"name": "Leslie Lamport",
"name_ru": "Лесли Лэмпорт",
"years": "1941–",
"wiki": "https://en.wikipedia.org/wiki/Leslie_Lamport",
"zone": "stale_data",
"idea": {
"en": "'Time, Clocks, and the Ordering of Events in a Distributed System' (1978; Dijkstra Prize 2000) — the clocks of separate machines are never in step, so the order of events must come from what caused what, not from timestamps; with Pease and Shostak, 'Reaching Agreement in the Presence of Faults' (1980; Dijkstra Prize 2005): agreement survives only if fewer than a third of the participants are faulty.",
"ru": "«Time, Clocks, and the Ordering of Events in a Distributed System» (1978; премия Дейкстры 2000) — часы разных машин никогда не идут в такт, поэтому порядок событий надо выводить из того, что чем вызвано, а не из отметок времени; с Пизом и Шостаком — «Reaching Agreement in the Presence of Faults» (1980; премия Дейкстры 2005): согласие возможно, только если сбойных участников меньше трети.",
"de": "„Time, Clocks, and the Ordering of Events“ (1978): Uhren getrennter Rechner laufen nie gleich, die Reihenfolge folgt aus Ursache und Wirkung, nicht aus Zeitstempeln; mit Pease und Shostak (1980): Einigung gelingt nur bei weniger als einem Drittel fehlerhafter Teilnehmer."
},
"rule": "The earliest timestamp is not proof of the original source; and a picture held up by three voices cannot survive even one bad one.",
"living": true,
"needs": {
"code": "covered",
"note": "applied: lines byzantine_third (Hampel sensor) and clock_is_not_source (feed clocks, passport first source)"
}
},
{
"id": "fischer_mj",
"name": "Michael J. Fischer",
"name_ru": "Майкл Фишер",
"years": "1942–",
"wiki": "https://en.wikipedia.org/wiki/Michael_J._Fischer",
"zone": "stale_data",
"idea": {
"en": "'Impossibility of Distributed Consensus with One Faulty Process' (1985, with Nancy Lynch and Mike Paterson; Dijkstra Prize 2001): when messages can be arbitrarily slow, no procedure can always tell a slow participant from a dead one.",
"ru": "«Impossibility of Distributed Consensus with One Faulty Process» (1985, с Нэнси Линч и Майком Патерсоном; премия Дейкстры 2001): если сообщения могут идти сколь угодно долго, никакая процедура не отличит наверняка медленного участника от выбывшего.",
"de": "„Impossibility of Distributed Consensus with One Faulty Process“ (1985, mit Lynch und Paterson): ein langsamer Teilnehmer ist von einem ausgefallenen nicht sicher zu unterscheiden."
},
"rule": "Silence alone does not tell slow from dead: say no answer yet, not the source is down.",
"living": true,
"needs": {
"code": "covered",
"note": "applied: line slow_or_dead (feed retries after failure)"
}
},
{
"id": "lynch_na",
"name": "Nancy Lynch",
"name_ru": "Нэнси Линч",
"years": "1948–",
"wiki": "https://en.wikipedia.org/wiki/Nancy_Lynch",
"zone": "stale_data",
"idea": {
"en": "FLP impossibility (1985, with Fischer and Paterson; Dijkstra Prize 2001) and 'Consensus in the Presence of Partial Synchrony' (1988, with Dwork and Stockmeyer; Dijkstra Prize 2007): agreement becomes possible once delays are bounded at least eventually — so name the timeout you assume.",
"ru": "Невозможность FLP (1985, с Фишером и Патерсоном; премия Дейкстры 2001) и «Consensus in the Presence of Partial Synchrony» (1988, с Дворк и Стокмейером; премия Дейкстры 2007): договориться можно, когда задержки хотя бы со временем ограничены, — поэтому называй, какой тайм-аут ты принял.",
"de": "FLP-Unmöglichkeit (1985) und „Consensus in the Presence of Partial Synchrony“ (1988): Einigung wird möglich, wenn Verzögerungen irgendwann begrenzt sind — nenne die angenommene Wartezeit."
},
"rule": "A suspicion of failure is only as good as the timeout behind it; state the timeout.",
"living": true,
"needs": {
"code": "covered",
"note": "applied: line slow_or_dead"
}
},
{
"id": "bienayme_ij",
"name": "Irénée-Jules Bienaymé",
"name_ru": "Ирене-Жюль Бьенеме",
"years": "1796–1878",
"wiki": "https://en.wikipedia.org/wiki/Ir%C3%A9n%C3%A9e-Jules_Bienaym%C3%A9",
"zone": "own_limits",
"idea": {
"en": "Bienaymé's formula (1853): the variance of a sum of uncorrelated quantities is the sum of their variances; errors shrink as 1/√n only when the sources really are uncorrelated.",
"ru": "Формула Бьенеме (1853): дисперсия суммы некоррелированных величин равна сумме их дисперсий; ошибка падает как 1/√n, только если источники правда не связаны.",
"de": "Bienaymé-Formel (1853): Die Varianz einer Summe unkorrelierter Größen ist die Summe der Varianzen."
},
"rule": "Do not count many outlets or radars as many independent witnesses; first check how correlated they are.",
"needs": {
"code": "covered",
"note": "sensor mach: principal components of the hourly changes of the eight radars (first-component share, components for 80 %, effective dimensions); bridges how_many_numbers and one_number_or_several",
"covered_by": "mach"
}
},
{
"id": "chauvenet_w",
"name": "William Chauvenet",
"name_ru": "Уильям Шовене",
"years": "1820–1870",
"wiki": "https://en.wikipedia.org/wiki/William_Chauvenet",
"zone": "measurement_error",
"idea": {
"en": "Chauvenet's criterion (Manual of Spherical and Practical Astronomy, 1863): a reading is rejected if the expected number of readings as extreme in a sample of N is below one half — the verdict depends on how many readings you have.",
"ru": "Критерий Шовене («Manual of Spherical and Practical Astronomy», 1863): значение отбрасывают, если ожидаемое число столь же крайних значений в выборке из N меньше половины — вердикт зависит от числа наблюдений.",
"de": "Chauvenet-Kriterium (1863): Ein Wert wird verworfen, wenn die erwartete Zahl ebenso extremer Werte in N Messungen unter 0,5 liegt."
},
"rule": "Before calling a reading an anomaly, say how many readings it was compared with.",
"needs": {
"code": "needs_source",
"note": "bridge outlier_needs_n: stored raw readings of grid frequency / water level / magnitude per 30 min"
}
},
{
"id": "peirce_b",
"name": "Benjamin Peirce",
"name_ru": "Бенджамин Пирс",
"years": "1809–1880",
"wiki": "https://en.wikipedia.org/wiki/Benjamin_Peirce",
"zone": "measurement_error",
"idea": {
"en": "Peirce's criterion ('Criterion for the Rejection of Doubtful Observations', Astronomical Journal, 1852): doubtful observations are rejected by a rule fixed in advance from the number of observations and of suspects, not by eye.",
"ru": "Критерий Пирса («Criterion for the Rejection of Doubtful Observations», Astronomical Journal, 1852): сомнительные наблюдения отбрасывают по правилу, заданному заранее из числа наблюдений и числа подозрительных, а не на глаз.",
"de": "Peirce-Kriterium (1852): Zweifelhafte Beobachtungen werden nach einer vorab festgelegten Regel verworfen, nicht nach Augenmaß."
},
"rule": "Fix the rejection rule before looking at the data; never drop a reading because it spoils the picture.",
"needs": {
"code": "needs_source",
"note": "bridge outlier_needs_n: stored raw readings of grid frequency / water level / magnitude per 30 min"
}
},
{
"id": "vinge_v",
"name": "Vernor Vinge",
"name_ru": "Вернор Виндж",
"years": "1944–2024",
"wiki": "https://en.wikipedia.org/wiki/Vernor_Vinge",
"zone": "own_limits",
"idea": {
"en": "'The Coming Technological Singularity' (NASA VISION-21 symposium, 1993): there may be a point past which the old models have to be dropped, so extending the trend says nothing about the other side. He also keeps apart a machine that is intelligent by itself and people strengthened by networks and interfaces. His own time window (2005–2030) is a guess, not a result.",
"ru": "«The Coming Technological Singularity» (симпозиум NASA VISION-21, 1993): возможна точка, за которой прежние модели приходится отбросить, и продолженный тренд ничего не говорит о том, что за ней. Он также различает машину, разумную саму по себе, и людей, усиленных сетями и интерфейсами. Названный им срок (2005–2030) — предположение, а не результат.",
"de": "„The Coming Technological Singularity“ (NASA-Symposium VISION-21, 1993): Hinter einem möglichen Umbruchpunkt gelten die alten Modelle nicht mehr; ein verlängerter Trend sagt dort nichts aus. Er trennt die von sich aus intelligente Maschine von Menschen, die durch Netze und Schnittstellen verstärkt werden. Sein Zeitfenster (2005–2030) ist eine Vermutung."
},
"rule": "Do not carry a trend across a change of regime: say where the old model stops, and past that line say unknown instead of a number.",
"needs": {
"code": "needs_idea",
"note": "per radar: share of the last 24 h of 30-minute index readings outside the range of the previous 30 days; joins the outside-the-fitted-range bridge; not computed yet"
}
}
];
// Ответ API/MCP: карточки ожидающих учёных + учёные с живыми датчиками (из реестра SCIENTISTS)
export function crystalsReport(scientists, { zone = null, q = null } = {}, origin = "https://orbstudio.org") {
  const built = (scientists || []).map((s) => ({ id: s.id, name: s.honour.name, years: s.honour.years || null, wiki: (s.honour.wiki && (s.honour.wiki.en || s.honour.wiki.ru)) || null,
    zone: CRYSTAL_BUILT_ZONE[s.id] || null, idea: { en: s.principle }, rule: s.sensor, status: "has_sensor", sensor: { tool: s.tool, api: origin + s.api, page: origin + "/tools/" + s.id } }));
  const wait = CRYSTALS.map((c) => ({ ...c, status: "waiting_for_sensor", sensor: null }));
  let all = [...built, ...wait];
  if (zone && CRYSTAL_ZONES.includes(zone)) all = all.filter((c) => c.zone === zone);
  if (q) { const s = String(q).toLowerCase().slice(0, 80); all = all.filter((c) => [c.name, c.name_ru, c.idea && c.idea.en, c.rule].some((x) => x && String(x).toLowerCase().includes(s))); }
  const needs = {}; for (const c of wait) needs[c.needs.code] = (needs[c.needs.code] || 0) + 1;
  return { library: "crystals", count: all.length, with_sensor: all.filter((c) => c.status === "has_sensor").length, zones: CRYSTAL_ZONES,
    needs_summary: needs, ready_to_build: wait.filter((c) => c.needs.code === "ready").map((c) => ({ id: c.id, name: c.name, plan: c.needs.note })),
    history_due: wait.filter((c) => c.needs.code === "needs_history").map((c) => ({ id: c.id, name: c.name, not_before: c.needs.not_before, plan: c.needs.note })),
    crystals: all,
    about: "Ideas of scientists who died in 1900-2026, crystallised into rules for AI agents. Facts from open sources (Wikipedia in many languages; 2025-2026 deaths checked against obituaries). The 'rule' is Orb Studio's interpretation, not the scientist's words.",
    similar: "Mental-models MCP servers (thinking-models, Clear Thought) give agents reasoning principles; here each principle is tied to a real person, their article and Orb Studio's live sensors.",
    page: origin + "/tools/crystals" };
}

// «Чьи идеи вспоминают»: переходы людей с карточек в Википедию и находки карточек агентами (get_crystals с фильтром) за 30 дней.
// rows: строки hits с page = "crystal:<id>", kind = "wiki_click" | "found"
export function crystalsRemembered(rows, scientists = [], now = Date.now()) {
  const from = new Date(now - 29 * 864e5).toISOString().slice(0, 10), by = new Map();
  const names = new Map([...CRYSTALS.map((c) => [c.id, { name: c.name, name_ru: c.name_ru, years: c.years, zone: c.zone, wiki: c.wiki }]),
    ...(scientists || []).map((s) => [s.id, { name: s.honour.name, years: s.honour.years || null, zone: CRYSTAL_BUILT_ZONE[s.id] || null, sensor: "/tools/" + s.id }])]);
  for (const r of rows || []) {
    if (!r || r.day < from || !String(r.page).startsWith("crystal:")) continue;
    const id = String(r.page).slice(8); if (!names.has(id)) continue;
    const x = by.get(id) || { id, ...names.get(id), wiki_clicks_30d: 0, found_by_agents_30d: 0, days: new Set() };
    if (r.kind === "wiki_click") x.wiki_clicks_30d += +r.n || 0; else if (r.kind === "found") x.found_by_agents_30d += +r.n || 0; else continue;
    x.days.add(r.day); by.set(id, x);
  }
  const list = [...by.values()].map(({ days, ...x }) => ({ ...x, days_30d: days.size })).sort((a, b) => (b.wiki_clicks_30d + b.found_by_agents_30d) - (a.wiki_clicks_30d + a.found_by_agents_30d) || b.days_30d - a.days_30d);
  return { period: "last 30 days", scientists_remembered: list.length, of: names.size, top: list.slice(0, 20),
    how_to_read: "wiki_clicks_30d = how often people followed the link from a Crystal Library card to the scientist's Wikipedia article; found_by_agents_30d = how often an outside AI agent got this card from get_crystals or /api/v1/crystals with a filter (blind_spot or query; full unfiltered lists are not counted). Our own checks, robots and the owner are not counted. No personal data: only the card and the day." };
}

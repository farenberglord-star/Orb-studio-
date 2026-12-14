import { createDancer } from "./dancer.js";
import { passportToScore, STATES, LABELS } from "./score.js";
import { createMusic, TRACK } from "./music.js";
const pageLang = (document.documentElement.lang || "").slice(0, 2).toLowerCase();
const nav = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
const L = ["ru", "de", "en"].includes(pageLang) ? pageLang : /^ru/i.test(nav) ? "ru" : /^de/i.test(nav) ? "de" : "en";
document.documentElement.lang = L;
const T = {
ru: { crumb: "Инструменты · Танец паспорта", title: "Танец паспорта новости", lead: "Робот-танцор двигается по паспорту новости. Это второй канал рядом с текстом паспорта, он не заменяет текст и не выносит приговор об истине.",
 chH: "Проверить новость по ссылке", chP: "Вставьте ссылку на статью: сайт построит её настоящий паспорт и робот станцует по нему. Проверка делается тем же кодом, что и /api/v1/passport; новых проверок немного в час, и она может занять до минуты.", chPh: "https://…", chGo: "Проверить и станцевать", chBusy: "Проверяем статью по независимым источникам…", chBad: "Нужна ссылка, которая начинается с http:// или https://.", chErr: "Проверить не удалось. Попробуйте позже или другую ссылку.", chLimit: "Лимит новых проверок на сегодня исчерпан. Попробуйте позже.", defNote: "Это описание состояния, а не новость.", refWord: "эталон", ppH: "Паспорт новости (текст)", exNote: "Пока ссылка не проверена, ниже описание выбранного состояния, а не новость. Настоящий паспорт появится здесь после проверки.",
 scoreH: "Партитура (JSON)", scoreP: "С сервера приходит только этот маленький JSON. Всё движение считает ваш браузер. Каждый параметр указывает поле паспорта, из которого он взят, правило и источник.", allScores: "все пять партитур",
 pasteH: "Свой паспорт: вставьте JSON", pasteP: "Скопируйте JSON паспорта (кнопка «Скопировать JSON» на orbstudio.org) и вставьте сюда. Партитура считается прямо в браузере, на сервер ничего не уходит.", pasteGo: "Построить танец", pasteBad: "Это не JSON паспорта.", pasteOk: "Готово: состояние ",
 howH: "Как работает связка «паспорт → движение»", thField: "Поле паспорта", thParam: "Параметр движения", thRule: "Правило",
 how: ["1. Паспорт проверяет новость по независимым источникам (метод: orbstudio.org/tools/method). Танец ничего не проверяет сам.", "2. По полям паспорта выбирается одно из пяти состояний. Порядок: данных нет → старое под видом нового → преувеличено → первоисточник найден → подтверждено.", "3. Числа паспорта (сколько утверждений подтверждено, преувеличено, не проверено) задают четыре фактора усилия Лабана: время, вес, пространство, поток, а также скорость и размах.", "4. Позы записаны как ключевые кадры в JSON-формате Microsoft Labanotation Suite: голова, локти, запястья, направление и уровень.", "5. Ноги, бёдра и корпус двигаются по полю body партитуры: рисунок шага, длина шага, присед и поворот корпуса тоже взяты из полей паспорта.", "6. Вступление (робот выходит к камере, камера подъезжает) одинаково для всех состояний и ничего не означает. Кнопка ↺ повторяет его.", "7. Под танцором всегда текстовый ярлык и ссылка на источник. Если анимация не грузится, текст паспорта остаётся главным.", "8. Музыка — наш собственный инструментал Cold Meridian, сделанный в Suno. Это украшение: включается только кнопкой, главным остаётся текст паспорта. Темп измерен программой (librosa): 152 удара в минуту, робот шагает на каждый второй удар (76 в минуту). При включённой музыке скорость танца подстраивается под такт.", "9. Звук по состояниям: подтверждено — ровно; преувеличено — громче и ярче на резких жестах, потом тише; данных нет — почти тишина и приглушённо; первоисточник найден — тихий акцент на жесте к источнику; старое под видом нового — эхо с той же задержкой, что у тени."],
 states: { confirmed: "ровный ритм, плавные движения", exaggerated: "широкие резкие жесты, затем возврат к спокойной позе", no_data: "почти неподвижно, лёгкое покачивание", source_found: "жест в сторону панели источника, линия к ней", old_as_new: "жест, который через 0,9 с повторяет «эхо»-тень" },
 relH: "Похожие проекты (называем открыто)", mPlay: "♪ Включить музыку", mStop: "■ Остановить музыку", mLoad: "Загружаю музыку…", mMute: "🔇 Без звука", mUnmute: "🔊 Вернуть звук", mErr: "Музыку загрузить не удалось.", mNote: "Звук только после нажатия. Трек: Cold Meridian (наш, Suno).", pause: "Пауза", replay: "Повторить вступление", play: "Дальше", src: "источник ↗", nosrc: "источник не указан", visits: "Посещений:", adK: "Реклама · партнёрская ссылка", adS: "Реклама · партнёрская ссылка",
 kr: "Радар следит за новостями. Котировки — с <b>Kraken</b>", sl: "Новости — с любой точки планеты. Интернет <b>STARLINK</b> — тоже",
 foot: "Без прогнозов и без советов купить или продать. Код и партитуры открыты. Счётчик визитов — собственный счётчик сайта.",
 lbl: { verdict: "Вердикт", counts: "Утверждения", ok: "Подтверждено", over: "Преувеличено", unv: "Не проверено", miss: "Чего не хватает", orig: "Первоисточник", old: "Уже было", src: "Статья" } },
de: { crumb: "Werkzeuge · Tanz des Nachrichtenpasses", title: "Tanz des Nachrichtenpasses", lead: "Der Roboter-Tänzer bewegt sich nach dem Nachrichtenpass. Es ist ein zweiter Kanal neben dem Text, ersetzt ihn nicht und ist kein Urteil über Wahrheit.",
 chH: "Nachricht per Link prüfen", chP: "Link zu einem Artikel einfügen: Die Seite baut seinen echten Pass, und der Roboter tanzt danach. Geprüft wird mit demselben Code wie /api/v1/passport; neue Prüfungen sind pro Stunde begrenzt und können bis zu einer Minute dauern.", chPh: "https://…", chGo: "Prüfen und tanzen", chBusy: "Artikel wird an unabhängigen Quellen geprüft …", chBad: "Bitte einen Link mit http:// oder https:// angeben.", chErr: "Die Prüfung ist fehlgeschlagen. Bitte später oder mit einem anderen Link versuchen.", chLimit: "Das Limit neuer Prüfungen für heute ist erreicht. Bitte später versuchen.", defNote: "Das ist die Beschreibung eines Zustands, keine Nachricht.", refWord: "Referenz", ppH: "Nachrichtenpass (Text)", exNote: "Solange kein Link geprüft ist, steht hier die Beschreibung des gewählten Zustands, keine Nachricht. Der echte Pass erscheint nach der Prüfung.",
 scoreH: "Partitur (JSON)", scoreP: "Vom Server kommt nur dieses kleine JSON. Die Bewegung berechnet Ihr Browser. Jeder Parameter nennt das Passfeld, die Regel und die Quelle.", allScores: "alle fünf Partituren",
 pasteH: "Eigener Pass: JSON einfügen", pasteP: "Pass-JSON kopieren („JSON kopieren“ auf orbstudio.org) und hier einfügen. Die Partitur wird im Browser berechnet, nichts geht an einen Server.", pasteGo: "Tanz erzeugen", pasteBad: "Das ist kein Pass-JSON.", pasteOk: "Fertig: Zustand ",
 howH: "Wie „Pass → Bewegung“ funktioniert", thField: "Passfeld", thParam: "Bewegungsparameter", thRule: "Regel",
 how: ["1. Der Pass prüft die Nachricht an unabhängigen Quellen (Methode: orbstudio.org/tools/method). Der Tanz prüft selbst nichts.", "2. Aus den Passfeldern wird einer von fünf Zuständen gewählt. Reihenfolge: keine Daten → Altes als neu → übertrieben → Ursprungsquelle → bestätigt.", "3. Die Zahlen des Passes (bestätigt, übertrieben, ungeprüft) setzen die vier Laban-Antriebsfaktoren Zeit, Gewicht, Raum, Fluss sowie Tempo und Ausmaß.", "4. Posen sind Keyframes im JSON-Format der Microsoft Labanotation Suite: Kopf, Ellbogen, Handgelenke, Richtung und Ebene.", "5. Beine, Hüfte und Oberkörper folgen dem Feld body der Partitur: Schrittmuster, Schrittlänge, Kniebeuge und Drehung kommen ebenfalls aus Passfeldern.", "6. Das Intro (der Roboter geht zur Kamera, die Kamera fährt heran) ist für alle Zustände gleich und bedeutet nichts. ↺ wiederholt es.", "7. Unter dem Tänzer stehen immer ein Textlabel und der Quellenlink. Lädt die Animation nicht, bleibt der Passtext maßgeblich.", "8. Die Musik ist unser eigenes Instrumental Cold Meridian, gemacht mit Suno. Sie ist Dekoration: nur per Tippen, maßgeblich bleibt der Passtext. Tempo per Programm gemessen (librosa): 152 Schläge pro Minute, der Roboter tritt auf jeden zweiten Schlag (76 pro Minute). Mit Musik richtet sich das Tanztempo nach dem Takt.", "9. Klang je Zustand: bestätigt — gleichmäßig; übertrieben — lauter und heller bei scharfen Gesten, dann leiser; keine Daten — fast Stille, gedämpft; Ursprungsquelle — leiser Akzent bei der Zeigegeste; Altes als neu — Echo mit derselben Verzögerung wie der Schatten."],
 states: { confirmed: "gleichmäßiger Rhythmus, weiche Bewegung", exaggerated: "weite, scharfe Gesten, dann zurück zur Ruhe", no_data: "fast still, leichtes Wiegen", source_found: "Geste zur Quellen-Leiste, Linie dorthin", old_as_new: "eine Geste, die ein Echo-Schatten nach 0,9 s wiederholt" },
 relH: "Ähnliche Projekte (offen genannt)", mPlay: "♪ Musik einschalten", mStop: "■ Musik stoppen", mLoad: "Lade Musik …", mMute: "🔇 Stumm", mUnmute: "🔊 Ton an", mErr: "Musik konnte nicht geladen werden.", mNote: "Ton erst nach Tippen. Titel: Cold Meridian (eigener Suno-Track).", pause: "Pause", replay: "Intro wiederholen", play: "Weiter", src: "Quelle ↗", nosrc: "keine Quelle angegeben", visits: "Besuche:", adK: "Werbung · Partnerlink", adS: "Werbung · Partnerlink",
 kr: "Signal auf dem Radar? Kurse von <b>Kraken</b>", sl: "Nachrichten — von überall auf der Welt. Internet von <b>STARLINK</b> — auch",
 foot: "Keine Prognosen, keine Kauf- oder Verkaufsempfehlungen. Code und Partituren offen. Besuchszähler: der eigene Zähler der Seite.",
 lbl: { verdict: "Urteil", counts: "Aussagen", ok: "Bestätigt", over: "Übertrieben", unv: "Nicht geprüft", miss: "Was fehlt", orig: "Ursprungsquelle", old: "Gab es schon", src: "Artikel" } },
en: { crumb: "Tools · Passport dance", title: "News passport dance", lead: "The robot dancer moves according to the news passport. It is a second channel next to the passport text; it does not replace the text and is not a verdict on truth.",
 chH: "Check a news story by link", chP: "Paste a link to an article: the site builds its real passport and the robot dances to it. The check runs on the same code as /api/v1/passport; new checks are limited per hour and can take up to a minute.", chPh: "https://…", chGo: "Check and dance", chBusy: "Checking the article against independent sources…", chBad: "Please give a link that starts with http:// or https://.", chErr: "The check failed. Please try later or with another link.", chLimit: "Today's limit of new checks is used up. Please try later.", defNote: "This describes a state, it is not a news story.", refWord: "reference", ppH: "News passport (text)", exNote: "Until a link is checked, this shows the description of the chosen state, not a news story. The real passport appears here after the check.",
 scoreH: "Score (JSON)", scoreP: "The server sends only this small JSON. Your browser computes all motion. Every parameter names its passport field, rule and source.", allScores: "all five scores",
 pasteH: "Your own passport: paste JSON", pasteP: "Copy a passport JSON (\"Copy JSON\" on orbstudio.org) and paste it here. The score is computed in your browser; nothing is sent to a server.", pasteGo: "Build dance", pasteBad: "This is not passport JSON.", pasteOk: "Done: state ",
 howH: "How \"passport → motion\" works", thField: "Passport field", thParam: "Motion parameter", thRule: "Rule",
 how: ["1. The passport checks the news against independent sources (method: orbstudio.org/tools/method). The dance checks nothing by itself.", "2. Passport fields select one of five states, in this order: no data → old as new → exaggerated → source found → confirmed.", "3. Passport numbers (confirmed, exaggerated, unverified claims) set the four Laban Effort factors Time, Weight, Space, Flow, plus speed and amplitude.", "4. Poses are keyframes in the Microsoft Labanotation Suite JSON format: head, elbows, wrists, direction and level.", "5. Legs, hips and torso follow the score's body field: step pattern, stride, knee bend and torso turn also come from passport fields.", "6. The intro (the robot walks to the camera, the camera moves in) is the same for every state and means nothing. ↺ replays it.", "7. A text label and source link always sit under the dancer. If the animation fails, the passport text stays primary.", "8. The music is our own instrumental Cold Meridian, made with Suno. It is decoration: it starts only on a tap, and the passport text stays primary. Tempo measured by software (librosa): 152 beats per minute; the robot steps on every second beat (76 per minute). With music on, dance speed snaps to the beat.", "9. Sound per state: confirmed — steady; exaggerated — louder and brighter on the sharp gestures, then quieter; no data — near silence, muffled; source found — a soft accent on the pointing gesture; old as new — an echo with the same delay as the shadow."],
 states: { confirmed: "even rhythm, smooth motion", exaggerated: "wide sharp gestures, then back to calm", no_data: "almost still, light sway", source_found: "gesture toward the source panel, a line to it", old_as_new: "a gesture repeated by an echo shadow 0.9 s later" },
 relH: "Similar projects (named openly)", mPlay: "♪ Play music", mStop: "■ Stop music", mLoad: "Loading music…", mMute: "🔇 Mute", mUnmute: "🔊 Unmute", mErr: "Could not load the music.", mNote: "Sound only after a tap. Track: Cold Meridian (our own, made with Suno).", pause: "Pause", replay: "Replay intro", play: "Play", src: "source ↗", nosrc: "no source given", visits: "Visits:", adK: "Ad · referral link", adS: "Ad · referral link",
 kr: "Signal on the radar? Prices from <b>Kraken</b>", sl: "News from anywhere on the planet. So is <b>STARLINK</b> internet",
 foot: "No forecasts, no buy or sell advice. Code and scores are open. Visit counter: the site's own counter.",
 lbl: { verdict: "Verdict", counts: "Claims", ok: "Confirmed", over: "Exaggerated", unv: "Not verified", miss: "What is missing", orig: "Original source", old: "Already happened", src: "Article" } } }[L];
// Kraken line: check the English one exists in x_banners pool; fall back handled by T.kr
const RELATED = [
 { n: "Signals of AI Hallucination: hallucination-aware cues for embodied agents in VR (NC State, ISMAR/TVCG 2026)", u: "https://arxiv.org/abs/2609.28812", d: { ru: "Жесты и поза аватара показывают неуверенность и наличие источника. Близко к нашей идее, но в VR и для ответов ИИ.", de: "Gesten und Haltung eines Avatars zeigen Unsicherheit und Quellen. Nah an unserer Idee, aber in VR und für KI-Antworten.", en: "Avatar gestures and posture show uncertainty and source availability. Close to our idea, but in VR and for AI answers." } },
 { n: "NC State News: three ways to alert users to AI hallucinations with embodied agents", u: "https://news.ncsu.edu/2026/09/hallucination-cues-for-embodied-agents/", d: { ru: "Пресс-релиз того же исследования.", de: "Pressemitteilung zur selben Studie.", en: "Press release on the same study." } },
 { n: "Danse Macabre: Labanotation score → skeleton, read aloud", u: "https://github.com/Marc-Dvci/danse-macabre", d: { ru: "Партитура Лабана в браузере на three.js и MCP-сервер.", de: "Laban-Partitur im Browser mit three.js und MCP-Server.", en: "Laban score in the browser with three.js and an MCP server." } },
 { n: "Robot · Laban (Laban Effort prototype)", u: "https://github.com/iceiceissb/robot-laban", d: { ru: "Усилие Лабана → скорость, размах, плавность в three.js. Код мы не использовали.", de: "Laban-Antrieb → Tempo, Ausmaß, Glätte in three.js. Wir haben keinen Code übernommen.", en: "Laban Effort → speed, amplitude, easing in three.js. We did not reuse any code." } },
 { n: "DancenotationMCP", u: "https://github.com/philokalos-athos/DancenotationMCP", d: { ru: "MCP-сервер нотации в стиле LabanWriter. Код мы не использовали.", de: "MCP-Server für Notation im LabanWriter-Stil. Wir haben keinen Code übernommen.", en: "LabanWriter-style notation MCP server. We did not reuse any code." } },
 { n: "Microsoft Labanotation Suite (MIT)", u: "https://github.com/microsoft/LabanotationSuite", d: { ru: "Отсюда формат ключевых кадров JSON.", de: "Daher stammt das Keyframe-JSON-Format.", en: "Source of the keyframe JSON format." } },
 { n: "threejs-osc-dance (MIT)", u: "https://github.com/bntre/threejs-osc-dance", d: { ru: "Танец по маленьким JSON-сообщениям; мы взяли идею, не код.", de: "Tanz über kleine JSON-Nachrichten; Idee übernommen, kein Code.", en: "Dance driven by small JSON messages; we took the idea, not the code." } }
];
const $ = (id) => document.getElementById(id), el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };
const safeUrl = (u) => (/^https?:\/\//i.test(u || "") ? u : null);
document.querySelectorAll("[data-i]").forEach((e) => { const v = T[e.dataset.i]; if (typeof v === "string") e.textContent = v; });
if ($("krbT")) $("krbT").innerHTML = T.kr; if ($("slbT")) $("slbT").innerHTML = T.sl; // fixed strings from our own dictionary, copied from orbstudio.org banners
$("howBody").replaceChildren(...T.how.map((s) => el("p", null, s)));
$("relBody").replaceChildren(...RELATED.map((r) => { const li = el("li"); const a = el("a", null, r.n); a.href = r.u; a.target = "_blank"; a.rel = "noopener"; li.append(a, el("span", "muted", " — " + r.d[L])); return li; }));
const QS = new URLSearchParams(location.search);
const dancer = createDancer($("c"), { skipIntro: QS.get("intro") === "0" });
$("replay").title = T.replay; $("replay").onclick = () => dancer.replayIntro();
$("pause").textContent = T.pause; $("pause").onclick = () => { const p = dancer.togglePause(); $("pause").textContent = p ? T.play : T.pause; p ? music.suspend() : music.resume(); };
const music = createMusic(TRACK); const mb = $("music"), mm = $("mute"); mb.textContent = T.mPlay; mm.textContent = T.mMute; $("musicNote").textContent = T.mNote;
mb.onclick = async () => {
  if (music.on) { music.stop(); dancer.setClock(null); dancer.setOnFrame(null); mb.textContent = T.mPlay; mm.hidden = true; return; }
  mb.disabled = true; mb.textContent = T.mLoad;
  try { await music.play(); dancer.setClock(() => music.beats()); dancer.setOnFrame((sc, t) => music.update(sc, t)); mb.textContent = T.mStop; mm.hidden = false; music.setMuted(false); mm.textContent = T.mMute; }
  catch (e) { mb.textContent = T.mPlay; $("musicNote").textContent = T.mErr; }
  mb.disabled = false;
};
mm.onclick = () => { music.setMuted(!music.muted); mm.textContent = music.muted ? T.mUnmute : T.mMute; };
let cur = "confirmed";
function renderPassport(p) {
  const b = $("ppBody"); b.textContent = ""; const f = p.final || {}, c = f.counts || {};
  b.append(el("h3", null, p.title || p.what || "—"));
  b.append(el("p", "chip", T.lbl.verdict + ": " + (f.label || f.verdict || "—")));
  if (f.counts) b.append(el("p", "muted", T.lbl.counts + ": " + (c.confirmed || 0) + " / " + (c.checkable || 0) + " " + T.lbl.ok.toLowerCase() + " · " + T.lbl.over.toLowerCase() + " " + ((c.exaggerated || 0) + (c.contradicted || 0)) + " · " + T.lbl.unv.toLowerCase() + " " + (c.unverified || 0)));
  if (p.freshness && p.freshness.old_as_new) b.append(el("p", "k", T.lbl.old + ": " + (p.freshness.earlier_date || "?") + (p.freshness.note ? " — " + p.freshness.note : "")));
  for (const [key, lab] of [["confirmed", T.lbl.ok], ["exaggerated", T.lbl.over], ["unverified", T.lbl.unv], ["missing", T.lbl.miss]]) { const arr = p[key]; if (Array.isArray(arr) && arr.length) { b.append(el("p", "k", lab)); const ul = el("ul"); arr.forEach((x) => ul.append(el("li", null, typeof x === "string" ? x : (x.claim || x.text || JSON.stringify(x))))); b.append(ul); } }
  if (p.original_source && p.original_source.url) { const q = el("p", "k", T.lbl.orig + ": "); const a = el("a", null, p.original_source.name || p.original_source.url); a.href = safeUrl(p.original_source.url) || "#"; a.target = "_blank"; a.rel = "noopener nofollow"; q.append(a); b.append(q); }
  if (p.url) { const q = el("p", "k", T.lbl.src + ": "); const a = el("a", null, p.url); a.href = safeUrl(p.url) || "#"; a.target = "_blank"; a.rel = "noopener nofollow"; q.append(a); b.append(q); }
}
function renderState(score) {
  const b = $("ppBody"); b.textContent = "";
  b.append(el("h3", null, score.label[L] || score.label.en));
  b.append(el("p", "chip", T.states[score.state] || ""));
  b.append(el("p", "muted", T.defNote));
  if (score.state_rule && score.state_rule.order) b.append(el("p", "muted", "order: " + score.state_rule.order));
}
function apply(score, p) {
  dancer.setScore(score); $("scoreJson").textContent = JSON.stringify(score, null, 2);
  $("stLabel").textContent = (score.label[L] || score.label.en) + (score.reference ? " · " + T.refWord : "");
  const s = score.news_source; const a = $("stSrc"); if (s && safeUrl(s.url)) { a.textContent = T.src + " " + s.name; a.href = s.url; } else { a.textContent = T.nosrc; a.removeAttribute("href"); }
  const api = "/api/v1/dance/score?state=" + score.state; $("apiLink").textContent = api; $("apiLink").href = api;
  const m = $("mapBody"); m.textContent = "";
  const rows = [...Object.entries(score.effort).map(([k, v]) => ["effort." + k, v]), ...Object.entries(score.playback).map(([k, v]) => ["playback." + k, v])];
  if (score.echo.on) rows.push(["echo.delay_ms = " + score.echo.delay_ms, score.echo]); if (score.gesture_target) rows.push(["gesture_target", score.gesture_target]);
  for (const [k, v] of rows) { const tr = el("tr"); const f = el("td"); f.append(el("code", null, v.passport_field)); f.append(el("div", "muted", "= " + JSON.stringify(v.passport_value))); tr.append(f, el("td", null, k + (v.value != null ? " = " + v.value : "") + (v.means ? " (" + v.means + ")" : "")), el("td", null, (v.rule || "") + " · ")); const a = el("a", null, (v.source && v.source.name) || "method"); a.href = (v.source && v.source.link) || "https://orbstudio.org/tools/method"; a.target = "_blank"; a.rel = "noopener"; tr.lastChild.append(a); m.append(tr); }
  if (p) renderPassport(p); else renderState(score);
  if (QS.get("t")) dancer.freezeState(+QS.get("t")); if (QS.get("it")) dancer.freezeIntro(+QS.get("it"));
  document.querySelectorAll("#states button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.s === score.state)));
}
async function show(state) {
  cur = state; let score;
  try { const r = await fetch("/api/v1/dance/score/" + state + ".json"); if (!r.ok) throw new Error(String(r.status)); score = await r.json(); }
  catch (e) { $("chMsg").textContent = T.chErr; return; }
  apply(score, null);
}
const sb = $("states"); STATES.forEach((s, i) => { const b = el("button"); b.type = "button"; b.dataset.s = s; b.setAttribute("role", "tab"); b.title = T.states[s]; b.append(el("b", null, (i + 1) + ". " + (LABELS[s][L] || LABELS[s].en).split(":")[0])); b.append(el("div", "muted", T.states[s])); b.onclick = () => show(s); sb.append(b); });
$("pasteGo").onclick = () => { let p; try { p = JSON.parse($("paste").value); } catch (e) { $("pasteMsg").textContent = T.pasteBad; return; } if (!p || typeof p !== "object") { $("pasteMsg").textContent = T.pasteBad; return; } const sc = passportToScore(p); apply(sc, p); $("pasteMsg").textContent = T.pasteOk + sc.state + " (" + sc.state_rule.why + ")"; };
const chGo = $("chGo");
if (chGo) chGo.onclick = async () => {
  const u = ($("chUrl").value || "").trim(); const msg = $("chMsg");
  if (!safeUrl(u)) { msg.textContent = T.chBad; return; }
  chGo.disabled = true; msg.textContent = T.chBusy;
  try {
    const r = await fetch("/api/v1/passport?url=" + encodeURIComponent(u) + "&lang=" + L);
    let p = null; try { p = await r.json(); } catch (e) { p = null; }
    if (r.status === 429) msg.textContent = T.chLimit;
    else if (!p || typeof p !== "object") msg.textContent = T.chErr;
    else { apply(passportToScore(p), p); msg.textContent = p.status === "ok" ? "" : (p.message || T.chErr); $("pp").scrollIntoView({ behavior: "smooth", block: "nearest" }); }
  } catch (e) { msg.textContent = T.chErr; }
  chGo.disabled = false;
};
const qs = QS.get("state"); show(STATES.includes(qs) ? qs : "confirmed");
const x = $("xshare"); x.href = "https://x.com/intent/post?text=" + encodeURIComponent("A robot dancer that shows how well a news story held up in the Orb Studio news passport: confirmed, exaggerated, no data, source found, old as new. Free, open score JSON.") + "&url=" + encodeURIComponent("https://orbstudio.org/en/tools/dance");
try { var first = !sessionStorage.getItem("orb_dance_hit"); if (first) sessionStorage.setItem("orb_dance_hit", "1"); } catch (e) { var first = true; }
(first ? fetch("/api/v1/hit", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ page: "dance", lang: L, auto: !!navigator.webdriver }) }) : fetch("/api/v1/stats?page=dance")).then((r) => r.json()).then((d) => { $("visits").textContent = d && d.page_total != null ? String(d.page_total) : "—"; }).catch(() => { $("visits").textContent = "—"; });

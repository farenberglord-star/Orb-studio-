// «Vor der Fahrt Hamburg»: страница для людей из поиска (мостики «В дороге»). Всё из открытых источников:
// автобаны Гамбурга сейчас (Autobahn GmbH), запас на дорогу (парадокс инспекции по нашим снимкам пробок),
// официальные предупреждения DWD для Гамбурга и Нижней Саксонии, закат и конец гражданских сумерек.
// Ничего не прогнозирует; это запись того, что опубликовано сейчас.
import { PARTNERS_HEAD, partnersBlock } from "./partners-block.js";
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const TZ = "Europe/Berlin";
export const VF_FAQ = [
  ["Ist der Elbtunnel gerade frei?", "Die Seite zeigt alle aktuellen Meldungen der Autobahn GmbH, in denen der Elbtunnel genannt wird. Steht dort nichts, liegt gerade keine Meldung vor – das ist kein Versprechen für die nächste Stunde."],
  ["Wie viel Zeitpuffer sollte ich für einen Stau einplanen?", "Mehr als die mittlere Staudauer. Wer zu einem zufälligen Zeitpunkt auf die Straße schaut, trifft häufiger die langen Staus. Darum zeigen wir beide Zahlen aus unseren halbstündlichen Aufnahmen der Hamburger Autobahnen: die mittlere Staudauer und die, die man typischerweise erwischt."],
  ["Gibt es heute Unwetterwarnungen für Hamburg?", "Wir zeigen die amtlichen Warnungen des Deutschen Wetterdienstes für Hamburg und Niedersachsen, so wie sie veröffentlicht sind. Wir bewerten sie nicht und machen keine eigene Vorhersage."],
  ["Welche Umleitung soll ich nehmen?", "Wir empfehlen keine einzelne Umleitung. Wenn alle Navis dieselbe Ausweichroute vorschlagen, staut sich auch diese – Ökonomen nennen das den „Preis der Anarchie“ (Roughgarden und Tardos; Wardrop). Schauen Sie auf mehrere Wege und planen Sie Puffer ein."],
  ["Wann wird es heute dunkel?", "Sonnenuntergang und Ende der bürgerlichen Dämmerung werden für Hamburg berechnet. Auf dem Land wird es nach der Dämmerung schnell richtig dunkel."],
];
// roads: roadsData(); insp: roadsInspection(); dwd: { HH, NI } aus dwdWarnData; sun: sunInfo(Hamburg, heute)
export function vorfahrtModel({ roads, insp, dwd, sun, now = Date.now() } = {}) {
  const r = roads && roads.summary ? roads : null;
  const jams = r ? (r.jams || []).slice(0, 6).map((j) => ({ road: j.road, title: j.title, direction: j.direction, delay_min: j.delay_min, blocked: j.blocked })) : [];
  const seen = new Set(), closures = r ? (r.closures || []).map((j) => ({ road: j.road, title: j.title, direction: j.direction })).filter((c) => { const k = c.road + "|" + c.title + "|" + c.direction; return seen.has(k) ? false : seen.add(k); }).slice(0, 5) : []; // одинаковые строки Autobahn GmbH показываем один раз
  const st = (d, code) => { const s = d && d.ok !== false && d.status !== "unavailable" ? (d.by_state || [])[0] || { state: code, warnings: 0, max_level: 0, max_level_label: null } /* dwdWarnData уже отфильтрован по земле */ : null;
    return s ? { state: code, warnings: s.warnings || 0, max_level: s.max_level || 0, label: s.max_level_label, severe: (d.severe_level3_plus || []).slice(0, 3) } : { state: code, status: "unavailable" }; };
  const sunsetMin = sun && sun.sunset ? (() => { const [h, m] = sun.sunset.split(":").map(Number); const t = new Date(now).toLocaleString("en-GB", { timeZone: TZ, hour: "2-digit", minute: "2-digit", hour12: false }).split(":").map(Number); return h * 60 + m - (t[0] * 60 + t[1]); })() : null;
  return {
    status: r ? "ok" : "partial", updated: new Date(now).toISOString(),
    roads: r ? { jams: r.summary.jams, closures: r.summary.closures, roadworks: r.summary.roadworks, max_delay_min: r.summary.max_delay_min, elbtunnel: r.summary.elbtunnel || [], stale: !!r.stale, top_jams: jams, top_closures: closures } : null,
    buffer: insp && insp.status === "ok" ? { mean_min: insp.mean_duration_min, seen_min: insp.mean_seen_at_random_min, ratio: insp.ratio, jams: insp.jams_finished } : { status: (insp && insp.status) || "unavailable" },
    warnings: { HH: st(dwd && dwd.HH, "HH"), NI: st(dwd && dwd.NI, "NI") },
    sun: sun ? { sunset: sun.sunset, dusk_ends: sun.civil_dusk_ends, minutes_to_sunset: sunsetMin } : null,
  };
}
export function vorfahrtHtml(m, origin = "https://orbstudio.org") {
  const url = origin + "/de/vor-der-fahrt-hamburg", R = m.roads, upd = new Date(m.updated);
  const head = R ? `${R.jams} Staus, ${R.closures} Sperrungen${R.elbtunnel.length ? ", Meldung am Elbtunnel" : ""}` : "Verkehrsdaten gerade nicht verfügbar";
  const title = `Vor der Fahrt in Hamburg: ${head} · Orb Studio`;
  const desc = `Vor der Fahrt in Hamburg und Umland: Staus und Sperrungen auf den Autobahnen jetzt (Autobahn GmbH), Elbtunnel, DWD-Warnungen, Sonnenuntergang und wie viel Zeitpuffer ein Stau wirklich kostet. Kostenlos, ohne Anmeldung.`;
  const T = (k, v, s, cls = "") => `<div class="tile ${cls}"><div class="k">${esc(k)}</div><div class="v">${esc(v)}</div><div class="s">${esc(s)}</div></div>`;
  const W = (w, name) => w.status === "unavailable" ? T("DWD " + name, "–", "gerade nicht erreichbar") : T("DWD " + name, w.max_level ? "Stufe " + w.max_level : "keine", w.max_level ? (w.label || "") + " · " + w.warnings + " Warnung(en)" : "keine aktive Warnung", w.max_level >= 3 ? "bad" : w.max_level ? "" : "good");
  const p = [];
  p.push(`<header><div class="eyebrow">Vor der Fahrt · Hamburg und Umland · jetzt</div><h1>Vor der Fahrt in Hamburg</h1><p class="lead">Staus, Sperrungen, Elbtunnel, Wetterwarnungen und Dunkelheit – auf einen Blick, bevor Sie losfahren.</p></header>`);
  p.push(`<div class="tiles">${R ? T("Staus jetzt", String(R.jams), R.max_delay_min ? "längste Verzögerung " + R.max_delay_min + " Min." : "ohne Zeitangabe", R.jams ? "" : "good") + T("Sperrungen", String(R.closures), R.roadworks + " Baustellen") + T("Elbtunnel", R.elbtunnel.length ? R.elbtunnel.length + " Meldung(en)" : "keine Meldung", R.elbtunnel[0] ? (R.elbtunnel[0].title || "") : "A7, laut Autobahn GmbH", R.elbtunnel.length ? "bad" : "good") : T("Autobahnen", "–", "gerade nicht erreichbar")}${W(m.warnings.HH, "Hamburg")}${W(m.warnings.NI, "Niedersachsen")}${m.sun ? T("Sonnenuntergang", m.sun.sunset + " Uhr", m.sun.minutes_to_sunset > 0 ? "noch " + m.sun.minutes_to_sunset + " Min. hell · dunkel ab " + m.sun.dusk_ends : "dunkel seit " + m.sun.dusk_ends + " Uhr") : ""}</div>`);
  if (R && R.top_jams.length) p.push(`<section class="card"><h2>Staus jetzt</h2><table><thead><tr><th>Straße</th><th>Meldung</th><th>Verzögerung</th></tr></thead><tbody>${R.top_jams.map((j) => `<tr><td>${esc(j.road)}</td><td>${esc(j.title)}${j.direction ? `<div class="dim small">${esc(j.direction)}</div>` : ""}</td><td>${j.delay_min ? j.delay_min + " Min." : "–"}${j.blocked ? " · gesperrt" : ""}</td></tr>`).join("")}</tbody></table>${R.stale ? `<p class="dim small">Hinweis: Die Autobahn GmbH antwortet gerade nicht; gezeigt wird die letzte Abfrage.</p>` : ""}</section>`);
  if (R && R.top_closures.length) p.push(`<section class="card"><h2>Sperrungen</h2>${R.top_closures.map((c) => `<div class="rule"><b>${esc(c.road)}</b> · ${esc(c.title)}${c.direction ? ` <span class="dim small">${esc(c.direction)}</span>` : ""}</div>`).join("")}</section>`);
  const B = m.buffer;
  p.push(`<section class="card"><h2>Wie viel Puffer kostet ein Stau?</h2>${B.mean_min ? `<p>Ein Stau auf den Hamburger Autobahnen dauert im Mittel <b>${B.mean_min} Minuten</b>. Der Stau, in den man zu einem zufälligen Zeitpunkt gerät, dauert im Mittel <b>${B.seen_min} Minuten</b> – denn lange Staus erwischt man öfter. Planen Sie den Puffer nach der zweiten Zahl.</p><p class="dim small">Aus halbstündlichen Aufnahmen der Autobahn GmbH, ${B.jams} abgeschlossene Staus. Prüfparadoxon (Feller 1966; Terada 1922).</p>` : `<p class="dim">Wir sammeln noch genug abgeschlossene Staus, um diese Zahl ehrlich zu zeigen.</p>`}</section>`);
  const sev = [...(m.warnings.HH.severe || []), ...(m.warnings.NI.severe || [])];
  if (sev.length) p.push(`<section class="card warn"><h2>Amtliche Unwetterwarnungen (Stufe 3+)</h2>${sev.map((x) => `<div class="rule"><b>${esc(x.event)}</b> · Stufe ${esc(x.level)}${x.until ? ` · bis ${esc(String(x.until).slice(11, 16))}` : ""}</div>`).join("")}<p class="dim small">Quelle: Deutscher Wetterdienst. Wir zeigen die Warnung, wie sie veröffentlicht ist.</p></section>`);
  p.push(`<section class="card"><h2>Für die ganze Strecke</h2><p>Für eine bestimmte Route (Start und Ziel, Fahrzeit, Autobahnmeldungen unterwegs, Minuten nach Sonnenuntergang): <a href="/de/route">Route durch Hamburg</a>. KI-Agenten erhalten dasselbe über <code>/api/v1/vor-der-fahrt</code> und MCP.</p></section>`);
  p.push(`<section class="card"><h2>Häufige Fragen</h2>${VF_FAQ.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("")}</section>`);
  p.push(`<footer class="dim small">Quellen: Autobahn GmbH des Bundes, verkehr.autobahn.de (offene Daten); Deutscher Wetterdienst (DWD); Sonnenzeiten berechnet für Hamburg (53,55° N, 9,99° O). Aktualisiert: ${esc(upd.toLocaleString("de-DE", { timeZone: TZ }))}. Keine Prognose und keine Gewähr – bitte immer auch Radio und Navi beachten.</footer>`);
  const ld = { "@context": "https://schema.org", "@graph": [{ "@type": "WebPage", name: title, url, inLanguage: "de", dateModified: upd.toISOString(), description: desc, isPartOf: { "@type": "WebSite", name: "Orb Studio", url: origin + "/" } },
    { "@type": "FAQPage", mainEntity: VF_FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] };
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="Orb Studio">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>
:root{--bg:#05070e;--panel:#0b1222;--line:#1b2944;--fg:#e4ebf8;--dim:#8796b6;--holo:#6fe6ff;--up:#4fd8a4;--hot:#ff5d7a;--warn:#ffc857;color-scheme:dark}
*{box-sizing:border-box}body{background:var(--bg);color:var(--fg);font-family:system-ui,sans-serif;margin:0;line-height:1.5}a{color:var(--holo)}
.wrap{max-width:860px;margin:0 auto;padding:16px max(16px,env(safe-area-inset-left,0px)) 28px;display:flex;flex-direction:column;gap:14px}
h1{font-size:26px;letter-spacing:.04em;margin:4px 0 0}h2{font-size:16px;letter-spacing:.06em;margin:0 0 8px;color:var(--holo)}h3{font-size:15px;margin:14px 0 2px}
.eyebrow{font-family:ui-monospace,monospace;font-size:11px;letter-spacing:.16em;color:var(--dim);text-transform:uppercase}.lead{color:var(--dim);margin:2px 0 0}
.card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:16px}.card p{margin:4px 0}.warn{border-color:var(--warn)}code{font-family:ui-monospace,monospace;color:var(--holo)}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px}
.tile{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px}.tile .k{font-family:ui-monospace,monospace;font-size:11px;letter-spacing:.1em;color:var(--dim);text-transform:uppercase}
.tile .v{font-size:22px;margin-top:4px;font-weight:600}.tile .s{color:var(--dim);font-size:13px}.tile.good{border-color:var(--up)}.tile.good .v{color:var(--up)}.tile.bad{border-color:var(--hot)}
.rule{border-top:1px solid var(--line);padding:8px 0}
table{width:100%;border-collapse:collapse;font-size:14px}th{color:var(--dim);font-weight:400;text-align:left;padding:5px 6px}td{padding:5px 6px;border-top:1px solid var(--line);vertical-align:top}.dim{color:var(--dim)}.small{font-size:12px}
</style>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
${PARTNERS_HEAD}
</head>
<body><main class="wrap">
${p.join("\n")}
${partnersBlock("vorfahrt", "de")}
</main><script src="/backnav.js" defer></script></body>
</html>`;
}

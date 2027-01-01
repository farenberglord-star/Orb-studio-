// Страница «Pilzwetter Hamburg» (/de/pilzwetter-hamburg) — для людей из поиска. В честь Исраэля Райхерта (1891–1975), фитопатолога и
// миколога, который применял принципы биогеографии к грибам. Измерения: дождь и температура за 21 день, DWD через Bright Sky
// (станция рядом с центром Гамбурга). Рядом — народные правила грибников из открытых источников, как у датчика «Крейк»: примета против замера.
// Никогда не определяем грибы и не говорим, что их можно есть. Не прогноз.
import { PARTNERS_HEAD, partnersBlock } from "./partners-block.js";
export const REICHERT = {
  name: "Israel Reichert", years: "1891–1975",
  idea: "Plant pathologist and mycologist; applied biogeographical principles to fungi and worked on rusts and smuts of field and fruit crops.",
  wiki: { en: "https://en.wikipedia.org/wiki/Israel_Reichert" },
  note: "Named in his honour. Orb Studio is not connected with Israel Reichert's family or the Volcani Institute.",
};
export const PILZ_POINT = { lat: 53.55, lon: 9.99, name: "Hamburg" };
export const PILZ_DAYS = 21, WET_DAY_MM = 1, BIG_RAIN_MM = 10; // рабочие допущения: «дождливый день» и «ергибический» дождь за сутки
export const PILZ_ATTRIBUTION = "Wetterdaten: Deutscher Wetterdienst (DWD), offene Daten über Bright Sky (brightsky.dev). Quelle: Deutscher Wetterdienst.";
export const RULES = [
  { id: "wave_10_14", text: "Ideal sind 10 bis 14 Tage nach dem Regen, denn Pilze wachsen in Wellen.", who: "Pilzexperte im Berliner Kurier", url: "https://www.berliner-kurier.de/article/pilze-sammeln-gute-pilzstellen-finden-10507315" },
  { id: "fifty_litres", text: "Rund 50 Liter pro Quadratmeter müssen den Waldboden durchtränken, die Pilze folgen etwa 14 Tage später.", who: "Pilzexperte Steffen Schmidt bei wetter.net", url: "https://wetter.net/wetter-news/regen-weckt-die-pilze-sammelsaison-im-westen-startet-sp-t" },
  { id: "three_days", text: "Wenn es mindestens drei Tage hintereinander regnet, stehen die Chancen gut.", who: "Mykologische Arbeitsgemeinschaft Schleswig-Holstein bei Utopia", url: "https://utopia.de/news/gratis-essen-aus-dem-wald-wie-die-chancen-fuers-pilze-sammeln-in-diesem-jahr-stehen_717259/" },
];
const TZ = "Europe/Berlin", DAY = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" });
const r1 = (x) => (x == null ? null : Math.round(x * 10) / 10);
const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
export const brightskyRangeUrl = (from, to, p = PILZ_POINT) => `https://api.brightsky.dev/weather?lat=${p.lat}&lon=${p.lon}&date=${from}&last_date=${to}&tz=${TZ}&units=dwd`;

// hourly: Bright Sky weather[] { timestamp, precipitation, temperature }
export function dailyFromHourly(hourly) {
  const d = {};
  for (const h of hourly || []) { if (!h || !h.timestamp) continue; const day = DAY.format(new Date(h.timestamp));
    const x = (d[day] ||= { day, rain_mm: 0, t: [], hours: 0 }); x.hours++; if (Number.isFinite(h.precipitation)) x.rain_mm += h.precipitation; if (Number.isFinite(h.temperature)) x.t.push(h.temperature); }
  return Object.values(d).sort((a, b) => a.day.localeCompare(b.day)).map((x) => ({ day: x.day, rain_mm: r1(x.rain_mm), t_mean: x.t.length ? r1(x.t.reduce((a, b) => a + b, 0) / x.t.length) : null, t_min: x.t.length ? r1(Math.min(...x.t)) : null, hours: x.hours }));
}
export function pilzModel(days, now = Date.now(), station = null) {
  const today = DAY.format(new Date(now)), ds = (days || []).filter((d) => d.day <= today && d.hours >= 12);
  if (ds.length < 7) return { status: "unavailable", today, days: ds };
  const ago = (day) => Math.round((Date.parse(today + "T12:00:00Z") - Date.parse(day + "T12:00:00Z")) / 864e5);
  const sum = (n) => r1(ds.filter((d) => ago(d.day) < n).reduce((a, d) => a + (d.rain_mm || 0), 0));
  let run = 0, best = 0; for (const d of ds) { run = d.rain_mm >= WET_DAY_MM ? run + 1 : 0; best = Math.max(best, run); }
  let runEnd = null; { let r = 0; for (const d of ds) { r = d.rain_mm >= WET_DAY_MM ? r + 1 : 0; if (r >= 3) runEnd = d.day; } }
  const big = ds.filter((d) => d.rain_mm >= BIG_RAIN_MM), lastBig = big.length ? big[big.length - 1] : null;
  const t7 = ds.filter((d) => ago(d.day) < 7 && d.t_mean != null), tMean7 = t7.length ? r1(t7.reduce((a, d) => a + d.t_mean, 0) / t7.length) : null;
  const frost = ds.filter((d) => ago(d.day) < 7 && d.t_min != null && d.t_min < 0).length;
  const days_since_big = lastBig ? ago(lastBig.day) : null;
  const rain_10_to_14_days_ago = r1(ds.filter((d) => ago(d.day) >= 10 && ago(d.day) <= 14).reduce((a, d) => a + (d.rain_mm || 0), 0));
  const rules = [
    { ...RULES[0], met: days_since_big != null && days_since_big >= 10 && days_since_big <= 14, measured: lastBig ? `letzter Tag mit ${BIG_RAIN_MM}+ mm: vor ${days_since_big} Tagen (${lastBig.rain_mm} mm)` : `kein Tag mit ${BIG_RAIN_MM}+ mm in ${ds.length} Tagen` },
    { ...RULES[1], met: rain_10_to_14_days_ago >= 50 || (sum(21) >= 50 && days_since_big != null && days_since_big >= 10 && days_since_big <= 18), measured: `${sum(21)} mm in 21 Tagen, davon ${rain_10_to_14_days_ago} mm vor 10–14 Tagen` },
    { ...RULES[2], met: best >= 3, measured: best >= 3 ? `${best} Regentage in Folge (bis ${runEnd})` : `längste Folge: ${best} Regentag(e) mit ${WET_DAY_MM}+ mm` },
  ];
  return { status: "ok", today, station, rain_3d: sum(3), rain_7d: sum(7), rain_14d: sum(14), rain_21d: sum(21), t_mean_7d: tMean7, frost_days_7d: frost,
    days_since_big_rain: days_since_big, longest_wet_run: best, rules, rules_met: rules.filter((r) => r.met).length, days: ds.slice(-21) };
}
export function pilzJson(m) {
  return { tool: "pilzwetter", honour: REICHERT, generated_at: new Date().toISOString(), place: PILZ_POINT.name, ...m,
    reading: "Measured rain and temperature of the last 21 days next to three rules of thumb from mushroom experts. Rules of thumb, not a forecast; says nothing about any mushroom being edible.",
    safety: "Never eat a mushroom you cannot identify with certainty; have finds checked by a mushroom expert (Pilzsachverständige). Poison emergency for Hamburg: Giftinformationszentrum-Nord 0551 19240; in an emergency 112.",
    attribution: PILZ_ATTRIBUTION };
}
const FAQ = [
  ["Wann wachsen nach Regen Pilze?", "Das hängt von der Art ab. Pilzexperten nennen als Faustregel 10 bis 14 Tage nach ergiebigem Regen; manche Arten bilden schon nach zwei bis drei Tagen Fruchtkörper. Die Seite zeigt, wie viel Regen in Hamburg tatsächlich gefallen ist, und welche Faustregel davon erfüllt ist."],
  ["Ist das eine Pilzprognose?", "Nein. Wir zeigen gemessene Werte des Deutschen Wetterdienstes und daneben Faustregeln von Pilzexperten. Ob im Wald Pilze stehen, hängt auch von Boden, Baumarten und Lage ab."],
  ["Kann ich die gefundenen Pilze essen?", "Diese Seite bestimmt keine Pilze. Essen Sie nur Pilze, die Sie sicher kennen, und lassen Sie Funde im Zweifel von Pilzsachverständigen prüfen. Bei Verdacht auf eine Pilzvergiftung: Giftinformationszentrum-Nord 0551 19240, bei schweren Beschwerden sofort 112."],
  ["Wie viel darf ich sammeln?", "Für geschützte Arten wie Steinpilz, Pfifferling, Birkenpilz und Rotkappe gilt nur der Eigenbedarf, als Faustregel etwa ein Kilogramm pro Person und Tag. Genaue Regeln legen die Länder und Schutzgebiete fest."],
];
export function pilzHtml(m, origin = "https://orbstudio.org", updated = new Date()) {
  const url = origin + "/de/pilzwetter-hamburg", ok = m && m.status === "ok";
  const head = ok ? `${m.rain_14d} mm Regen in 14 Tagen, ${m.rules_met} von 3 Faustregeln erfüllt` : "Wetterdaten gerade nicht verfügbar";
  const title = `Pilzwetter Hamburg heute: ${head} · Orb Studio`;
  const desc = ok ? `Pilzwetter in Hamburg: ${m.rain_7d} mm Regen in 7 Tagen, ${m.rain_21d} mm in 21 Tagen, im Mittel ${m.t_mean_7d} °C. Gemessen vom DWD, daneben drei Faustregeln von Pilzexperten. Keine Pilzbestimmung.` : "Pilzwetter in Hamburg: Regen und Temperatur der letzten 21 Tage vom DWD und drei Faustregeln von Pilzexperten.";
  const parts = [];
  parts.push(`<header><div class="eyebrow">Pilzwetter · Hamburg · DWD</div><h1>Pilzwetter Hamburg</h1><p class="lead">Wie viel Regen ist gefallen, und welche Faustregel der Pilzsammler ist erfüllt?</p></header>`);
  parts.push(`<div class="card warn"><b>Wichtig:</b> Diese Seite bestimmt keine Pilze und sagt nicht, ob ein Pilz essbar ist. Bei Verdacht auf Pilzvergiftung: <b>Giftinformationszentrum-Nord 0551 19240</b>, bei schweren Beschwerden sofort <b>112</b>.</div>`);
  if (ok) {
    const T = (k, v, s, cls = "") => `<div class="tile ${cls}"><div class="k">${esc(k)}</div><div class="v">${esc(v)}</div><div class="s">${esc(s)}</div></div>`;
    parts.push(`<div class="tiles">${T("Regen 7 Tage", m.rain_7d + " mm", "3 Tage: " + m.rain_3d + " mm")}${T("Regen 21 Tage", m.rain_21d + " mm", "14 Tage: " + m.rain_14d + " mm")}${T("Temperatur 7 Tage", (m.t_mean_7d ?? "–") + " °C", m.frost_days_7d ? m.frost_days_7d + " Frosttag(e)" : "kein Frost gemessen", m.frost_days_7d ? "bad" : "")}${T("Faustregeln erfüllt", m.rules_met + " von 3", m.days_since_big_rain != null ? "letzter ergiebiger Regen vor " + m.days_since_big_rain + " Tagen" : "kein ergiebiger Regen", m.rules_met ? "good" : "")}</div>`);
    parts.push(`<section class="card"><h2>Faustregel gegen Messung</h2>${m.rules.map((r) => `<div class="rule ${r.met ? "good" : ""}"><div><b>${r.met ? "erfüllt" : "nicht erfüllt"}</b> · ${esc(r.text)}</div><div class="dim small">Gemessen: ${esc(r.measured)} · Faustregel: <a href="${esc(r.url)}" rel="nofollow noopener">${esc(r.who)}</a></div></div>`).join("")}<p class="dim small">„Ergiebiger Regen“ heißt hier: ein Tag mit mindestens ${BIG_RAIN_MM} mm; „Regentag“: mindestens ${WET_DAY_MM} mm. Das sind unsere Arbeitsannahmen, keine amtlichen Grenzen.</p></section>`);
    parts.push(`<section class="card"><h2>Die letzten Tage</h2><table><thead><tr><th>Tag</th><th>Regen</th><th>Mittel</th><th>Tiefst</th></tr></thead><tbody>${m.days.slice().reverse().map((d) => `<tr><td>${esc(d.day)}</td><td>${d.rain_mm} mm</td><td>${d.t_mean ?? "–"} °C</td><td>${d.t_min ?? "–"} °C</td></tr>`).join("")}</tbody></table></section>`);
  } else parts.push(`<div class="card">Die Wetterdaten des DWD sind gerade nicht erreichbar. Bitte später noch einmal versuchen.</div>`);
  parts.push(`<section class="card"><h2>In Ehren von Israel Reichert</h2><p>Israel Reichert (1891–1975) begründete die Pflanzenpathologie in Israel und übertrug Prinzipien der Biogeografie auf Pilze. <a href="${esc(REICHERT.wiki.en)}">Wikipedia</a>. Orb Studio ist nicht mit seiner Familie verbunden. Ähnlich: <a href="/api/v1/craik">Faustregel Eisheilige gegen Bodentemperatur</a>.</p><p>Für Agenten: <a href="/api/v1/pilzwetter"><code>/api/v1/pilzwetter</code></a> (JSON).</p></section>`);
  parts.push(`<section class="card"><h2>Häufige Fragen</h2>${FAQ.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("")}</section>`);
  parts.push(`<footer class="dim small">${esc(PILZ_ATTRIBUTION)} Gemessen an der nächsten DWD-Station zu Hamburg (Mitte), nicht im Wald.${m && m.station ? " Station: " + esc(m.station) + "." : ""} Aktualisiert: ${esc(updated.toLocaleString("de-DE", { timeZone: TZ }))}. Keine Prognose, keine Pilzbestimmung.</footer>`);
  const ld = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", name: title, url, inLanguage: "de", dateModified: updated.toISOString(), description: desc, isPartOf: { "@type": "WebSite", name: "Orb Studio", url: origin + "/" } },
    { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) } ] };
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
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px}
.tile{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px}.tile .k{font-family:ui-monospace,monospace;font-size:11px;letter-spacing:.1em;color:var(--dim);text-transform:uppercase}
.tile .v{font-size:22px;margin-top:4px;font-weight:600}.tile .s{color:var(--dim);font-size:13px}.tile.good{border-color:var(--up)}.tile.good .v{color:var(--up)}.tile.bad{border-color:var(--hot)}
.rule{border-top:1px solid var(--line);padding:8px 0}.rule.good b{color:var(--up)}
table{width:100%;border-collapse:collapse;font-size:14px}th{color:var(--dim);font-weight:400;text-align:left;padding:5px 6px}td{padding:5px 6px;border-top:1px solid var(--line)}.dim{color:var(--dim)}.small{font-size:12px}
</style>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
${PARTNERS_HEAD}
</head>
<body><main class="wrap">
${parts.join("\n")}
${partnersBlock("pilzwetter", "de")}
</main><script src="/backnav.js" defer></script></body>
</html>`;
}

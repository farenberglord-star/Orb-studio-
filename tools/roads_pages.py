#!/usr/bin/env python3
"""Страница «Пробки: Гамбург, A7 и Эльбтоннель» (карта Leaflet + OpenStreetMap, данные /api/v1/roads — Autobahn GmbH):
public/tools/roads.html, public/de/tools/roads.html, public/en/tools/roads.html. Меню берём у страницы Бэрд.
Запуск: python3 tools/nav.py && python3 tools/i18n_pages.py && python3 tools/roads_pages.py"""
import os, re, json, html
ROOT = os.path.join(os.path.dirname(__file__), "..", "public")
GM = "https://www.google.com/maps/@53.5511,9.9937,11z/data=!5m1!1e1"  # слой «пробки» Google Maps
T = {
 "ru": dict(path="/tools/roads", pre="", file="tools/roads.html", lang="ru", loc="ru-RU",
  title="Пробки на A7 и в Эльбтоннеле сейчас · карта автобанов Гамбурга · Orb Studio",
  desc="Живая карта пробок, перекрытий и ремонтов на автобанах вокруг Гамбурга: A1, A7, A23, A24, A25, A26, A39. Эльбтоннель отдельной строкой. Данные Autobahn GmbH, обновление каждые 10 минут.",
  eyebrow="Orb Studio · дорога · Гамбург", h1="Пробки: Гамбург, A7 и Эльбтоннель",
  lead="Пробки, перекрытия и ремонты на автобанах вокруг Гамбурга по официальным открытым данным Autobahn GmbH. Обновляется каждые 10 минут. Городские улицы (например, Кёльбрандбрюкке) сюда не входят.",
  loading="Загружаем дорожную обстановку…", err="Источник сейчас не ответил. Попробуйте через минуту.",
  jams="пробок", closures="перекрытий", maxd="макс. задержка", mn="мин", works="ремонтов",
  tn="Эльбтоннель", tn_free="Сообщений нет — по данным Autobahn GmbH движение без помех.", tn_works="Идёт ремонт, задержек в данных нет.", tn_bad="Есть помехи — см. список.",
  gm="Google Maps с пробками ↗", gm_note="Откроет Google Maps со слоем пробок. Наши данные — только автобаны.", fly="Показать Эльбтоннель",
  l_jam="пробка", l_clo="перекрытие", l_wrk="ремонт", legend="На карте: красный — пробка, оранжевый — перекрытие, серый — ремонт.", list_h="Сейчас на дороге", none="Пробок нет.",
  dir="направление", delay="задержка", since="с",
  agents="Для агентов", agents_t="То же отдаёт API: GET /api/v1/roads (фильтр ?road=A7), MCP-инструмент get_roads. Бесплатно, без ключа. Не навигатор и не маршрут: это сообщения Autobahn GmbH как есть.",
  src="Данные:", fetched="Данные от", map_c="Карта © OpenStreetMap"),
 "de": dict(path="/de/tools/roads", pre="/de", file="de/tools/roads.html", lang="de", loc="de-DE",
  title="Stau A7 und Elbtunnel jetzt · Autobahn-Karte Hamburg · Orb Studio",
  desc="Live-Karte von Staus, Sperrungen und Baustellen auf den Autobahnen rund um Hamburg: A1, A7, A23, A24, A25, A26, A39. Elbtunnel als eigene Zeile. Daten der Autobahn GmbH, alle 10 Minuten.",
  eyebrow="Orb Studio · unterwegs · Hamburg", h1="Stau: Hamburg, A7 und Elbtunnel",
  lead="Staus, Sperrungen und Baustellen auf den Autobahnen rund um Hamburg nach den offenen Daten der Autobahn GmbH. Aktualisierung alle 10 Minuten. Stadtstraßen (z. B. Köhlbrandbrücke) sind nicht enthalten.",
  loading="Verkehrslage wird geladen…", err="Die Quelle hat gerade nicht geantwortet. Bitte in einer Minute erneut versuchen.",
  jams="Staus", closures="Sperrungen", maxd="max. Verzögerung", mn="Min", works="Baustellen",
  tn="Elbtunnel", tn_free="Keine Meldungen — laut Autobahn GmbH läuft der Verkehr ohne Störung.", tn_works="Baustelle, in den Daten keine Verzögerung.", tn_bad="Störung gemeldet — siehe Liste.",
  gm="Google Maps mit Verkehrslage ↗", gm_note="Öffnet Google Maps mit der Verkehrsebene. Unsere Daten gelten nur für Autobahnen.", fly="Elbtunnel zeigen",
  l_jam="Stau", l_clo="Sperrung", l_wrk="Baustelle", legend="Auf der Karte: rot — Stau, orange — Sperrung, grau — Baustelle.", list_h="Gerade auf der Straße", none="Keine Staus.",
  dir="Richtung", delay="Verzögerung", since="seit",
  agents="Für Agenten", agents_t="Dasselbe liefert die API: GET /api/v1/roads (Filter ?road=A7), MCP-Werkzeug get_roads. Kostenlos, ohne Schlüssel. Kein Navi und keine Route: Meldungen der Autobahn GmbH, unverändert.",
  src="Daten:", fetched="Daten von", map_c="Karte © OpenStreetMap"),
 "en": dict(path="/en/tools/roads", pre="/en", file="en/tools/roads.html", lang="en", loc="en-GB",
  title="A7 and Elbe Tunnel jams right now · Hamburg motorway map · Orb Studio",
  desc="Live map of jams, closures and roadworks on the motorways around Hamburg: A1, A7, A23, A24, A25, A26, A39. Elbe Tunnel on its own line. Autobahn GmbH open data, every 10 minutes.",
  eyebrow="Orb Studio · on the road · Hamburg", h1="Jams: Hamburg, A7 and the Elbe Tunnel",
  lead="Jams, closures and roadworks on the motorways around Hamburg from the official Autobahn GmbH open data. Refreshed every 10 minutes. City streets (for example the Köhlbrand Bridge) are not included.",
  loading="Loading traffic…", err="The source did not answer just now. Try again in a minute.",
  jams="jams", closures="closures", maxd="max delay", mn="min", works="roadworks",
  tn="Elbe Tunnel", tn_free="No messages — Autobahn GmbH shows traffic flowing without disruption.", tn_works="Roadworks, no delay in the data.", tn_bad="Disruption reported — see the list.",
  gm="Google Maps with traffic ↗", gm_note="Opens Google Maps with the traffic layer. Our data covers motorways only.", fly="Show the Elbe Tunnel",
  l_jam="jam", l_clo="closure", l_wrk="roadworks", legend="On the map: red — jam, orange — closure, grey — roadworks.", list_h="On the road now", none="No jams.",
  dir="direction", delay="delay", since="since",
  agents="For agents", agents_t="The API gives the same: GET /api/v1/roads (filter ?road=A7), MCP tool get_roads. Free, no key. Not a navigator or a route: Autobahn GmbH messages as they are.",
  src="Data:", fetched="Data from", map_c="Map © OpenStreetMap"),
}
CSS = """<style>
.fx{--cy:#00f0ff;--mg:#ff2bd6;--gr:#39ff88;--am:#ffb84d;--rd:#ff3b5c;font-family:ui-monospace,'JetBrains Mono',monospace}
.fx h1{font-family:'Chakra Petch',system-ui,sans-serif;font-size:clamp(22px,5vw,32px);letter-spacing:.06em;color:var(--am);text-shadow:0 0 14px rgba(255,184,77,.5);margin:4px 0}
.fx .lead{color:#9aa6d0;max-width:70ch}
.fx-st{min-height:1.4em;color:var(--am);font-size:12.5px}
.fx-stat{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}
.fx-stat div{background:#0b0e1c;border:1px solid #1b2145;padding:10px;text-align:center}
.fx-stat small{display:block;color:#6f78a8;font-size:10px;letter-spacing:.1em;text-transform:uppercase}
.fx-stat strong{font:700 clamp(17px,4.5vw,24px) 'Chakra Petch',system-ui,sans-serif;color:var(--gr);text-shadow:0 0 10px rgba(57,255,136,.45)}
.fx-stat strong.w{color:var(--am);text-shadow:0 0 10px rgba(255,184,77,.45)}
.fx-tn{margin:10px 0;border:1px solid rgba(255,184,77,.5);background:rgba(255,184,77,.06);padding:10px 12px;font-size:13px}
.fx-tn b{font-family:'Chakra Petch',system-ui,sans-serif;color:var(--am);letter-spacing:.06em}
#map{height:min(62vh,440px);border:1px solid #1b2145;margin:10px 0 6px;background:#0b0e1c}
.leaflet-tile-pane{filter:invert(1) hue-rotate(180deg) brightness(.92) contrast(.88) saturate(.7)}
.leaflet-container{font-family:inherit}.leaflet-popup-content{font-size:12.5px;color:#111}
.fx-btns{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}
.fx-btns a,.fx-btns button{font:700 12.5px 'Chakra Petch',system-ui,sans-serif;letter-spacing:.06em;text-decoration:none;cursor:pointer;color:#05060d;background:var(--am);border:0;padding:10px 14px}
.fx-btns button{background:#0b0e1c;color:var(--am);border:1px solid rgba(255,184,77,.6)}
.fx-leg{font-size:11px;color:#8a92b8;margin:4px 0}
.fx-card{background:#0b0e1c;border:1px solid #1b2145;border-left:3px solid var(--am);padding:9px 12px;margin:7px 0;font-size:13px}
.fx-card.j{border-left-color:var(--rd)}.fx-card.c{border-left-color:#ff8a3d}.fx-card i{font-style:normal;color:#6f78a8}
.fx-card em{font-style:normal;color:var(--am);float:right}
.fx-pass{margin-top:18px;border:1px solid #1b2145;padding:12px}
.fx-pass h2{font:700 13px 'Chakra Petch',system-ui,sans-serif;color:var(--cy);letter-spacing:.1em;margin:0 0 8px}
.fx-rules{font-size:11.5px;color:#8a92b8;margin:10px 0 0}
.fx-foot{margin-top:16px;font-size:11.5px;color:#8a92b8;display:flex;flex-wrap:wrap;gap:10px 16px}
.fx h2.lh{font:700 13px 'Chakra Petch',system-ui,sans-serif;letter-spacing:.1em;color:#fff;margin:18px 0 4px}
</style>"""

def build(code):
    t = T[code]
    base = open(os.path.join(ROOT, *(([] if code == "ru" else [code]) + ["tools", "baird.html"])), encoding="utf-8").read()
    nav_css = re.search(r"<!--orb-nav-css-->.*?<!--/orb-nav-css-->", base, re.S).group(0)
    nav = re.search(r"<!--orb-nav-->.*?<!--/orb-nav-->", base, re.S).group(0).replace("/tools/baird", "/tools/roads")
    root = "https://orbstudio.org"
    E = lambda x: html.escape(x, quote=True)
    ld = json.dumps({"@context": "https://schema.org", "@type": "WebPage", "name": t["title"], "url": root + t["path"], "inLanguage": t["lang"], "description": t["desc"]}, ensure_ascii=False)
    js_t = json.dumps({k: t[k] for k in ("loading", "err", "mn", "tn_free", "tn_works", "tn_bad", "l_jam", "l_clo", "l_wrk", "none", "dir", "delay", "since", "fetched", "loc", "map_c")}, ensure_ascii=False)
    return f"""<!doctype html>
<html lang="{t['lang']}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{E(t['title'])}</title>
<meta name="description" content="{E(t['desc'])}">
<link rel="canonical" href="{root}{t['path']}">
<link rel="alternate" hreflang="ru" href="{root}/tools/roads">
<link rel="alternate" hreflang="de" href="{root}/de/tools/roads">
<link rel="alternate" hreflang="en" href="{root}/en/tools/roads">
<link rel="alternate" hreflang="x-default" href="{root}/en/tools/roads">
<meta property="og:url" content="{root}{t['path']}">
<meta property="og:site_name" content="Orb Studio">
<meta property="og:title" content="{E(t['title'])}">
<meta property="og:description" content="{E(t['desc'])}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>:root{{--bg:#05060d;--fg:#cfd6ff;color-scheme:dark}}
*{{box-sizing:border-box}}body{{background:radial-gradient(1000px 500px at 85% -10%,rgba(150,80,30,.22),transparent),radial-gradient(800px 400px at -10% 5%,rgba(0,240,255,.06),transparent),var(--bg);color:var(--fg);font-family:system-ui,sans-serif;margin:0;line-height:1.5}}
.wrap{{max-width:860px;margin:0 auto;padding:14px max(16px,env(safe-area-inset-left,0px)) 40px}}.eyebrow{{font-family:ui-monospace,monospace;font-size:11px;letter-spacing:.16em;color:#6f78a8;text-transform:uppercase}}</style>
<link rel="stylesheet" href="/vendor/leaflet/leaflet.css">
{CSS}
{nav_css}
<script type="application/ld+json">{ld}</script>
<link rel="stylesheet" href="/partners.css">
<script src="/partners.js" defer></script>
</head>
<body>{nav}
<main class="wrap fx">
<header><div class="eyebrow">{E(t['eyebrow'])}</div><h1>{E(t['h1'])}</h1><p class="lead">{E(t['lead'])}</p></header>
<div class="fx-st" id="st" role="status">{E(t['loading'])}</div>
<div class="fx-stat"><div><small>{E(t['jams'])}</small><strong id="sj">–</strong></div><div><small>{E(t['closures'])}</small><strong id="sc">–</strong></div><div><small>{E(t['maxd'])}</small><strong id="sd">–</strong></div></div>
<div class="fx-tn"><b>{E(t['tn'])}</b> · <span id="tn">–</span></div>
<div id="map" role="region" aria-label="{E(t['h1'])}"></div>
<p class="fx-leg">{E(t['legend'])} {E(t['map_c'])}.</p>
<div class="fx-btns"><a href="{GM}" target="_blank" rel="noopener">{E(t['gm'])}</a><button type="button" id="fly">{E(t['fly'])}</button></div>
<p class="fx-rules">{E(t['gm_note'])}</p>
<h2 class="lh">{E(t['list_h'])}</h2>
<div id="list"></div>
<section class="fx-pass"><h2>{E(t['agents'])}</h2><p class="fx-rules" style="margin:0">{E(t['agents_t'])}</p></section>
<div class="orb-partners" data-from="roads"><p class="pstrip"><a href="/go/kraken?from=roads" target="_blank" rel="sponsored noopener">Kraken ↗</a> <a href="/go/starlink?from=roads" target="_blank" rel="sponsored noopener">Starlink ↗</a> <a href="/go/klarna?from=roads" target="_blank" rel="sponsored noopener">Klarna ↗</a></p></div>
<div class="fx-foot"><span>{E(t['src'])} <a href="https://verkehr.autobahn.de" target="_blank" rel="noopener">Autobahn GmbH</a> · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> · <span id="when"></span></span></div>
</main>
<script src="/vendor/leaflet/leaflet.js"></script>
<script>(function(){{
var T={js_t},EL=[53.5455,9.9],map=null;
function $(i){{return document.getElementById(i)}}
function el(tag,cls,txt){{var n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n}}
if(window.L){{map=L.map('map',{{scrollWheelZoom:false}}).setView([53.5511,9.9937],10);
  L.tileLayer('https://tile.openstreetmap.org/{{z}}/{{x}}/{{y}}.png',{{maxZoom:17,attribution:T.map_c}}).addTo(map);
  L.circleMarker(EL,{{radius:9,color:'#ffb84d',weight:2,fill:false}}).addTo(map).bindTooltip('{E(t['tn'])}')}}
$('fly').addEventListener('click',function(){{if(map)map.setView(EL,14)}});
var pts=[EL];function dot(x,color,r,txt){{if(!map||x.lat==null||x.lon==null)return;if(r>=7)pts.push([x.lat,x.lon]);var m=L.circleMarker([x.lat,x.lon],{{radius:r,color:color,fillColor:color,fillOpacity:.75,weight:1}}).addTo(map);m.bindPopup(txt)}}
function line(x,kind,cls){{var c=el('div','fx-card '+cls);kind=kind.charAt(0).toUpperCase()+kind.slice(1);c.appendChild(document.createTextNode(kind+' · '+(x.title||x.road||'')));if(x.delay_min>0)c.appendChild(el('em',null,T.delay+' '+x.delay_min+' '+T.mn));
  var sub=[];if(x.direction)sub.push(T.dir+': '+x.direction);if(x.since){{try{{sub.push(T.since+' '+new Date(x.since).toLocaleString(T.loc,{{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}}))}}catch(e){{}}}}
  if(sub.length){{c.appendChild(document.createElement('br'));c.appendChild(el('i',null,sub.join(' · ')))}}return c}}
fetch('/api/v1/roads',{{headers:{{accept:'application/json'}}}}).then(function(r){{return r.json()}}).then(function(d){{
  if(!d||!d.summary||!Array.isArray(d.jams)){{$('st').textContent=T.err;return}}
  $('st').textContent='';var s=d.summary;
  $('sj').textContent=String(s.jams);$('sc').textContent=String(s.closures);$('sd').textContent=s.max_delay_min>0?s.max_delay_min+' '+T.mn:'0';
  if(s.jams>0)$('sj').className='w';
  var el_=s.elbtunnel||[],hit=el_.some(function(x){{return x.blocked||x.kind==='jam'||x.kind==='closure'||x.delay_min>0}});
  $('tn').textContent=hit?T.tn_bad:el_.length?T.tn_works:T.tn_free;
  (d.roadworks||[]).forEach(function(x){{dot(x,'#8a92b8',4,x.title||x.road)}});
  (d.closures||[]).forEach(function(x){{dot(x,'#ff8a3d',7,x.title||x.road)}});
  (d.jams||[]).forEach(function(x){{dot(x,'#ff3b5c',9,(x.title||x.road)+(x.delay_min>0?' · '+x.delay_min+' '+T.mn:''))}});
  if(map&&pts.length>1)map.fitBounds(pts,{{padding:[30,30],maxZoom:11}});
  var list=$('list');list.textContent='';
  el_.forEach(function(x){{list.appendChild(line(x,'{E(t['tn'])}','e'))}});
  (d.jams||[]).forEach(function(x){{list.appendChild(line(x,T.l_jam,'j'))}});
  (d.closures||[]).forEach(function(x){{list.appendChild(line(x,T.l_clo,'c'))}});
  if(!list.childNodes.length)list.appendChild(el('div','fx-card',T.none));
  try{{$('when').textContent=T.fetched+' '+new Date(d.updated).toLocaleTimeString(T.loc,{{hour:'2-digit',minute:'2-digit'}})}}catch(e){{}}
}}).catch(function(){{$('st').textContent=T.err}});
try{{var first=!sessionStorage.getItem('orbCounted_roads');if(first){{sessionStorage.setItem('orbCounted_roads','1');fetch('/api/v1/hit',{{method:'POST',headers:{{'content-type':'application/json'}},body:JSON.stringify({{page:'roads',lang:'{t['lang']}',auto:!!navigator.webdriver}})}})}}}}catch(e){{}}
}})();</script>
<script src="/backnav.js" defer></script>
</body>
</html>
"""

for code in T:
    p = os.path.join(ROOT, *T[code]["file"].split("/"))
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w", encoding="utf-8").write(build(code))
    print("wrote", p)

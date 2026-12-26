#!/usr/bin/env python3
"""Страница «Сканер слепых зон» (/tools/flow) на трёх языках. Навигация берётся из страницы топлива того же языка.
Запуск: python3 tools/flow_page.py"""
import re, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
PUB = ROOT / "public"

META = {
 "ru": dict(title="Что ищут ИИ-агенты прямо сейчас? · Сканер слепых зон · Orb Studio",
            desc="Живая схема эстафеты ИИ-агентов в n8n: Gemini или Grok пишет запросы, Exa ищет, DeepSeek фильтрует, сайт проверяет ссылки, Claude выносит вердикт. Видно каждый запуск, его итоги и самодиагностику.",
            eyebrow="Orb Studio · инструменты · сканер", h1="Сканер слепых зон",
            lead="Команда ИИ-агентов ищет, чего не видят наши радары. Схема ниже живая: когда эстафета идёт, этапы загораются по очереди, а по стрелкам бегут данные."),
 "de": dict(title="Was suchen die KI-Agenten gerade? · Scanner für blinde Flecken · Orb Studio",
            desc="Live-Schema der KI-Agenten-Staffel in n8n: Gemini oder Grok schreibt Suchanfragen, Exa sucht, DeepSeek filtert, die Seite prüft Links, Claude entscheidet. Jeder Lauf mit Ergebnis und Selbstdiagnose.",
            eyebrow="Orb Studio · Werkzeuge · Scanner", h1="Scanner für blinde Flecken",
            lead="Ein Team von KI-Agenten sucht, was unsere Radare nicht sehen. Das Schema ist live: Läuft die Staffel, leuchten die Etappen nacheinander auf und Daten fließen über die Pfeile."),
 "en": dict(title="What are the AI agents searching for right now? · Blind-spot scanner · Orb Studio",
            desc="Live diagram of the AI-agent relay in n8n: Gemini or Grok writes search queries, Exa searches, DeepSeek filters, the site checks links, Claude gives the verdict. Every run with its results and self-diagnosis.",
            eyebrow="Orb Studio · tools · scanner", h1="Blind-spot scanner",
            lead="A team of AI agents looks for what our radars cannot see. The diagram is live: while the relay runs, stages light up one by one and data flows along the arrows."),
}

TPL = r'''<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="https://orbstudio.org{pfx}/tools/flow">
<link rel="alternate" hreflang="ru" href="https://orbstudio.org/tools/flow">
<link rel="alternate" hreflang="de" href="https://orbstudio.org/de/tools/flow">
<link rel="alternate" hreflang="en" href="https://orbstudio.org/en/tools/flow">
<link rel="alternate" hreflang="x-default" href="https://orbstudio.org/en/tools/flow">
<meta property="og:url" content="https://orbstudio.org{pfx}/tools/flow">
<meta property="og:site_name" content="Orb Studio">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>:root{{--bg:#050a1a;--ink:#e8f0ff;--dim:#8ea2c6;--c:#29e0ff;--ok:#3ddc84;--bad:#ff4d6d;--line:#1c2b52;--panel:#0b1430;color-scheme:dark}}
*{{box-sizing:border-box;min-width:0}}body{{margin:0;background:radial-gradient(1100px 600px at 50% -10%,#0f2257 0,var(--bg) 62%) fixed,var(--bg);color:var(--ink);font:16px/1.55 system-ui,sans-serif;overflow-x:clip}}a{{color:var(--c)}}
.wrap{{max-width:1320px;margin:0 auto;padding:14px max(16px,env(safe-area-inset-left,0px)) 40px}}
.eyebrow{{font-family:ui-monospace,monospace;font-size:11px;letter-spacing:.16em;color:#6f78a8;text-transform:uppercase}}
h1{{font:700 clamp(26px,5.5vw,40px)/1.1 'Chakra Petch',system-ui,sans-serif;margin:6px 0;color:#fff;text-shadow:0 0 18px rgba(41,224,255,.45)}}
.lead{{color:var(--dim);max-width:70ch;margin:0 0 12px}}
@media (prefers-reduced-motion:reduce){{*,*::before,*::after{{animation:none!important;transition:none!important}}}}
.hud{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:12px 0}}
.hud div{{background:rgba(4,10,28,.6);border:1px solid var(--line);border-radius:12px;padding:10px 12px}}
.hud span{{font:600 11px ui-monospace,monospace;letter-spacing:.08em;color:var(--c);text-transform:uppercase}}
.hud b{{display:block;font:800 clamp(24px,6vw,32px) 'Chakra Petch',system-ui,sans-serif;color:#fff;margin-top:2px}}
.bar{{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;font-size:14px;color:var(--dim);margin-bottom:12px}}
.bar b{{color:var(--ink)}}
.live{{display:inline-flex;gap:7px;align-items:center}}.live i{{width:10px;height:10px;border-radius:50%;background:#5a6684}}
.live.on i{{background:var(--ok);box-shadow:0 0 10px var(--ok);animation:pl 1s infinite}}.live.act i{{background:var(--c)}}
@keyframes pl{{50%{{opacity:.3}}}}
button.rp{{font:600 15px system-ui,sans-serif;min-height:44px;padding:0 18px;border-radius:999px;border:1px solid var(--c);background:rgba(41,224,255,.12);color:#fff;cursor:pointer}}
button.rp:disabled{{opacity:.5;cursor:default}}button.rp:focus-visible{{outline:3px solid #ff3d9a;outline-offset:2px}}
.grid{{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:16px}}
@media(max-width:980px){{.grid{{grid-template-columns:minmax(0,1fr)}}}}
.stage{{background:rgba(6,12,32,.75);border:1px solid var(--line);border-radius:18px;padding:8px;background-image:radial-gradient(#15244d 1px,transparent 1px);background-size:24px 24px}}
.stage svg{{display:block;width:100%;height:auto}}svg text{{font-family:system-ui,sans-serif}}
.cd rect.bx{{stroke-width:2;transition:.3s}}.cd .tt{{fill:#fff;font-weight:700;font-size:15px}}.cd .sb{{fill:#9fb0d2;font-size:12px}}
.cd .nn{{fill:#5f7199;font-size:11px;text-anchor:end}}.cd .pl{{font-size:11px;font-weight:600}}
.cd .ou{{fill:var(--ok);font-size:12px;font-weight:700;opacity:0;transition:.4s}}.cd .ic{{fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}}
.cd.run rect.bx{{stroke-width:3}}.cd.run .ou{{opacity:1;fill:var(--c)}}.cd.ok .ou{{opacity:1}}.cd.err rect.bx{{stroke:var(--bad)}}.cd.err .ou{{fill:var(--bad);opacity:1}}
.cd.off{{opacity:.42}}.cd.off .ou{{fill:var(--bad);opacity:1}}.wn{{animation:pl 1.2s infinite}}
.ed{{fill:none;stroke-width:2;stroke-dasharray:6 6;opacity:.55}}.ed.act{{opacity:1;animation:fl .5s linear infinite}}.ed.dn{{opacity:.9}}.ed.dim{{opacity:.2}}
@keyframes fl{{to{{stroke-dashoffset:-12}}}}
.side{{display:grid;gap:16px;align-content:start}}
.pn{{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:14px}}
.pn h2{{font:700 15px 'Chakra Petch',system-ui,sans-serif;margin:0 0 8px;color:#fff}}
#radar{{display:block;width:100%;max-width:260px;aspect-ratio:1;margin:0 auto}}
.lg{{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:13px;color:var(--dim);justify-content:center;margin-top:6px}}
.lg i{{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px}}
#log{{font:13px/1.5 ui-monospace,Menlo,monospace;color:#9fe8ff;height:190px;overflow-y:auto;background:#040917;border-radius:10px;padding:8px 10px;margin:0;list-style:none}}
#log li{{opacity:0;animation:li .4s forwards}}#log time{{color:#5f7199;margin-right:6px}}@keyframes li{{to{{opacity:1}}}}
.dx{{display:grid;gap:8px}}.dx div{{border-left:3px solid var(--bad);padding:4px 0 4px 10px;font-size:14px}}
.dx div.warn{{border-color:#ffb547}}.dx div.ok{{border-color:var(--ok)}}.dx b{{display:block}}.dx span{{color:var(--dim)}}
.ag{{margin-top:16px;font-size:13px;color:var(--dim)}}.ag code{{color:var(--ink)}}
.foot{{margin-top:16px;font-size:12px;color:#8a92b8;display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:space-between}}
.share{{border:1px solid var(--c);color:var(--c);padding:8px 14px;text-decoration:none;font-size:13px;border-radius:999px}}
</style>
{navcss}
<link rel="stylesheet" href="/partners.css">
<script src="/partners.js" defer></script>
</head>
<body>{nav}
<main class="wrap">
<header><div class="eyebrow">{eyebrow}</div><h1>{h1}</h1><p class="lead">{lead}</p></header>
<div class="hud"><div><span id="l1"></span><b id="s1">–</b></div><div><span id="l2"></span><b id="s2">–</b></div><div><span id="l3"></span><b id="s3">–</b></div></div>
<div class="bar"><span class="live" id="live"><i></i><span id="liveT">…</span></span><span id="wf"></span><span id="dur"></span><button class="rp" id="play" type="button"></button></div>
<div class="grid">
<div class="stage"><svg id="g" role="img"></svg></div>
<div class="side">
<div class="pn"><h2 id="hR"></h2><canvas id="radar" width="260" height="260"></canvas><div class="lg" id="lg"></div></div>
<div class="pn"><h2 id="hL"></h2><ul id="log"></ul></div>
<div class="pn"><h2 id="hD"></h2><div class="dx" id="dx"></div></div>
</div>
</div>
<p class="ag" id="ag"></p>
<div class="orb-partners" data-from="flow"><p class="pstrip"><a href="/go/kraken?from=flow" target="_blank" rel="sponsored noopener">Kraken ↗</a> <a href="/go/starlink?from=flow" target="_blank" rel="sponsored noopener">Starlink ↗</a></p></div>
<div class="foot"><span id="src"></span><span id="vcl"><b id="vc">—</b></span><a class="share" href="https://x.com/intent/post?text=Orb%20Studio%27s%20AI%20agents%20relay%2C%20live%3A%20Gemini%20or%20Grok%20writes%20queries%2C%20Exa%20searches%2C%20DeepSeek%20filters%2C%20Claude%20decides%20-%20Blind-spot%20scanner&url=https://orbstudio.org/en/tools/flow" target="_blank" rel="noopener" id="shareX">X</a></div>
</main>
<script src="/flow.js" defer></script>
<script src="/backnav.js" defer></script>
</body>
</html>
'''

def chunk(html, a, b):
    m = re.search(re.escape(a) + r".*?" + re.escape(b), html, re.S)
    return m.group(0) if m else ""

for lang, m in META.items():
    pfx = "" if lang == "ru" else "/" + lang
    fuel = (PUB / (pfx.lstrip("/")) / "tools" / "fuel.html").read_text(encoding="utf-8")
    navcss = chunk(fuel, "<!--orb-nav-css-->", "<!--/orb-nav-css-->")
    nav = chunk(fuel, "<!--orb-nav-->", "<!--/orb-nav-->").replace("/tools/fuel", "/tools/flow")
    assert navcss and nav, lang
    out = TPL.format(lang=lang, pfx=pfx, navcss=navcss, nav=nav, **m)
    dst = PUB / (pfx.lstrip("/")) / "tools" / "flow.html"
    dst.write_text(out, encoding="utf-8")
    print("wrote", dst.relative_to(ROOT))

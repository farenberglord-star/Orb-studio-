#!/usr/bin/env python3
"""Страница «Танец паспорта» (робот-танцор по паспорту новости): public/tools/dance.html, public/de/tools/dance.html, public/en/tools/dance.html.
Тексты интерфейса лежат в public/dance/app.js (три языка), здесь только каркас страницы, заголовки для поиска и меню.
Меню берём у страниц Бэрд (тот же каркас), поэтому после правок меню:
  python3 tools/nav.py && python3 tools/i18n_pages.py && python3 tools/dance_pages.py
Запуск: python3 tools/dance_pages.py"""
import os, re, json, html
ROOT = os.path.join(os.path.dirname(__file__), "..", "public")
ROOT_URL = "https://orbstudio.org"

APP = open(os.path.join(ROOT, "dance", "app.js"), encoding="utf-8").read()
def app_strings(key):
    v = re.findall(r"\b" + key + r': "([^"]*)"', APP)
    assert len(v) == 3, key
    return dict(zip(("ru", "de", "en"), v))
CRUMB, TITLE, LEAD = app_strings("crumb"), app_strings("title"), app_strings("lead")

T = {
 "ru": dict(path="/tools/dance", pre="", file="tools/dance.html", lang="ru",
  title="Выдержала ли новость проверку? Ответ — танцем робота · Танец паспорта · Orb Studio",
  desc="Робот-танцор показывает, как новость выдержала паспорт Orb Studio: подтверждена, преувеличена, данных нет, первоисточник найден, старое под видом нового. Вставьте ссылку на статью, получите настоящий паспорт и партитуру в JSON для ИИ-агентов. Бесплатно, код открыт.",
  nojs="Для танца нужен JavaScript. Партитуры всех пяти состояний открыты: /api/v1/dance/score?state=confirmed|exaggerated|no_data|source_found|old_as_new.",
  alltools="Все инструменты"),
 "de": dict(path="/de/tools/dance", pre="/de", file="de/tools/dance.html", lang="de",
  title="Hat die Nachricht die Prüfung bestanden? Die Antwort tanzt ein Roboter · Tanz des Nachrichtenpasses · Orb Studio",
  desc="Ein Roboter-Tänzer zeigt, wie eine Nachricht den Orb-Studio-Pass bestanden hat: bestätigt, übertrieben, keine Daten, Ursprungsquelle gefunden, Altes als neu. Link einfügen, echten Pass und Partitur als JSON für KI-Agenten erhalten. Kostenlos, offener Code.",
  nojs="Für den Tanz wird JavaScript benötigt. Die Partituren aller fünf Zustände sind offen: /api/v1/dance/score?state=confirmed|exaggerated|no_data|source_found|old_as_new.",
  alltools="Alle Werkzeuge"),
 "en": dict(path="/en/tools/dance", pre="/en", file="en/tools/dance.html", lang="en",
  title="Did the news hold up? A robot dancer shows the answer · Passport dance · Orb Studio",
  desc="A robot dancer shows how a news story held up in the Orb Studio news passport: confirmed, exaggerated, no data, original source found, old news presented as new. Paste a link to get a real passport and a JSON score for AI agents. Free, open code.",
  nojs="The dance needs JavaScript. The scores of all five states are open: /api/v1/dance/score?state=confirmed|exaggerated|no_data|source_found|old_as_new.",
  alltools="All tools"),
}

def build(code):
    t = T[code]
    E = lambda x: html.escape(x, quote=True)
    base = open(os.path.join(ROOT, *(([] if code == "ru" else [code]) + ["tools", "baird.html"])), encoding="utf-8").read()
    nav_css = re.search(r"<!--orb-nav-css-->.*?<!--/orb-nav-css-->", base, re.S).group(0)
    nav = re.search(r"<!--orb-nav-->.*?<!--/orb-nav-->", base, re.S).group(0).replace("/tools/baird", "/tools/dance")
    ld = json.dumps({"@context": "https://schema.org", "@type": "WebPage", "name": t["title"], "url": ROOT_URL + t["path"], "inLanguage": t["lang"], "description": t["desc"]}, ensure_ascii=False)
    out = f"""<!doctype html>
<html lang="{t['lang']}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{E(t['title'])}</title>
<meta name="description" content="{E(t['desc'])}">
<link rel="canonical" href="{ROOT_URL}{t['path']}">
<link rel="alternate" hreflang="ru" href="{ROOT_URL}/tools/dance">
<link rel="alternate" hreflang="de" href="{ROOT_URL}/de/tools/dance">
<link rel="alternate" hreflang="en" href="{ROOT_URL}/en/tools/dance">
<link rel="alternate" hreflang="x-default" href="{ROOT_URL}/en/tools/dance">
<meta property="og:url" content="{ROOT_URL}{t['path']}">
<meta property="og:site_name" content="Orb Studio">
<meta property="og:title" content="{E(t['title'])}">
<meta property="og:description" content="{E(t['desc'])}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/dance/style.css">
{nav_css}
<script type="importmap">{{"imports":{{"three":"/dance/vendor/three/three.module.min.js","three/addons/":"/dance/vendor/three/addons/"}}}}</script>
<link rel="modulepreload" href="/dance/vendor/three/three.module.min.js">
<script type="application/ld+json">{ld}</script>
<link rel="stylesheet" href="/partners.css">
<script src="/partners.js" defer></script>
</head>
<body>{nav}
<div class="dnc">
<div class="dhead"><a class="crumb" href="{t['pre']}/tools">Orb Studio</a> · <span data-i="crumb">{E(CRUMB[code])}</span><h1 data-i="title">{E(TITLE[code])}</h1><p class="lead" data-i="lead">{E(LEAD[code])}</p><noscript><p class="muted">{E(t['nojs'])}</p></noscript></div>
<div class="dmain">
<section class="check" id="check"><h2 data-i="chH"></h2><p data-i="chP"></p><div class="chrow"><input id="chUrl" type="url" inputmode="url" autocomplete="off" placeholder="https://…" aria-label="URL"><button id="chGo" class="btn" type="button" data-i="chGo"></button></div><p id="chMsg" class="muted" role="status" aria-live="polite"></p></section>
<section class="stage">
  <div class="stagebox">
    <canvas id="c" aria-label="robot dancer"></canvas>
    <div class="ctl"><button id="replay" type="button">↺</button><button id="pause" type="button"></button></div>
  </div>
  <div class="sound"><button id="music" type="button" class="btn"></button><button id="mute" type="button" class="btn" hidden></button><span id="musicNote" class="muted"></span></div>
  <div class="status" id="status" role="status" aria-live="polite"><span class="dot"></span><b id="stLabel"></b><a id="stSrc" target="_blank" rel="noopener nofollow"></a></div>
  <div class="states" id="states" role="tablist"></div>
</section>
<section class="passport" id="pp" aria-labelledby="ppH"><h2 id="ppH" data-i="ppH"></h2><div class="ex" data-i="exNote"></div><div id="ppBody"></div></section>
<section class="score"><h2 data-i="scoreH"></h2><p data-i="scoreP"></p><p class="api">GET <a id="apiLink" target="_blank" rel="noopener"></a> · <a href="/api/v1/dance/score/index.json" target="_blank" rel="noopener" data-i="allScores"></a></p><pre id="scoreJson" tabindex="0"></pre>
  <details><summary data-i="pasteH"></summary><p data-i="pasteP"></p><textarea id="paste" rows="6" spellcheck="false" placeholder='{{"status":"ok","final":{{...}}}}'></textarea><button id="pasteGo" class="btn" type="button" data-i="pasteGo"></button><p id="pasteMsg" class="muted"></p></details>
</section>
<section class="how"><h2 data-i="howH"></h2><div id="howBody"></div><table class="map"><thead><tr><th data-i="thField"></th><th data-i="thParam"></th><th data-i="thRule"></th></tr></thead><tbody id="mapBody"></tbody></table></section>
<section class="related"><h2 data-i="relH"></h2><ul id="relBody"></ul></section>
<div class="orb-partners" data-from="dance"><p class="pstrip"><a href="/go/kraken?from=dance" target="_blank" rel="sponsored noopener">Kraken ↗</a> <a href="/go/starlink?from=dance" target="_blank" rel="sponsored noopener">Starlink ↗</a></p></div>
</div>
<div class="dfoot"><a id="xshare" class="btn" target="_blank" rel="noopener">Share on X ↗</a><a class="btn" href="{t['pre']}/tools">{E(t['alltools'])}</a><span class="visits"><span data-i="visits"></span> <b id="visits">…</b></span><p class="muted" data-i="foot"></p></div>
</div>
<script type="module" src="/dance/app.js"></script>
</body>
</html>
"""
    p = os.path.join(ROOT, *t["file"].split("/"))
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w", encoding="utf-8").write(out)
    print("wrote", t["file"], len(out))

if __name__ == "__main__":
    for c in ("ru", "de", "en"): build(c)

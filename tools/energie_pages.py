#!/usr/bin/env python3
"""Раздел «Экология и энергия» (задание владельца 01.01.2027): public/energie.html, public/de/energie.html, public/en/energie.html.
Живые данные — public/energie.js. Кнопки CHECK24 — только через /go/check24 (src/check24.js). Меню берём у страницы ground.
Запуск: python3 tools/energie_pages.py. Ссылка Ökostrom: вписать в src/check24.js (oeko) и поставить OEKO = True."""
import os, re, json, html
ROOT = os.path.join(os.path.dirname(__file__), "..", "public")
OEKO = False
T = {
 "de": dict(path="/de/energie", title="Strom, Gas und Ökostrom: aktuelle Daten und Tarifvergleich · Orb Studio",
  desc="Börsenstrompreis, Anteil erneuerbarer Energien und Füllstand der deutschen Gasspeicher mit Quelle und Uhrzeit. Dazu kurz erklärt: Strom, Gas, Ökostrom und wann sich ein Tarifvergleich lohnt.",
  eye="Orb Studio · Umwelt und Energie", h1="Umwelt und Energie", lead="Was Strom gerade an der Börse kostet, wie viel davon aus Wind und Sonne kommt und wie voll die Gasspeicher sind.",
  live="Jetzt in Deutschland", k=["Strom an der Börse", "Günstigste 3 Stunden", "Erneuerbare", "Gasspeicher"], load="wird geladen …", nojs="Die Zahlen brauchen JavaScript. Rohdaten:",
  ex="Das Wichtigste zu Ihrem Tarif", ad="Anzeige · Partnerlink", soon="Vergleich folgt", all="Alle Stunden ansehen",
  cards=[("strom","Strom","Der Börsenpreis ist nur ein Teil Ihrer Rechnung. Dazu kommen Netzentgelte, Steuern, Umlagen und die Marge des Anbieters. Wer noch nie gewechselt hat, ist meist in der Grundversorgung. Ein Vergleich zeigt, ob es an Ihrer Adresse etwas Günstigeres gibt.","Strompreise vergleichen"),
         ("gas","Gas","Gas wird vor allem zum Heizen und für warmes Wasser gebraucht. Entscheidend ist der Preis pro Kilowattstunde und Ihr Jahresverbrauch. Den finden Sie auf der letzten Abrechnung.","Gaspreise vergleichen"),
         ("oeko","Ökostrom","Aus der Steckdose kommt überall derselbe Strommix. Mit einem Ökostromtarif weist der Anbieter nach, dass Ihre Menge aus erneuerbaren Quellen stammt. Gütesiegel wie „Grüner Strom“ oder „ok-power“ verlangen zusätzlich, dass der Ausbau gefördert wird.","Ökostrom-Tarife vergleichen")],
  tips_h="Vor dem Wechsel prüfen", tips=["Jahresverbrauch in kWh von der letzten Abrechnung nehmen.","Auf Laufzeit, Kündigungsfrist und Dauer der Preisgarantie achten.","Den Preis im zweiten Jahr ansehen: Ein Bonus gilt oft nur im ersten."],
  disc="Die drei Vergleiche sind Partnerlinks zu CHECK24. Wenn Sie darüber einen Antrag stellen, kann Orb Studio eine Provision erhalten. Den Antrag stellen Sie direkt bei CHECK24, wir erheben dafür keine Daten. Keine Energieberatung.",
  src="Quellen", api="Für Agenten"),
 "ru": dict(path="/energie", title="Электричество, газ и зелёная энергия: живые данные и сравнение тарифов · Orb Studio",
  desc="Биржевая цена электричества в Германии, доля ветра и солнца, заполненность газовых хранилищ с источником и временем. И простое объяснение: Strom, Gas, Ökostrom и зачем сравнивать тарифы.",
  eye="Orb Studio · Экология и энергия", h1="Экология и энергия", lead="Сколько сейчас стоит электричество на бирже, какая часть идёт от ветра и солнца и насколько полны газовые хранилища.",
  live="Сейчас в Германии", k=["Электричество на бирже", "Самые дешёвые 3 часа", "Возобновляемые", "Газовые хранилища"], load="загружаем…", nojs="Для цифр нужен JavaScript. Сырые данные:",
  ex="Главное о вашем тарифе", ad="Реклама · партнёрская ссылка", soon="Сравнение появится позже", all="Все часы",
  cards=[("strom","Strom — электричество","Биржевая цена — только часть счёта. К ней добавляются сети, налоги, сборы и наценка поставщика. Кто ни разу не менял поставщика, обычно платит по базовому тарифу (Grundversorgung). Сравнение покажет, есть ли по вашему адресу что-то дешевле.","Сравнить цены на электричество"),
         ("gas","Gas — газ","Газ нужен в основном для отопления и горячей воды. Важны цена за киловатт-час и ваш расход за год. Расход написан в последнем годовом счёте.","Сравнить цены на газ"),
         ("oeko","Ökostrom — зелёное электричество","Из розетки у всех идёт одна и та же смесь. В тарифе Ökostrom поставщик подтверждает, что ваш объём получен из возобновляемых источников. Знаки «Grüner Strom» и «ok-power» требуют ещё и поддержки новых станций.","Сравнить тарифы Ökostrom")],
  tips_h="Что проверить перед сменой", tips=["Возьмите расход за год в кВт·ч из последнего счёта.","Посмотрите срок договора, срок отказа и сколько держится гарантия цены.","Проверьте цену второго года: бонус часто действует только в первый."],
  disc="Три сравнения — партнёрские ссылки на CHECK24 (сайт на немецком). Если вы подадите там заявку, Orb Studio может получить вознаграждение. Заявку вы оформляете прямо на CHECK24, мы для этого данных не собираем. Это не консультация по энергии.",
  src="Источники", api="Для агентов"),
 "en": dict(path="/en/energie", title="Electricity, gas and green power in Germany: live data and tariff comparison · Orb Studio",
  desc="German exchange electricity price, share of renewables and gas storage level with source and time. Plus a short guide to electricity, gas and green tariffs in Germany.",
  eye="Orb Studio · Environment and energy", h1="Environment and energy", lead="What electricity costs on the exchange right now, how much comes from wind and sun, and how full the gas storage is.",
  live="Germany right now", k=["Electricity, exchange", "Cheapest 3 hours", "Renewables", "Gas storage"], load="loading …", nojs="The numbers need JavaScript. Raw data:",
  ex="What matters for your tariff", ad="Ad · partner link", soon="Comparison coming later", all="See all hours",
  cards=[("strom","Electricity (Strom)","The exchange price is only part of your bill. Grid fees, taxes, levies and the supplier's margin come on top. If you have never switched, you are probably on the basic tariff (Grundversorgung). A comparison shows whether your address has something cheaper.","Compare electricity prices"),
         ("gas","Gas","Gas is mostly used for heating and hot water. What counts is the price per kilowatt-hour and your yearly use, which is on your last annual bill.","Compare gas prices"),
         ("oeko","Green electricity (Ökostrom)","Every socket delivers the same mix. With a green tariff the supplier proves that your amount came from renewable sources. Labels such as “Grüner Strom” or “ok-power” also require support for new plants.","Compare green tariffs")],
  tips_h="Check before you switch", tips=["Take your yearly use in kWh from the last bill.","Look at contract length, notice period and how long the price is guaranteed.","Check the second-year price: a bonus often covers only the first year."],
  disc="The three comparisons are partner links to CHECK24 (in German). If you apply there, Orb Studio may receive a commission. You apply directly on CHECK24; we collect no data for it. Not energy advice.",
  src="Sources", api="For agents"),
}
CSS = """<style>
:root{--bg:#05070e;--panel:#0b1222;--line:#1b2944;--fg:#e4ebf8;--dim:#93a2c0;--holo:#6fe6ff;--up:#4fd8a4;--warm:#ffb547;--display:"Chakra Petch",system-ui,sans-serif;--body:"IBM Plex Sans",system-ui,sans-serif;--mono:"JetBrains Mono",ui-monospace,monospace;color-scheme:dark}
*{box-sizing:border-box}body{background:var(--bg);color:var(--fg);font-family:var(--body);margin:0;line-height:1.55}a{color:var(--holo)}
.wrap{max-width:1000px;margin:0 auto;padding:18px max(16px,env(safe-area-inset-left,0px)) 28px}
.eyebrow{font:11px/1.4 var(--mono);letter-spacing:.14em;color:var(--dim);text-transform:uppercase}
h1{font-family:var(--display);font-size:clamp(25px,6vw,36px);letter-spacing:.03em;line-height:1.15;margin:6px 0 6px}.lead{color:var(--dim);margin:0;max-width:62ch}
h2{font-family:var(--display);font-size:19px;letter-spacing:.03em;margin:30px 0 10px;color:var(--holo)}h3{font-size:18px;margin:0 0 6px}
.tiles{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.tile{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:13px;min-width:0}
.tile .k{font-size:13px;color:var(--dim)}.tile .v{font:700 clamp(19px,5.4vw,26px)/1.2 var(--display);margin:4px 0;font-variant-numeric:tabular-nums}.tile .v.no{color:var(--dim);font-size:18px}.tile .s{font-size:12.5px;color:var(--dim);overflow-wrap:anywhere}
.cards{display:grid;gap:12px}.ec{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:16px;display:flex;flex-direction:column}.ec p{margin:0 0 14px;color:#c3cfe6}
.ec .foot{margin-top:auto}.ec .ad{font:600 12px/1.4 var(--mono);color:var(--warm);margin:0 0 7px}
.btn{display:block;text-align:center;padding:12px 14px;border:1px solid var(--holo);border-radius:10px;font-weight:600;text-decoration:none}.btn:hover,.btn:focus-visible{background:rgba(111,230,255,.1)}
.soon{display:block;text-align:center;padding:12px 14px;border:1px dashed #3a4a6b;border-radius:10px;color:var(--dim)}
.tips{margin:0;padding-left:20px;color:#c3cfe6}.tips li{margin:4px 0}.small{font-size:13px;color:var(--dim)}
@media (min-width:760px){.tiles{grid-template-columns:repeat(4,1fr)}.cards{grid-template-columns:repeat(3,1fr)}}
</style>"""
def build(l):
    t = T[l]; E = lambda x: html.escape(x, quote=True); root = "https://orbstudio.org"
    base = open(os.path.join(ROOT, *([] if l == "ru" else [l]), "ground.html"), encoding="utf-8").read()
    ncss = re.search(r"<!--orb-nav-css-->.*?<!--/orb-nav-css-->", base, re.S).group(0)
    nav = re.search(r"<!--orb-nav-->.*?<!--/orb-nav-->", base, re.S).group(0)
    nav = nav.replace('<a href="/ground" class="on" aria-current="page">', '<a href="/ground">').replace('<a href="/energie">', '<a href="/energie" class="on" aria-current="page">')
    for p in ("ru", "de", "en"): nav = nav.replace(f'href="/{p}/ground"', f'href="/{p}/energie"')
    assert 'class="on" aria-current="page"' in nav
    ld = json.dumps({"@context": "https://schema.org", "@type": "WebPage", "name": t["title"], "url": root + t["path"], "inLanguage": l, "description": t["desc"]}, ensure_ascii=False)
    tiles = "".join(f'<div class="tile"><div class="k">{E(k)}</div><div class="v no" id="e{i}">{E(t["load"])}</div><div class="s" id="s{i}"></div></div>' for i, k in enumerate(t["k"]))
    def card(c):
        p, h, tx, b = c
        ready = p != "oeko" or OEKO
        foot = (f'<p class="ad">{E(t["ad"])}</p><a class="btn" href="/go/check24?p={p}&amp;from=energie" target="_blank" rel="sponsored nofollow noopener">{E(b)} ↗</a>' if ready
                else f'<span class="soon">{E(t["soon"])}</span>')
        return f'<article class="ec" id="c-{p}"><h3>{E(h)}</h3><p>{E(tx)}</p><div class="foot">{foot}</div></article>'
    return f"""<!doctype html>
<html lang="{l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{E(t['title'])}</title>
<meta name="description" content="{E(t['desc'])}">
<link rel="canonical" href="{root}{t['path']}">
<link rel="alternate" hreflang="ru" href="{root}/ru/energie">
<link rel="alternate" hreflang="de" href="{root}/de/energie">
<link rel="alternate" hreflang="en" href="{root}/en/energie">
<link rel="alternate" hreflang="x-default" href="{root}/de/energie">
<meta property="og:url" content="{root}{t['path']}">
<meta property="og:site_name" content="Orb Studio">
<meta property="og:title" content="{E(t['title'])}">
<meta property="og:description" content="{E(t['desc'])}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;700&family=IBM+Plex+Sans:wght@400;600&family=JetBrains+Mono:wght@400;600&display=swap">
{CSS}
{ncss}
<script type="application/ld+json">{ld}</script>
<link rel="stylesheet" href="/partners.css">
<script src="/partners.js" defer></script>
</head>
<body>{nav}
<main class="wrap">
<header><div class="eyebrow">{E(t['eye'])}</div><h1>{E(t['h1'])}</h1><p class="lead">{E(t['lead'])}</p></header>
<h2>{E(t['live'])}</h2>
<div class="tiles" aria-live="polite">{tiles}</div>
<noscript><p class="small">{E(t['nojs'])} <a href="/api/v1/power-radar">/api/v1/power-radar</a>, <a href="/api/v1/gas/storage">/api/v1/gas/storage</a></p></noscript>
<p class="small"><a href="/de/strompreis-morgen">{E(t['all'])} →</a></p>
<h2>{E(t['ex'])}</h2>
<div class="cards">{"".join(card(c) for c in t['cards'])}</div>
<p class="small">{E(t['disc'])}</p>
<h2>{E(t['tips_h'])}</h2>
<ul class="tips">{"".join(f"<li>{E(x)}</li>" for x in t['tips'])}</ul>
<p class="small" style="margin-top:24px">{E(t['src'])}: <a href="https://transparency.entsoe.eu" target="_blank" rel="noopener">ENTSO-E</a> · <a href="https://www.energy-charts.info" target="_blank" rel="noopener">Energy-Charts (Fraunhofer ISE)</a>, Bundesnetzagentur | SMARD.de, CC BY 4.0 · <a href="https://agsi.gie.eu" target="_blank" rel="noopener">GIE AGSI+</a><br>{E(t['api'])}: <a href="/api/v1/power-radar">/api/v1/power-radar</a> · <a href="/api/v1/gas/storage">/api/v1/gas/storage</a></p>
</main>
<div class="orb-partners" data-from="energie" data-lang="{l}"><p class="pstrip"><a href="/go/kraken?from=energie" target="_blank" rel="sponsored noopener">Kraken ↗</a> <a href="/go/starlink?from=energie" target="_blank" rel="sponsored noopener">Starlink ↗</a> <a href="/go/klarna?from=energie" target="_blank" rel="sponsored noopener">Klarna ↗</a></p></div>
<script src="/energie.js" defer></script>
<script src="/backnav.js" defer></script>
</body>
</html>
"""
for l in T:
    p = os.path.join(ROOT, *([] if l == "ru" else [l]), "energie.html")
    open(p, "w", encoding="utf-8").write(build(l)); print("wrote", p)

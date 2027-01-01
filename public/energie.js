// Раздел «Экология и энергия» и его карточка на главной (01.01.2027). Нет свежих данных — «нет данных», ничего не додумываем.
(function () {
  var L = (document.documentElement.lang || "de").slice(0, 2), $ = function (i) { return document.getElementById(i); };
  var T = { de: { no: "Keine Daten", past: "Für heute vorbei", next: "Preise für morgen meist gegen 13 Uhr", avg: "Tagesmittel", wh: "Großhandel, nicht Ihr Haushaltstarif", ren: "gemessen am Verbrauch", over: "mehr erzeugt als verbraucht", day: "Stand", up: "zuletzt steigend", down: "zuletzt sinkend", at: "Uhr", p: "Erneuerbare", g: "Gasspeicher" },
    ru: { no: "Нет данных", past: "На сегодня прошли", next: "цены на завтра обычно около 13:00", avg: "среднее за день", wh: "опт, а не ваш домашний тариф", ren: "от потребления", over: "выработали больше, чем потребили", day: "данные за", up: "сейчас растёт", down: "сейчас снижается", at: "", p: "Ветер, солнце и др.", g: "Газ в хранилищах" },
    en: { no: "No data", past: "Over for today", next: "tomorrow's prices usually around 13:00", avg: "day average", wh: "wholesale, not your home tariff", ren: "of consumption", over: "more produced than used", day: "as of", up: "rising lately", down: "falling lately", at: "", p: "Renewables", g: "Gas storage" } }[L]; if (!T) return;
  var loc = { de: "de-DE", ru: "ru-RU", en: "en-GB" }[L], num = function (x, d) { return x.toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d }); };
  var hm = function (t) { return new Date(t).toLocaleTimeString(loc, { timeZone: "Europe/Berlin", hour: "2-digit", minute: "2-digit" }); };
  var ok = function (x) { return typeof x === "number" && isFinite(x); }, fresh = function (t, h) { var a = Date.now() - Date.parse(t); return a > -36e5 && a < h * 36e5; };
  var get = function (u) { var c = new AbortController(), k = setTimeout(function () { c.abort(); }, 12000); return fetch(u, { signal: c.signal }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }).then(function (d) { clearTimeout(k); return d; }); };
  var put = function (i, v, s) { var a = $("e" + i); if (!a) return; a.textContent = v == null ? T.no : v; a.className = v == null ? "v no" : "v"; $("s" + i).textContent = v == null ? "" : s || ""; };
  var box = $("enR"), card = [], add = function (l, v) { var s = document.createElement("span"), b = document.createElement("b"); s.textContent = l + " "; b.textContent = v; s.appendChild(b); card.push(s); };
  Promise.all([get("/api/v1/power-radar"), get("/api/v1/sensors"), get("/api/v1/gas/storage")]).then(function (r) {
    var en = r[0] && r[0].ok && r[0].price, ec = r[1] && r[1].power, gas = r[2];
    // цена: ENTSO-E; не ответила — та же биржевая цена у Energy-Charts, с её именем
    var pr = en && ok(en.now_eur_mwh) && fresh(en.now_at, 2) ? [en, "ENTSO-E"] : ec && ok(ec.now_eur_mwh) && fresh(ec.now_at, 2) ? [ec, "Energy-Charts"] : null;
    if (pr) { var a = pr[0].today && pr[0].today.avg_eur_mwh, v = num(pr[0].now_eur_mwh / 10, 1) + " ct/kWh"; put(0, v, (ok(a) ? T.avg + " " + num(a / 10, 1) + " · " : "") + T.wh + " · " + pr[1] + ", " + hm(pr[0].now_at) + (T.at && " " + T.at)); } else put(0);
    var w = ec && ec.cheapest_3h; if (w && ok(w.avg_eur_mwh) && Date.parse(w.to) > Date.now()) put(1, hm(w.from) + "–" + hm(w.to), "Ø " + num(w.avg_eur_mwh / 10, 1) + " ct/kWh · Energy-Charts"); else if (w && Date.parse(w.to) > Date.now() - 864e5) put(1, T.past, T.next); else put(1);
    var rn = ec && ec.renewables; if (rn && ok(rn.renewable_share_pct) && fresh(rn.at, 3)) add(T.p, num(rn.renewable_share_pct, 0) + " %"), put(2, num(rn.renewable_share_pct, 0) + " %", (rn.renewable_share_pct > 100 ? T.over : T.ren) + " · Energy-Charts, " + hm(rn.at) + (T.at && " " + T.at)); else put(2);
    if (gas && gas.ok && ok(gas.full_percent) && fresh(gas.gas_day, 24 * 6)) { var g = num(gas.full_percent, 1) + " %", tr = gas.trend_pp_day; put(3, g, (ok(tr) && tr ? (tr > 0 ? T.up : T.down) + " · " : "") + "AGSI+, " + T.day + " " + new Date(gas.gas_day + "T12:00:00Z").toLocaleDateString(loc)); add(T.g, g); } else put(3);
    if (box && card.length) { box.textContent = ""; card.forEach(function (s) { box.appendChild(s); }); }
  });
  if ($("e0")) try { if (!sessionStorage.getItem("orbCounted_energie")) { sessionStorage.setItem("orbCounted_energie", "1"); fetch("/api/v1/hit", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ page: "energie", lang: L, auto: !!navigator.webdriver }) }); } } catch (e) {}
})();

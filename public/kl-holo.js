/* Фон баннера Klarna: карусель лазерных голограмм (14.12.2026, просьба владельца).
   Сцены: Klarna → покупка сегодня → банк с лицензией → оплата через 30 дней → частями (4 платежа отмечаются по одному)
   → все сроки в приложении → «вовремя = без сборов». Каждая сцена «печатается» лучом сверху вниз, держится и гаснет с помехой.
   Логотипы магазинов и банков не рисуются: только общие значки и название Klarna обычным шрифтом.
   Плашки .klb-facts переносятся в самый низ баннера и становятся компактнее. Подключается из partners.js и banners.js. */
(function () {
  if (window.__klHolo) return; window.__klHolo = 1;
  var still = false; try { still = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var lang = (document.documentElement.lang || 'ru').slice(0, 2);
  var LB = {
    ru: ['Klarna', 'Покупка сегодня', 'Klarna на кассе', 'Оплата с вашего счёта', 'Банк · лицензия Швеции', 'Оплата через 30 дней', 'Частями · 4 платежа', 'Все сроки в приложении', 'Вовремя — без сборов'],
    de: ['Klarna', 'Heute einkaufen', 'Klarna an der Kasse', 'Zahlung von deinem Konto', 'Bank · Lizenz aus Schweden', 'In 30 Tagen bezahlen', 'In Raten · 4 Zahlungen', 'Alle Fristen in der App', 'Pünktlich — ohne Gebühren'],
    en: ['Klarna', 'Shop today', 'Klarna at checkout', 'Paid from your account', 'Bank · Swedish licence', 'Pay in 30 days', 'In parts · 4 payments', 'All due dates in the app', 'On time — no fees']
  }[lang] || null;
  if (!LB) LB = ['Klarna', 'Shop today', 'Klarna at checkout', 'Paid from your account', 'Bank · Swedish licence', 'Pay in 30 days', 'In parts · 4 payments', 'All due dates in the app', 'On time — no fees'];
  var PINK = '255,179,199', CYAN = '140,235,255', SCENE = 4.4;
  var SHOPS = ['eBay', 'Temu', 'Kaufland.de', 'MediaMarkt'], BANKS = ['Sparkasse', 'Deutsche Bank', 'Postbank'];
  var CHIPS = { ru: ['Klarna на кассе', 'счёт в вашем банке', 'магазины и банки — примеры, не партнёры Orb Studio'], de: ['Klarna an der Kasse', 'Konto bei deiner Bank', 'Shops und Banken sind Beispiele, keine Partner von Orb Studio'], en: ['Klarna at checkout', 'account at your bank', 'shops and banks are examples, not Orb Studio partners'] }[lang] || null;
  if (!CHIPS) CHIPS = ['Klarna at checkout', 'account at your bank', 'shops and banks are examples, not Orb Studio partners'];

  if (!document.getElementById('kl-holo-css')) {
    var st = document.createElement('style'); st.id = 'kl-holo-css';
    st.textContent = '.klb>*:not(canvas){z-index:2}' +
      '.klb{background:radial-gradient(120% 90% at 100% 0%,rgba(155,140,255,.22) 0%,transparent 55%),radial-gradient(60% 60% at 70% 40%,rgba(255,170,200,.07) 0%,transparent 70%),radial-gradient(90% 80% at 0% 100%,rgba(95,227,255,.1) 0%,transparent 60%),linear-gradient(160deg,#0f1028 0%,#0a1022 60%,#060914 100%)!important;border-color:rgba(190,180,255,.42)!important;color:#eef0fb}' +
      '.klb h3{color:#fff4f7;text-shadow:0 1px 10px rgba(10,4,10,.9)}' +
      '.klb h3 b{color:#ffb3c7;font-weight:700;text-shadow:0 0 14px rgba(255,140,175,.55),0 1px 10px rgba(10,4,10,.9)}' +
      '.klb-go{border-radius:10px!important;padding:11px 16px!important;background:linear-gradient(90deg,#ffd6e2,#ff9fbd)!important;color:#1a0710!important;box-shadow:0 0 0 1px rgba(255,255,255,.15) inset,0 8px 24px -10px rgba(255,140,175,.8)}' +
      '.klb h3,.klb-sub{text-shadow:0 1px 10px rgba(10,4,10,.95)}' +
      '.klb-facts.kl-bottom{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:6px!important;margin:12px 0 0!important}' +
      '.klb-facts.kl-bottom li{padding:5px 7px!important;border-radius:8px!important;background:rgba(10,6,12,.72)!important;font-size:9.5px;line-height:1.25;color:#c4aeb8}' +
      '.klb-facts.kl-bottom b{font-size:12.5px!important;line-height:1.2}' +
      '.klb-facts.kl-bottom span{font-size:9.5px!important;line-height:1.25;display:block}' +
      '.klb .kl-strip{position:relative;margin:12px -18px 0;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}' +
      '.klb .kl-strip>div{display:inline-flex;gap:8px;white-space:nowrap;animation:klStrip 40s linear infinite reverse}' +
      '.klb .kl-chip{font:600 12px/1 "Chakra Petch",system-ui,sans-serif;color:#ffe3eb;padding:6px 10px;border:1px solid rgba(255,179,199,.6);border-radius:999px;background:rgba(255,179,199,.08);box-shadow:0 0 10px rgba(255,140,175,.35),inset 0 0 8px rgba(255,140,175,.2);text-shadow:0 0 6px rgba(255,179,199,.9)}' +
      '.klb .kl-chip small{font:10px/1 "JetBrains Mono",ui-monospace,monospace;color:#c4aeb8;margin-left:6px;text-shadow:none}' +
      '.klb .kl-ex{font:9.5px/1.3 "JetBrains Mono",ui-monospace,monospace;color:rgba(255,214,226,.45);margin-top:6px}' +
      '@keyframes klStrip{to{transform:translateX(-50%)}}' +
      '@media (prefers-reduced-motion:reduce){.klb .kl-strip>div{animation:none}}';
    (document.head || document.documentElement).appendChild(st);
  }

  // фигуры в единицах −1…1 (y вниз); каждая — функция, рисующая контуры текущим пером
  function rr(g, x, y, w, h, r) { g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  var SHAPES = [
    function (g, S, t) { // Klarna — название обычным шрифтом, вокруг кольцо
      g.beginPath(); g.arc(0, 0, S * .95, 0, 7); g.stroke();
      g.beginPath(); g.arc(0, 0, S * .78, -2.6 + t * .6, -.6 + t * .6); g.stroke();
      g.font = '700 ' + Math.round(S * .42) + 'px "Chakra Petch",system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.strokeText('Klarna', 0, 0); g.fillText('Klarna', 0, 0);
    },
    function (g, S) { // сумка покупки
      g.beginPath(); g.moveTo(-.55 * S, -.2 * S); g.lineTo(.55 * S, -.2 * S); g.lineTo(.68 * S, .82 * S); g.lineTo(-.68 * S, .82 * S); g.closePath(); g.stroke();
      g.beginPath(); g.arc(0, -.2 * S, .3 * S, Math.PI, 0); g.stroke();
      g.beginPath(); g.arc(-.3 * S, -.05 * S, .04 * S, 0, 7); g.arc(.3 * S, -.05 * S, .04 * S, 0, 7); g.stroke();
      g.beginPath(); g.moveTo(-.25 * S, .35 * S); g.lineTo(-.05 * S, .55 * S); g.lineTo(.3 * S, .15 * S); g.stroke();
    },
    function (g, S, t, cyc) { // магазины, где Klarna есть на кассе (проверено по страницам Klarna и eBay): название обычным шрифтом, без логотипа
      var n = SHOPS[cyc % SHOPS.length];
      g.beginPath(); rr(g, -1.15 * S, -.45 * S, 2.3 * S, .9 * S, 14); g.stroke();
      g.beginPath(); rr(g, -1.05 * S, -.36 * S, 2.1 * S, .72 * S, 10); g.stroke();
      g.font = '700 ' + Math.round(S * (n.length > 8 ? .3 : .4)) + 'px "Chakra Petch",system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.strokeText(n, 0, 0); g.fillText(n, 0, 0);
      g.beginPath(); g.moveTo(-.4 * S, .62 * S); g.lineTo(.4 * S, .62 * S); g.stroke();
    },
    function (g, S, t, cyc) { // счёт в вашем банке: название обычным шрифтом, без логотипа
      var n = BANKS[cyc % BANKS.length];
      g.beginPath(); g.moveTo(-.55 * S, -.45 * S); g.lineTo(0, -.8 * S); g.lineTo(.55 * S, -.45 * S); g.closePath(); g.stroke();
      for (var i = 0; i < 3; i++) { var x = (-.32 + i * .32) * S; g.beginPath(); g.moveTo(x, -.38 * S); g.lineTo(x, -.08 * S); g.stroke(); }
      g.beginPath(); g.moveTo(-.6 * S, -.02 * S); g.lineTo(.6 * S, -.02 * S); g.stroke();
      g.font = '700 ' + Math.round(S * (n.length > 10 ? .26 : .34)) + 'px "Chakra Petch",system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.strokeText(n, 0, .38 * S); g.fillText(n, 0, .38 * S);
      g.font = '600 ' + Math.round(S * .15) + 'px "JetBrains Mono",ui-monospace,monospace'; g.fillText('IBAN · SEPA', 0, .72 * S);
    },
    function (g, S) { // банк: общий значок, без названий
      g.beginPath(); g.moveTo(-.85 * S, -.35 * S); g.lineTo(0, -.85 * S); g.lineTo(.85 * S, -.35 * S); g.closePath(); g.stroke();
      for (var i = 0; i < 4; i++) { var x = (-.6 + i * .4) * S; g.beginPath(); rr(g, x - .08 * S, -.25 * S, .16 * S, .8 * S, 2); g.stroke(); }
      g.beginPath(); g.rect(-.9 * S, .6 * S, 1.8 * S, .14 * S); g.stroke();
      g.beginPath(); g.arc(0, -.52 * S, .1 * S, 0, 7); g.stroke();
    },
    function (g, S) { // календарь «30»
      g.beginPath(); rr(g, -.75 * S, -.65 * S, 1.5 * S, 1.45 * S, 8); g.stroke();
      g.beginPath(); g.moveTo(-.75 * S, -.32 * S); g.lineTo(.75 * S, -.32 * S); g.stroke();
      g.beginPath(); g.moveTo(-.4 * S, -.8 * S); g.lineTo(-.4 * S, -.5 * S); g.moveTo(.4 * S, -.8 * S); g.lineTo(.4 * S, -.5 * S); g.stroke();
      g.font = '700 ' + Math.round(S * .72) + 'px "Chakra Petch",system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.strokeText('30', 0, .25 * S); g.fillText('30', 0, .25 * S);
    },
    function (g, S, t) { // частями: круг из 4 долей, доли закрашиваются по одной (как оплаченные платежи)
      g.beginPath(); g.arc(0, 0, .8 * S, 0, 7); g.stroke();
      for (var i = 0; i < 4; i++) { var a = -Math.PI / 2 + i * Math.PI / 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * .8 * S, Math.sin(a) * .8 * S); g.stroke(); }
      var paid = t < 1.2 ? 0 : Math.min(4, 1 + Math.floor((t - 1.2) / .55)), fs = g.fillStyle;
      for (i = 0; i < paid; i++) { var a0 = -Math.PI / 2 + i * Math.PI / 2; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, .74 * S, a0 + .05, a0 + Math.PI / 2 - .05); g.closePath(); g.globalAlpha *= .35; g.fill(); g.globalAlpha /= .35; }
      g.fillStyle = fs;
      g.font = '600 ' + Math.round(S * .2) + 'px "JetBrains Mono",ui-monospace,monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(paid + '/4', 0, 1.05 * S);
    },
    function (g, S, t) { // приложение: телефон, список сроков, колокольчик напоминания
      g.beginPath(); rr(g, -.45 * S, -.9 * S, .9 * S, 1.8 * S, 12); g.stroke();
      g.beginPath(); g.moveTo(-.12 * S, -.78 * S); g.lineTo(.12 * S, -.78 * S); g.stroke();
      for (var i = 0; i < 4; i++) {
        var y = (-.45 + i * .3) * S; g.beginPath(); g.arc(-.28 * S, y, .05 * S, 0, 7); g.stroke();
        g.beginPath(); g.moveTo(-.16 * S, y); g.lineTo((.1 + (i % 2) * .15) * S, y); g.stroke();
        if (t > 1.3 + i * .4) { g.beginPath(); g.moveTo(-.31 * S, y); g.lineTo(-.28 * S, y + .03 * S); g.lineTo(-.24 * S, y - .03 * S); g.stroke(); }
      }
      var sw = Math.sin(t * 9) * .25 * (t > 2.6 ? 1 : 0);
      g.save(); g.translate(.62 * S, -.55 * S); g.rotate(sw);
      g.beginPath(); g.moveTo(-.14 * S, .12 * S); g.quadraticCurveTo(-.14 * S, -.18 * S, 0, -.18 * S); g.quadraticCurveTo(.14 * S, -.18 * S, .14 * S, .12 * S); g.closePath(); g.stroke();
      g.beginPath(); g.arc(0, .17 * S, .035 * S, 0, 7); g.stroke(); g.restore();
    },
    function (g, S, t) { // от себя: «вовремя — без сборов» — часы и галочка
      g.beginPath(); g.arc(0, 0, .8 * S, 0, 7); g.stroke();
      for (var i = 0; i < 12; i++) { var a = i / 12 * 6.283; g.beginPath(); g.moveTo(Math.cos(a) * .68 * S, Math.sin(a) * .68 * S); g.lineTo(Math.cos(a) * .76 * S, Math.sin(a) * .76 * S); g.stroke(); }
      var h = -Math.PI / 2 + t * .9; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(h) * .5 * S, Math.sin(h) * .5 * S); g.moveTo(0, 0); g.lineTo(Math.cos(h / 12) * .32 * S, Math.sin(h / 12) * .32 * S); g.stroke();
      if (t > 1.6) { g.lineWidth *= 1.6; g.beginPath(); g.moveTo(.35 * S, .55 * S); g.lineTo(.55 * S, .75 * S); g.lineTo(.95 * S, .3 * S); g.stroke(); g.lineWidth /= 1.6; }
    }
  ];

  function tapeSync(el, frac) { // все бегущие строки баннеров идут с одной скоростью, 30 пикселей в секунду (просьба владельца 14.12.2026)
    if (!el) return; var go = function () { var d = el.offsetWidth * frac; if (d > 0) el.style.animationDuration = (d / 30).toFixed(1) + 's'; };
    go(); if (window.ResizeObserver && !el.__ts) { el.__ts = 1; new ResizeObserver(go).observe(el); }
  }
    // фон: большая полупрозрачная лазерная голограмма купюры «100» разных валют, медленно поворачивается и меняет валюту
  // (14.12.2026, просьба владельца). Рисунок условный — рамка, гильош, знак и номинал; это не копия настоящих банкнот.
  var CUR = [['$', 'USD', 'DOLLARS'], ['€', 'EUR', 'EURO'], ['₽', 'RUB', 'РУБЛЕЙ'], ['¥', 'JPY', 'YEN'], ['C$', 'CAD', 'DOLLARS'], ['CHF', 'CHF', 'FRANKEN'], ['£', 'GBP', 'POUNDS'], ['元', 'CNY', 'YUAN']];
  var SYMS = '$€₽¥£₣元₩₹';
  function note(g, W, H, s, narrow) {
    var cyc = 7, k = Math.floor(s / cyc), t = s % cyc, c = CUR[k % CUR.length];
    var turn = t < 5.6 ? 0 : (t - 5.6) / 1.4, ang = turn * Math.PI, sx = Math.cos(ang);
    if (sx < 0) { c = CUR[(k + 1) % CUR.length]; sx = -sx; }
    sx = Math.max(.04, sx) * (1 + .03 * Math.sin(s * .8));
    var bw = narrow ? W * .62 : Math.min(W * .44, H * 1.25), bh = bw * .48, cx = narrow ? W * .62 : W * .64, cy = narrow ? H * .52 : H * .44;
    var tilt = Math.sin(s * .35) * .05;
    g.save(); g.translate(cx, cy); g.rotate(tilt); g.scale(sx, 1);
    var a = narrow ? .15 : .24;
    g.lineJoin = 'round'; g.shadowColor = 'rgba(' + PINK + ',.8)'; g.shadowBlur = 10;
    g.strokeStyle = 'rgba(' + PINK + ',' + a + ')'; g.lineWidth = 1.4;
    g.beginPath(); rr(g, -bw / 2, -bh / 2, bw, bh, 10); g.stroke();
    g.strokeStyle = 'rgba(' + CYAN + ',' + (a * .7) + ')'; g.lineWidth = .8;
    g.beginPath(); rr(g, -bw / 2 + 8, -bh / 2 + 8, bw - 16, bh - 16, 6); g.stroke();
    // гильош: переплетённые волны
    g.shadowBlur = 0; g.lineWidth = .6;
    for (var w = 0; w < 5; w++) {
      g.strokeStyle = 'rgba(' + (w % 2 ? CYAN : PINK) + ',' + (a * .55) + ')'; g.beginPath();
      for (var x = -bw / 2 + 12; x <= bw / 2 - 12; x += 4) { var y = Math.sin(x / bw * 14 + w * 1.3 + s * .6) * bh * .1 + (w - 2) * bh * .09; if (x === -bw / 2 + 12) g.moveTo(x, y); else g.lineTo(x, y); }
      g.stroke();
    }
    // розетка со знаком валюты слева
    var rx = -bw * .3, rR = bh * .27;
    g.strokeStyle = 'rgba(' + PINK + ',' + (a * .8) + ')';
    for (var i = 0; i < 12; i++) { g.beginPath(); g.ellipse(rx, bh * .02, rR, rR * .42, i / 12 * Math.PI + s * .15, 0, 7); g.stroke(); }
    g.shadowBlur = 12; g.fillStyle = 'rgba(255,235,242,' + (a * 1.8) + ')';
    g.font = '700 ' + Math.round(bh * (c[0].length > 2 ? .17 : .28)) + 'px "Chakra Petch",system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(c[0], rx, bh * .02);
    // окно водяного знака справа (пустой овал с лучами — без портретов) и защитная нить
    var wx = bw * .3;
    g.strokeStyle = 'rgba(' + CYAN + ',' + (a * .9) + ')'; g.lineWidth = .9;
    g.beginPath(); g.ellipse(wx, 0, bh * .2, bh * .27, 0, 0, 7); g.stroke();
    for (i = 0; i < 16; i++) { var aa = i / 16 * 6.283 + s * .3; g.beginPath(); g.moveTo(wx + Math.cos(aa) * bh * .05, Math.sin(aa) * bh * .07); g.lineTo(wx + Math.cos(aa) * bh * .17, Math.sin(aa) * bh * .23); g.stroke(); }
    g.setLineDash([5, 4]); g.lineWidth = 2; g.strokeStyle = 'rgba(' + PINK + ',' + (a * 1.1) + ')';
    g.beginPath(); g.moveTo(bw * .12, -bh / 2 + 8); g.lineTo(bw * .12, bh / 2 - 8); g.stroke(); g.setLineDash([]);
    // голографическая наклейка
    var hg = g.createLinearGradient(bw * .16, -bh * .3, bw * .16 + bh * .16, -bh * .1); hg.addColorStop(0, 'rgba(140,235,255,' + a * 1.6 + ')'); hg.addColorStop(.5, 'rgba(255,179,199,' + a * 1.6 + ')'); hg.addColorStop(1, 'rgba(190,160,255,' + a * 1.6 + ')');
    g.fillStyle = hg; g.beginPath(); rr(g, bw * .16, -bh * .32, bh * .16, bh * .2, 3); g.fill();
    // номинал в центре и надпись валюты
    g.shadowBlur = 10; g.textAlign = 'center';
    g.font = '700 ' + Math.round(bh * .38) + 'px "Chakra Petch",system-ui,sans-serif';
    g.strokeStyle = 'rgba(255,214,226,' + (a * 2.2) + ')'; g.lineWidth = 1.1; g.strokeText('100', -bw * .04, -bh * .02);
    g.fillStyle = 'rgba(255,224,234,' + (a * 1.8) + ')';
    g.font = '600 ' + Math.round(bh * .085) + 'px "JetBrains Mono",ui-monospace,monospace'; g.fillText(c[2], -bw * .04, bh * .25);
    // номиналы в углах, код валюты, серийный номер
    g.font = '700 ' + Math.round(bh * .12) + 'px "Chakra Petch",system-ui,sans-serif';
    g.textAlign = 'left'; g.fillText('100', -bw / 2 + 14, -bh / 2 + bh * .14);
    g.textAlign = 'right'; g.fillText('100', bw / 2 - 14, bh / 2 - bh * .12);
    g.fillText(c[1], bw / 2 - 14, -bh / 2 + bh * .14);
    g.textAlign = 'left'; g.font = '600 ' + Math.round(bh * .075) + 'px "JetBrains Mono",ui-monospace,monospace';
    var ser = 'OS ' + String(1000000 + ((k * 7919) % 8999999)).slice(0, 7);
    g.fillText(ser, -bw / 2 + 14, bh / 2 - bh * .12);
    // микротекст по нижнему краю: явная пометка, что это образец
    g.shadowBlur = 0; g.font = '600 ' + Math.max(7, Math.round(bh * .05)) + 'px "JetBrains Mono",ui-monospace,monospace'; g.textAlign = 'center';
    g.fillStyle = 'rgba(255,214,226,' + (a * 1.3) + ')'; g.fillText('ORB STUDIO · SPECIMEN · HOLOGRAM · NOT LEGAL TENDER', 0, bh / 2 - 3.5);
    g.restore();
    // плывущие знаки валют
    g.font = '600 13px "Chakra Petch",system-ui,sans-serif'; g.textAlign = 'center';
    for (var j = 0; j < 16; j++) {
      var ph = (s * .04 + j * .0625) % 1, px = ((j * 137.5) % 100) / 100 * W, py = H * (1.05 - ph * 1.1);
      g.fillStyle = 'rgba(' + (j % 2 ? PINK : CYAN) + ',' + (Math.sin(ph * Math.PI) * .22) + ')'; g.fillText(SYMS[j % SYMS.length], px, py);
    }
  }
  var boxes = [];
  function frame(b, now) {
    var cv = b.cv, W = cv.clientWidth, H = cv.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
    if (!W || !H) return;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    var g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    var s = now / 1000, narrow = W < 460;
    var S = narrow ? W * .2 : Math.min(W * (W < 800 ? .17 : .14), H * .21), cx = narrow ? W * .74 : W * .78, cy = narrow ? H * .38 : H * .29;
    var idx = Math.floor(s / SCENE) % SHAPES.length, t = s % SCENE, cyc = Math.floor(s / SCENE / SHAPES.length);
    if (still) { idx = 0; t = 2; }
    var base = narrow ? .55 : 1;
    if (!still) note(g, W, H, s, narrow); else note(g, W, H, 2, narrow);
    // проектор: эмиттер внизу и конус света вверх
    var py = cy + S * 1.55;
    var cone = g.createLinearGradient(0, py, 0, cy - S);
    cone.addColorStop(0, 'rgba(' + PINK + ',' + (.22 * base) + ')'); cone.addColorStop(1, 'rgba(' + PINK + ',0)');
    g.fillStyle = cone; g.beginPath(); g.moveTo(cx - S * .25, py); g.lineTo(cx + S * .25, py); g.lineTo(cx + S * 1.25, cy - S * 1.1); g.lineTo(cx - S * 1.25, cy - S * 1.1); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(' + PINK + ',' + (.6 * base) + ')'; g.lineWidth = 1.2;
    g.beginPath(); g.ellipse(cx, py, S * .55, S * .1, 0, 0, 7); g.stroke();
    g.beginPath(); g.ellipse(cx, py, S * .3, S * .05, 0, 0, 7); g.stroke();
    // частицы в луче
    for (var i = 0; i < 14; i++) {
      var ph = (s * .35 + i * .137) % 1, x = cx + (Math.sin(i * 12.9) * .9) * S * ph, y = py - ph * S * 2.6;
      g.fillStyle = 'rgba(' + (i % 3 ? PINK : CYAN) + ',' + ((1 - ph) * .6 * base).toFixed(2) + ')'; g.fillRect(x, y, 1.5, 1.5);
    }
    // сцена: печать лучом сверху вниз, удержание, затухание с помехой
    var rev = Math.min(1, t / 1.1), fade = t > SCENE - .8 ? (SCENE - t) / .8 : 1, flick = .9 + .1 * Math.sin(s * 37) * Math.sin(s * 13);
    var alpha = base * fade * flick, glitch = t > SCENE - .8 ? (Math.random() - .5) * 6 * (1 - fade) : 0;
    var wob = Math.cos(s * .9) * .12 + 1;
    g.save(); g.translate(cx + glitch, cy); g.scale(wob, 1);
    var top = -S * 1.05, bot = S * 1.25, edge = top + (bot - top) * rev;
    g.beginPath(); g.rect(-S * 1.6, top, S * 3.2, edge - top); g.clip();
    g.lineJoin = 'round'; g.lineCap = 'round';
    g.shadowColor = 'rgba(' + PINK + ',.9)'; g.shadowBlur = 14;
    g.strokeStyle = 'rgba(' + PINK + ',' + (.85 * alpha).toFixed(2) + ')'; g.fillStyle = 'rgba(' + PINK + ',' + (.18 * alpha).toFixed(2) + ')'; g.lineWidth = 2;
    SHAPES[idx](g, S, t, cyc);
    g.shadowBlur = 0; g.strokeStyle = 'rgba(255,255,255,' + (.55 * alpha).toFixed(2) + ')'; g.fillStyle = 'rgba(255,240,245,' + (.85 * alpha).toFixed(2) + ')'; g.lineWidth = .7;
    SHAPES[idx](g, S, t, cyc);
    g.restore();
    // лазерная линия печати
    if (rev < 1) {
      var ly = cy + edge, lg = g.createLinearGradient(cx - S * 1.4, 0, cx + S * 1.4, 0);
      lg.addColorStop(0, 'rgba(' + CYAN + ',0)'); lg.addColorStop(.5, 'rgba(255,255,255,' + (.9 * base) + ')'); lg.addColorStop(1, 'rgba(' + CYAN + ',0)');
      g.fillStyle = lg; g.fillRect(cx - S * 1.4, ly - 1, S * 2.8, 2);
    }
    // голографические строки развёртки поверх фигуры
    g.fillStyle = 'rgba(14,6,12,.18)';
    for (var yy = Math.floor(cy - S * 1.1) + Math.floor(s * 20) % 3; yy < cy + S * 1.3; yy += 3) g.fillRect(cx - S * 1.5, yy, S * 3, 1);
    // подпись сцены
    g.font = '600 ' + (narrow ? 10 : 11) + 'px "JetBrains Mono",ui-monospace,monospace'; g.textAlign = 'center'; g.textBaseline = 'top';
    g.fillStyle = 'rgba(255,214,226,' + (.85 * alpha * rev).toFixed(2) + ')';
    g.fillText(LB[idx].toUpperCase(), cx, py + S * .2);
    // точки карусели
    for (i = 0; i < SHAPES.length; i++) { g.fillStyle = 'rgba(' + PINK + ',' + ((i === idx ? .9 : .25) * base) + ')'; g.beginPath(); g.arc(cx + (i - (SHAPES.length - 1) / 2) * 9, py + S * .2 + 18, i === idx ? 2.4 : 1.6, 0, 7); g.fill(); }
  }
  var vis = new Map(), io = window.IntersectionObserver ? new IntersectionObserver(function (es) { es.forEach(function (e) { vis.set(e.target, e.isIntersecting); }); }) : null, last = 0;
  function loop(t) { if (!document.hidden && t - last > 33) { last = t; boxes.forEach(function (b) { if (!io || vis.get(b.cv) !== false) frame(b, t); }); } requestAnimationFrame(loop); }
  function attach(box) {
    if (box.__klHolo) return; box.__klHolo = 1;
    var ring = box.querySelector('svg.klb-ring'); if (ring) ring.style.display = 'none';
    var facts = box.querySelector('.klb-facts'); if (facts) { facts.classList.add('kl-bottom'); box.appendChild(facts); }
    var strip = document.createElement('div'); strip.className = 'kl-strip'; strip.setAttribute('aria-hidden', 'true');
    var one = SHOPS.map(function (n) { return '<span class="kl-chip">' + n + '<small>' + CHIPS[0] + '</small></span>'; }).concat(BANKS.map(function (n) { return '<span class="kl-chip">' + n + '<small>' + CHIPS[1] + '</small></span>'; })).join('');
    strip.innerHTML = '<div>' + one + one + '</div>';
    var ex = document.createElement('div'); ex.className = 'kl-ex'; ex.textContent = CHIPS[2];
    box.insertBefore(strip, facts || null); box.insertBefore(ex, facts || null);
    tapeSync(strip.firstChild, .5);
    var cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true');
    var mask = 'linear-gradient(90deg,rgba(0,0,0,.35) 0%,rgba(0,0,0,.8) 45%,#000 65%)';
    cv.style.cssText = 'position:absolute;inset:0;z-index:0;width:100%;height:100%;pointer-events:none;-webkit-mask-image:' + mask + ';mask-image:' + mask;
    box.insertBefore(cv, box.firstChild);
    var b = { box: box, cv: cv }; boxes.push(b); if (io) io.observe(cv);
    if (still) frame(b, 0);
  }
  function scan() { var bs = document.querySelectorAll('aside.klb'); for (var i = 0; i < bs.length; i++) attach(bs[i]); }
  function start() {
    scan();
    if (window.MutationObserver && document.body) new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
    if (!still) requestAnimationFrame(loop);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

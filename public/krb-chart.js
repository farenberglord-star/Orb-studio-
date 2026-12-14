/* Фон баннера Kraken, версия 2 (14.12.2026, просьба владельца): график на весь баннер,
   свечи и бегущая строка проплывают слева направо (с 14.12.2026, просьба владельца), справа шкала цены и метка последнего курса,
   по свечам вспыхивают огоньки, внизу графика бегущая строка курсов.
   Плашки «с 2011 · 450+ · MiCA · SEPA» переносятся в самый низ баннера и становятся компактнее.
   Живые свечи — месячные XRP/EUR с Kraken через /api/v1/kraken-candles; без ответа — декоративный силуэт без шкалы в евро. */
(function () {
  if (window.__krbChart) return; window.__krbChart = 2;
  var NS = 'http://www.w3.org/2000/svg';
  var RAW = [.5, .52, .48, .5, .55, .5, .52, .5, 2.1, 2.3, 3.0, 2.05, 2.1, 2.15, 2.2, 2.25, 3.0, 2.8, 2.7, 2.4, 2.0, 1.6, 1.4, 1.2, 1.25, 1.2, 1.3, 1.05, 1.07, 1.38];
  var C = [], o = .48;
  RAW.forEach(function (c, i) {
    C.push({ o: o, c: c, h: Math.max(o, c) * (1.05 + ((i * 37) % 7) / 40), l: Math.min(o, c) * (0.96 - ((i * 13) % 5) / 50) });
    o = c;
  });
  C[16].h = 3.6; C[10].h = 3.3; C[13].l = 1.2;
  var LIVE = false, boxes = [];
  var still = false; try { still = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var lang = (document.documentElement.lang || 'ru').slice(0, 2);
  var CAP = { ru: 'XRP/EUR · по месяцам · Kraken', de: 'XRP/EUR · monatlich · Kraken', en: 'XRP/EUR · monthly · Kraken' }[lang] || 'XRP/EUR · monthly · Kraken';

  if (!document.getElementById('krb-chart-css')) {
    var st = document.createElement('style'); st.id = 'krb-chart-css';
    st.textContent =
      '.krb svg.krb-chart{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}' +
      '.krb .kc-move{animation:kcMove var(--kcdur,90s) linear infinite reverse}' +
      '@keyframes kcMove{from{transform:translateX(0)}to{transform:translateX(var(--kcw))}}' +
      '.krb .kc-fl{transform-box:fill-box;transform-origin:center;animation:kcFlash 1.3s ease-out forwards}' +
      '@keyframes kcFlash{0%{opacity:0;transform:scale(.2)}15%{opacity:1}100%{opacity:0;transform:scale(2.6)}}' +
      '.krb .kc-last{animation:kcPulse 2.4s ease-in-out infinite}' +
      '@keyframes kcPulse{0%,100%{opacity:.55}50%{opacity:1}}' +
      '.krb .kc-tape{position:relative;margin:12px -18px 0;height:22px;overflow:hidden;pointer-events:none;' +
        '-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);z-index:1}' +
      '.krb .kc-tape div{display:inline-flex;gap:28px;white-space:nowrap;padding-left:100%;font:11px/22px "JetBrains Mono",ui-monospace,monospace;color:#e2ddff;opacity:.85;animation:kcTape 38s linear infinite reverse}' +
      '.krb .kc-tape b{font-weight:600;color:#e6e1ff}.krb .kc-tape .up{color:#4fd8a4}.krb .kc-tape .dn{color:#ff5d7a}' +
      '@keyframes kcTape{to{transform:translateX(-100%)}}' +
      '.krb>*:not(svg){z-index:2}' +
      '.krb h3,.krb-sub{text-shadow:0 1px 10px rgba(7,8,22,.95)}' +
      '.krb-facts.kc-bottom{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:6px!important;margin:12px 0 0!important}' +
      '.krb-facts.kc-bottom li{padding:5px 7px!important;border-radius:8px!important;background:rgba(7,11,22,.7)!important}' +
      '.krb-facts.kc-bottom b{font-size:12.5px!important;line-height:1.2}' +
      '.krb-facts.kc-bottom span{font-size:9.5px!important;line-height:1.25;display:block;color:#9298bd}' +
      '@media (prefers-reduced-motion:reduce){.krb .kc-move,.krb .kc-last,.krb .kc-tape div{animation:none!important}.krb .kc-tape div{padding-left:0}}';
    (document.head || document.documentElement).appendChild(st);
  }

  try {
    fetch('/api/v1/kraken-candles').then(function (r) { return r.json(); }).then(function (j) {
      if (!j || j.status !== 'ok' || !j.candles || j.candles.length < 6) return;
      C = j.candles.map(function (d) { return { o: +d.o, c: +d.c, h: +d.h, l: +d.l }; });
      LIVE = true;
      boxes.forEach(function (b) { b.svg.__w = ''; draw(b); });
    }).catch(function () {});
  } catch (e) {}

function tapeSync(el, frac) { // все бегущие строки баннеров идут с одной скоростью, 30 пикселей в секунду (просьба владельца 14.12.2026)
    if (!el) return; var go = function () { var d = el.offsetWidth * frac; if (d > 0) el.style.animationDuration = (d / 30).toFixed(1) + 's'; };
    go(); if (window.ResizeObserver && !el.__ts) { el.__ts = 1; new ResizeObserver(go).observe(el); }
  }
    function el(n, a) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); return e; }
  function fmt(v) { var d = v >= 100 ? 0 : v >= 10 ? 1 : v >= 1 ? 2 : 3; return v.toLocaleString(lang === 'en' ? 'en-US' : 'de-DE', { minimumFractionDigits: d, maximumFractionDigits: d }); }

  function candles(g, x0, step, bw, y, n, cls) {
    C.forEach(function (d, i) {
      var cx = x0 + i * step + step / 2, col = d.c >= d.o ? '#4fd8a4' : '#ff5d7a';
      var c = el('g', { 'class': 'kc-c' + (cls && i === n - 1 ? ' kc-last' : '') });
      c.appendChild(el('line', { x1: cx, x2: cx, y1: y(d.h), y2: y(d.l), stroke: col, 'stroke-opacity': .5, 'stroke-width': 1.3 }));
      var a = y(Math.max(d.o, d.c)), b = y(Math.min(d.o, d.c));
      c.appendChild(el('rect', { x: cx - bw / 2, y: a, width: bw, height: Math.max(1.5, b - a), fill: col, 'fill-opacity': .5, rx: 1 }));
      c.__pt = [cx, y(d.c), col];
      g.appendChild(c);
    });
  }

  function draw(b) {
    var svg = b.svg, W = svg.clientWidth, H = svg.clientHeight;
    if (!W || !H || svg.__w === W + 'x' + H) return;
    svg.__w = W + 'x' + H;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var axis = LIVE ? 54 : 8, top = H * .1, bot = H * .78, n = C.length, span = W - axis;
    var step = span / n, bw = Math.max(3, step * .6);
    var lo = Infinity, hi = -Infinity;
    C.forEach(function (d) { if (d.l < lo) lo = d.l; if (d.h > hi) hi = d.h; });
    if (!(hi > lo)) hi = lo + 1;
    function y(v) { return bot - (v - lo) / (hi - lo) * (bot - top); }
    // сетка и шкала цены справа
    for (var g = 0; g <= 5; g++) {
      var gy = top + (bot - top) * g / 5;
      svg.appendChild(el('line', { x1: 0, x2: W, y1: gy, y2: gy, stroke: '#b9aeff', 'stroke-opacity': .08 }));
      if (LIVE) { var t = el('text', { x: W - 6, y: gy + 3.5, 'text-anchor': 'end', fill: '#b9aeff', 'fill-opacity': .6, 'font-size': 10, 'font-family': 'JetBrains Mono,ui-monospace,monospace' }); t.textContent = fmt(hi - (hi - lo) * g / 5) + ' €'; svg.appendChild(t); }
    }
    // проплывающие свечи: две копии подряд, сдвиг на ширину одной копии
    var clip = 'kcClip' + Math.random().toString(36).slice(2, 7);
    var defs = el('defs', {}); defs.innerHTML = '<clipPath id="' + clip + '"><rect x="0" y="0" width="' + span + '" height="' + H + '"/></clipPath>' +
      '<radialGradient id="' + clip + 'f"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".35" stop-color="#d9d3ff" stop-opacity=".55"/><stop offset="1" stop-color="#b9aeff" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + clip + 's"><stop offset="0" stop-color="#b9aeff" stop-opacity="0"/><stop offset=".5" stop-color="#e6e1ff" stop-opacity=".2"/><stop offset="1" stop-color="#b9aeff" stop-opacity="0"/></linearGradient>';
    svg.appendChild(defs);
    var view = el('g', { 'clip-path': 'url(#' + clip + ')' });
    var mv = el('g', { 'class': still ? '' : 'kc-move' });
    mv.style.setProperty('--kcw', (-span) + 'px');
    candles(mv, 0, step, bw, y, n, false);
    candles(mv, span, step, bw, y, n, false);
    view.appendChild(mv); svg.appendChild(view);
    b.mv = mv; b.fl = 'url(#' + clip + 'f)';
    // световая полоса
    if (!still) {
      var sw = el('rect', { x: -90, y: 0, width: 90, height: H, fill: 'url(#' + clip + 's)' });
      sw.appendChild(el('animate', { attributeName: 'x', from: -90, to: W, dur: '7s', begin: '1s', repeatCount: 'indefinite' }));
      svg.appendChild(sw);
    }
    // метка последнего курса у шкалы
    if (LIVE) {
      var last = C[n - 1], ly = y(last.c), lc = last.c >= last.o ? '#4fd8a4' : '#ff5d7a';
      svg.appendChild(el('line', { x1: 0, x2: span, y1: ly, y2: ly, stroke: lc, 'stroke-opacity': .45, 'stroke-dasharray': '3 4' }));
      var tag = el('g', { 'class': 'kc-last' });
      tag.appendChild(el('rect', { x: span + 2, y: ly - 8, width: axis - 4, height: 16, rx: 4, fill: lc, 'fill-opacity': .9 }));
      var tt = el('text', { x: span + axis / 2, y: ly + 3.5, 'text-anchor': 'middle', fill: '#0b0820', 'font-size': 10, 'font-weight': 700, 'font-family': 'JetBrains Mono,ui-monospace,monospace' }); tt.textContent = fmt(last.c);
      tag.appendChild(tt); svg.appendChild(tag);
    }
    if (b.cap) b.cap.style.display = LIVE ? 'block' : 'none';
  }

  // вспышки: огонёк на закрытии случайной видимой свечи
  function flash(b) {
    if (!b.mv || document.hidden) return;
    var cs = b.mv.childNodes, W = b.svg.clientWidth; if (!cs.length || !W) return;
    var m = new DOMMatrix(getComputedStyle(b.mv).transform), dx = m.m41 || 0, tries = 8;
    while (tries--) {
      var c = cs[(Math.random() * cs.length) | 0], p = c.__pt; if (!p) continue;
      var x = p[0] + dx; if (x < W * .25 || x > W - 60) continue;
      var f = el('circle', { cx: p[0], cy: p[1], r: 9, fill: b.fl, 'class': 'kc-fl' });
      b.mv.appendChild(f); setTimeout(function () { if (f.parentNode) f.parentNode.removeChild(f); }, 1400);
      return;
    }
  }

  // бегущая строка (14.12.2026, просьба владельца): другие инструменты Kraken — фьючерсы, акции xStocks, золото, EUR/USD,
  // другие криптовалюты; BTC/ETH/XRP остаются только в плашках наверху. Нет данных — строки нет (плашки не повторяем).
  var tapeData = null, tapeWaiters = [];
  function loadTape() {
    fetch('/api/v1/krb-tape').then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      tapeData = d && d.status === 'ok' && d.items && d.items.length ? d.items : null;
      tapeWaiters.forEach(function (f) { f(); });
    }).catch(function () {});
  }
  function fmt(x) {
    var a = Math.abs(x), dg = a >= 1000 ? 0 : a >= 10 ? 2 : 4;
    return x.toLocaleString(document.documentElement.lang || 'ru', { minimumFractionDigits: dg, maximumFractionDigits: dg });
  }
  // процент — по правилам языка страницы, как и цена: ru/de «0,13 %», en «0.13%»
  function pct(x) {
    var lg = (document.documentElement.lang || 'ru').slice(0, 2);
    var n = Math.abs(x).toLocaleString(lg, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return lg === 'en' ? n + '%' : n + '\u00a0%';
  }
  function tape(b) {
    var wrap = document.createElement('div'); wrap.className = 'kc-tape'; wrap.setAttribute('aria-hidden', 'true'); wrap.style.display = 'none';
    var line = document.createElement('div'); wrap.appendChild(line);
    var fx = b.box.querySelector('.krb-facts'); b.box.insertBefore(wrap, fx || null);
    function fill() {
      if (!tapeData) { wrap.style.display = 'none'; return; }
      var parts = tapeData.map(function (it) {
        var cur = it.cur === 'EUR' ? ' €' : it.cur === 'USD' ? ' $' : '';
        var ch = it.change_pct == null ? '' : ' <span class="' + (it.change_pct >= 0 ? 'up' : 'dn') + '">' + (it.change_pct >= 0 ? '▲' : '▼') + ' ' + pct(it.change_pct) + '</span>';
        return '<span><b>' + String(it.label).replace(/[<>&]/g, '') + '</b> ' + fmt(+it.last) + cur + ch + '</span>';
      });
      var h = parts.join('<span>◆</span>');
      line.innerHTML = h + '<span>◆</span>' + h;
      tapeSync(line, 1);
      wrap.style.display = '';
      // скорость постоянная (~30 пикселей в секунду), сколько бы инструментов ни было — плавно и медленно (просьба владельца 14.12.2026)
      var w = line.scrollWidth || 0; if (w > 0) line.style.animationDuration = Math.max(38, Math.round(w / 30)) + 's';
    }
    tapeWaiters.push(fill); fill();
  }
  loadTape(); setInterval(function () { if (!document.hidden) loadTape(); }, 60000);

  var ro = window.ResizeObserver ? new ResizeObserver(function (es) { es.forEach(function (e) { boxes.forEach(function (b) { if (b.svg === e.target) draw(b); }); }); }) : null;
  function attach(box) {
    if (box.__krbChart) return; box.__krbChart = 1;
    var sonar = box.querySelector('svg.krb-sonar'); if (sonar) sonar.style.display = 'none';
    var facts = box.querySelector('.krb-facts');
    if (facts) { facts.classList.add('kc-bottom'); box.appendChild(facts); }
    var svg = el('svg', { 'class': 'krb-chart', 'aria-hidden': 'true', focusable: 'false' });
    var mask = 'linear-gradient(90deg,rgba(0,0,0,.4) 0%,rgba(0,0,0,.75) 45%,#000 80%)';
    svg.style.webkitMaskImage = mask; svg.style.maskImage = mask;
    box.insertBefore(svg, box.firstChild);
    var cap = document.createElement('span'); cap.textContent = CAP; cap.setAttribute('aria-hidden', 'true');
    cap.style.cssText = 'display:none;text-align:right;margin-top:6px;font:10px/1 "JetBrains Mono",ui-monospace,monospace;color:#b9aeff;opacity:.55;pointer-events:none';
    box.appendChild(cap);
    var b = { box: box, svg: svg, cap: cap }; boxes.push(b);
    tape(b);
    if (ro) ro.observe(svg); else draw(b);
    if (!still) setInterval(function () { flash(b); }, 900 + Math.random() * 500);
  }
  function scan() { var bs = document.querySelectorAll('aside.krb'); for (var i = 0; i < bs.length; i++) attach(bs[i]); }
  function start() {
    scan();
    if (window.MutationObserver && document.body) new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

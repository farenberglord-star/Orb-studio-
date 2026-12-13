/* Фон баннера Kraken: бледные свечи справа, растворяются к тексту (вариант B, «да» владельца 13.12.2026).
   С 13.12.2026 свечи живые: месячные XRP/EUR с Kraken через /api/v1/kraken-candles. Пока ответа нет или он пустой —
   рисуется прежний декоративный силуэт без подписи (подпись «XRP/EUR · Kraken» только у настоящих данных).
   Подключается из banners.js и partners.js; находит каждый aside.krb, убирает сонар и рисует свечи под текстом. */
(function () {
  if (window.__krbChart) return; window.__krbChart = 1;
  var NS = 'http://www.w3.org/2000/svg';
  var RAW = [.5, .52, .48, .5, .55, .5, .52, .5, 2.1, 2.3, 3.0, 2.05, 2.1, 2.15, 2.2, 2.25, 3.0, 2.8, 2.7, 2.4, 2.0, 1.6, 1.4, 1.2, 1.25, 1.2, 1.3, 1.05, 1.07, 1.38];
  var C = [], o = .48;
  RAW.forEach(function (c, i) {
    C.push({ o: o, c: c, h: Math.max(o, c) * (1.05 + ((i * 37) % 7) / 40), l: Math.min(o, c) * (0.96 - ((i * 13) % 5) / 50) });
    o = c;
  });
  C[16].h = 3.6; C[10].h = 3.3; C[13].l = 1.2;
  var LIVE = false, svgs = [];
  var lang = (document.documentElement.lang || 'ru').slice(0, 2);
  var CAP = { ru: 'XRP/EUR · по месяцам · Kraken', de: 'XRP/EUR · monatlich · Kraken', en: 'XRP/EUR · monthly · Kraken' }[lang] || 'XRP/EUR · monthly · Kraken';
  try {
    fetch('/api/v1/kraken-candles').then(function (r) { return r.json(); }).then(function (j) {
      if (!j || j.status !== 'ok' || !j.candles || j.candles.length < 6) return;
      C = j.candles.map(function (d) { return { o: +d.o, c: +d.c, h: +d.h, l: +d.l }; });
      LIVE = true;
      svgs.forEach(function (s) { s.__w = ''; draw(s); });
    }).catch(function () {});
  } catch (e) {}
  function el(n, a) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); return e; }
  function draw(svg) {
    var W = svg.clientWidth, H = svg.clientHeight;
    if (!W || !H || svg.__w === W + 'x' + H) return;
    svg.__w = W + 'x' + H;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var x0 = W * .35, x1 = W * .97, top = H * .12, bot = H * .92, n = C.length, step = (x1 - x0) / n, bw = Math.max(3, step * .62);
    var lo = Infinity, hi = -Infinity;
    C.forEach(function (d) { if (d.l < lo) lo = d.l; if (d.h > hi) hi = d.h; });
    if (!(hi > lo)) { hi = lo + 1; }
    function y(v) { return bot - (v - lo) / (hi - lo) * (bot - top); }
    for (var g = 1; g < 6; g++) { var gy = top + (bot - top) * g / 6; svg.appendChild(el('line', { x1: 0, x2: W, y1: gy, y2: gy, stroke: '#b9aeff', 'stroke-opacity': .07 })); }
    for (var j = 6; j < n; j += 6) svg.appendChild(el('line', { x1: x0 + j * step, x2: x0 + j * step, y1: 0, y2: H, stroke: '#b9aeff', 'stroke-opacity': .06 }));
    C.forEach(function (d, i) {
      var cx = x0 + i * step + step / 2, col = d.c >= d.o ? '#4fd8a4' : '#ff5d7a';
      svg.appendChild(el('line', { x1: cx, x2: cx, y1: y(d.h), y2: y(d.l), stroke: col, 'stroke-opacity': .38, 'stroke-width': 1.2 }));
      var a = y(Math.max(d.o, d.c)), b = y(Math.min(d.o, d.c));
      svg.appendChild(el('rect', { x: cx - bw / 2, y: a, width: bw, height: Math.max(1.5, b - a), fill: col, 'fill-opacity': .38, rx: 1 }));
    });
    if (LIVE) {
      var cap = el('text', { x: W - 12, y: H - 8, 'text-anchor': 'end', fill: '#b9aeff', 'fill-opacity': .55, 'font-size': 10, 'font-family': 'JetBrains Mono,ui-monospace,monospace' });
      cap.textContent = CAP; svg.appendChild(cap);
    }
  }
  var ro = window.ResizeObserver ? new ResizeObserver(function (es) { es.forEach(function (e) { draw(e.target); }); }) : null;
  function attach(box) {
    if (box.__krbChart) return; box.__krbChart = 1;
    var sonar = box.querySelector('svg.krb-sonar'); if (sonar) sonar.style.display = 'none';
    var svg = el('svg', { 'class': 'krb-chart', 'aria-hidden': 'true', focusable: 'false' });
    var mask = 'linear-gradient(90deg,transparent 15%,#000 75%)';
    svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;-webkit-mask-image:' + mask + ';mask-image:' + mask;
    box.insertBefore(svg, box.firstChild); svgs.push(svg);
    if (ro) ro.observe(svg); else draw(svg);
  }
  function scan() { var bs = document.querySelectorAll('aside.krb'); for (var i = 0; i < bs.length; i++) attach(bs[i]); }
  function start() {
    scan();
    if (window.MutationObserver && document.body) new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

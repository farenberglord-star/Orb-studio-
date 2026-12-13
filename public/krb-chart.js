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
  var still = false; try { still = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  // Проекция и движение (13.12.2026, просьба владельца): график наклонён в перспективе и медленно «дышит»,
  // по свечам проходит световая полоса, последняя свеча мерцает. Только transform/opacity — размер баннера не меняется.
  if (!still && !document.getElementById('krb-chart-css')) {
    var st = document.createElement('style'); st.id = 'krb-chart-css';
    st.textContent = '@keyframes krbTilt{0%{transform:perspective(800px) rotateY(-20deg) rotateX(6deg) translateX(0)}100%{transform:perspective(800px) rotateY(-8deg) rotateX(2deg) translateX(-2%)}}' +
      '@keyframes krbGrow{from{transform:scaleY(0);opacity:0}to{transform:scaleY(1);opacity:1}}' +
      '@keyframes krbPulse{0%,100%{opacity:.35}50%{opacity:1}}' +
      'svg.krb-chart{transform-origin:85% 50%;animation:krbTilt 14s ease-in-out infinite alternate;will-change:transform}' +
      'svg.krb-chart .c{transform-box:fill-box;transform-origin:50% 100%;animation:krbGrow .7s ease-out both}' +
      'svg.krb-chart .last{animation:krbGrow .7s ease-out both,krbPulse 2.4s ease-in-out 1.5s infinite}' +
      '@media (prefers-reduced-motion:reduce){svg.krb-chart,svg.krb-chart *{animation:none!important}}';
    (document.head || document.documentElement).appendChild(st);
  }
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
      var g = el('g', { 'class': i === n - 1 ? 'c last' : 'c' });
      g.style.animationDelay = (i * 0.04) + 's';
      g.appendChild(el('line', { x1: cx, x2: cx, y1: y(d.h), y2: y(d.l), stroke: col, 'stroke-opacity': .38, 'stroke-width': 1.2 }));
      var a = y(Math.max(d.o, d.c)), b = y(Math.min(d.o, d.c));
      g.appendChild(el('rect', { x: cx - bw / 2, y: a, width: bw, height: Math.max(1.5, b - a), fill: col, 'fill-opacity': .38, rx: 1 }));
      svg.appendChild(g);
    });
    if (!still) {
      var id = 'krbSweep' + Math.random().toString(36).slice(2, 7), defs = el('defs', {});
      defs.innerHTML = '<linearGradient id="' + id + '"><stop offset="0" stop-color="#b9aeff" stop-opacity="0"/><stop offset=".5" stop-color="#d9d3ff" stop-opacity=".22"/><stop offset="1" stop-color="#b9aeff" stop-opacity="0"/></linearGradient>';
      svg.appendChild(defs);
      var sw = el('rect', { x: x0 - 80, y: 0, width: 80, height: H, fill: 'url(#' + id + ')' });
      var an = el('animate', { attributeName: 'x', from: x0 - 80, to: x1 + 20, dur: '6s', begin: '1.6s', repeatCount: 'indefinite' });
      sw.appendChild(an); svg.appendChild(sw);
    }
    if (svg.__cap) svg.__cap.style.display = LIVE ? '' : 'none';
  }
  var ro = window.ResizeObserver ? new ResizeObserver(function (es) { es.forEach(function (e) { draw(e.target); }); }) : null;
  function attach(box) {
    if (box.__krbChart) return; box.__krbChart = 1;
    var sonar = box.querySelector('svg.krb-sonar'); if (sonar) sonar.style.display = 'none';
    var svg = el('svg', { 'class': 'krb-chart', 'aria-hidden': 'true', focusable: 'false' });
    var mask = 'linear-gradient(90deg,transparent 15%,#000 75%)';
    svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;-webkit-mask-image:' + mask + ';mask-image:' + mask;
    box.insertBefore(svg, box.firstChild); svgs.push(svg);
    // Подпись вне наклонного слоя, чтобы не обрезалась; видна только у живых данных.
    var cap = document.createElement('span'); cap.textContent = CAP; cap.setAttribute('aria-hidden', 'true');
    cap.style.cssText = 'position:absolute;right:12px;bottom:3px;font:10px/1 "JetBrains Mono",ui-monospace,monospace;color:#b9aeff;opacity:.5;pointer-events:none;display:none';
    box.appendChild(cap); svg.__cap = cap;
    if (ro) ro.observe(svg); else draw(svg);
  }
  function scan() { var bs = document.querySelectorAll('aside.krb'); for (var i = 0; i < bs.length; i++) attach(bs[i]); }
  function start() {
    scan();
    if (window.MutationObserver && document.body) new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

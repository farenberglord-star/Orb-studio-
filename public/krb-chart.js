/* Фон баннера Kraken: бледные свечи справа, растворяются к тексту (вариант B, «да» владельца 13.12.2026).
   Рисунок декоративный — по форме месячного графика XRP 2024–2026, не живые котировки.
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
  function el(n, a) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); return e; }
  function draw(svg) {
    var W = svg.clientWidth, H = svg.clientHeight;
    if (!W || !H || svg.__w === W + 'x' + H) return;
    svg.__w = W + 'x' + H;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var x0 = W * .35, x1 = W * .97, top = H * .12, bot = H * .92, n = C.length, step = (x1 - x0) / n, bw = Math.max(3, step * .62);
    function y(v) { return bot - (v - .3) / 3.5 * (bot - top); }
    for (var v = 1; v < 4; v += .5) svg.appendChild(el('line', { x1: 0, x2: W, y1: y(v), y2: y(v), stroke: '#b9aeff', 'stroke-opacity': .07 }));
    for (var j = 6; j < n; j += 6) svg.appendChild(el('line', { x1: x0 + j * step, x2: x0 + j * step, y1: 0, y2: H, stroke: '#b9aeff', 'stroke-opacity': .06 }));
    C.forEach(function (d, i) {
      var cx = x0 + i * step + step / 2, col = d.c >= d.o ? '#4fd8a4' : '#ff5d7a';
      svg.appendChild(el('line', { x1: cx, x2: cx, y1: y(d.h), y2: y(d.l), stroke: col, 'stroke-opacity': .38, 'stroke-width': 1.2 }));
      var a = y(Math.max(d.o, d.c)), b = y(Math.min(d.o, d.c));
      svg.appendChild(el('rect', { x: cx - bw / 2, y: a, width: bw, height: Math.max(1.5, b - a), fill: col, 'fill-opacity': .38, rx: 1 }));
    });
  }
  var ro = window.ResizeObserver ? new ResizeObserver(function (es) { es.forEach(function (e) { draw(e.target); }); }) : null;
  function attach(box) {
    if (box.__krbChart) return; box.__krbChart = 1;
    var sonar = box.querySelector('svg.krb-sonar'); if (sonar) sonar.style.display = 'none';
    var svg = el('svg', { 'class': 'krb-chart', 'aria-hidden': 'true', focusable: 'false' });
    var mask = 'linear-gradient(90deg,transparent 15%,#000 75%)';
    svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;-webkit-mask-image:' + mask + ';mask-image:' + mask;
    box.insertBefore(svg, box.firstChild);
    if (ro) ro.observe(svg); else draw(svg);
  }
  function scan() { var bs = document.querySelectorAll('aside.krb'); for (var i = 0; i < bs.length; i++) attach(bs[i]); }
  function start() {
    scan();
    if (window.MutationObserver && document.body) new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

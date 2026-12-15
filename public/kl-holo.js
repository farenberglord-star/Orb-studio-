/* Фон баннера Klarna: карусель лазерных 3D-голограмм зданий финансового мира (15.12.2026, просьба владельца;
   заменила купюру «100» и проектор со значками от 14.12.2026). Модели — public/kl-banks.js: министерства финансов США, России,
   Германии, Японии и крупнейшие банки мира. Здание медленно поворачивается, «печатается» лучом снизу вверх, держится и гаснет.
   Голограмма стоит над строкой магазинов и ничего не перекрывает. Логотипы банков не рисуются: только название обычным шрифтом.
   Плашки .klb-facts переносятся в самый низ баннера и становятся компактнее. Подключается из partners.js и banners.js. */
(function () {
  if (window.__klHolo) return; window.__klHolo = 1;
  var still = false; try { still = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var lang = (document.documentElement.lang || 'ru').slice(0, 2); if (lang !== 'de' && lang !== 'en') lang = lang === 'ru' ? 'ru' : 'en';
  var PINK = '255,179,199', CYAN = '140,235,255', SCENE = 9;
  var SHOPS = ['eBay', 'Temu', 'Kaufland.de', 'MediaMarkt'], BANKS = ['Sparkasse', 'Deutsche Bank', 'Postbank'];
  var CHIPS = { ru: ['Klarna на кассе', 'счёт в вашем банке', 'магазины и банки — примеры, не партнёры Orb Studio'], de: ['Klarna an der Kasse', 'Konto bei deiner Bank', 'Shops und Banken sind Beispiele, keine Partner von Orb Studio'], en: ['Klarna at checkout', 'account at your bank', 'shops and banks are examples, not Orb Studio partners'] }[lang];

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

  // модели зданий грузятся отдельным файлом; пока их нет — фон пустой
  if (!window.KL_BANKS && !document.querySelector('script[src="/kl-banks.js"]')) { var ks = document.createElement('script'); ks.src = '/kl-banks.js'; ks.async = true; ks.onload = function () { if (still) boxes.forEach(function (b) { frame(b, 0); }); }; (document.head || document.documentElement).appendChild(ks); }
  // радиус и высота каждой модели — чтобы масштаб не прыгал при повороте
  function dims(mo) {
    if (mo.d) return mo.d; var r = 0, h = 0;
    mo.seg.forEach(function (q) { r = Math.max(r, Math.hypot(q[0], q[2]), Math.hypot(q[3], q[5])); h = Math.max(h, q[1], q[4]); });
    return (mo.d = { r: r, h: h });
  }
  function building(g, W, H, s, ground, narrow, capY) {
    var list = window.KL_BANKS; if (!list || !list.length) return null;
    var k = Math.floor(s / SCENE), t = s % SCENE, mo = list[k % list.length], d = dims(mo);
    // область голограммы: правая часть баннера над строкой магазинов
    var x0 = narrow ? W * .38 : W * .46, x1 = W * .97, top = 30, areaW = x1 - x0, areaH = Math.max(40, ground - top - 6);
    var sc = Math.min(areaW / (2 * d.r * 1.08), areaH / (d.h * 1.06 + d.r * .35)), cx = (x0 + x1) / 2;
    var yaw = still ? -.55 : -.55 + Math.sin(s * .22) * .45 + t * .03, cy = Math.cos(yaw), sy = Math.sin(yaw), tilt = .22, ct = Math.cos(tilt), st = Math.sin(tilt);
    var cam = d.r * 5, oy = ground - d.r * st * .9 * sc * 1.25; // передний край при наклоне не опускается ниже земли
    function P(x, y, z) {
      var X = x * cy + z * sy, Z = -x * sy + z * cy;           // поворот вокруг вертикали
      var Y = y * ct - Z * st * .0, Zd = Z * ct;              // лёгкий взгляд сверху даёт сдвиг по глубине
      var f = cam / (cam - Zd);
      return [cx + X * sc * f, oy - (Y * sc - Z * st * sc * .9) * f, Zd];
    }
    var rev = still ? 1 : Math.min(1, t / 2.2), fade = still ? 1 : (t > SCENE - .9 ? (SCENE - t) / .9 : 1);
    var flick = .92 + .08 * Math.sin(s * 37) * Math.sin(s * 13), base = (narrow ? .5 : 1) * fade * flick;
    var hCut = d.h * rev + .001, glitch = !still && t > SCENE - .9 ? (Math.random() - .5) * 5 * (1 - fade) : 0;
    // излучатель на земле: эллипс под зданием
    var e = P(0, 0, 0);
    g.strokeStyle = 'rgba(' + PINK + ',' + (.5 * base).toFixed(2) + ')'; g.lineWidth = 1.1;
    g.beginPath(); g.ellipse(cx, oy, d.r * sc * 1.02, d.r * sc * st * .9, 0, 0, 7); g.stroke();
    g.strokeStyle = 'rgba(' + CYAN + ',' + (.25 * base).toFixed(2) + ')';
    g.beginPath(); g.ellipse(cx, oy, d.r * sc * .7, d.r * sc * st * .6, 0, 0, 7); g.stroke();
    // линии: контур (розовый с ореолом) и окна (голубые, тоньше); дальние грани бледнее
    var paths = [[], [], [], []];
    for (var i = 0; i < mo.seg.length; i++) {
      var q = mo.seg[i], ya = q[1], yb = q[4]; if (Math.min(ya, yb) > hCut) continue;
      var xa = q[0], za = q[2], xb = q[3], zb = q[5];
      if (Math.max(ya, yb) > hCut) { var u = (hCut - ya) / (yb - ya); xb = xa + (xb - xa) * u; zb = za + (zb - za) * u; yb = hCut; }
      var A = P(xa, ya, za), Bp = P(xb, yb, zb), far = (A[2] + Bp[2]) / 2 < 0 ? 1 : 0;
      paths[q[6] * 2 + far].push(A[0] + glitch, A[1], Bp[0] + glitch, Bp[1]);
    }
    function draw(arr, col, a, w, blur) {
      if (!arr.length) return; g.strokeStyle = 'rgba(' + col + ',' + a.toFixed(2) + ')'; g.lineWidth = w; g.shadowBlur = blur; g.beginPath();
      for (var j = 0; j < arr.length; j += 4) { g.moveTo(arr[j], arr[j + 1]); g.lineTo(arr[j + 2], arr[j + 3]); } g.stroke();
    }
    g.save(); g.lineCap = 'round'; g.shadowColor = 'rgba(' + PINK + ',.9)';
    draw(paths[3], CYAN, .16 * base, .6, 0); draw(paths[2], CYAN, .38 * base, .7, 0);
    draw(paths[1], PINK, .35 * base, 1.1, 6); draw(paths[0], PINK, .9 * base, 1.6, 12);
    draw(paths[0], '255,245,250', .5 * base, .6, 0);
    g.restore();
    // лазерная линия печати
    if (rev < 1) {
      var ly = oy - hCut * sc, lg = g.createLinearGradient(cx - d.r * sc, 0, cx + d.r * sc, 0);
      lg.addColorStop(0, 'rgba(' + CYAN + ',0)'); lg.addColorStop(.5, 'rgba(255,255,255,' + (.9 * base).toFixed(2) + ')'); lg.addColorStop(1, 'rgba(' + CYAN + ',0)');
      g.fillStyle = lg; g.fillRect(cx - d.r * sc * 1.1, ly - 1, d.r * sc * 2.2, 2);
    }
    // строки развёртки
    g.fillStyle = 'rgba(14,6,12,.16)';
    for (var yy = top + Math.floor(s * 20) % 3; yy < ground; yy += 3) g.fillRect(x0, yy, areaW, 1);
    // подпись: название здания обычным шрифтом, справа вверху
    g.font = '600 ' + (narrow ? 9.5 : 11) + 'px "JetBrains Mono",ui-monospace,monospace'; g.textAlign = 'right'; g.textBaseline = 'top';
    g.fillStyle = 'rgba(255,214,226,' + (.9 * base * Math.min(1, rev * 1.5)).toFixed(2) + ')';
    var nm = mo.name[lang].toUpperCase();
    if (narrow && capY) { // телефон: две строки справа от кнопки, где свободно
      var parts = nm.split(' · '); g.textBaseline = 'middle';
      g.fillText(parts[0], x1 - 4, capY - 6); if (parts[1]) g.fillText(parts.slice(1).join(' · '), x1 - 4, capY + 7);
      return true;
    }
    g.fillText(nm, x1 - 4, 10);
    // точки карусели
    for (i = 0; i < list.length; i++) { g.fillStyle = 'rgba(' + PINK + ',' + ((i === k % list.length ? .9 : .25) * (narrow ? .6 : 1)) + ')'; g.beginPath(); g.arc(x1 - 4 - (list.length - 1 - i) * 8, 26, i === k % list.length ? 2.2 : 1.5, 0, 7); g.fill(); }
    return true;
  }
  var boxes = [];
  function frame(b, now) {
    var cv = b.cv, W = cv.clientWidth, H = cv.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
    if (!W || !H) return;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    var g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    // земля голограммы — над строкой магазинов
    var ground = b.strip ? b.strip.offsetTop - 10 : H * .6;
    var go = b.box.querySelector('.klb-go'), capY = go ? go.offsetTop + go.offsetHeight / 2 : 0;
    building(g, W, H, still ? 4 : now / 1000, Math.min(ground, H - 20), W < 460, capY);
  }
  function tapeSync(el, frac) { // все бегущие строки баннеров идут с одной скоростью, 30 пикселей в секунду (просьба владельца 14.12.2026)
    if (!el) return; var go = function () { var d = el.offsetWidth * frac; if (d > 0) el.style.animationDuration = (d / 30).toFixed(1) + 's'; };
    go(); if (window.ResizeObserver && !el.__ts) { el.__ts = 1; new ResizeObserver(go).observe(el); }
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
    var b = { box: box, cv: cv, strip: strip }; boxes.push(b); if (io) io.observe(cv);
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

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
  function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  // лазерная 3D-голограмма здания (15.12.2026): наезд камеры крупным планом, бегущая лазерная плоскость, лучи проектора,
  // светящиеся узлы и лёгкое двоение розового и голубого. Всё рисуется только в правой части над строкой магазинов.
  function building(g, W, H, s, ground, narrow, capY) {
    var list = window.KL_BANKS; if (!list || !list.length) return null;
    var k = Math.floor(s / SCENE), t = s % SCENE, mo = list[k % list.length], d = dims(mo);
    var x0 = narrow ? W * .34 : W * .47, x1 = W, top = 4, areaW = x1 - x0, areaH = Math.max(40, ground - top - 4);
    var fit = Math.min(areaW * .92 / (2 * d.r * 1.05), areaH / (d.h * 1.02 + d.r * .4));
    // наезд: от общего плана к крупному, фокус плавно поднимается по фасаду
    var zt = still ? .5 : ease((t - .4) / (SCENE - 1.4)), zoom = 1 + .85 * zt, sc = fit * zoom;
    var fy = d.h * (.38 + .3 * zt), cx = (x0 + x1) / 2 + (narrow ? 0 : areaW * .02), ay = top + areaH * (.62 - .1 * zt);
    var yaw = still ? -.55 : -.62 + Math.sin(s * .2) * .38 + t * .045, cY = Math.cos(yaw), sY = Math.sin(yaw), st = Math.sin(.24);
    var cam = d.r * 4.2;
    function P(x, y, z) {
      var X = x * cY + z * sY, Z = -x * sY + z * cY, f = cam / (cam - Z * zoom * .55);
      return [cx + X * sc * f, ay - ((y - fy) * sc - Z * st * sc) * f, Z];
    }
    var rev = still ? 1 : Math.min(1, t / 2.4), fade = still ? 1 : (t > SCENE - .9 ? (SCENE - t) / .9 : 1);
    var flick = .93 + .07 * Math.sin(s * 37) * Math.sin(s * 13), base = (narrow ? .5 : 1) * fade * flick;
    var hCut = d.h * rev + .001, glitch = !still && t > SCENE - .9 ? (Math.random() - .5) * 6 * (1 - fade) : 0;
    g.save(); g.beginPath(); g.rect(x0, 0, areaW, ground); g.clip();
    // излучатель и пол-сетка под зданием
    var gc = P(0, 0, 0);
    g.strokeStyle = 'rgba(' + PINK + ',' + (.45 * base).toFixed(2) + ')'; g.lineWidth = 1.1;
    g.beginPath(); g.ellipse(gc[0], gc[1], d.r * sc * 1.05, d.r * sc * st * 1.05, 0, 0, 7); g.stroke();
    g.strokeStyle = 'rgba(' + CYAN + ',' + (.14 * base).toFixed(2) + ')'; g.lineWidth = .6; g.beginPath();
    for (var gi = -4; gi <= 4; gi++) { var A0 = P(gi * d.r / 4, 0, -d.r), A1 = P(gi * d.r / 4, 0, d.r), B0 = P(-d.r, 0, gi * d.r / 4), B1 = P(d.r, 0, gi * d.r / 4);
      g.moveTo(A0[0], A0[1]); g.lineTo(A1[0], A1[1]); g.moveTo(B0[0], B0[1]); g.lineTo(B1[0], B1[1]); }
    g.stroke();
    // отрезки модели по слоям: контур / детали × ближние / дальние; узлы контура для свечения
    var paths = [[], [], [], []], nodes = [], minX = 1e9, maxX = -1e9, topPts = [];
    for (var i = 0; i < mo.seg.length; i++) {
      var q = mo.seg[i], ya = q[1], yb = q[4]; if (Math.min(ya, yb) > hCut) continue;
      var xa = q[0], za = q[2], xb = q[3], zb = q[5];
      if (Math.max(ya, yb) > hCut) { var u = (hCut - ya) / (yb - ya); xb = xa + (xb - xa) * u; zb = za + (zb - za) * u; yb = hCut; }
      var A = P(xa, ya, za), Bp = P(xb, yb, zb), far = (A[2] + Bp[2]) / 2 < -d.r * .15 ? 1 : 0;
      paths[q[6] * 2 + far].push(A[0] + glitch, A[1], Bp[0] + glitch, Bp[1]);
      if (!q[6]) { if (i % 3 === 0) nodes.push(A); minX = Math.min(minX, A[0], Bp[0]); maxX = Math.max(maxX, A[0], Bp[0]);
        if (ya >= d.h * .85 || yb >= d.h * .85) topPts.push(ya > yb ? A : Bp); }
    }
    function draw(arr, col, a, w, blur, dx) {
      if (!arr.length || a <= 0) return; g.strokeStyle = 'rgba(' + col + ',' + a.toFixed(2) + ')'; g.lineWidth = w; g.shadowBlur = blur; g.beginPath();
      dx = dx || 0; for (var j = 0; j < arr.length; j += 4) { g.moveTo(arr[j] + dx, arr[j + 1]); g.lineTo(arr[j + 2] + dx, arr[j + 3]); } g.stroke();
    }
    // лучи проектора от излучателя к верхушке
    if (topPts.length) { var em = P(0, 0, 0); g.lineWidth = .7; g.shadowBlur = 0;
      for (var r = 0; r < topPts.length; r += Math.max(1, Math.floor(topPts.length / 6))) {
        var tp = topPts[r], lgr = g.createLinearGradient(em[0], em[1], tp[0], tp[1]);
        lgr.addColorStop(0, 'rgba(' + PINK + ',' + (.3 * base).toFixed(2) + ')'); lgr.addColorStop(1, 'rgba(' + PINK + ',0)');
        g.strokeStyle = lgr; g.beginPath(); g.moveTo(em[0], em[1]); g.lineTo(tp[0], tp[1]); g.stroke(); } }
    g.lineCap = 'round'; g.shadowColor = 'rgba(' + PINK + ',.9)';
    draw(paths[3], CYAN, .14 * base, .55, 0); draw(paths[2], CYAN, .42 * base, .7, 0);
    draw(paths[1], PINK, .32 * base, 1, 5);
    draw(paths[0], CYAN, .35 * base, 1, 0, -1.2); draw(paths[0], PINK, .85 * base, 1.7, 14, .6); // двоение голограммы
    draw(paths[0], '255,246,250', .6 * base, .6, 0);
    // узлы: мерцающие точки на рёбрах
    g.shadowBlur = 8;
    for (i = 0; i < nodes.length; i++) { var nA = (.4 + .6 * Math.abs(Math.sin(s * 2.3 + i * 1.7))) * .8 * base;
      g.fillStyle = 'rgba(255,240,248,' + nA.toFixed(2) + ')'; g.fillRect(nodes[i][0] - 1, nodes[i][1] - 1, 2, 2); }
    g.shadowBlur = 0;
    // бегущая лазерная плоскость: вертикальная полоса света проходит по зданию
    if (rev >= 1 && maxX > minX) {
      var sw = minX + (maxX - minX) * ((s * .35) % 1.4) / 1.2;
      if (sw < maxX + 10) { var lp = g.createLinearGradient(sw - 22, 0, sw + 4, 0);
        lp.addColorStop(0, 'rgba(' + CYAN + ',0)'); lp.addColorStop(.85, 'rgba(' + CYAN + ',' + (.16 * base).toFixed(2) + ')'); lp.addColorStop(1, 'rgba(255,255,255,' + (.55 * base).toFixed(2) + ')');
        g.fillStyle = lp; g.fillRect(sw - 22, top, 26, ground - top); }
    }
    // лазерная линия печати снизу вверх
    if (rev < 1) {
      var lyp = P(0, hCut, 0)[1], lg = g.createLinearGradient(x0, 0, x1, 0);
      lg.addColorStop(0, 'rgba(' + CYAN + ',0)'); lg.addColorStop(.5, 'rgba(255,255,255,' + (.95 * base).toFixed(2) + ')'); lg.addColorStop(1, 'rgba(' + CYAN + ',0)');
      g.fillStyle = lg; g.fillRect(x0, lyp - 1, areaW, 2);
      g.fillStyle = 'rgba(' + PINK + ',' + (.08 * base).toFixed(2) + ')'; g.fillRect(x0, lyp, areaW, 10);
    }
    // строки развёртки
    g.fillStyle = 'rgba(14,6,12,.14)';
    for (var yy = top + Math.floor(s * 20) % 3; yy < ground; yy += 3) g.fillRect(x0, yy, areaW, 1);
    g.restore();
    // подпись: название здания обычным шрифтом, справа вверху
    g.font = '600 ' + (narrow ? 9.5 : 11) + 'px "JetBrains Mono",ui-monospace,monospace'; g.textAlign = 'right'; g.textBaseline = 'top';
    g.fillStyle = 'rgba(255,214,226,' + (.92 * (narrow ? .8 : 1) * fade * Math.min(1, rev * 1.5)).toFixed(2) + ')';
    g.shadowColor = 'rgba(10,6,20,.9)'; g.shadowBlur = 6;
    var nm = mo.name[lang].toUpperCase();
    if (narrow && capY) {
      var parts = nm.split(' · '); g.textBaseline = 'middle';
      g.fillText(parts[0], W * .97 - 4, capY - 6); if (parts[1]) g.fillText(parts.slice(1).join(' · '), W * .97 - 4, capY + 7);
      g.shadowBlur = 0; return true;
    }
    g.fillText(nm, W * .97 - 4, 10); g.shadowBlur = 0;
    for (i = 0; i < list.length; i++) { g.fillStyle = 'rgba(' + PINK + ',' + (i === k % list.length ? .9 : .25) + ')'; g.beginPath(); g.arc(W * .97 - 4 - (list.length - 1 - i) * 8, 26, i === k % list.length ? 2.2 : 1.5, 0, 7); g.fill(); }
    return true;
  }
  // ночной мегаполис вдалеке (15.12.2026, просьба владельца): два слоя силуэтов небоскрёбов с окнами и дымка у горизонта.
  // Рисуется один раз на размер баннера в отдельный холст; слева бледнее, чтобы не мешать тексту. Несколько окон медленно мерцают.
  function rnd(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function cityBake(b, W, H, ground, dpr) {
    var key = W + 'x' + H + 'x' + ground + 'x' + dpr; if (b.cityKey === key) return b.city;
    var c = document.createElement('canvas'); c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
    var g = c.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    var R = rnd(20261215), tw = [], top = Math.max(24, ground * .18);
    // дымка над горизонтом
    var haze = g.createLinearGradient(0, ground - (ground - top) * .9, 0, ground);
    haze.addColorStop(0, 'rgba(120,80,170,0)'); haze.addColorStop(1, 'rgba(150,90,170,.22)');
    g.fillStyle = haze; g.fillRect(0, top, W, ground - top);
    [[.55, 'rgba(40,34,78,.85)', 4, .1], [1, 'rgba(18,14,40,.95)', 7, .18]].forEach(function (L, li) {
      var x = -10;
      while (x < W + 10) {
        var bw = (8 + R() * 22) * (li ? 1.3 : 1), bh = (ground - top) * L[0] * (.25 + R() * .75 * (R() < .15 ? 1.15 : .8));
        bh = Math.min(bh, ground - top);
        var y = ground - bh; g.fillStyle = L[1]; g.fillRect(x, y, bw, bh);
        if (R() < .25) { g.fillRect(x + bw / 2 - 1, y - bh * .12, 2, bh * .12); } // шпиль
        if (R() < .3) { g.fillRect(x + bw * .15, y - 4, bw * .7, 4); }          // уступ
        // окна
        for (var wy = y + 4; wy < ground - 3; wy += L[2]) for (var wx = x + 2; wx < x + bw - 2; wx += L[2] * .8) {
          var r = R(); if (r > L[3]) continue;
          var col = r < L[3] * .55 ? '255,214,150' : r < L[3] * .8 ? '140,235,255' : '255,179,199';
          g.fillStyle = 'rgba(' + col + ',' + (li ? .55 : .3) + ')'; g.fillRect(wx, wy, li ? 1.6 : 1.1, li ? 1.6 : 1.1);
          if (li && R() < .04 && tw.length < 40) tw.push([wx, wy, col, R() * 6.28]);
        }
        // красный огонёк на крыше высоких зданий
        if (li && bh > (ground - top) * .55) tw.push([x + bw / 2 - 1, y - 2, '255,80,90', R() * 6.28, 1]);
        x += bw + (li ? R() * 6 : R() * 3);
      }
    });
    // слева бледнее: под заголовком и кнопкой город почти не виден
    g.globalCompositeOperation = 'destination-in';
    var m = g.createLinearGradient(0, 0, W, 0); m.addColorStop(0, 'rgba(0,0,0,.35)'); m.addColorStop(W < 460 ? .9 : .45, 'rgba(0,0,0,1)'); m.addColorStop(1, 'rgba(0,0,0,1)');
    g.fillStyle = m; g.fillRect(0, 0, W, H);
    b.city = c; b.cityTw = tw; b.cityKey = key; return c;
  }
  function city(b, g, W, H, ground, s, dpr) {
    var c = cityBake(b, W, H, ground, dpr); g.drawImage(c, 0, 0, W, H);
    (b.cityTw || []).forEach(function (w) { // мерцание: часть окон гаснет и загорается, огоньки на крышах мигают
      var a = w[4] ? (Math.sin(s * 2 + w[3]) > .6 ? .8 : .1) : (.5 + .5 * Math.sin(s * .5 + w[3])) * .7;
      g.fillStyle = 'rgba(' + w[2] + ',' + a.toFixed(2) + ')'; g.fillRect(w[0], w[1], w[4] ? 2 : 1.6, w[4] ? 2 : 1.6);
    });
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
    city(b, g, W, H, Math.min(ground, H - 20), still ? 4 : now / 1000, dpr);
    // голограмма рисуется в отдельный холст и плавно гаснет к левому краю своей области (без резкого среза при наезде)
    var hc = b.hc || (b.hc = document.createElement('canvas')); if (hc.width !== cv.width || hc.height !== cv.height) { hc.width = cv.width; hc.height = cv.height; }
    var h2 = hc.getContext('2d'); h2.setTransform(dpr, 0, 0, dpr, 0, 0); h2.globalCompositeOperation = 'source-over'; h2.clearRect(0, 0, W, H);
    var ok = building(h2, W, H, still ? 4 : now / 1000, Math.min(ground, H - 20), W < 460, capY);
    if (ok) {
      var fx0 = W < 460 ? W * .34 : W * .47, fm = h2.createLinearGradient(fx0, 0, fx0 + Math.min(90, W * .1), 0);
      fm.addColorStop(0, 'rgba(0,0,0,0)'); fm.addColorStop(1, 'rgba(0,0,0,1)');
      h2.globalCompositeOperation = 'destination-in'; h2.fillStyle = fm; h2.fillRect(0, 0, W, H); h2.globalCompositeOperation = 'source-over';
      g.drawImage(hc, 0, 0, W, H);
    }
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

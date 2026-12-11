/* lazy3d.js — 3D-голограммы грузятся, когда страница уже открылась и человек долистал до них (11.12.2026).
   До этого three.js (~600 КБ) и модули голограмм грузились сразу и тормозили первый показ страницы на телефоне.
   Lazy3D(target, scripts, start, fail): scripts — список адресов по порядку ('three' = three.js r128 с cdnjs);
   start() вызывается после загрузки; fail() — если скрипт не загрузился (страница остаётся без 3D, как и было без WebGL). */
(function () {
  "use strict";
  var THREE_URL = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js", cache = {};
  function load(src) {
    if (src === "three") { if (window.THREE) return Promise.resolve(); src = THREE_URL; }
    return cache[src] || (cache[src] = new Promise(function (ok, bad) {
      var s = document.createElement("script"); s.src = src; s.async = false; s.onload = ok; s.onerror = bad; document.head.appendChild(s);
    }));
  }
  // после события load, небольшой паузы и свободной минуты браузера — чтобы не мешать первому показу
  function whenCalm(cb) {
    var go = function () { (window.requestIdleCallback || function (f) { setTimeout(f, 1); })(cb, { timeout: 2000 }); };
    if (document.readyState === "complete") setTimeout(go, 1200); else window.addEventListener("load", function () { setTimeout(go, 1200); }, { once: true });
  }
  window.Lazy3D = function (target, scripts, start, fail) {
    var fired = false;
    function run() {
      if (fired) return; fired = true;
      scripts.reduce(function (p, s) { return p.then(function () { return load(s); }); }, Promise.resolve())
        .then(function () { start && start(); }, function () { fail && fail(); });
    }
    var obs = target; // скрытый блок не виден наблюдателю — смотрим на ближайшего видимого родителя
    while (obs && !(obs.offsetWidth || obs.offsetHeight)) obs = obs.parentElement;
    if (!obs || !("IntersectionObserver" in window)) { whenCalm(run); return; }
    var io = new IntersectionObserver(function (es) {
      for (var i = 0; i < es.length; i++) if (es[i].isIntersecting) { io.disconnect(); whenCalm(run); return; }
    }, { rootMargin: "300px 0px" });
    io.observe(obs);
  };
})();

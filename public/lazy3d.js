/* lazy3d.js — 3D-голограммы грузятся, когда страница уже открылась, человек долистал до них и начал что-то делать (или через 8 с) (11.12.2026).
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
  // Запуск — по первому действию человека (касание, колесо или движение мыши, клавиша; событие scroll браузер шлёт и сам) или через 8 с после загрузки страницы.
  // 11.12.2026: при запуске через 1,2 с голограмма крутилась прямо во время замера скорости (TBT 75–84 с у Lighthouse).
  var acted = false, waiters = [];
  ["pointerdown", "touchstart", "wheel", "keydown", "mousemove"].forEach(function (ev) {
    window.addEventListener(ev, function () { if (acted) return; acted = true; var w = waiters; waiters = []; w.forEach(function (f) { f(); }); }, { passive: true, once: true });
  });
  function whenCalm(cb) {
    var done = false, go = function () { if (done) return; done = true; (window.requestIdleCallback || function (f) { setTimeout(f, 1); })(cb, { timeout: 1500 }); };
    if (acted) return go();
    waiters.push(go);
    var later = function () { setTimeout(go, 8000); };
    if (document.readyState === "complete") later(); else window.addEventListener("load", later, { once: true });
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

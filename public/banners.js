// Ротация заголовков реферальных баннеров Kraken, Starlink и Klarna.
// Заголовок раздела остаётся в наборе, к нему добавляются общие варианты; при открытии — случайный, дальше смена каждые 15 с.
(function () {
  var lang = (document.documentElement.lang || 'ru').slice(0, 2);
  var POOL = {
    klb: {
      ru: [
        'Купи сейчас — плати позже. <b>Klarna</b>',
        'Оплата через 30 дней. <b>Klarna</b>',
        'Частями — и вовремя. <b>Klarna</b>'
      ],
      de: [
        'Jetzt kaufen, später zahlen. <b>Klarna</b>',
        'In 30 Tagen bezahlen. <b>Klarna</b>',
        'In Raten — und pünktlich. <b>Klarna</b>'
      ],
      en: [
        'Buy now, pay later. <b>Klarna</b>',
        'Pay in 30 days. <b>Klarna</b>',
        'In parts — and on time. <b>Klarna</b>'
      ]
    },
    krb: {
      ru: [
        'Курсы радара — с <b>Kraken</b>',
        'Биткоин за евро. <b>Kraken</b>',
        'С 2011 года. <b>Kraken</b>'
      ],
      de: [
        'Radar-Kurse von <b>Kraken</b>',
        'Bitcoin mit Euro. <b>Kraken</b>',
        'Seit 2011. <b>Kraken</b>'
      ],
      en: [
        'Radar prices from <b>Kraken</b>',
        'Bitcoin with euro. <b>Kraken</b>',
        'Since 2011. <b>Kraken</b>'
      ]
    },
    slb: {
      ru: [
        'Интернет с любой точки планеты. <b>STARLINK</b>',
        'Без кабеля — дома и в дороге. <b>STARLINK</b>',
        'Антенна, розетка — онлайн. <b>STARLINK</b>'
      ],
      de: [
        'Internet überall auf der Welt. <b>STARLINK</b>',
        'Ohne Kabel — zu Hause und unterwegs. <b>STARLINK</b>',
        'Antenne, Steckdose — online. <b>STARLINK</b>'
      ],
      en: [
        'Internet anywhere on the planet. <b>STARLINK</b>',
        'No cable — at home and on the road. <b>STARLINK</b>',
        'A dish, a socket — online. <b>STARLINK</b>'
      ]
    }
  };
  var reduce = false;
  try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  function setup(cls) {
    var list = (POOL[cls] && (POOL[cls][lang] || POOL[cls].ru)) || [];
    document.querySelectorAll('aside.' + cls + ' h3').forEach(function (h, i) {
      var own = h.innerHTML.trim();
      var pool = [own].concat(list.filter(function (x) { return x.replace(/<[^>]+>/g, '') !== own.replace(/<[^>]+>/g, ''); }));
      if (pool.length < 2) return;
      var k = Math.floor(Math.random() * pool.length);
      h.innerHTML = pool[k];
      h.style.transition = 'opacity .45s ease';
      if (reduce) return;
      setTimeout(function () {
        setInterval(function () {
          if (document.hidden) return;
          h.style.opacity = '0';
          setTimeout(function () { k = (k + 1) % pool.length; h.innerHTML = pool[k]; h.style.opacity = '1'; }, 450);
        }, 15000);
      }, i * 2500); // баннеры на одной странице меняются не одновременно
    });
  }
  function run() { setup('krb'); setup('slb'); setup('klb'); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();

// Фон с графиком для баннеров Kraken (13.12.2026)
(function () { if (document.querySelector('script[src="/krb-chart.js"]')) return; var s = document.createElement('script'); s.src = '/krb-chart.js'; s.defer = true; document.head.appendChild(s); })();
(function () { if (document.querySelector('script[src="/kl-holo.js"]')) return; var s = document.createElement('script'); s.src = '/kl-holo.js'; s.defer = true; document.head.appendChild(s); })();
(function () { if (document.querySelector('script[src="/sl-globe.js"]')) return; var s = document.createElement('script'); s.src = '/sl-globe.js'; s.defer = true; document.head.appendChild(s); })();

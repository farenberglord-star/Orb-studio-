/* Компактные баннеры Kraken и Starlink в стиле главной (11.12.2026). На странице: <div class="orb-partners" data-from="ИМЯ"></div>
   (+ <link rel="stylesheet" href="/partners.css"> и <script src="/partners.js" defer></script>). Язык — data-lang или <html lang>. Клики считает /go/… как раньше. */
(function () {
  var T = {
    ru: { eye: "Партнёр Orb Studio · реферальная ссылка", kh: 'Торгуй на <b>Kraken</b> — бирже, с которой наш радар берёт котировки', ks: "Купить биткоин за евро, Kraken Pro, стейкинг. Лицензия MiCA в ЕС.", kg: "Открыть счёт на Kraken ↗", code: "код", kn: "Orb Studio может получить вознаграждение. Не инвестиционный совет: криптоактивы волатильны.",
      sh: 'Новости — с любой точки планеты. Интернет <b>STARLINK</b> — тоже', ss: "Спутниковый интернет для дома, дачи и поездок — там, где нет кабеля.", sg: "Подключить Starlink ↗", sn: "Orb Studio может получить вознаграждение. Условия — на starlink.com.", copied: "скопировано" },
    de: { eye: "Partner von Orb Studio · Empfehlungslink", kh: 'Handeln auf <b>Kraken</b> – der Börse, von der unser Radar die Kurse holt', ks: "Bitcoin mit Euro kaufen, Kraken Pro, Staking. EU-Lizenz nach MiCA.", kg: "Konto bei Kraken eröffnen ↗", code: "Code", kn: "Orb Studio kann eine Provision erhalten. Keine Anlageberatung: Kryptowerte schwanken stark.",
      sh: 'Nachrichten von überall auf der Welt. Internet von <b>STARLINK</b> auch', ss: "Satelliten-Internet für Zuhause, Garten und Reisen – wo kein Kabel liegt.", sg: "Starlink bestellen ↗", sn: "Orb Studio kann eine Provision erhalten. Bedingungen auf starlink.com.", copied: "kopiert" },
    en: { eye: "Orb Studio partner · referral link", kh: 'Trade on <b>Kraken</b> — the exchange our radar takes its prices from', ks: "Buy bitcoin with euro, Kraken Pro, staking. EU licence under MiCA.", kg: "Open a Kraken account ↗", code: "code", kn: "Orb Studio may earn a reward. Not investment advice: crypto assets are volatile.",
      sh: 'News from anywhere on the planet. <b>STARLINK</b> internet too', ss: "Satellite internet for home, cabin and travel — where there is no cable.", sg: "Get Starlink ↗", sn: "Orb Studio may earn a reward. Terms on starlink.com.", copied: "copied" } };
  var SONAR = '<svg class="krb-sonar" viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="#b9aeff"><circle cx="100" cy="100" r="30" stroke-opacity=".5"/><circle cx="100" cy="100" r="55" stroke-opacity=".35"/><circle cx="100" cy="100" r="80" stroke-opacity=".22"/><circle cx="100" cy="100" r="98" stroke-opacity=".12"/></g><path d="M100 100 L100 2 A98 98 0 0 1 185 51 Z" fill="#b9aeff" fill-opacity=".14"/></svg>';
  var ORBIT = '<svg class="slb-orbit" viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="34" fill="#c9d4e6" fill-opacity=".10" stroke="#c9d4e6" stroke-opacity=".5"/><ellipse cx="120" cy="120" rx="100" ry="38" fill="none" stroke="#c9d4e6" stroke-opacity=".3" transform="rotate(-20 120 120)"/><ellipse cx="120" cy="120" rx="80" ry="80" fill="none" stroke="#c9d4e6" stroke-opacity=".15" stroke-dasharray="3 6"/><g class="sat"><circle cx="200" cy="120" r="4" fill="#fff"/><rect x="192" y="117" width="5" height="6" fill="#c9d4e6"/><rect x="203" y="117" width="5" height="6" fill="#c9d4e6"/></g></svg>';
  function render(box) {
    var L = (box.getAttribute("data-lang") || document.documentElement.lang || "ru").slice(0, 2); var t = T[L] || T.en;
    var from = encodeURIComponent(box.getAttribute("data-from") || "page");
    box.setAttribute("aria-label", L === "ru" ? "Партнёры Orb Studio" : L === "de" ? "Partner von Orb Studio" : "Orb Studio partners");
    box.innerHTML =
      '<aside class="krb">' + SONAR + '<div class="krb-eye">' + t.eye + '</div><h3>' + t.kh + '</h3><p class="krb-sub">' + t.ks + '</p>' +
      '<div class="krb-cta"><a class="krb-go" href="/go/kraken?from=' + from + '" target="_blank" rel="sponsored noopener">' + t.kg + '</a>' +
      '<button class="krb-code" type="button" data-code="ghqspfzq">' + t.code + ' <b>ghqspfzq</b> ⧉</button></div><p class="krb-note">' + t.kn + '</p></aside>' +
      '<aside class="slb">' + ORBIT + '<div class="slb-eye">' + t.eye + '</div><h3>' + t.sh + '</h3><p class="slb-sub">' + t.ss + '</p>' +
      '<a class="slb-go" href="/go/starlink?from=' + from + '" target="_blank" rel="sponsored noopener">' + t.sg + '</a><p class="slb-note">' + t.sn + '</p></aside>';
    var btn = box.querySelector(".krb-code");
    btn.addEventListener("click", function () {
      try { navigator.clipboard.writeText("ghqspfzq"); var b = btn.innerHTML; btn.innerHTML = t.copied + " ✓"; setTimeout(function () { btn.innerHTML = b; }, 1600); } catch (e) {}
    });
  }
  function all() { var bs = document.querySelectorAll(".orb-partners"); for (var i = 0; i < bs.length; i++) render(bs[i]); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", all); else all();
})();

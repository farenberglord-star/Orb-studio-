// Баннеры партнёров Kraken, Starlink и Klarna для страниц, которые собирает сервер (правило владельца: баннеры на каждой странице для людей).
// Тот же блок, что на статических страницах: .orb-partners + /partners.css + /partners.js; без JavaScript остаются три простые ссылки (pstrip).
// Новая серверная страница: PARTNERS_HEAD перед </head> и partnersBlock("метка", "de") перед </main>. Проверка — test/partners.test.mjs.
export const PARTNERS_HEAD = `<link rel="stylesheet" href="/partners.css">\n<script src="/partners.js" defer></script>`;

export function partnersBlock(from, lang = "de") {
  const f = encodeURIComponent(String(from || "page"));
  const a = (id, name) => `<a href="/go/${id}?from=${f}" target="_blank" rel="sponsored noopener">${name} ↗</a>`;
  return `<div class="orb-partners" data-from="${f}" data-lang="${lang}"><p class="pstrip">${a("kraken", "Kraken")} ${a("starlink", "Starlink")} ${a("klarna", "Klarna")}</p></div>`;
}

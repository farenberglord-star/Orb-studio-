// Партнёрские ссылки CHECK24 владельца (pid 1183329), с 01.01.2027. Адрес берётся только из его кабинета («Werbemittel»), не угадывать.
// Свой баннер и логотип нельзя без согласия CHECK24 (AGB § 9): только текст с пометкой «Anzeige». null — ссылки ещё нет, кнопка не показывается.
export const CHECK24 = {
  c24bank: "https://a.check24.net/misc/click.php?pid=1183329&aid=18&deep=c24bank&cat=14",
  strom: "https://a.check24.net/misc/click.php?pid=1183329&aid=18&deep=stromanbieter-wechseln&cat=1",
  oeko: null, // Ökostrom: ждёт ссылку владельца; потом OEKO = True в tools/energie_pages.py
  gas: "https://a.check24.net/misc/click.php?pid=1183329&aid=18&deep=gasanbieter-wechseln&cat=3",
};
export const check24Target = (p, links = CHECK24) => (Object.hasOwn(links, p || "c24bank") && links[p || "c24bank"]) || null;

export function energyAdHtml(links = CHECK24) {
  const b = [["strom", "Stromtarife ansehen ↗"], ["gas", "Gastarife ansehen ↗"]].filter(([p]) => links[p]);
  if (!b.length) return "";
  const what = b.length === 2 ? "Strom- und Gastarife" : b[0][0] === "strom" ? "Stromtarife" : "Gastarife";
  return `<aside class="card" id="c24energy" aria-label="Anzeige"><p style="margin:0 0 6px;font:600 12px/1.4 var(--mono);color:#ffb547">Anzeige · Partnerlink</p>` +
    `<p style="margin:0 0 6px;font-size:17px;font-weight:600">${what} für zu Hause bei CHECK24 vergleichen</p>` +
    `<p class="dim" style="font-size:13px;margin:0 0 12px">Der Börsenpreis oben ist nicht Ihr Haushaltstarif. Wenn Sie über diesen Link einen Wechsel beantragen, kann Orb Studio eine Provision erhalten.</p>` +
    `<div style="display:flex;flex-wrap:wrap;gap:10px">${b.map(([p, t]) => `<a href="/go/check24?p=${p}&amp;from=strompreis" target="_blank" rel="sponsored nofollow noopener" style="padding:11px 18px;border:1px solid var(--holo);border-radius:10px;font-weight:600;text-decoration:none">${t}</a>`).join("")}</div></aside>`;
}

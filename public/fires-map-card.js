// Тепловая карта NASA FIRMS для главной (13.12.2026, «выкладывай» владельца; заменила маленькую карточку fires-card.js): компактная карта Германии с точками жара за сутки + число, статус, пролёт, ссылка на /tools/fires.
(() => {
  const box = document.getElementById("firesMapBox"); if (!box) return;
  const L = (document.documentElement.lang || "ru").slice(0, 2);
  const T = { ru: { eye: "Тепловая карта · спутник видит огонь · NASA FIRMS", n: "тепловых точек в Германии за сутки", strong: "сильных", usual: "как обычно", unusual_high: "необычно много", learning: "собираем норму", no_data: "нет данных", pass: (h) => `пролёт спутника ${h} ч назад`, go: "Карта и проверка слуха →", path: "/tools/fires", note: "Спутник видит жар, а не причину." },
    de: { eye: "Hitzekarte · Satellit sieht Feuer · NASA FIRMS", n: "Hitzepunkte in Deutschland in 24 h", strong: "stark", usual: "wie üblich", unusual_high: "ungewöhnlich viele", learning: "Norm wird gelernt", no_data: "keine Daten", pass: (h) => `Überflug vor ${h} h`, go: "Karte und Gerüchte-Check →", path: "/tools/fires?lang=de", note: "Der Satellit sieht Hitze, nicht die Ursache." },
    en: { eye: "Heat map · satellite sees fire · NASA FIRMS", n: "heat spots in Germany in 24 h", strong: "strong", usual: "as usual", unusual_high: "unusually many", learning: "learning the norm", no_data: "no data", pass: (h) => `satellite pass ${h} h ago`, go: "Map and rumour check →", path: "/tools/fires?lang=en", note: "The satellite sees heat, not the cause." } }[L];
  if (!T) return;
  const X = (lon) => ((lon - 5.5) / 10) * 540, Y = (lat) => ((55.4 - lat) / 8.4) * 600;
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  fetch("/api/v1/fires").then((r) => r.json()).then((d) => {
    if (!d || !d.map) { box.hidden = true; return; }
    const col = { usual: "#3ddc97", unusual_high: "#ff8a5c" }[d.status] || "#8494b3";
    const poly = (d.map.poly || []).map(([lo, la]) => X(lo).toFixed(1) + "," + Y(la).toFixed(1)).join(" ");
    let g = `<polygon points="${poly}" fill="#0b1426" stroke="#2a4a7a" stroke-width="2"/>`;
    g += (d.map.cities || []).map(([n, la, lo]) => `<circle cx="${X(lo)}" cy="${Y(la)}" r="5" fill="#7fe3ff" fill-opacity=".7"/><text x="${X(lo) + 9}" y="${Y(la) - 6}" font-size="20" fill="#8ea3c8" font-family="monospace">${esc(n)}</text>`).join("");
    g += (d.hotspots || []).map((h) => { const s = h.frp_mw >= 10, c = s ? "#ff6a3d" : "#ffc24d"; return `${s ? `<circle cx="${X(h.lon)}" cy="${Y(h.lat)}" r="20" fill="${c}" fill-opacity=".2"/>` : ""}<circle cx="${X(h.lon)}" cy="${Y(h.lat)}" r="${s ? 8 : 5}" fill="${c}"/>`; }).join("");
    box.innerHTML = `<div style="display:grid;grid-template-columns:minmax(120px,190px) 1fr;gap:14px;align-items:center">
      <a href="${T.path}" aria-label="${esc(T.go)}"><svg viewBox="0 0 540 600" style="width:100%;height:auto;display:block" role="img">${g}</svg></a>
      <div><span class="eyebrow">${T.eye}</span>
        <div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin:4px 0"><b style="font-size:34px;color:${col}">${d.hotspots_24h ?? "–"}</b><span style="color:${col};border:1px solid ${col};border-radius:999px;padding:1px 9px;font-size:12px">${T[d.status] || T.no_data}</span></div>
        <p class="npl" style="margin:0">${T.n}${d.strong_24h != null ? ", " + T.strong + " " + d.strong_24h : ""}</p>
        <p class="npl" style="margin:4px 0 0;opacity:.75">${d.pass_age_h != null ? T.pass(d.pass_age_h) + " · " : ""}${T.note}</p>
        <p class="npl" style="margin:8px 0 0"><a href="${T.path}">${T.go}</a></p></div></div>`;
  }).catch(() => { box.hidden = true; });
})();

// Карточка «Спутник видит огонь» для главной (NASA FIRMS). Язык — по <html lang>.
(() => {
  const box = document.getElementById("firesBox"); if (!box) return;
  const L = (document.documentElement.lang || "ru").slice(0, 2);
  const T = { ru: { eye: "Спутник видит огонь · NASA FIRMS", usual: "Как обычно", unusual_high: "Необычно много", learning: "Собираем норму", no_data: "Нет данных",
      line: (n, s, m) => `${n} тепловых точек в Германии за сутки, из них сильных ${s}` + (m != null ? ` · обычно около ${Math.round(m)}` : ""), pass: (h) => `последний пролёт спутника ${h} ч назад`, map: "Карта и проверка слуха →", path: "/tools/fires" },
    de: { eye: "Satellit sieht Feuer · NASA FIRMS", usual: "Wie üblich", unusual_high: "Ungewöhnlich viele", learning: "Normwert wird gelernt", no_data: "Keine Daten",
      line: (n, s, m) => `${n} Hitzepunkte in Deutschland in 24 h, davon stark ${s}` + (m != null ? ` · üblich etwa ${Math.round(m)}` : ""), pass: (h) => `letzter Satellitenüberflug vor ${h} h`, map: "Karte und Gerüchte-Check →", path: "/tools/fires?lang=de" },
    en: { eye: "Satellite sees fire · NASA FIRMS", usual: "As usual", unusual_high: "Unusually many", learning: "Learning the norm", no_data: "No data",
      line: (n, s, m) => `${n} heat spots in Germany in 24 h, ${s} strong` + (m != null ? ` · usually about ${Math.round(m)}` : ""), pass: (h) => `last satellite pass ${h} h ago`, map: "Map and rumour check →", path: "/tools/fires?lang=en" } }[L] || null;
  if (!T) return;
  const col = { usual: "#3ddc97", unusual_high: "#ff8a5c", learning: "#8494b3", no_data: "#8494b3" };
  fetch("/api/v1/fires?points=0").then((r) => r.json()).then((d) => {
    const max = Math.max(1, ...(d.week || []).map((w) => w.hotspots));
    const bars = (d.week || []).map((w, i, a) => `<span title="${w.date}: ${w.hotspots}" style="width:18px;height:${Math.max(6, Math.round((w.hotspots / max) * 100))}%;border-radius:3px;background:${i === a.length - 1 ? "#ffc24d" : "#1e3557"}"></span>`).join("");
    box.innerHTML = `<span class="eyebrow">${T.eye}</span><h2 style="margin:4px 0;color:${col[d.status] || "#8494b3"}">${T[d.status] || T.no_data}</h2>
      <p class="npl">${T.line(d.hotspots_24h, d.strong_24h, d.norm_per_day)}</p>
      ${bars ? `<div aria-hidden="true" style="display:flex;align-items:flex-end;gap:5px;height:40px;margin:6px 0">${bars}</div>` : ""}
      <p class="npl" style="margin:0;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><span>${d.pass_age_h != null ? T.pass(d.pass_age_h) : ""}</span><a href="${T.path}">${T.map}</a></p>`;
  }).catch(() => { box.hidden = true; });
})();

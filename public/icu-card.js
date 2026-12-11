// Карточка «Загрузка реанимаций» для главной (RKI/DIVI). Язык — по <html lang>.
(() => {
  const box = document.getElementById("icuBox"); if (!box) return;
  const L = (document.documentElement.lang || "ru").slice(0, 2);
  const T = { ru: { eye: "Реанимации · RKI / DIVI", de: "Германия", hh: "Гамбург", wk: (c) => (c > 0 ? "+" : "") + String(c).replace(".", ",") + " п. за неделю", more: "Все земли →", path: "/tools/icu", occ: "занято коек" },
    de: { eye: "Intensivstationen · RKI / DIVI", de: "Deutschland", hh: "Hamburg", wk: (c) => (c > 0 ? "+" : "") + String(c).replace(".", ",") + " Pkt. zur Vorwoche", more: "Alle Länder →", path: "/tools/icu?lang=de", occ: "Betten belegt" },
    en: { eye: "Intensive care · RKI / DIVI", de: "Germany", hh: "Hamburg", wk: (c) => (c > 0 ? "+" : "") + c + " pts in a week", more: "All states →", path: "/tools/icu?lang=en", occ: "beds occupied" } }[L] || null;
  if (!T) return;
  const col = (p) => (p == null ? "#8494b3" : p >= 90 ? "#ff5d7a" : p >= 85 ? "#ffc857" : "#3ddc97");
  const pc = (p) => (p == null ? "—" : String(p).replace(".", L === "en" ? "." : ",") + " %");
  fetch("/api/v1/icu-capacity").then((r) => r.json()).then((d) => {
    if (!d || d.ok === false || !d.germany) { box.hidden = true; return; }
    const cell = (name, x) => `<div><div class="npl" style="margin:0">${name}</div><div style="font-size:26px;font-weight:700;color:${col(x.occupancy_pct)}">${pc(x.occupancy_pct)}</div><div class="npl" style="margin:0">${x.occupancy_change_pts != null ? T.wk(x.occupancy_change_pts) : ""}</div></div>`;
    box.innerHTML = `<span class="eyebrow">${T.eye}</span><p class="npl" style="margin:4px 0">${T.occ}</p>
      <div style="display:flex;gap:28px;flex-wrap:wrap">${cell(T.de, d.germany)}${d.hamburg ? cell(T.hh, d.hamburg) : ""}</div>
      <p class="npl" style="margin:6px 0 0;text-align:right"><a href="${T.path}">${T.more}</a></p>`;
  }).catch(() => { box.hidden = true; });
})();

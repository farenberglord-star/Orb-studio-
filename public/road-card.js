// Карточка «Дорога сейчас» на главной (29.12.2026, «да» владельца): самая холодная измеренная дорога Берлин – Гамбург и сколько станций молчит.
// «Льда нет» не пишем никогда. Нет свежих данных — остаётся подпись из HTML.
(() => {
  const box = document.getElementById("surfR"); if (!box) return;
  const L = (document.documentElement.lang || "ru").slice(0, 2);
  const T = { ru: { cold: "Самое холодное", no: "Молчат", of: "из", ice: "Зимняя дорога", c: { rime: "иней", snow: "снег", ice: "лёд", glaze: "гололёд" } },
    de: { cold: "Kälteste Stelle", no: "Ohne Daten", of: "von", ice: "Winterliche Fahrbahn", c: { rime: "Reif", snow: "Schnee", ice: "Eis", glaze: "Glatteis" } },
    en: { cold: "Coldest spot", no: "Silent", of: "of", ice: "Winter road", c: { rime: "rime", snow: "snow", ice: "ice", glaze: "glaze" } } }[L]; if (!T) return;
  const add = (l, v, c) => { const s = document.createElement("span"), b = document.createElement("b"); s.textContent = l + " "; b.textContent = v; if (c) b.style.color = c; s.appendChild(b); box.appendChild(s); };
  fetch("/api/v1/road-surface").then((r) => (r.ok ? r.json() : null)).then((d) => {
    if (!d || d.ok === false || !Array.isArray(d.stations) || !d.as_of || Date.now() - Date.parse(d.as_of) > 75 * 6e4) return;
    const k = d.coldest, w = d.stations.find((s) => T.c[s.condition]); if (!k && !w) return;
    box.textContent = "";
    if (w) add(T.ice, T.c[w.condition] + ", " + w.name, "#ff5d7a");
    if (k) add(T.cold, (k.road_c > 0 ? "+" : k.road_c < 0 ? "−" : "") + Math.abs(k.road_c).toLocaleString(L, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " °C, " + k.name, k.road_c <= 0 ? "#ff5d7a" : k.road_c <= 3 ? "#ffc857" : null);
    if (d.counts && d.counts.no_data) add(T.no, d.counts.no_data + " " + T.of + " " + d.counts.stations, "#9aa8c6");
  }).catch(() => {});
})();

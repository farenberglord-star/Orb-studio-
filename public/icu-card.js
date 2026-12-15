// Мини-строка датчиков на главной (11.12.2026, просьба владельца: «как можно меньше»): реанимации, картирование ЕС и решения судов (12.12.2026) — по одной строке-ссылке.
(() => {
  const box = document.getElementById("icuBox"); if (!box) return;
  const L = (document.documentElement.lang || "ru").slice(0, 2), q = L === "ru" ? "" : "?lang=" + L;
  const T = { ru: { icu: "Реанимации", de: "DE", hh: "HH", cems: "Картирование ЕС", open: "открыто", wk: "за неделю", ru: "Решения судов", d14: "за 14 дн.", pw: "Электричество", ren: "ВИЭ" },
    de: { icu: "Intensivbetten", de: "DE", hh: "HH", cems: "EU-Notfallkarten", open: "offen", wk: "in 7 Tagen", ru: "Gerichtsurteile", d14: "in 14 T.", pw: "Strom", ren: "EE" },
    en: { icu: "ICU load", de: "DE", hh: "HH", cems: "EU disaster maps", open: "open", wk: "in 7 days", ru: "Court rulings", d14: "in 14 d", pw: "Power", ren: "RES" } }[L] || null;
  if (!T) return;
  const pc = (p) => (p == null ? "—" : String(p).replace(".", L === "en" ? "." : ",") + "%");
  const chip = (href, html) => `<a href="${href}" style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border:1px solid rgba(111,230,255,.25);border-radius:999px;font-size:12px;text-decoration:none;color:inherit;white-space:nowrap">${html} <span style="opacity:.6">→</span></a>`;
  const out = [];
  const paint = () => { box.innerHTML = out.filter(Boolean).join(""); box.hidden = !out.some(Boolean); };
  box.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;padding:6px 0;background:none;border:0";
  fetch("/api/v1/icu-capacity").then((r) => r.json()).then((d) => {
    if (d && d.ok !== false && d.germany) out[0] = chip("/tools/icu" + q, `${T.icu} · ${T.de} <b>${pc(d.germany.occupancy_pct)}</b>${d.hamburg ? ` · ${T.hh} <b>${pc(d.hamburg.occupancy_pct)}</b>` : ""}`);
    paint();
  }).catch(paint);
  fetch("/api/v1/emergency-mapping").then((r) => r.json()).then((d) => {
    if (d && d.ok !== false && d.open_now != null) out[1] = chip("/tools/cems" + q, `${T.cems} · <b>${d.open_now}</b> ${T.open} · +${d.new_7d ?? 0} ${T.wk}`);
    paint();
  }).catch(paint);
  fetch("/api/v1/rulings").then((r) => r.json()).then((d) => {
    const de = d && d.ok !== false && d.germany_federal_courts, eu = d && d.eu_court_of_justice;
    if (de || eu) out[2] = chip("/tools/rulings" + q, `${T.ru} · <b>${(de ? de.published_14d : 0) + (eu ? eu.press_releases_14d : 0)}</b> ${T.d14}`);
    paint();
  }).catch(paint);
  fetch("/api/v1/power-radar").then((r) => r.json()).then((d) => {   // энергетический радар ENTSO-E (15.12.2026)
    const p = d && d.ok !== false && d.price, g = d && d.generation;
    if (p && p.now_eur_mwh != null) out[3] = chip("/tools/power-radar", `${T.pw} · <b>${(p.now_eur_mwh / 10).toFixed(1).replace(".", L === "en" ? "." : ",")}</b> ct/kWh${g && g.renewable_share_pct_24h != null ? ` · ${T.ren} <b>${g.renewable_share_pct_24h}%</b>` : ""}`);
    paint();
  }).catch(paint);
})();

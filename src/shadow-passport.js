// Теневой паспорт крипторынка («да» владельца от 28.12.2026): две недели сравниваем действующий порог новостей с новым.
// Действующий паспорт не меняется: всё считается из уже записанных строк D1 crypto_passport, в торговлю ничего не идёт.
// Отличие одно — проверка hacks_regulators. Сейчас «нервно» от фактора 60 и выше, а обычный его уровень около 90, поэтому она горит почти всегда.
// В тени «нервно» — только если есть тяжёлая новость, подтверждённая 3+ изданиями за 6 ч. «Шторм» и «не прочитано» — как в действующем.
export const SHADOW_FROM = "2026-12-28T15:00:00Z", SHADOW_TO = "2027-01-11T15:00:00Z";
const H = 3600e3, LV = ["calm", "nervous", "storm"], SIZE = { calm: 100, nervous: 50, storm: 0 };
const worst = (a) => LV[Math.max(0, ...a.map((x) => LV.indexOf(x)))];

// row: { ts, regime, checks: [{ id, level }], grave (null — факторы не прочитаны), vol, spikes }
export function shadowRegime(row) {
  return worst((row.checks || []).map((c) => (c.id !== "hacks_regulators" || c.level === "storm" || row.grave == null ? c.level : row.grave >= 1 ? "nervous" : "calm")));
}
// «Действующий» = правило, с которого началось сравнение (фактор ≥ 60 — «нервно»). Если правка #39 выйдет на сайт до конца двух недель,
// записанный уровень будет уже по новому правилу, поэтому прежний считаем из записанного фактора (hot); нет фактора — берём записанный.
export function startRegime(row) {
  if (row.hot == null || !Number.isFinite(+row.hot)) return row.regime;
  return worst((row.checks || []).map((c) => (c.id !== "hacks_regulators" || c.level === "storm" ? c.level : +row.hot >= 60 ? "nervous" : "calm")));
}
const med = (a) => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const pct = (a, b) => (b ? Math.round((100 * a) / b) : null), r2 = (x) => (x == null ? null : Math.round(x * 100) / 100);

export function shadowReport(rowsIn, now = Date.now(), from = Date.parse(SHADOW_FROM), to = Date.parse(SHADOW_TO)) {
  const all = [...(rowsIn || [])].sort((a, b) => a.ts - b.ts), rows = all.filter((r) => r.ts >= from && r.ts < to);
  // показание через 24 ч: его волатильность покрывает как раз сутки после строки
  const after = (t) => all.find((r) => Math.abs(r.ts - t) <= 20 * 60e3) || null;
  const items = rows.map((r) => { const a = after(r.ts + 24 * H); return { ts: r.ts, active: startRegime(r), shadow: shadowRegime(r), next: a && Number.isFinite(a.vol) ? a.vol : null }; });
  const side = (key) => Object.fromEntries(LV.map((l) => { const g = items.filter((x) => x[key] === l), v = g.map((x) => x.next).filter((x) => x != null);
    return [l, { share_pct: pct(g.length, items.length), readings: g.length, checked_24h_later: v.length, median_volatility_next_24h_vs_usual: r2(med(v)), restless_next_24h_pct: pct(v.filter((x) => x >= 1.3).length, v.length) }]; }));
  // начало всплеска: spikes_last_6h стал больше нуля; режим берём из последней строки перед ним
  const starts = []; for (let i = 1; i < all.length; i++) if (all[i].ts >= from && all[i].ts < to && all[i].spikes > 0 && all[i - 1].spikes === 0) starts.push({ at: new Date(all[i].ts).toISOString(), active_before: startRegime(all[i - 1]), shadow_before: shadowRegime(all[i - 1]) });
  const before = (k) => Object.fromEntries(LV.map((l) => [l, starts.filter((s) => s[k] === l).length]));
  const mean = (k) => (items.length ? Math.round(items.reduce((s, x) => s + SIZE[x[k]], 0) / items.length) : null);
  return {
    tool: "crypto_passport_shadow", generated_at: new Date(now).toISOString(), window: { from: new Date(from).toISOString(), to: new Date(to).toISOString() },
    status: now >= to + 24 * H ? "ready_for_review" : "collecting", readings: items.length, differ_pct: pct(items.filter((x) => x.active !== x.shadow).length, items.length),
    active: side("active"), shadow: side("shadow"), mean_allowed_size_pct: { active: mean("active"), shadow: mean("shadow") },
    price_spikes: { starts: starts.length, regime_before: { active: before("active_before"), shadow: before("shadow_before") }, list: starts.slice(-20) },
    difference: "Only the news check differs. Active: nervous when the hacks or regulators factor is 60 or more. Shadow: nervous only with at least one grave headline confirmed by 3+ outlets in the last 6 hours. Storm and 'not read' are the same in both.",
    how_to_read: "restless = volatility of the next 24 hours at least 1.3 times the 30-day level (highest of BTC, ETH, XRP). A useful warning is followed by restless hours more often than calm is. Readings every 30 minutes overlap, so two weeks hold about 14 independent days: a small sample.",
    use: "Comparison only, not for trading. The passport in force is /api/v1/crypto-passport and has not changed. Any change of the rule is the owner's decision. Not financial advice.",
  };
}

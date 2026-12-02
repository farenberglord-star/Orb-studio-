// Датчик «Дворецкий» — в честь Арье Дворецкого (1916–2008): неравенство Дворецкого–Кифера–Вольфовица (1956) ограничивает,
// насколько распределение, измеренное по n показаниям, может отличаться от истинного: с вероятностью 95 % не больше
// eps = sqrt(ln(2/0,05) / (2n)) в любой точке. Мостик «Сколько показаний стоит за процентилем» (Дворецкий + Джонсон + Киш):
// показания радара идут подряд и похожи друг на друга, поэтому берём эффективное число n_eff = n(1−ρ)/(1+ρ) по автокорреляции шага.
export const DVORETZKY = {
  name: "Aryeh Dvoretzky", years: "1916–2008",
  idea: "Dvoretzky-Kiefer-Wolfowitz inequality (1956): the distribution measured from n readings is, with 95% probability, within eps = sqrt(ln(2/0.05)/(2n)) of the true one everywhere.",
  wiki: { en: "https://en.wikipedia.org/wiki/Aryeh_Dvoretzky" },
  note: "Named in his honour. Orb Studio is not connected with Aryeh Dvoretzky's family, the Hebrew University or the Weizmann Institute.",
};
export const DKW_ALPHA = 0.05, DKW_LIMIT = 0.1, DKW_DAYS = 30, DKW_GAP = 45 * 60e3;
const r3 = (x) => Math.round(x * 1000) / 1000;
export const dkwEps = (n, a = DKW_ALPHA) => (n > 0 ? Math.sqrt(Math.log(2 / a) / (2 * n)) : null);
export function lag1(vals) {
  const n = vals.length; if (n < 3) return 0; const m = vals.reduce((a, b) => a + b, 0) / n;
  let num = 0, den = 0; for (let i = 0; i < n; i++) { den += (vals[i] - m) ** 2; if (i) num += (vals[i] - m) * (vals[i - 1] - m); }
  return den ? Math.max(-0.99, Math.min(0.99, num / den)) : 0.99; // ровный ряд — почти все показания повторяют друг друга
}
// rows: ix_hist по возрастанию; series: [[id, col]]
export function dvoretzkyReport(rows, series, now = Date.now()) {
  const radars = {}, flagged = [];
  for (const [id, col] of series) {
    const v = (rows || []).filter((r) => r && typeof r[col] === "number" && +r.ts <= now).map((r) => r[col]);
    const n = v.length;
    if (n < 10) { radars[id] = { verdict: "collecting", readings: n }; continue; }
    const rho = lag1(v), nEff = Math.max(1, (n * (1 - rho)) / (1 + rho)), eps = dkwEps(n), epsEff = dkwEps(nEff);
    const verdict = epsEff > DKW_LIMIT ? "percentile_uncertain" : "percentile_ok";
    radars[id] = { verdict, readings: n, lag1_autocorrelation: r3(rho), effective_readings: Math.round(nEff), dkw_band: r3(eps), dkw_band_effective: r3(epsEff),
      percentile_range_example: `a reading at percentile 80 could truly be anywhere between percentile ${Math.max(0, Math.round((0.8 - epsEff) * 100))} and ${Math.min(100, Math.round((0.8 + epsEff) * 100))}` };
    if (verdict === "percentile_uncertain") flagged.push({ radar: id, effective_readings: Math.round(nEff), dkw_band_effective: r3(epsEff) });
  }
  const any = Object.values(radars).some((r) => r.verdict !== "collecting");
  return {
    sensor: "dvoretzky", honour: DVORETZKY, generated_at: new Date(now).toISOString(), window_days: DKW_DAYS,
    verdict: !any ? "collecting" : flagged.length ? "some_percentiles_uncertain" : "all_percentiles_ok",
    question: "When a radar is said to be at its Nth percentile of the last 30 days, how many independent readings stand behind that, and how wide is the band around it?",
    percentile_uncertain: flagged, radars,
    rule: `DKW band at 95%: eps = sqrt(ln(2/${DKW_ALPHA})/(2n)). Half-hour radar readings are not independent, so n_eff = n(1-rho)/(1+rho) with rho the lag-1 autocorrelation (Kish's effective sample size). percentile_uncertain when the band with n_eff is above ${DKW_LIMIT} (10 percentile points).`,
    how_to_use: "percentile_uncertain: do not say 'highest in 30 days' or quote an exact percentile for this radar; say 'among the higher readings' and give the band. percentile_ok: a percentile within the band can be quoted.",
    limits: "Radar indices only. The band covers sampling, not whether the radar measures the right thing. A sticky series has few effective readings even when it has many records.",
    disclaimer: "Indicator, not advice.",
  };
}

// Датчик «Грейнджер» — в честь Клайва Грейнджера (1934–2009): «x ведёт y», если прошлое x помогает предсказать y сверх прошлого самого y
// (причинность по Грейнджеру, 1969). Мостик «Кто кого ведёт» (Грейнджер + Пирсон: сначала корреляция; Салмон и Райхенбах: общая причина — ограничение).
// Вопрос: меняется ли часовой уровень радара раньше, чем цена биткоина, или цена раньше, чем радар? Только прошлое, без прогнозов и без сделок.
export const GRANGER = {
  name: "Clive Granger", years: "1934–2009",
  idea: "Granger causality (1969): x 'leads' y if the past of x helps predict y beyond what the past of y already does. It is about prediction, not about a cause.",
  wiki: { en: "https://en.wikipedia.org/wiki/Clive_Granger", ru: "https://en.wikipedia.org/wiki/Clive_Granger" },
  note: "Named in his honour. Orb Studio is not connected with Clive Granger, his family or his universities.",
};
export const GRANGER_MIN_N = 150, GRANGER_P = 0.01, GRANGER_LAGS = 2, GRANGER_MAXLAG = 6;
export const GRANGER_SERIES = [["geo", "g"], ["crypto", "k"], ["budget", "b"], ["politics", "p"], ["economy", "e"], ["energy", "n"], ["justice", "j"], ["web", "w"], ["consensus", "c"]];
const HOUR = 36e5, r3 = (x) => (x == null || !Number.isFinite(x) ? null : Math.round(x * 1000) / 1000);

// часовой ряд радара: последнее показание часа; приращение к предыдущему часу
export function hourlyDiffs(rows, col) {
  const last = new Map();
  for (const r of rows || []) if (r && r[col] != null && Number.isFinite(+r[col]) && Number.isFinite(+r.ts)) last.set(Math.floor(+r.ts / HOUR), +r[col]);
  const out = new Map(); for (const [h, v] of last) if (last.has(h - 1)) out.set(h, v - last.get(h - 1));
  return out;
}
// часовые доходности цены из свечей Kraken [time_s, open, high, low, close, …] (час по времени начала свечи; последняя, ещё идущая, отброшена снаружи)
export function hourlyReturns(candles) {
  const cl = new Map(); for (const c of candles || []) if (+c[4] > 0) cl.set(Math.floor((+c[0] * 1000) / HOUR), +c[4]);
  const out = new Map(); for (const [h, v] of cl) if (cl.has(h - 1)) out.set(h, Math.log(v / cl.get(h - 1)));
  return out;
}
const align = (x, y) => { const hs = [...x.keys()].filter((h) => y.has(h)).sort((a, b) => a - b); return { hs, x: hs.map((h) => x.get(h)), y: hs.map((h) => y.get(h)) }; };
const corr = (a, b) => { const n = a.length; if (n < 3) return null; const ma = a.reduce((s, v) => s + v, 0) / n, mb = b.reduce((s, v) => s + v, 0) / n; let sab = 0, saa = 0, sbb = 0;
  for (let i = 0; i < n; i++) { sab += (a[i] - ma) * (b[i] - mb); saa += (a[i] - ma) ** 2; sbb += (b[i] - mb) ** 2; } return saa > 0 && sbb > 0 ? sab / Math.sqrt(saa * sbb) : null; };
// МНК через нормальные уравнения (метод Гаусса); возвращает сумму квадратов остатков
function rss(X, y) {
  const k = X[0].length, A = Array.from({ length: k }, () => Array(k + 1).fill(0));
  for (let r = 0; r < X.length; r++) for (let i = 0; i < k; i++) { for (let j = 0; j < k; j++) A[i][j] += X[r][i] * X[r][j]; A[i][k] += X[r][i] * y[r]; }
  for (let c = 0; c < k; c++) { let p = c; for (let r = c + 1; r < k; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r; if (Math.abs(A[p][c]) < 1e-12) return null; [A[c], A[p]] = [A[p], A[c]];
    for (let r = 0; r < k; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let j = c; j <= k; j++) A[r][j] -= f * A[c][j]; } }
  const beta = A.map((row, i) => row[k] / row[i]); let s = 0; for (let r = 0; r < X.length; r++) { let e = y[r]; for (let i = 0; i < k; i++) e -= beta[i] * X[r][i]; s += e * e; } return s;
}
// проверка Грейнджера: помогает ли прошлое a (p шагов) предсказать b сверх прошлого самого b. Для p = 2: 2F ≈ хи-квадрат(2), p-значение ≈ exp(−F) (при n ≥ 150)
export function grangerTest(a, b, p = GRANGER_LAGS) {
  const n = a.length; if (n < GRANGER_MIN_N || p !== 2) return null;
  const Xr = [], Xf = [], y = [];
  for (let t = p; t < n; t++) { const own = [1, b[t - 1], b[t - 2]]; Xr.push(own); Xf.push([...own, a[t - 1], a[t - 2]]); y.push(b[t]); }
  const r0 = rss(Xr, y), r1 = rss(Xf, y); if (r0 == null || r1 == null || r1 <= 0) return null;
  const F = ((r0 - r1) / p) / (r1 / (y.length - Xf[0].length)); return { F: r3(F), p: Math.min(1, Math.exp(-F)), n: y.length };
}
export function grangerSeries(x, ret) {
  const { x: xs, y: ys } = align(x, ret), n = xs.length;
  if (n < GRANGER_MIN_N) return { hours: n, pattern: "collecting" };
  // перекрёстная корреляция: lag > 0 — радар впереди (радар в час t, цена в час t + lag)
  const byLag = []; for (let k = -GRANGER_MAXLAG; k <= GRANGER_MAXLAG; k++) { const A = [], B = []; for (let i = 0; i < n; i++) { const j = i + k; if (j >= 0 && j < n) { A.push(xs[i]); B.push(ys[j]); } } const c = corr(A, B); byLag.push({ lag_h: k, r: r3(c) }); }
  const thr = 2 / Math.sqrt(n), best = byLag.filter((q) => q.r != null).sort((a, b) => Math.abs(b.r) - Math.abs(a.r))[0] || null;
  const rl = grangerTest(xs, ys), pl = grangerTest(ys, xs), sig = (t) => t && t.p < GRANGER_P;
  return { hours: n, corr_same_hour: (byLag.find((q) => q.lag_h === 0) || {}).r, best_lag_h: best ? best.lag_h : null, best_r: best ? best.r : null, corr_noise_level: r3(thr), best_beyond_noise: best ? Math.abs(best.r) > thr : false,
    radar_helps_predict_price: rl ? { F: rl.F, p: r3(rl.p), significant: !!sig(rl) } : null, price_helps_predict_radar: pl ? { F: pl.F, p: r3(pl.p), significant: !!sig(pl) } : null,
    pattern: sig(rl) && sig(pl) ? "both_ways" : sig(rl) ? "radar_leads" : sig(pl) ? "price_leads" : "no_lead" };
}
export function grangerReport(rows, candles, now = Date.now(), since = null) {
  const ret = hourlyReturns(candles), series = GRANGER_SERIES.map(([id, col]) => ({ id, includes_price_by_design: id === "crypto" || id === "consensus", ...grangerSeries(hourlyDiffs(rows, col), ret) }));
  const ready = series.filter((s) => s.pattern !== "collecting"), clean = ready.filter((s) => !s.includes_price_by_design);
  const rl = clean.filter((s) => s.pattern === "radar_leads" || s.pattern === "both_ways"), pl = clean.filter((s) => s.pattern === "price_leads" || s.pattern === "both_ways");
  return {
    sensor: "granger", verdict: clean.length < 3 ? "collecting" : rl.length && !pl.length ? "some_radars_lead" : pl.length && !rl.length ? "price_leads" : rl.length && pl.length ? "mixed" : "no_lead_found",
    radars: series, radars_leading_price: rl.map((s) => s.id), radars_following_price: pl.map((s) => s.id),
    question: "Does a radar's hourly change come before the hourly move of the Bitcoin price, or after it? (EUR price, Kraken hourly candles)",
    method: `Hourly series, last 30 days: radar = change of the last reading of each hour against the previous hour; price = log return of the hourly candle (BTC/EUR, Kraken). Cross-correlation for lags −${GRANGER_MAXLAG}..+${GRANGER_MAXLAG} hours (positive = radar first); noise level 2/√n. Granger test with ${GRANGER_LAGS} lags both ways (F; p ≈ exp(−F) for large n, since 2F ≈ chi-square with 2 degrees of freedom); significant below p = ${GRANGER_P} because 14 tests are run. At least ${GRANGER_MIN_N} aligned hours are needed. The crypto radar and the consensus index are listed but not counted: the crypto radar is blended with Kraken price moves by design, so a lead there would be circular.`,
    rule: "A lead in this table means the past of one series helped to predict the other in the last 30 days; it is not a cause and not a signal to trade. With 30 days and 14 tests a few lucky results are expected; trust a lead only if it appears again on the next reading.",
    caveat: "Common causes are not removed (the same news can move both); radar levels are whole numbers read at uneven moments within the hour; hourly price is Bitcoin in euro only. Not financial advice and never a trade direction.",
    bridge: "Crystal Library bridge 'who leads whom': Granger (prediction from the past) + Pearson (correlation first) + Salmon and Reichenbach (a common cause must be ruled out — not done here) + Manne, Luce and Massey (later).",
    history_since: since ? new Date(+since).toISOString() : null, honour: GRANGER,
    similar: "Granger-causality tests are standard in econometrics software; this sensor runs a small version on the site's own hourly radar levels against the Bitcoin price, for agents.",
    generated_at: new Date(now).toISOString(),
  };
}

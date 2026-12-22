// Датчик «Мах» — в честь Эрнста Маха (1838–1916): наука — экономия мысли, много наблюдений описывает самое простое соотношение.
// Мостики «Сколько чисел нам нужно» и «Одно число или несколько» (Мах + Дас + Гольдберг + Спирмен + Бьенеме): сколько независимых
// измерений на самом деле в восьми радарах Orb Studio — один общий «накал новостей» или несколько своих ритмов.
// Метод: главные компоненты матрицы корреляций часовых изменений уровней радаров (собственные числа методом Якоби).
import { hourlyDiffs } from "./granger.js";
export const MACH = {
  name: "Ernst Mach", years: "1838–1916",
  idea: "Science as an economy of thought: describe many observations by the simplest relation that holds.",
  wiki: { en: "https://en.wikipedia.org/wiki/Ernst_Mach", ru: "https://en.wikipedia.org/wiki/Ernst_Mach" },
  note: "Named in his honour (bridge with J. P. Das, Lewis Goldberg, Charles Spearman and I.-J. Bienaymé). Orb Studio is not connected with them or their universities.",
};
export const MACH_SERIES = [["geo", "g"], ["crypto", "k"], ["budget", "b"], ["politics", "p"], ["economy", "e"], ["energy", "n"], ["justice", "j"], ["web", "w"]];
export const MACH_MIN_HOURS = 150, MACH_ONE = 0.5, MACH_COVER = 0.8;
const r3 = (x) => Math.round(x * 1000) / 1000;
// собственные числа и векторы симметричной матрицы (метод Якоби)
export function jacobi(M) {
  const n = M.length, A = M.map((r) => r.slice()), V = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 60; sweep++) {
    let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] ** 2; if (off < 1e-18) break;
    for (let p = 0; p < n - 1; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(A[p][q]) < 1e-15) continue;
      const th = (A[q][q] - A[p][p]) / (2 * A[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) { const kp = A[k][p], kq = A[k][q]; A[k][p] = c * kp - s * kq; A[k][q] = s * kp + c * kq; }
      for (let k = 0; k < n; k++) { const pk = A[p][k], qk = A[q][k]; A[p][k] = c * pk - s * qk; A[q][k] = s * pk + c * qk; }
      for (let k = 0; k < n; k++) { const kp = V[k][p], kq = V[k][q]; V[k][p] = c * kp - s * kq; V[k][q] = s * kp + c * kq; }
    }
  }
  return A.map((r, i) => ({ value: r[i], vector: V.map((row) => row[i]) })).sort((a, b) => b.value - a.value);
}
export function corrMatrix(cols) {
  const n = cols.length, m = cols[0].length, mean = cols.map((c) => c.reduce((s, v) => s + v, 0) / m), sd = cols.map((c, i) => Math.sqrt(c.reduce((s, v) => s + (v - mean[i]) ** 2, 0) / m));
  if (sd.some((x) => !(x > 0))) return null;
  return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : cols[i].reduce((s, v, k) => s + (v - mean[i]) * (cols[j][k] - mean[j]), 0) / (m * sd[i] * sd[j]))));
}
export function machReport(rows, now = Date.now(), since = null) {
  const per = MACH_SERIES.map(([id, col]) => ({ id, d: hourlyDiffs(rows, col) }));
  const hours = [...per[0].d.keys()].filter((h) => per.every((p) => p.d.has(h))).sort((a, b) => a - b);
  const base = { sensor: "mach", honour: MACH, generated_at: new Date(now).toISOString(), history_since: since ? new Date(+since).toISOString() : null };
  const cols = per.map((p) => hours.map((h) => p.d.get(h)));
  const C = hours.length >= MACH_MIN_HOURS ? corrMatrix(cols) : null;
  const text = {
    question: "How many independent things do the eight radars really measure — one common 'news heat' or several rhythms of their own?",
    method: `Hourly change of each radar level (last reading of the hour minus the previous hour), last 30 days; hours where all eight radars have a value. Correlation matrix of the eight changes; its eigenvalues give the share of the shared movement carried by each component (principal components). first_component_share = share of the first; components_for_80pct = how many are needed to carry 80 %; effective_dimensions = (sum of eigenvalues)² / sum of squared eigenvalues. At least ${MACH_MIN_HOURS} hours are needed. 'one_number' from ${MACH_ONE * 100} % in the first component.`,
    rule: "If the first component carries most of the movement, the eight radars mostly say one thing: do not count a move in three radars as three independent signals. If the dimensions are many, each radar adds news of its own.",
    caveat: "Based on hourly changes, not levels, so slow trends do not fake a common factor. Radar levels are whole numbers and the geo radar barely moves, so its correlations are weak and noisy. About 30 days; the picture can change. Correlation is not a cause.",
    bridge: "Crystal Library bridges 'how many numbers do we really need' and 'one number or several': Mach (economy of thought) + J. P. Das and Lewis Goldberg (several independent dimensions) + Spearman (a general factor) + Bienaymé (variance of a sum).",
    similar: "Principal component analysis is a textbook method; this sensor applies it to the site's own eight radar series, for agents.",
  };
  if (!C) return { ...base, verdict: "collecting", hours_used: hours.length, ...text };
  const eig = jacobi(C), tot = eig.reduce((s, e) => s + Math.max(0, e.value), 0), shares = eig.map((e) => Math.max(0, e.value) / tot);
  let acc = 0, need = 0; for (const s of shares) { acc += s; need++; if (acc >= MACH_COVER) break; }
  const eff = tot ** 2 / eig.reduce((s, e) => s + Math.max(0, e.value) ** 2, 0), v1 = eig[0].vector, sgn = v1.reduce((s, x) => s + x, 0) < 0 ? -1 : 1;
  return {
    ...base, verdict: shares[0] >= MACH_ONE ? "one_number" : need <= 3 ? "few_numbers" : "many_numbers", hours_used: hours.length,
    first_component_share: r3(shares[0]), components_for_80pct: need, effective_dimensions: r3(eff), component_shares: shares.map(r3),
    first_component_loadings: MACH_SERIES.map(([id], i) => ({ id, loading: r3(sgn * v1[i]) })).sort((a, b) => Math.abs(b.loading) - Math.abs(a.loading)),
    thresholds: { min_hours: MACH_MIN_HOURS, one_number_share: MACH_ONE, cover: MACH_COVER, note: "Working assumptions." }, ...text,
  };
}

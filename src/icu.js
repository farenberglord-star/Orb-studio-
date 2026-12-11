// Загрузка реанимаций по землям Германии (DIVI-Intensivregister, Robert Koch-Institut; эстафета открытий #19, прогон 2; «да» владельца 11.12.2026).
// Только сводные числа коек по землям (взрослые), никаких данных о пациентах. Больницы обязаны сообщать до 12:00 каждый день; файл RKI обновляется ежедневно.
// Не медицинский совет и не признак эпидемии: занятость реанимаций растёт и от плановых операций, и от зимних нагрузок.
export const CSV = "https://raw.githubusercontent.com/robert-koch-institut/Intensivkapazitaeten_und_COVID-19-Intensivbettenbelegung_in_Deutschland/main/Intensivregister_Bundeslaender_Kapazitaeten.csv";
export const ATTRIBUTION = "Robert Koch-Institut, DIVI-Intensivregister: Intensivkapazitäten und COVID-19-Intensivbettenbelegung in Deutschland (GitHub/Zenodo, DOI 10.5281/zenodo.13847967), licence as stated in the dataset (CC BY 4.0). Aggregated bed counts per federal state.";

const num = (x) => (x == null || x === "" || x === "NA" ? null : Number.isFinite(+x) ? +x : null);
const pct = (a, b) => (a != null && b ? Math.round((1000 * a) / b) / 10 : null);

// Берём только хвост файла (последние недели): весь файл — с 2020 года, несколько мегабайт.
export function parseTail(text, maxChars = 80000) {
  const s = String(text || ""); const head = s.slice(0, s.indexOf("\n"));
  const cols = head.split(",");
  let tail = s.length > maxChars ? s.slice(-maxChars) : s.slice(s.indexOf("\n") + 1);
  if (s.length > maxChars) tail = tail.slice(tail.indexOf("\n") + 1);
  const rows = [];
  for (const line of tail.split("\n")) {
    if (!line.trim()) continue;
    const v = line.split(","); if (v.length < cols.length) continue;
    const r = {}; cols.forEach((c, i) => (r[c] = v[i])); rows.push(r);
  }
  return rows;
}

function stateRow(r) {
  const occ = num(r.intensivbetten_belegt), free = num(r.intensivbetten_frei), areas = num(r.anzahl_meldebereiche);
  const restricted = [num(r.betriebssituation_teilweise_eingeschraenkt), num(r.betriebssituation_eingeschraenkt)];
  const restrictedN = restricted.some((x) => x == null) ? null : restricted[0] + restricted[1];
  return { id: r.bundesland_id, name: r.bundesland_name, reporting_areas: areas, beds_occupied: occ, beds_free: free,
    occupancy_pct: occ != null && free != null ? pct(occ, occ + free) : null, emergency_reserve_7d: num(r.intensivbetten_7_tage_notfallreserve),
    free_invasive_ventilation: num(r.kapazitaeten_frei_invasive_beatmung_gesamt),
    areas_restricted: restrictedN, areas_restricted_pct: restrictedN != null && areas ? pct(restrictedN, areas) : null,
    limited_by_staff: num(r.einschraenkung_personal) };
}

export function summarize(rows, now = Date.now()) {
  const adults = (rows || []).filter((r) => /erwachsene/i.test(r.behandlungsgruppe || "") && r.datum);
  if (!adults.length) return { ok: false, reason: "no rows in the ICU file" };
  const days = [...new Set(adults.map((r) => r.datum))].sort();
  const last = days[days.length - 1];
  const weekAgoDay = days.filter((d) => Date.parse(d) <= Date.parse(last) - 7 * 864e5).pop() || null;
  const byDay = (d) => adults.filter((r) => r.datum === d).map(stateRow);
  const cur = byDay(last), prev = weekAgoDay ? byDay(weekAgoDay) : [];
  const sum = (list, k) => (list.length && list.every((x) => x[k] != null) ? list.reduce((n, x) => n + x[k], 0) : null);
  const de = (list) => { const occ = sum(list, "beds_occupied"), free = sum(list, "beds_free"), areas = sum(list, "reporting_areas"), restr = sum(list, "areas_restricted");
    return { beds_occupied: occ, beds_free: free, occupancy_pct: occ != null && free != null ? pct(occ, occ + free) : null, emergency_reserve_7d: sum(list, "emergency_reserve_7d"), areas_restricted_pct: restr != null && areas ? pct(restr, areas) : null }; };
  const delta = (a, b) => (a != null && b != null ? Math.round((a - b) * 10) / 10 : null);
  const states = cur.map((s) => { const p = prev.find((x) => x.id === s.id);
    return { ...s, occupancy_pct_week_ago: p ? p.occupancy_pct : null, occupancy_change_pts: p ? delta(s.occupancy_pct, p.occupancy_pct) : null }; })
    .sort((a, b) => (b.occupancy_pct ?? -1) - (a.occupancy_pct ?? -1));
  const g = de(cur), gp = de(prev);
  const age_days = Math.round(((now - Date.parse(last + "T12:00:00Z")) / 864e5) * 10) / 10;
  return { ok: true, data_day: last, compared_with: weekAgoDay, age_days,
    germany: { ...g, occupancy_pct_week_ago: gp.occupancy_pct, occupancy_change_pts: delta(g.occupancy_pct, gp.occupancy_pct) },
    hamburg: states.find((s) => s.id === "02") || null, states };
}

// «Накопленная мелочь на дороге» (слепая зона «Death by a Thousand Micro-Frictions», чат Gemini 24.12.2026):
// каждая пробка «в пределах нормы», но за месяц они складываются в часы. По снимкам трасс Гамбурга раз в 30 минут
// (Autobahn GmbH, roads_snap): сколько минут задержки встретил бы водитель, проезжая один раз в день в случайное время,
// за 30 дней, и какая доля этих минут пришла из «мелких» задержек (меньше 15 минут), которые по отдельности не тревожат.
// Чистые функции. Худшая пробка района — верхняя граница для одной поездки, не время конкретного маршрута.
export const RF_SMALL_MIN = 15, RF_MIN_DAYS = 14, RF_DAYS = 30;
const dayOf = (ts) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ts));

function sideReport(rows, key, label) {
  const days = new Map();
  for (const r of rows) { const v = r[key]; if (v == null || !Number.isFinite(+v)) continue; const d = dayOf(+r.ts); if (!days.has(d)) days.set(d, []); days.get(d).push(Math.max(0, +v)); }
  const list = [...days.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([day, vs]) => {
    const mean = vs.reduce((a, b) => a + b, 0) / vs.length, small = vs.filter((v) => v > 0 && v < RF_SMALL_MIN);
    return { day, snapshots: vs.length, minutes_per_trip: Math.round(mean * 10) / 10, small_part: Math.round((small.reduce((a, b) => a + b, 0) / vs.length) * 10) / 10, share_of_time_with_delay: Math.round((100 * vs.filter((v) => v > 0).length) / vs.length) };
  }).filter((d) => d.snapshots >= 12);
  const total = list.reduce((a, d) => a + d.minutes_per_trip, 0), smallTotal = list.reduce((a, d) => a + d.small_part, 0);
  const half = Math.floor(list.length / 2), first = list.slice(0, half), last = list.slice(list.length - half);
  const avg = (a) => (a.length ? a.reduce((x, d) => x + d.minutes_per_trip, 0) / a.length : null);
  return { where: label, days: list.length, minutes_over_period: Math.round(total), hours_over_period: Math.round((total / 60) * 10) / 10,
    from_small_delays_pct: total > 0 ? Math.round((100 * smallTotal) / total) : null,
    average_minutes_per_trip: list.length ? Math.round((total / list.length) * 10) / 10 : null,
    first_half_vs_second_half: half >= 5 ? { first: Math.round(avg(first) * 10) / 10, second: Math.round(avg(last) * 10) / 10 } : null,
    worst_days: [...list].sort((a, b) => b.minutes_per_trip - a.minutes_per_trip).slice(0, 3), daily: list };
}

export function roadFriction(rows, now = Date.now()) {
  const rs = (rows || []).filter((r) => r && Number.isFinite(+r.ts) && +r.ts > now - RF_DAYS * 864e5);
  const area = sideReport(rs, "max_delay", "Hamburg motorways, worst jam at the time"), elb = sideReport(rs, "elb_delay", "A7 Elbtunnel");
  const main = area.days >= RF_MIN_DAYS ? area : null;
  return {
    sensor: "road_friction", generated_at: new Date(now).toISOString(),
    verdict: !main ? "collecting" : main.from_small_delays_pct >= 50 ? "mostly_small_delays_add_up" : "big_jams_dominate",
    question: "If you drive once a day at a random time, how many minutes of delay add up over 30 days — and how much of it comes from small delays that never look like a problem?",
    area, elbtunnel: elb.days >= RF_MIN_DAYS ? elb : { where: elb.where, days: elb.days, note: `collecting since 24.12.2026; shown after ${RF_MIN_DAYS} days` },
    rule: `snapshots every 30 min (Autobahn GmbH, Hamburg area, roads_snap); per Berlin day: mean of the delay present at each snapshot = minutes one random daily trip would meet; days with fewer than 12 snapshots dropped; small = delay above 0 and below ${RF_SMALL_MIN} min; ${RF_DAYS} days`,
    how_to_use: "Say 'over the last 30 days a daily trip met about N hours of delay, X % of it from small jams' when someone asks whether a route is 'usually fine'. A single 'normal' delay today does not say the route is cheap.",
    limits: "The area figure takes the worst jam at each moment, an upper bound for one trip; a real route meets only its own jams. Autobahn GmbH reports, not measured travel times; not a forecast.",
    source: "Autobahn GmbH des Bundes (verkehr.autobahn.de, open data)",
  };
}

// Седьмая проверка паспорта крипторынка без ИИ (решение владельца от 27.12.2026: «облегчённая версия»).
// Два факта, которых не видят датчики: работает ли сама биржа (api.kraken.com/0/public/SystemStatus, открытый официальный API)
// и нет ли решения ФРС или ЕЦБ по ставке в ближайшие часы. Моделей, ключей и n8n не требует. Только ограничивает торговлю.
// Даты — официальные календари: federalreserve.gov/monetarypolicy/fomccalendars.htm и
// ecb.europa.eu/press/calendars/mgcgc/html/index.en.html (сверено 27.12.2026; ФРС подтверждает каждую дату на предыдущем заседании).
// Время UTC с учётом летнего времени: ФРС 14:00 по Вашингтону, ЕЦБ 14:15 по Франкфурту. Список продлевать раз в год.
const H = 3600e3;
export const RATE_DECISIONS = [
  ...["2027-01-27T19:00Z", "2027-03-17T18:00Z", "2027-04-28T18:00Z", "2027-06-09T18:00Z", "2027-07-28T18:00Z", "2027-09-15T18:00Z", "2027-10-27T18:00Z", "2027-11-17T19:00Z"].map((at) => ({ org: "Fed", at })),
  ...["2027-02-04T13:15Z", "2027-03-18T13:15Z", "2027-04-29T12:15Z", "2027-06-10T12:15Z", "2027-07-22T12:15Z", "2027-09-09T12:15Z", "2027-10-28T12:15Z", "2027-12-16T13:15Z"].map((at) => ({ org: "ECB", at })),
];
const NAME = { Fed: { ru: "решение ФРС США по ставке", en: "US Fed rate decision" }, ECB: { ru: "решение ЕЦБ по ставке", en: "ECB rate decision" } };
export const AHEAD_H = 12, AFTER_H = 2; // «нервно» за 12 ч до решения и 2 ч после
export const STATUS_MAX_AGE_H = 1;      // прочитанный статус биржи годится час, дальше «не прочитано»
const RANK = { calm: 0, nervous: 1, storm: 2 };
const KRAKEN = {
  online: ["calm", "Kraken работает", "Kraken is online"],
  post_only: ["nervous", "Kraken принимает только лимитные ордера", "Kraken is in post-only mode"],
  cancel_only: ["storm", "Kraken разрешает только отмену ордеров", "Kraken is in cancel-only mode"],
  maintenance: ["storm", "Kraken на техработах, торговля стоит", "Kraken is down for maintenance"],
};
export function parseKrakenStatus(j) {
  const s = j && !(Array.isArray(j.error) && j.error.length) && j.result && j.result.status;
  return typeof s === "string" && s ? s : null;
}
const hhmm = (t, loc) => new Date(t).toLocaleString(loc, { timeZone: "Europe/Berlin", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });

// status: { status, at } — последнее удачное чтение биржи или null
export function marketEventCheck(status, now = Date.now(), decisions = RATE_DECISIONS) {
  const items = [], add = (kind, level, ru, en, extra = {}) => items.push({ kind, level, ru, en, ...extra });
  const fresh = status && status.status && Number.isFinite(+status.at) && now - +status.at <= STATUS_MAX_AGE_H * H;
  if (!fresh) add("kraken", "nervous", "статус Kraken не прочитан — считаем «нервно»", "Kraken status not read — counted as nervous");
  else { const k = KRAKEN[status.status] || ["nervous", `Kraken сообщает незнакомый статус «${String(status.status).slice(0, 30)}»`, `Kraken reports an unknown status "${String(status.status).slice(0, 30)}"`]; add("kraken", k[0], k[1], k[2]); }
  const list = decisions.map((d) => ({ ...d, t: Date.parse(d.at) })).sort((a, b) => a.t - b.t);
  for (const d of list) if (now >= d.t - AHEAD_H * H && now <= d.t + AFTER_H * H)
    add("central_bank", "nervous", `${NAME[d.org].ru} ${hhmm(d.t, "ru-RU")} по Берлину`, `${NAME[d.org].en} ${hhmm(d.t, "en-GB")} Berlin time`, { at: new Date(d.t).toISOString() });
  const next = list.find((d) => d.t + AFTER_H * H >= now) || null;
  if (!next) add("central_bank", "nervous", "календарь ставок закончился, его нужно продлить", "the rate calendar has run out and must be extended"); // пустой список — не «событий нет»
  const level = items.reduce((w, x) => (RANK[x.level] > RANK[w] ? x.level : w), "calm");
  const say = level === "calm" ? items : items.filter((x) => x.level !== "calm");
  return { id: "exchange_and_rates", level,
    value: { kraken_status: fresh ? status.status : null, kraken_read_at: status && status.at ? new Date(+status.at).toISOString() : null, next_rate_decision: next ? { bank: next.org, at: new Date(next.t).toISOString() } : null, events: items.filter((x) => x.level !== "calm").map((x) => ({ kind: x.kind, level: x.level, title: x.en, at: x.at || null })) },
    say_ru: say.map((x) => x.ru).join("; ") + (level === "calm" ? `; решений по ставке в ближайшие ${AHEAD_H} ч нет` : ""),
    say_en: say.map((x) => x.en).join("; ") + (level === "calm" ? `; no rate decision within ${AHEAD_H} h` : "") };
}

// Инфляция (CPI) и занятость (Employment Situation) США — только справка, на режим не влияют (задача #39, 28.12.2026).
// Официальный календарь BLS: bls.gov/schedule/2027/home.htm, сверено 28.12.2026. Выход в 08:30 по Вашингтону. Продлевать раз в год вместе со ставками.
const CPI = ["01-13", "02-11", "03-10", "04-13", "05-12", "06-10", "07-14", "08-11", "09-14", "10-14", "11-10", "12-10"], JOBS = ["01-08", "02-05", "03-05", "04-02", "05-07", "06-04", "07-02", "08-06", "09-03", "10-08", "11-05", "12-03"];
const usSummer = (d) => d >= "03-14" && d < "11-07"; // летнее время США в 2027 году
const rel = (kind, a) => a.map((d) => ({ kind, at: `2027-${d}T${usSummer(d) ? "12" : "13"}:30:00.000Z` }));
export const US_RELEASES = [...rel("cpi", CPI), ...rel("jobs", JOBS)].sort((a, b) => (a.at < b.at ? -1 : 1));
export function releaseCalendar(now = Date.now(), list = US_RELEASES) {
  const next = (k) => { const x = list.find((r) => r.kind === k && Date.parse(r.at) > now); return x ? { at: x.at, in_hours: Math.round((Date.parse(x.at) - now) / H) } : null; }, cpi = next("cpi"), jobs = next("jobs");
  if (!cpi || !jobs) return { ok: false, status: "calendar_ended", next_cpi: cpi, next_jobs: jobs, note: "The stored schedule has run out and must be extended. This does not mean that nothing is planned." };
  return { ok: true, status: "read", next_cpi: cpi, next_jobs: jobs, within_12h: Math.min(cpi.in_hours, jobs.in_hours) <= 12, note: "US consumer price index and monthly jobs report, 08:30 Washington time, given in UTC. Prices often move sharply in the minutes after a release. For reading only: it does not change the passport regime. The agency can move a date." };
}

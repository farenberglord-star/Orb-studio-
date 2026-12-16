// Финляндия: Digitraffic (Fintraffic), открытые данные без ключа — заходы судов в порты и движение поездов. Эстафета открытий #19, прогон 43 (16.12.2026).
// Воркер проверил оба адреса 16.12.2026: 200, JSON и SIRI-XML, свежие значения. Нет разбора или пустой ответ — no_signal, ничего не оценивается и не выдумывается.
export const PORTS_URL = "https://meri.digitraffic.fi/api/port-call/v1/port-calls";
export const RAIL_URL = "https://rata.digitraffic.fi/api/v1/siri/vm";
export const ATTRIBUTION = "Source: Fintraffic / Digitraffic (meri.digitraffic.fi, rata.digitraffic.fi), CC BY 4.0. Orb Studio only counts what the feeds currently show.";
const num = (x) => { const v = Number(x); return Number.isFinite(v) ? v : null; };

// ---------- порты: JSON { dataUpdatedTime, portCalls: [{ portCallTimestamp, portToVisit, prevPort, nextPort, vesselName, imoLloyds, ... }] } ----------
export function summarizePorts(j, now = Date.now()) {
  const list = j && Array.isArray(j.portCalls) ? j.portCalls : null;
  if (!list) return { status: "no_signal", reason: "port-call feed unreadable" };
  const calls = list.filter((c) => c && Date.parse(c.portCallTimestamp));
  if (!calls.length) return { status: "no_signal", reason: "port-call feed returned no calls" };
  const times = calls.map((c) => Date.parse(c.portCallTimestamp)).sort((a, b) => a - b);
  const vessels = new Set(calls.map((c) => c.imoLloyds || c.mmsi || c.vesselName).filter(Boolean));
  const byPort = {};
  for (const c of calls) if (c.portToVisit) byPort[c.portToVisit] = (byPort[c.portToVisit] || 0) + 1;
  const top_ports = Object.entries(byPort).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 8).map(([locode, n]) => ({ locode, calls: n }));
  const updated = j.dataUpdatedTime ? Date.parse(j.dataUpdatedTime) : null;
  return { status: "ok", calls: calls.length, distinct_vessels: vessels.size, ports: Object.keys(byPort).length, top_ports,
    window_from: new Date(times[0]).toISOString(), window_to: new Date(times[times.length - 1]).toISOString(), window_hours: Math.round((times[times.length - 1] - times[0]) / 360000) / 10,
    data_updated: updated ? new Date(updated).toISOString() : null, data_age_min: updated ? Math.max(0, Math.round((now - updated) / 60000)) : null };
}

// ---------- поезда: SIRI VehicleMonitoring XML; время без пояса — по Хельсинки ----------
function tzOffsetMs(ms, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(new Date(ms)).map((x) => [x.type, x.value]));
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000;
}
export function siriTime(s) {
  if (!s) return null; const str = String(s).trim();
  if (/(Z|[+-]\d\d:?\d\d)$/.test(str)) { const t = Date.parse(str); return Number.isFinite(t) ? t : null; }
  const base = Date.parse(str + "Z"); if (!Number.isFinite(base)) return null;
  return base - tzOffsetMs(base, "Europe/Helsinki");
}
export function isoDurationSec(s) {
  const m = String(s || "").trim().match(/^(-)?P(?:T)?(?:(\d+(?:\.\d+)?)H)?(?:(\d+(?:\.\d+)?)M)?(?:(\d+(?:\.\d+)?)S)?$/);
  if (!m || (m[2] == null && m[3] == null && m[4] == null)) return null;
  const v = (Number(m[2] || 0) * 3600) + (Number(m[3] || 0) * 60) + Number(m[4] || 0);
  return m[1] ? -v : v;
}
const tag = (blk, name) => { const m = blk.match(new RegExp("<(?:\\w+:)?" + name + "\\b[^>]*>([^<]*)</(?:\\w+:)?" + name + ">")); return m ? m[1].trim() : null; };
export function parseSiri(xml) {
  const text = String(xml || ""); if (!/<(?:\w+:)?VehicleActivity\b/.test(text)) return null;
  const response = siriTime(tag(text, "ResponseTimestamp"));
  const acts = text.split(/<(?:\w+:)?VehicleActivity\b/).slice(1).map((blk) => ({
    recorded: siriTime(tag(blk, "RecordedAtTime")), valid_until: siriTime(tag(blk, "ValidUntilTime")),
    line: tag(blk, "LineRef"), mode: tag(blk, "VehicleMode"), delay_sec: isoDurationSec(tag(blk, "Delay")) }));
  return { response, acts };
}
const median = (a) => { const s = [...a].sort((x, y) => x - y); const n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : null; };
export function summarizeRail(xml, now = Date.now()) {
  const p = parseSiri(xml);
  if (!p) return { status: "no_signal", reason: "rail feed unreadable" };
  if (!p.acts.length) return { status: "no_signal", reason: "rail feed returned no vehicles" };
  const ref = p.response || now;
  const live = p.acts.filter((a) => a.valid_until != null && a.valid_until >= ref);
  const delays = p.acts.map((a) => a.delay_sec).filter((x) => x != null);
  const lines = new Set(p.acts.map((a) => a.line).filter(Boolean));
  const newest = p.acts.map((a) => a.recorded).filter((x) => x != null).sort((a, b) => b - a)[0] || null;
  const delay = delays.length < 5 ? { status: "no_signal", reason: delays.length ? "fewer than 5 delay values" : "feed carries no delay values", values: delays.length }
    : { status: "ok", values: delays.length, median_min: Math.round(median(delays) / 6) / 10, late_5min_or_more: delays.filter((d) => d >= 300).length, share_late_pct: Math.round(1000 * delays.filter((d) => d >= 300).length / delays.length) / 10 };
  return { status: "ok", vehicles: p.acts.length, vehicles_live: live.length, lines: lines.size,
    response_at: p.response ? new Date(p.response).toISOString() : null, newest_position: newest ? new Date(newest).toISOString() : null,
    newest_position_age_min: newest ? Math.max(0, Math.round((ref - newest) / 60000)) : null, delay };
}

export function combine(ports, rail, now = Date.now()) {
  if (ports.status !== "ok" && rail.status !== "ok") return { ok: false, reason: "Digitraffic answered for neither feed" };
  return { ok: true, as_of: new Date(now).toISOString(), ports, rail };
}

// Бегущая строка баннера Starlink (14.12.2026, просьба владельца): космическая погода, спутники Starlink на орбите,
// люди в космосе и ближайшие/последние старты ракет всех стран (SpaceX, NASA, Роскосмос, китайские компании и др.).
// Здесь только разбор и сборка; сеть — в worker.js. Нет данных — пункт просто не попадает в строку, ничего не придумываем.

const AGENCY = [
  [/space exploration technologies|spacex/i, "SpaceX"],
  [/roscosmos|russian federal space|роскосмос|progress rocket space|khrunichev/i, "Roscosmos"],
  [/china aerospace science and technology|\bcasc\b/i, "CASC"],
  [/expace|china aerospace science and industry|\bcasic\b/i, "CASIC"],
  [/galactic energy/i, "Galactic Energy"], [/landspace/i, "LandSpace"], [/cas space/i, "CAS Space"],
  [/space pioneer|beijing tianbing/i, "Space Pioneer"], [/orienspace/i, "Orienspace"], [/i-space|interstellar glory/i, "iSpace"],
  [/national aeronautics and space administration|\bnasa\b/i, "NASA"],
  [/rocket lab/i, "Rocket Lab"], [/blue origin/i, "Blue Origin"], [/united launch alliance|\bula\b/i, "ULA"],
  [/arianespace/i, "Arianespace"], [/indian space research|\bisro\b/i, "ISRO"],
  [/mitsubishi heavy|japan aerospace|\bjaxa\b/i, "JAXA/MHI"], [/firefly/i, "Firefly"], [/isar aerospace/i, "Isar Aerospace"],
  [/rocket factory augsburg/i, "RFA"],
];
export function agencyShort(name) {
  const s = String(name || "");
  for (const [re, short] of AGENCY) if (re.test(s)) return short;
  return s.length > 22 ? s.slice(0, 21) + "…" : s || null;
}
const CHINA = new Set(["CASC", "CASIC", "Galactic Energy", "LandSpace", "CAS Space", "Space Pioneer", "Orienspace", "iSpace"]);

export function slimLaunch(l) {
  if (!l || !l.net) return null;
  const lsp = l.launch_service_provider || {}, agency = agencyShort(lsp.name || l.lsp_name);
  const rocket = (l.rocket && l.rocket.configuration && (l.rocket.configuration.name || l.rocket.configuration.full_name)) || null;
  let mission = (l.mission && l.mission.name) || String(l.name || "").replace(/^.*\|\s*/, "") || null;
  if (mission && mission.length > 34) mission = mission.slice(0, 33) + "…";
  const loc = l.pad && l.pad.location ? l.pad.location : {};
  return { agency, china: CHINA.has(agency), rocket, mission, net: l.net, status: (l.status && (l.status.abbrev || l.status.name)) || null,
    country: loc.country_code || (l.pad && l.pad.country_code) || null };
}

// Число объектов в ответе CelesTrak FORMAT=tle: по строкам, начинающимся с «1 » (первая строка элементов).
export function countTle(text) {
  if (typeof text !== "string" || !text) return null;
  let n = 0;
  for (const line of text.split("\n")) if (/^1 \d{5}/.test(line)) n++;
  return n > 0 ? n : null;
}

export function buildTicker({ space, up, past, starlink, people, now = Date.now() }) {
  const items = [];
  if (space && space.kp && space.kp.ok) items.push({ k: "kp", kp: space.kp.kp, max_24h: space.kp.max_24h, storm: !!space.kp.storm });
  if (space && space.solar_wind && space.solar_wind.ok && space.solar_wind.speed_kms != null) items.push({ k: "wind", speed: Math.round(space.solar_wind.speed_kms) });
  if (space && space.solar_flares && space.solar_flares.ok) {
    const f = space.solar_flares, n = f.count_24h ?? null, top = f.strongest || null;
    if (n != null) items.push({ k: "flares", n, top });
  }
  if (starlink && starlink.count) items.push({ k: "starlink", n: starlink.count, at: starlink.at || null });
  if (people && people.count != null) items.push({ k: "people", n: people.count });
  const next = (up || []).filter((l) => l && Date.parse(l.net) > now - 3600e3).sort((a, b) => Date.parse(a.net) - Date.parse(b.net));
  // в строку — до 6 ближайших стартов, причём хотя бы один не американский, если такой есть в списке
  const pick = next.slice(0, 6);
  if (!pick.some((l) => l.agency !== "SpaceX" && l.agency !== "NASA" && l.agency !== "ULA" && l.agency !== "Blue Origin")) {
    const other = next.find((l) => !["SpaceX", "NASA", "ULA", "Blue Origin"].includes(l.agency));
    if (other) pick[pick.length - 1] = other;
  }
  for (const l of pick) items.push({ k: "launch", ...l });
  const last = (past || []).filter((l) => l && Date.parse(l.net) <= now).sort((a, b) => Date.parse(b.net) - Date.parse(a.net)).slice(0, 2);
  for (const l of last) items.push({ k: "launched", ...l });
  return { schema: "orb.space-ticker.v1", status: items.length ? "ok" : "no_data", computed_at: new Date(now).toISOString(), items,
    sources: ["NOAA SWPC (space weather)", "Launch Library 2, The Space Devs (launches, people in space)", "CelesTrak (Starlink objects in orbit)"],
    note: "Observed and scheduled values only. Launch times are as published and may move." };
}

// Rijkswaterstaat (Нидерланды), открытый сервис WaterWebservices (Data Distributielaag 2.0): без ключа, общественное достояние.
// Две точки для «Сенсорного шлюза» (решение владельца 15.12.2026): Маас у Маастрихта (расход) и море у Хук-ван-Холланда (уровень).
// Коды мест в DDL 2.0 сменились, поэтому код не зашиваем: раз в неделю берём каталог и ищем место по имени и по нужной величине.
export const RWS_BASE = "https://ddapi20-waterwebservices.rijkswaterstaat.nl";
export const RWS_CATALOG_URL = RWS_BASE + "/METADATASERVICES/OphalenCatalogus";
export const RWS_OBS_URL = RWS_BASE + "/ONLINEWAARNEMINGENSERVICES/OphalenWaarnemingen";
export const RWS_CATALOG_BODY = { CatalogusFilter: { Compartimenten: true, Grootheden: true, Eenheden: true } };
// sensor_id шлюза → что ищем в каталоге (имена по порядку предпочтения)
export const RWS_POINTS = {
  "maas-sint-pieter": { grootheid: "Q", names: [/^sint\s*pieter\b/i, /^eijsden/i, /^borgharen/i] },
  "sea-hoek-van-holland": { grootheid: "WATHTE", names: [/^hoek\s*van\s*holland$/i, /^hoek\s*van\s*holland/i] },
};
const pick = (o, ...ks) => { for (const k of ks) if (o && o[k] != null) return o[k]; return null; };
const grootheidOf = (m) => { const a = (m && (m.AquoMetadata || m)) || {}, g = a.Grootheid || {}; return String(pick(g, "Code") || "").toUpperCase(); };
const compOf = (m) => { const a = (m && (m.AquoMetadata || m)) || {}, c = a.Compartiment || {}; return String(pick(c, "Code") || "").toUpperCase(); };

// Каталог → { sensor_id: { code, name } }. Если каталог связывает места с величинами, берём только места, где мерят нужную величину в поверхностной воде.
export function pickLocations(cat, points = RWS_POINTS) {
  const locs = (cat && (cat.LocatieLijst || cat.Locaties)) || [], meta = (cat && cat.AquoMetadataLijst) || [], links = (cat && cat.AquoMetadataLocatieLijst) || [];
  const metaById = new Map(meta.map((m) => [pick(m, "AquoMetadata_MessageID", "MessageID"), m]));
  const out = {};
  for (const [id, p] of Object.entries(points)) {
    const ok = new Set();
    for (const l of links) { const m = metaById.get(pick(l, "AquoMetaData_MessageID", "AquoMetadata_MessageID")); if (m && grootheidOf(m) === p.grootheid && (!compOf(m) || compOf(m) === "OW")) ok.add(pick(l, "Locatie_MessageID")); }
    const usable = (l) => !links.length || !ok.size || ok.has(pick(l, "Locatie_MessageID"));
    for (const re of p.names) {
      const hit = locs.find((l) => re.test(String(pick(l, "Naam", "Name", "Omschrijving") || "").trim()) && usable(l));
      if (hit) { out[id] = { code: pick(hit, "Code", "LocatieCode"), name: pick(hit, "Naam", "Name", "Omschrijving") }; break; }
    }
  }
  return out;
}

export function obsBody(code, grootheid, nowMs = Date.now(), hours = 3) {
  return { Locatie: { Code: code }, AquoPlusWaarnemingMetadata: { AquoMetadata: { Compartiment: { Code: "OW" }, Grootheid: { Code: grootheid } } },
    Periode: { Begindatumtijd: new Date(nowMs - hours * 3600e3).toISOString(), Einddatumtijd: new Date(nowMs).toISOString() } };
}

// Ответ сервиса → последний настоящий замер { value, timestamp } или null. Пропуски (значение 999999999 у RWS) и не-числа отбрасываем.
export function lastMeasurement(resp) {
  let best = null;
  for (const w of (resp && resp.WaarnemingenLijst) || []) for (const m of w.MetingenLijst || []) {
    const t = pick(m, "Tijdstip", "Tijdstempel", "Datumtijd"), v = m.Meetwaarde ? +m.Meetwaarde.Waarde_Numeriek : NaN, ms = Date.parse(t);
    if (!Number.isFinite(v) || Math.abs(v) >= 99999999 || !Number.isFinite(ms)) continue;
    if (!best || ms > best.ms) best = { value: v, timestamp: new Date(ms).toISOString(), ms };
  }
  return best ? { value: best.value, timestamp: best.timestamp } : null;
}

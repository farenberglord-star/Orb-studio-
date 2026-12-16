// Пробник ждущих источников эстафеты открытий (просьба владельца 14.12.2026: «сделай, чтобы они стали датчиками»).
// Из песочницы Клода эти хосты закрыты прокси, а воркер их видит. Список адресов ЖЁСТКО задан здесь — никаких адресов из запроса
// (иначе это был бы открытый прокси). Отдаёт статус, тип и образец ответа, по которому строится датчик. Ничего не публикует.
const ymd = (t) => new Date(t).toISOString().slice(0, 10);

export function probeList(now = Date.now()) {
  const d1 = ymd(now - 2 * 864e5), d0 = ymd(now - 864e5);
  return [
    { id: "un_sanctions", source: "UN Security Council Consolidated List", url: "https://scsanctions.un.org/resources/xml/en/consolidated.xml", max: 800 },
    { id: "hh_things_count", source: "Hamburg SensorThings", url: "https://iot.hamburg.de/v1.1/Things?$top=0&$count=true" },
    { id: "hh_lade", source: "Hamburg SensorThings", url: "https://iot.hamburg.de/v1.1/Things?$top=3&$count=true&$filter=substringof('Lades',name)&$expand=Datastreams($select=@iot.id,name;$top=3)" },
    { id: "hh_ds_names", source: "Hamburg SensorThings", url: "https://iot.hamburg.de/v1.1/Datastreams?$top=60&$skip=0&$select=name&$orderby=@iot.id desc", max: 6000 },
    { id: "hh_verkehr", source: "Hamburg SensorThings", url: "https://iot.hamburg.de/v1.1/Datastreams?$top=3&$count=true&$filter=substringof('Verkehr',name)&$select=@iot.id,name,description" },
    { id: "hh_rad", source: "Hamburg SensorThings", url: "https://iot.hamburg.de/v1.1/Things?$top=3&$count=true&$filter=substringof('StadtRAD',name)&$select=@iot.id,name,description" },
    { id: "bsh_root", source: "BSH Wasserstandsvorhersage", url: "https://wasserstand-nordsee.bsh.de/", max: 12000, from: 3000 },
    // Воздух Ломбардии (ARPA, CC0) — тест доступа из воркера 16.12.2026 перед датчиком NO2/PM (Милан, Бергамо, Брешия)
    { id: "lomb_nicp_last", source: "ARPA Lombardia · Dati sensori aria", url: "https://www.dati.lombardia.it/resource/nicp-bhqi.json?$select=max(data)" },
    { id: "lomb_nicp_no2", source: "ARPA Lombardia · Dati sensori aria", url: "https://www.dati.lombardia.it/resource/nicp-bhqi.json?" + new URLSearchParams({ $where: "idsensore in('5504','5586','30163')", $order: "data DESC", $limit: "6" }), max: 1500 },
    { id: "lomb_nicp_pm", source: "ARPA Lombardia · Dati sensori aria", url: "https://www.dati.lombardia.it/resource/nicp-bhqi.json?" + new URLSearchParams({ $where: "idsensore in('20429','6931','9961','20529','10399','9984')", $order: "data DESC", $limit: "6" }), max: 1500 },
    { id: "lomb_nrt_last", source: "ARPA Lombardia · Dati sensori aria NRT", url: "https://www.dati.lombardia.it/resource/ykhg-b8rs.json?$select=max(data)" },
    { id: "entsog_agg", source: "ENTSOG Transparency", url: `https://transparency.entsog.eu/api/v1/aggregatedData?countryKey=DE&periodType=day&limit=4&timezone=CET&from=${d0}&to=${d0}` },
  ];
}

async function readHead(r, max) {
  const reader = r.body && r.body.getReader(); if (!reader) return "";
  const dec = new TextDecoder(); let out = "";
  try { while (out.length < max) { const { value, done } = await reader.read(); if (done) break; out += dec.decode(value, { stream: true }); } } catch {}
  reader.cancel().catch(() => {});
  return out.slice(0, max);
}

export async function probeOne(p, max0 = 3500) {
  const max = p.max || max0, from = p.from || 0;
  const t0 = Date.now();
  try {
    const r = await fetch(p.url, { redirect: "follow", signal: AbortSignal.timeout(12000), headers: { "User-Agent": "OrbStudioProbe/1.0 (+https://orbstudio.org)", Accept: "application/json, application/xml, text/csv, */*" } });
    return { ...p, status: r.status, content_type: r.headers.get("content-type") || "", last_modified: r.headers.get("last-modified") || null, ms: Date.now() - t0, sample: (await readHead(r, from + max)).slice(from) };
  } catch (e) { return { ...p, status: 0, error: String(e?.message || e).slice(0, 120), ms: Date.now() - t0 }; }
}

export async function probeAll(now = Date.now()) {
  const res = await Promise.all(probeList(now).map((p) => probeOne(p)));
  return { ok: true, as_of: new Date(now).toISOString(), note: "Fixed list of candidate data addresses from the discovery relay, fetched by the worker. Samples only, for building sensors.", probes: res };
}

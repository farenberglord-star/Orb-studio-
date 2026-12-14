// Пробник ждущих источников эстафеты открытий (просьба владельца 14.12.2026: «сделай, чтобы они стали датчиками»).
// Из песочницы Клода эти хосты закрыты прокси, а воркер их видит. Список адресов ЖЁСТКО задан здесь — никаких адресов из запроса
// (иначе это был бы открытый прокси). Отдаёт статус, тип и образец ответа, по которому строится датчик. Ничего не публикует.
const ymd = (t) => new Date(t).toISOString().slice(0, 10);

export function probeList(now = Date.now()) {
  const d1 = ymd(now - 2 * 864e5), d0 = ymd(now - 864e5);
  return [
    { id: "hh_ds_temp", source: "Hamburg SensorThings", url: "https://iot.hamburg.de/v1.1/Datastreams?$top=5&$filter=substringof('emperatur',name)" },
    { id: "hh_ds", source: "Hamburg SensorThings", url: "https://iot.hamburg.de/v1.1/Datastreams?$top=8&$select=@iot.id,name,description,unitOfMeasurement" },
    { id: "hh_root", source: "Hamburg SensorThings", url: "https://iot.hamburg.de/v1.1/" },
    { id: "un_sanctions", source: "UN Security Council Consolidated List", url: "https://scsanctions.un.org/resources/xml/en/consolidated.xml" },
    { id: "bsh_root", source: "BSH Wasserstandsvorhersage", url: "https://wasserstand-nordsee.bsh.de/" },
    { id: "bsh_hh", source: "BSH Wasserstandsvorhersage", url: "https://wasserstand-nordsee.bsh.de/data/DE__508P.json" },
    { id: "entsog_op", source: "ENTSOG Transparency", url: `https://transparency.entsog.eu/api/v1/operationalData?periodType=day&indicator=Physical%20Flow&limit=3&timezone=CET&from=${d1}&to=${d0}` },
    { id: "entsog_agg", source: "ENTSOG Transparency", url: `https://transparency.entsog.eu/api/v1/AggregatedData?countryKey=DE&periodType=day&limit=5&timezone=CET&from=${d1}&to=${d0}` },
  ];
}

async function readHead(r, max) {
  const reader = r.body && r.body.getReader(); if (!reader) return "";
  const dec = new TextDecoder(); let out = "";
  try { while (out.length < max) { const { value, done } = await reader.read(); if (done) break; out += dec.decode(value, { stream: true }); } } catch {}
  reader.cancel().catch(() => {});
  return out.slice(0, max);
}

export async function probeOne(p, max = 3500) {
  const t0 = Date.now();
  try {
    const r = await fetch(p.url, { redirect: "follow", signal: AbortSignal.timeout(12000), headers: { "User-Agent": "OrbStudioProbe/1.0 (+https://orbstudio.org)", Accept: "application/json, application/xml, text/csv, */*" } });
    return { ...p, status: r.status, content_type: r.headers.get("content-type") || "", last_modified: r.headers.get("last-modified") || null, ms: Date.now() - t0, sample: await readHead(r, max) };
  } catch (e) { return { ...p, status: 0, error: String(e?.message || e).slice(0, 120), ms: Date.now() - t0 }; }
}

export async function probeAll(now = Date.now()) {
  const res = await Promise.all(probeList(now).map((p) => probeOne(p)));
  return { ok: true, as_of: new Date(now).toISOString(), note: "Fixed list of candidate data addresses from the discovery relay, fetched by the worker. Samples only, for building sensors.", probes: res };
}

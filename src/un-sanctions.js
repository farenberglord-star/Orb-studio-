// Сводный санкционный список Совета Безопасности ООН (эстафета открытий #19, прогон 13; образец получен воркером 14.12.2026;
// «да» владельца 14.12.2026: «сделай, чтобы они стали датчиками»). Официальный XML без ключа, обновляется при каждом решении комитетов.
// Только счёт и последние включения из официального документа: кто в списке — решение СБ ООН, не наша оценка.
export const UN_XML = "https://scsanctions.un.org/resources/xml/en/consolidated.xml";
export const ATTRIBUTION = "United Nations Security Council Consolidated List (scsanctions.un.org), official XML, no key.";

const tag = (block, t) => { const m = block.match(new RegExp("<" + t + ">([\\s\\S]*?)</" + t + ">")); return m ? m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() : ""; };
const dates = (block, t) => { const m = block.match(new RegExp("<" + t + ">([\\s\\S]*?)</" + t + ">")); return m ? [...m[1].matchAll(/\d{4}-\d{2}-\d{2}/g)].map((x) => x[0]) : []; };
const name = (b) => ["FIRST_NAME", "SECOND_NAME", "THIRD_NAME", "FOURTH_NAME"].map((t) => tag(b, t)).filter(Boolean).join(" ");

export function parse(xml) {
  const s = String(xml || "");
  const generated = (s.match(/dateGenerated="([^"]+)"/) || [])[1] || null;
  const one = (kind) => [...s.matchAll(new RegExp("<" + kind + ">([\\s\\S]*?)</" + kind + ">", "g"))].map((m) => {
    const b = m[1], upd = dates(b, "LAST_DAY_UPDATED");
    return { kind: kind === "INDIVIDUAL" ? "individual" : "entity", name: name(b), list: tag(b, "UN_LIST_TYPE"), ref: tag(b, "REFERENCE_NUMBER"),
      listed_on: (tag(b, "LISTED_ON").match(/\d{4}-\d{2}-\d{2}/) || [])[0] || null, last_updated: upd.length ? upd.sort().pop() : null };
  });
  return { generated, rows: [...one("INDIVIDUAL"), ...one("ENTITY")] };
}

export function summarize(parsed, now = Date.now()) {
  const { generated, rows } = parsed || {};
  if (!rows || !rows.length) return { ok: false, reason: "no entries in the UN list" };
  const since = (d, days) => d && Date.parse(d + "T00:00:00Z") >= now - days * 864e5;
  const by = {}; for (const r of rows) { const k = r.list || "unknown"; by[k] = by[k] || { list: k, individuals: 0, entities: 0 }; by[k][r.kind === "individual" ? "individuals" : "entities"]++; }
  const newest = (key) => rows.filter((r) => r[key]).sort((a, b) => (b[key] > a[key] ? 1 : b[key] < a[key] ? -1 : 0));
  const added = newest("listed_on"), changed = newest("last_updated");
  return { ok: true, list_generated: generated, total: rows.length,
    individuals: rows.filter((r) => r.kind === "individual").length, entities: rows.filter((r) => r.kind === "entity").length,
    added_30d: rows.filter((r) => since(r.listed_on, 30)).length, added_365d: rows.filter((r) => since(r.listed_on, 365)).length,
    amended_30d: rows.filter((r) => since(r.last_updated, 30)).length,
    newest_listed_on: added[0] ? added[0].listed_on : null, newest_amended_on: changed[0] ? changed[0].last_updated : null,
    latest_additions: added.slice(0, 5).map(({ kind, name, list, ref, listed_on }) => ({ kind, name, list, ref, listed_on })),
    latest_amendments: changed.slice(0, 5).map(({ kind, name, list, ref, last_updated }) => ({ kind, name, list, ref, last_updated })),
    by_regime: Object.values(by).sort((a, b) => b.individuals + b.entities - a.individuals - a.entities) };
}

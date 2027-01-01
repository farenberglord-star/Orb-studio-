// Датчик «Интернет: сбои и блокировки» (IODA и OONI): «нет данных» — не ноль.
// 01.01.2027 в 11:43 радио сказало «сбоев нет ни в одной стране»: IODA не дала данных, а датчик посчитал пустой список как 0 (через два часа — 66 стран).
// Мир без единого события IODA за двое суток или без единого измерения OONI за сутки не бывает, поэтому пустой ответ тоже считаем молчанием источника.
export const hasOutageData = (ev) => !!(ev && Array.isArray(ev.data) && ev.data.length);
export const hasBlockData = (wc) => !!(wc && Array.isArray(wc.result) && wc.result.length);
export function internetCounts(ev, wc, outages, blocks) {
  const o = hasOutageData(ev), b = hasBlockData(wc);
  return { outages_24h: o ? outages.length : null, outages: o ? outages.slice(0, 8) : null, confirmed_block_countries: b ? blocks.length : null, blocks: b ? blocks.slice(0, 10) : null,
    ...(o && b ? {} : { no_data: [...(o ? [] : ["outages (IODA did not answer)"]), ...(b ? [] : ["blocks (OONI did not answer)"])] }) };
}
// Строка датчика (страница /sensors и факты для радио). name(cc, fallback) — название страны уже безопасным текстом
export function internetLine(W, ni, name) {
  const o = ni.outages_24h, b = ni.confirmed_block_countries, top = (l) => l.slice(0, 3).map((x) => name(x.cc, x.country)).join(", ");
  return (o == null ? W.netNone : `${W.net} ${o} ${W.countries}${ni.outages && ni.outages[0] ? ` (${W.worst}: ${top(ni.outages)})` : ""}`) + "; "
    + (b == null ? W.blocksNone : `${W.blocks} ${b} ${W.countries}${ni.blocks && ni.blocks[0] ? `, ${W.most}: ${top(ni.blocks)}` : ""}`) + " (IODA, OONI)";
}

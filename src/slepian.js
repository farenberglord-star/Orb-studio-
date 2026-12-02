// Датчик «Слепиан–Вольф» — в честь Дэвида Слепиана (1923–2007) и Джека Кейла Вольфа (1935–2011): «Noiseless coding of correlated
// information sources» (1973): двум коррелированным источникам вместе нужна лишь их общая информация. Вместе с Зивом и Лемпелем
// (сжатие по словарю повторов, 1977): сколько байт добавляет издание к сжатому тексту всех остальных заголовков дня.
// Около нуля — издание повторяет остальных; около единицы — оно приносит своё. Не говорит, кто прав и кто у кого списал.
export const SLEPIAN = {
  name: "David Slepian and Jack Keil Wolf", years: "1923–2007 · 1935–2011",
  idea: "Slepian-Wolf theorem (1973): correlated sources need together only their joint information, not the sum of both.",
  wiki: { en: "https://en.wikipedia.org/wiki/Slepian%E2%80%93Wolf_coding" },
  also: [{ name: "Jacob Ziv", years: "1931–2023" }, { name: "Abraham Lempel", years: "1936–2023" }],
  note: "Named in their honour. Orb Studio is not connected with their families, Bell Labs or UC San Diego.",
};
export const SW_HOURS = 24, SW_MIN_HEADLINES = 3, SW_MIN_OUTLETS = 5, SW_ECHO = 0.35;
const r2 = (x) => Math.round(x * 100) / 100;
const outletOf = (s) => String(s || "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/+$/, "");
export async function deflatedSize(text) {
  const cs = new CompressionStream("deflate-raw"), w = cs.writable.getWriter(); w.write(new TextEncoder().encode(text)); w.close();
  const r = cs.readable.getReader(); let n = 0; for (;;) { const { done, value } = await r.read(); if (done) break; n += value.length; } return n;
}
const norm = (h) => String(h || "").toLowerCase().replace(/\s+/g, " ").trim();
// rows: [{ source, headline, first_ts }]
export async function slepianReport(rows, now = Date.now(), size = deflatedSize) {
  const since = now - SW_HOURS * 3600e3, by = new Map();
  for (const r of rows || []) { if (!r || !r.headline || !r.source || !(+r.first_ts > since) || +r.first_ts > now) continue;
    const o = outletOf(r.source), s = by.get(o) || new Map(); s.set(norm(r.headline), +r.first_ts); by.set(o, s); }
  const outlets = [...by.entries()].filter(([, s]) => s.size >= SW_MIN_HEADLINES).map(([o, s]) => ({ outlet: o, lines: [...s.entries()].sort((a, b) => a[1] - b[1]).map((x) => x[0]) }));
  if (outlets.length < SW_MIN_OUTLETS) return { sensor: "slepian", honour: SLEPIAN, generated_at: new Date(now).toISOString(), verdict: "collecting", outlets_measured: outlets.length };
  const textOf = (list) => list.flatMap((x) => x.lines).join("\n");
  const total = await size(textOf(outlets)), res = [];
  for (const o of outlets) {
    const without = await size(textOf(outlets.filter((x) => x !== o))), alone = await size(o.lines.join("\n"));
    const added = Math.max(0, total - without);
    res.push({ outlet: o.outlet, headlines: o.lines.length, bytes_alone: alone, bytes_added_to_others: added, new_share: alone ? r2(Math.min(1, added / alone)) : null });
  }
  res.sort((a, b) => a.new_share - b.new_share);
  const echo = res.filter((x) => x.new_share < SW_ECHO);
  return {
    sensor: "slepian", honour: SLEPIAN, generated_at: new Date(now).toISOString(), window_hours: SW_HOURS,
    verdict: echo.length ? "some_outlets_echo_others" : "outlets_add_their_own",
    question: "How much does each outlet add beyond what the other outlets already said today, measured by compression?",
    outlets_measured: res.length, echo_outlets: echo, most_new: res.slice(-5).reverse(), outlets: res,
    rule: `Headlines of the last ${SW_HOURS} h, outlets with ${SW_MIN_HEADLINES}+ headlines. new_share = (deflate size of all outlets' headlines minus the size without this outlet) / deflate size of this outlet alone. Below ${SW_ECHO}: most of what the outlet said is already in the others (Lempel-Ziv finds it as repeats).`,
    how_to_use: "Count an echo outlet as a weak second voice, not an independent confirmation. Outlets with a high new_share add their own wording or facts, which may be news or may be noise.",
    limits: "Compression sees repeated words, not meaning: a translation of the same news counts as new, a common phrase across different news counts as a repeat. Never says who copied whom.",
    disclaimer: "Indicator, not advice.",
  };
}

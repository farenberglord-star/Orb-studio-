// Время публикации новости из ленты (02.01.2027). Раньше читали только <pubDate>, а лента Deutsche Welle (RSS 1.0 / RDF) его не даёт:
// все её заголовки получали время чтения, выглядели свежими и не старели. Порядок: pubDate → dc:date → published → updated.
// Нет ни одного — 0, и тогда время берётся из прошлой копии ленты: когда мы увидели этот заголовок впервые.
export const TIME_TAGS = ["pubDate", "dc:date", "published", "updated"];
export function itemTime(read) {
  for (const t of TIME_TAGS) { const ms = Date.parse(read(t) || ""); if (ms > 0) return ms; }
  return 0;
}
// items: [{ title, ts, no_time? }], old — прошлая копия той же ленты. Заголовку без времени возвращаем прежнее, если он уже был.
export function keepFirstSeen(items, old) {
  const was = new Map((old || []).filter((x) => x && x.title && x.ts > 0).map((x) => [x.title, x.ts]));
  return (items || []).map((x) => (x.no_time && was.has(x.title) ? { ...x, ts: Math.min(x.ts, was.get(x.title)) } : x));
}

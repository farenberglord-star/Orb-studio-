// Анонимная «форма запроса» для счётчика hits (с 23.12.2026): какие параметры передают агенты, без текстов и без IP.
// Имена параметров — только из белого списка (остальные сливаются в "other"), значения — только из белых списков
// (id радаров, языки, зоны библиотеки, монеты, окна времени по корзинам); всё прочее заменяется на "*".
// Так число разных строк в hits ограничено, а свободный текст (q, text, headline) никогда не сохраняется.
export const QS_KEYS = ["radar", "id", "lang", "hours", "days", "zone", "coin", "market", "sensor", "limit", "format", "since", "q", "text", "headline", "tool"];
const LANGS = new Set(["ru", "de", "en"]), COINS = new Set(["btc", "eth", "xrp", "sol", "usdt", "usdc"]);
const bucket = (v, steps) => { const n = Number(v); if (!Number.isFinite(n) || n <= 0) return "*"; for (const s of steps) if (n <= s) return String(s); return ">" + steps[steps.length - 1]; };
export function shapeValue(k, v, known = {}) {
  const x = String(v ?? "").trim().toLowerCase().slice(0, 40);
  if (k === "lang") return LANGS.has(x) ? x : "*";
  if (k === "coin") return COINS.has(x) ? x : "*";
  if (k === "radar" || k === "id") return known.radars && known.radars.has(x) ? x : "*";
  if (k === "zone") return known.zones && known.zones.has(x) ? x : "*";
  if (k === "hours") return bucket(x, [1, 6, 24, 72, 168]);
  if (k === "days") return bucket(x, [1, 7, 14, 30, 90]);
  if (k === "limit") return bucket(x, [10, 50, 100, 500]);
  if (k === "format") return ["json", "csv", "md", "text", "html"].includes(x) ? x : "*";
  return "*"; // q, text, headline, since, market, sensor, tool: только факт, что параметр передан
}
// entries: [[key, value], ...] (URLSearchParams или аргументы MCP). Пусто → null (ничего не пишем).
export function queryShape(entries, known = {}) {
  const parts = new Map();
  for (const [k0, v] of entries || []) {
    const k = String(k0 || "").toLowerCase(); if (!k) continue;
    const key = QS_KEYS.includes(k) ? k : "other";
    if (parts.has(key)) continue;
    parts.set(key, key === "other" ? "*" : shapeValue(key, typeof v === "object" ? "" : v, known));
  }
  if (!parts.size) return null;
  return [...parts.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([k, v]) => k + "=" + v).join("&").slice(0, 120);
}

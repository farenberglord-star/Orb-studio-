// Откуда пришёл человек: только домен-источник из заранее известного списка или «other», без адресов и без привязки к человеку.
// Внутренние переходы по сайту не считаются. Пустой referrer = «direct» (набрал адрес, закладка, мессенджер без referrer).
const OWN = /(^|\.)orbstudio\.org$/i;
const KNOWN = [
  [/(^|\.)google\.[a-z.]+$/i, "google"], [/(^|\.)bing\.com$/i, "bing"], [/(^|\.)duckduckgo\.com$/i, "duckduckgo"],
  [/(^|\.)yandex\.[a-z.]+$/i, "yandex"], [/(^|\.)ecosia\.org$/i, "ecosia"], [/(^|\.)brave\.com$/i, "brave"],
  [/(^|\.)(t\.co|x\.com|twitter\.com)$/i, "x"], [/(^|\.)tiktok\.com$/i, "tiktok"], [/(^|\.)(youtube\.com|youtu\.be)$/i, "youtube"],
  [/(^|\.)(facebook\.com|fb\.com|l\.facebook\.com)$/i, "facebook"], [/(^|\.)instagram\.com$/i, "instagram"],
  [/(^|\.)reddit\.com$/i, "reddit"], [/(^|\.)(t\.me|telegram\.org|web\.telegram\.org)$/i, "telegram"],
  [/(^|\.)(chatgpt\.com|openai\.com)$/i, "chatgpt"], [/(^|\.)claude\.ai$/i, "claude"], [/(^|\.)perplexity\.ai$/i, "perplexity"],
  [/(^|\.)(gemini\.google\.com)$/i, "gemini"], [/(^|\.)github\.com$/i, "github"], [/(^|\.)(linkedin\.com|lnkd\.in)$/i, "linkedin"],
];
/** host из document.referrer (клиент шлёт только hostname) -> метка или null (не считать). */
export function refLabel(host) {
  const h = String(host == null ? "" : host).trim().toLowerCase().slice(0, 100);
  if (!h) return "direct";
  if (!/^[a-z0-9.-]+$/.test(h)) return "other";  // мусор не пускаем в базу
  if (OWN.test(h) || h.endsWith(".pages.dev") && h.startsWith("geoquant")) return null;
  // gemini.google.com раньше общего google
  for (const [re, name] of [KNOWN[16], ...KNOWN.filter((_, i) => i !== 16)]) if (re.test(h)) return name;
  return "other";
}

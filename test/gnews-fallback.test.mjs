import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Функция живёт в worker.js; проверяем её отдельно, вырезав исходник (worker.js целиком тянет зависимости Cloudflare).
const src = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
const body = src.slice(src.indexOf("function gnewsToBing"), src.indexOf("async function fetchFeedNow"));
const gnewsToBing = new Function("return " + body)();

test("Google News search feed maps to the same Bing News query", () => {
  assert.equal(gnewsToBing("https://news.google.com/rss/search?q=bitcoin%20OR%20ethereum%20OR%20XRP%20when%3A1d&hl=en&gl=US&ceid=US:en"),
    "https://www.bing.com/news/search?q=bitcoin%20OR%20ethereum%20OR%20XRP&format=rss&mkt=en-US");
  assert.match(gnewsToBing("https://news.google.com/rss/search?q=Polizei%20OR%20Gericht%20when%3A2d&hl=de&gl=DE&ceid=DE:de"), /mkt=de-DE$/);
  assert.equal(gnewsToBing("https://feeds.bbci.co.uk/news/world/rss.xml"), null);
});

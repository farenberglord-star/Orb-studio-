import test from "node:test";
import assert from "node:assert/strict";
import { viewedRecently } from "../src/click-honesty.js";
const req = (cookie) => new Request("https://orbstudio.org/go/kraken?from=prices", { headers: cookie ? { cookie } : {} });
const NOW = Date.parse("2026-12-29T18:00:00Z"), s = (d) => String(Math.floor(NOW / 1000) - d);
test("clicks: a human click needs a page view from the same browser within a day", () => {
  assert.equal(viewedRecently(req(`orb_v=${s(600)}`), NOW), true);
  assert.equal(viewedRecently(req(`a=1; orb_v=${s(3600)}; b=2`), NOW), true);
  assert.equal(viewedRecently(req(`orb_v=${s(90000)}`), NOW), false); // старше суток
  assert.equal(viewedRecently(req(""), NOW), false);
  assert.equal(viewedRecently(req("orb_v=abc"), NOW), false);
  assert.equal(viewedRecently(req("xorb_v=" + s(10)), NOW), false);
});

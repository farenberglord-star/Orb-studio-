import test from "node:test";
import assert from "node:assert/strict";
import { CHECK24, check24Target, energyAdHtml } from "../src/check24.js";
test("CHECK24: only known products redirect; a product without a link shows no button", () => {
  assert.equal(check24Target(""), CHECK24.c24bank);
  for (const p of ["https://evil.example", "__proto__", "constructor", "kfz"]) assert.equal(check24Target(p), null);
  assert.equal(energyAdHtml({ strom: null, gas: null }), "");
  const one = energyAdHtml({ strom: "x", gas: null });
  assert.match(one, /Anzeige/); assert.match(one, /p=strom/); assert.doesNotMatch(one, /p=gas/);
  for (const u of Object.values(CHECK24)) if (u) assert.match(u, /^https:\/\/a\.check24\.net\/.*[?&]pid=1183329(&|$)/);
});
import { readFileSync } from "node:fs";
const R = (f) => readFileSync(new URL("../" + f, import.meta.url), "utf8");
test("energie pages: every CHECK24 button is marked as an ad, opens in a new tab and is sponsored; no forms, frames or direct partner URLs", () => {
  for (const f of ["public/energie.html", "public/de/energie.html", "public/en/energie.html"]) {
    const h = R(f), a = h.match(/<a [^>]*\/go\/check24[^>]*>/g);
    assert.equal(a.length, 3, f);
    for (const x of a) { assert.match(x, /rel="sponsored nofollow noopener"/); assert.match(x, /target="_blank"/); }
    assert.equal((h.match(/class="ad"/g) || []).length, a.length);
    assert.doesNotMatch(h, /<form|<iframe|<input|check24\.net/);
    for (const x of a) assert.ok(check24Target(x.match(/p=(\w+)/)[1]), "button without a link: " + x);
    for (const l of ["ru", "de", "en"]) assert.match(h, new RegExp(`hreflang="${l}"`));
    assert.match(h, /href="\/energie" class="on"/);
  }
  assert.equal((R("public/robots.txt").match(/Disallow: \/go\/check24/g) || []).length, 2);
});

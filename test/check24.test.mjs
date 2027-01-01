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

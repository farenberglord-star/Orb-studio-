import test from "node:test";
import assert from "node:assert/strict";
import { refLabel } from "../src/referrer.js";

test("known sources get a short label, nothing else is stored", () => {
  assert.equal(refLabel("www.google.com"), "google");
  assert.equal(refLabel("www.google.de"), "google");
  assert.equal(refLabel("gemini.google.com"), "gemini");
  assert.equal(refLabel("t.co"), "x");
  assert.equal(refLabel("l.facebook.com"), "facebook");
  assert.equal(refLabel("chatgpt.com"), "chatgpt");
  assert.equal(refLabel("some-blog.example"), "other");  // чужой домен не хранится
});
test("empty referrer is direct, own site is not counted, junk is other", () => {
  assert.equal(refLabel(""), "direct");
  assert.equal(refLabel(null), "direct");
  assert.equal(refLabel("orbstudio.org"), null);
  assert.equal(refLabel("www.orbstudio.org"), null);
  assert.equal(refLabel("evil.com/<script>"), "other");
  assert.equal(refLabel("notgoogle.com.evil.io"), "other");
});

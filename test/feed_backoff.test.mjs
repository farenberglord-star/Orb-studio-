import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
test("feed backoff: 1h, 2h, then capped at 3h; wired into fetchFeed", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  const m = w.match(/function feedBackoffMs\(n\) \{ (.+?) \}/); assert.ok(m);
  const f = new Function("n", m[1]); assert.equal(f(1), 3600e3); assert.equal(f(2), 7200e3); assert.equal(f(5), 10800e3);
  assert.match(w, /resting = bo && Date\.now\(\) < bo\.until/); assert.match(w, /delete fc\.backoff\[url\]/); assert.match(w, /FEED_BACKOFF_KEY, fc\.backoff/);
});

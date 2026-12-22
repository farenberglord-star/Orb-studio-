import test from "node:test";
import assert from "node:assert/strict";

test("fedreg: plain fallback url has no fields[] list", async () => {
  const { presUrl } = await import("../src/fedreg.js");
  assert.ok(presUrl(Date.UTC(2026, 11, 22)).includes("fields%5B%5D=title")); assert.ok(!presUrl(Date.UTC(2026, 11, 22), 14, true).includes("fields"));
  assert.ok(presUrl(Date.UTC(2026, 11, 22), 14, true).includes("PRESDOCU"));
});

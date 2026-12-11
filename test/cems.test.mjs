import test from "node:test";
import assert from "node:assert/strict";
import { summarize } from "../src/cems.js";

const now = Date.parse("2026-12-11T12:00:00Z");
const sample = { count: 3, results: [
  { code: "EMSR900", name: "Flood in Romania", countries: ["Romania"], activationTime: "2026-12-09T08:00:00", eventTime: "2026-12-08T12:00:00", category: "Flood", closed: false, gdacsId: "FL1", n_products: 4 },
  { code: "EMSR899", name: "Storm in the Caribbean", countries: "Haiti, Cuba", activationTime: "2026-11-25T02:43:00", category: { slug: "storm", name: "Storm" }, closed: true },
  { code: "EMSR850", name: "Old fire", countries: ["Greece"], activationTime: "2026-08-01T10:00:00", category: "Wildfire", closed: true } ] };

test("cems: open, new in 7/30 days, Europe, newest first", () => {
  const r = summarize(sample, now);
  assert.equal(r.ok, true); assert.equal(r.open_now, 1); assert.equal(r.new_7d, 1); assert.equal(r.new_30d, 2); assert.equal(r.europe_30d, 1);
  assert.equal(r.latest[0].code, "EMSR900"); assert.deepEqual(r.latest[1].countries, ["Haiti", "Cuba"]); assert.equal(r.latest[1].category, "Storm");
  assert.equal(r.by_category_30d.Flood, 1);
  assert.equal(summarize({ results: [] }, now).ok, false);
});

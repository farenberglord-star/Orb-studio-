import test from "node:test";
import assert from "node:assert/strict";
import { statusOf, TIMEOUT, update, pathMap, serialize, parse, diff, build, schemaState } from "../src/codd.js";

test("codd: status — empty is not error", () => {
  assert.equal(statusOf(TIMEOUT), "timeout");
  assert.equal(statusOf(null), "error");
  assert.equal(statusOf({ ok: false }), "error");
  assert.equal(statusOf({ items: [], count: 0 }), "empty");
  assert.equal(statusOf({ items: [1], count: 1 }), "ok");
  assert.equal(statusOf({ items: [], total: 5 }), "ok");
  assert.equal(statusOf([]), "empty");
});
test("codd: schema change needs two sightings; empty/error do not touch the shape", () => {
  const A = { a: 1, rows: [{ x: 1 }] }, B = { a: 1, rows: [{ y: 1 }] };
  let e = update(undefined, A, 1000);
  assert.equal(schemaState(e, 1000), "learning");
  e = update(e, A, 2000); e = update(e, A, 3000); assert.equal(schemaState(e, 3000), "same");
  e = update(e, B, 4000); assert.equal(schemaState(e, 4000), "same"); // один раз — ещё не смена
  e = update(e, { items: [] }, 4500); assert.equal(e.status, "empty"); assert.ok(e.pending); // пустой ответ форму не трогает
  e = update(e, B, 5000); assert.equal(schemaState(e, 5000), "changed");
  assert.deepEqual(e.last_change.added, ["rows[].y"]); assert.deepEqual(e.last_change.removed, ["rows[].x"]);
});
test("codd: a field going null is a null_flip, not a format change", () => {
  const a = parse(serialize(pathMap({ p: 1 }))), b = parse(serialize(pathMap({ p: null })));
  const d = diff(a, b); assert.equal(d.type_changed.length, 0); assert.equal(d.null_flips.length, 1);
});
test("codd: build never allows 'nothing found' for broken sources", () => {
  let ok = update(undefined, { v: 1 }, 1), bad = update(undefined, TIMEOUT, 1);
  const r = build({ good: ok, bad }, { good: ["g1"], bad: ["b1"], new: ["n1"] }, { g1: "stale" }, 2);
  assert.deepEqual(r.answer.never_say_nothing_found, ["bad", "good"]); // good устарел по карте свежести
  assert.equal(r.sources.find((x) => x.source === "good").status, "stale");
  assert.equal(r.sources.find((x) => x.source === "new").status, "not_checked_yet");
  assert.equal(r.summary.timeout, 1);
});

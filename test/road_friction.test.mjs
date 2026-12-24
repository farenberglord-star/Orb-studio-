import { test } from "node:test";
import assert from "node:assert/strict";
import { roadFriction } from "../src/road-friction.js";

const now = Date.UTC(2026, 11, 24, 12), H = 3600e3;
const rows = (days, f) => { const out = []; for (let d = 1; d <= days; d++) for (let k = 0; k < 48; k++) out.push({ ts: now - d * 864e5 + k * 18e5 - 12 * H, max_delay: f(k), elb_delay: null }); return out; };

test("road friction: small delays all day add up and are flagged", () => {
  const r = roadFriction(rows(20, () => 5), now);
  assert.equal(r.verdict, "mostly_small_delays_add_up");
  assert.ok(r.area.days >= 19); assert.equal(r.area.from_small_delays_pct, 100);
  assert.ok(Math.abs(r.area.average_minutes_per_trip - 5) < 0.01);
});

test("road friction: one big jam a day dominates; short history is collecting", () => {
  assert.equal(roadFriction(rows(20, (k) => (k === 17 ? 60 : 0)), now).verdict, "big_jams_dominate");
  assert.equal(roadFriction(rows(5, () => 5), now).verdict, "collecting");
  assert.ok(roadFriction(rows(20, () => 5), now).elbtunnel.note);
});

import test from "node:test";
import assert from "node:assert/strict";
import { gasBurn, GAS_BURN_RATIO } from "../src/gas-cross.js";

const H = 36e5, now = Date.UTC(2026, 11, 6, 9, 30);
const mk = (fn) => { const out = []; const end = Math.floor(now / H) * H; for (let i = 24 * 35; i >= 1; i--) out.push({ t: end - i * H, p: fn(i) }); return out; };

test("gas burn: normal days are not high, a day at 1.5x is high", () => {
  const calm = gasBurn(mk(() => 4000), now);
  assert.equal(calm.verdict, "measured"); assert.equal(calm.high, false); assert.equal(calm.ratio, 1);
  const hot = gasBurn(mk((i) => (i <= 24 ? 6000 : 4000)), now);
  assert.equal(hot.high, true); assert.equal(hot.ratio, 1.5); assert.equal(hot.usual_mw, 4000); assert.ok(GAS_BURN_RATIO > 1);
});
test("gas burn: too little data or holes mean collecting, never a signal; unfinished hour is ignored", () => {
  assert.equal(gasBurn([], now).verdict, "collecting");
  assert.equal(gasBurn(mk(() => 4000).slice(-100), now).verdict, "collecting");
  const withNulls = mk((i) => (i <= 24 ? NaN : 4000)).filter((x) => Number.isFinite(x.p));
  assert.notEqual(gasBurn(withNulls, now).verdict, "measured"); // ряд оборван на сутки: старое окно не считается сегодняшним
  const s = mk(() => 4000); s.push({ t: Math.floor(now / H) * H, p: 99999 });
  assert.equal(gasBurn(s, now).high, false);
});

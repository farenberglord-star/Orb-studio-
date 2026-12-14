import { test } from "node:test";
import assert from "node:assert/strict";
import { krbTape, parseTicker, futuresItems, TAPE_SPOT } from "../src/krb-tape.js";

test("krb tape: no BTC/ETH/XRP spot (they are in the banner chips)", () => {
  for (const m of TAPE_SPOT) assert.ok(!/^(XBT|BTC|ETH|XRP)EUR$/.test(m.pair), m.pair);
});
test("krb tape: bad answers give no price, not zero", async () => {
  assert.equal(parseTicker({ error: ["EQuery:Unknown asset pair"] }), null);
  assert.equal(parseTicker({ error: [], result: { X: { c: ["0", "1"], o: "1" } } }), null);
  const d = await krbTape(async () => { throw new Error("down"); }, null);
  assert.equal(d.status, "no_signal"); assert.equal(d.items.length, 0);
});
test("krb tape: futures from the sensor, stale snapshot ignored", () => {
  assert.equal(futuresItems({ stale: true, mark_usd: 1 }).length, 0);
  const f = futuresItems({ mark_usd: 90000, change_24h_pct: 1.5, coins: { ETH: { symbol: "PF_ETHUSD", mark_usd: 3000 }, XRP: { status: "not_read" } } });
  assert.deepEqual(f.map((x) => x.label), ["BTC-PERP", "ETH-PERP"]);
});

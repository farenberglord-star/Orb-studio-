import test from "node:test";
import assert from "node:assert/strict";
import { monthlyCandles, krbCandles } from "../src/krb-candles.js";

const wk = (iso, o, h, l, c) => [Date.parse(iso) / 1000, String(o), String(h), String(l), String(c), "0", "0", 0];

test("weekly Kraken candles merge into calendar months", () => {
  const m = monthlyCandles([
    wk("2026-01-05", 1, 1.2, 0.9, 1.1), wk("2026-01-12", 1.1, 1.5, 1.0, 1.4), wk("2026-01-26", 1.4, 1.45, 0.8, 0.95),
    wk("2026-02-02", 0.95, 1.0, 0.7, 0.75), wk("2026-02-09", 0, 0, 0, 0)
  ]);
  assert.equal(m.length, 2);
  assert.deepEqual(m[0], { t: Date.UTC(2026, 0, 1), o: 1, h: 1.5, l: 0.8, c: 0.95 });
  assert.deepEqual(m[1], { t: Date.UTC(2026, 1, 1), o: 0.95, h: 1.0, l: 0.7, c: 0.75 });
});

test("keeps only the last N months", () => {
  const rows = []; for (let i = 0; i < 40; i++) rows.push(wk(new Date(Date.UTC(2023, i, 3)).toISOString(), 1, 2, 0.5, 1.5));
  assert.equal(monthlyCandles(rows, 30).length, 30);
});

test("no data is no_signal, not an empty chart", async () => {
  const r = await krbCandles(async () => { throw new Error("down"); });
  assert.equal(r.status, "no_signal");
  assert.equal(r.candles.length, 0);
});

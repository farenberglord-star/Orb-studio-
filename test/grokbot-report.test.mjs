import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
const src = w.slice(w.indexOf("function grokbotReportClean("), w.indexOf("// сделки и открытые ордера на счёте Kraken"));
const clean = new Function(src + "; return grokbotReportClean;")();
test("grokbot report: valid report is kept, garbage rejected, route needs a token", () => {
  const r = clean({ at: new Date().toISOString(), total_eur: "1179.12", assets: [{ asset: "XRP", kind: "spot", amount: 1266.78, eur: 872.65 }],
    trades: [{ id: "O1", pair: "XBTUSDC", time: Date.now() / 1000 - 60, side: "покупка", price: 44300, volume: 0.00109, cost: 44.88 }],
    open: [{ pair: "ETHUSDC", side: "buy", ordertype: "limit", price: 1368, price2: 1335, volume: 0.035 }], secret: "dropped" });
  assert.equal(r.error, undefined); assert.equal(r.report.total_eur, 1179.12); assert.equal(r.report.trades[0].side, "buy");
  assert.ok(r.report.trades[0].time > 1e12); assert.equal(r.report.open[0].id, "open-1"); assert.equal(r.report.secret, undefined);
  assert.ok(clean({ total_eur: -1 }).error); assert.ok(clean({ total_eur: 5, at: "2020-01-01" }).error);
  assert.ok(clean({ total_eur: 5, trades: [{ pair: "X", side: "hold", time: Date.now(), price: 1, volume: 1, cost: 1 }] }).error);
  assert.match(w, /p === "\/api\/v1\/grokbot-report"/); assert.match(w, /GROKBOT_REPORT_TOKEN/); assert.match(w, /timingSafeEqual/);
});

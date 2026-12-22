import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { banachSeries, banachReport } from "../src/banach.js";

const S = 18e5, T0 = Math.floor(Date.UTC(2026, 10, 20) / S);
// 800 шагов; каждые 40 шагов — толчок +12 на шаге k=1; after(k, блок) — уровень в блоке относительно его начала
const shock = (after) => { const rows = []; for (let i = 0; i < 800; i++) { const k = i % 40, blk = Math.floor(i / 40); rows.push({ ts: (T0 + i) * S, c: 50 + after(k, blk) }); } return rows; };
test("a shock that stays, partly fades or goes back is told apart", () => {
  const stays = shock((k, blk) => 12 * blk + (k >= 1 ? 12 : 0)); assert.equal(banachSeries(stays, "c").pattern, "stays");
  const back = shock((k) => (k === 1 ? 12 : 0)); const b = banachSeries(back, "c"); assert.equal(b.pattern, "reverts"); assert.equal(b.still_there_after_4h, 0);
  const half = shock((k, blk) => 6 * blk + (k >= 1 && k <= 2 ? 12 : k >= 3 ? 6 : 0)); assert.equal(banachSeries(half, "c").pattern, "partly_given_back");
});
test("too few shocks: collecting; steps where many radars jump are skipped as feed failures", () => {
  assert.equal(banachSeries(shock((k, blk) => 12 * blk + (k >= 1 ? 12 : 0)).slice(0, 100), "c").pattern, "collecting"); assert.equal(banachSeries([], "c").pattern, "collecting");
  const rows = []; for (let i = 0; i < 600; i++) { const jump = i % 30 === 0 ? 12 : 0; const row = { ts: (T0 + i) * S }; for (const c of ["c", "g", "k", "b", "p", "e", "n", "j", "w"]) row[c] = 50 + (jump && i % 30 === 0 ? (Math.floor(i / 30) % 2 ? 12 : 0) : 0) * (i % 30 === 0 ? 1 : 0); rows.push(row); }
  assert.ok(banachReport(rows).feed_wide_steps_skipped > 0); assert.equal(banachReport(rows).radars.find((s) => s.id === "crypto").pattern, "collecting");
});
test("report keeps the honest limits; wiring in place", () => {
  const r = banachReport(shock((k, blk) => 12 * blk + (k >= 1 ? 12 : 0))); assert.match(r.caveat, /Few shocks/); assert.match(r.rule, /stays/);
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /p === "\/api\/v1\/banach"/); assert.match(w, /name: "get_banach"/); assert.match(w, /tool: "get_banach"/);
  assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), /get_banach/); assert.match(readFileSync(new URL("../public/.well-known/agent.json", import.meta.url), "utf8"), /api\/v1\/banach/);
});

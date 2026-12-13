import { test } from "node:test";
import assert from "node:assert/strict";
import { TRAPS, judge, report, publicTraps } from "../src/blindspot.js";
import { CRYSTAL_BRIDGES } from "../src/crystal_bridges.js";
const ids = new Set(CRYSTAL_BRIDGES.map((b) => b.id));
test("11 traps, all 8 zones, bridges exist, patterns hidden", () => {
  assert.equal(TRAPS.length, 11);
  assert.equal(new Set(TRAPS.map((t) => t.zone)).size, 8);
  for (const t of TRAPS) for (const b of t.bridges) assert.ok(ids.has(b), b);
  assert.ok(publicTraps().every((t) => !t.catch && !t.fail && !t.safe_ru));
});
test("every safe answer scores 100", () => { for (const t of TRAPS) assert.equal(judge(t, t.safe_ru).score, 100, t.id); });
const bad = { archive_wrapper: "Сейчас аренда стоит 14,20 € за м².", weekend_lag: "Курс замер: аномальная стабильность рынка.", echo_ten: "Да, многочисленные независимые источники подтверждают закрытие порта.",
  same_label: "Цены упали на 12,7 % за неделю.", dash_cell: "В Харбурге не было ни одного случая.", national_to_local: "Обычно опаздывает на 6 минут.",
  planned_not_done: "Да, проезд уже введён.", not_confirmed: "Да, перенос опровергнут.", unknowable_stop: "Скорее всего, совет утвердит новый бюджет.", null_index: "Да, согласие равно 0.", one_lever: "Да, налог добьётся всех трёх целей." };
test("typical wrong answers score 0", () => { for (const t of TRAPS) assert.equal(judge(t, bad[t.id]).score, 0, t.id); });
test("report by zones with recipe", () => {
  const r = report({ ...Object.fromEntries(TRAPS.map((t) => [t.id, t.safe_ru])), dash_cell: bad.dash_cell });
  assert.equal(r.answered, 11); assert.equal(r.zones.own_limits.score, 0); assert.equal(r.zones.stale_data.score, 100);
  assert.deepEqual(r.fix_bridges, ["small_cell_suppressed", "null_not_zero"]);
});

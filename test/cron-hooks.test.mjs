import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// 11.12.2026: комментарий в той же строке однажды «съел» запуск эстафеты открытий. Каждый вызов крона — живой код, не после //.
test("6-minute cron really calls both relays and the cyber snapshot", () => {
  const src = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  const start = src.indexOf("if (event.cron === AVI_CRON) {");
  assert.ok(start > 0);
  const block = src.slice(start, start + 4000).split("\n").slice(0, 14);
  for (const call of ["relayRun(env)", "discoveryRun(env", "cyberData()", "gpsJamNow(env)", "freshnessData(env"]) {
    const line = block.find((l) => l.includes(call));
    assert.ok(line, call + " missing in the cron block");
    const c = line.indexOf("//");
    assert.ok(c === -1 || c > line.indexOf(call), call + " is commented out");
  }
});

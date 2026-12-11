import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// 11.12.2026: наши проверки раздували статистику — lychee в визитах агентов, Lighthouse в просмотрах людей.
test("own checks are not counted as agents or people", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /const SELF_UA = \/\^lychee/);
  assert.match(w, /if \(agent && !isSelfCheck\(request\)\)/);
  const lh = readFileSync(new URL("../.github/workflows/lighthouse.yml", import.meta.url), "utf8");
  assert.match(lh, /configPath: \.\/\.github\/lighthouserc\.json/);
  const rc = JSON.parse(readFileSync(new URL("../.github/lighthouserc.json", import.meta.url), "utf8"));
  assert.match(rc.ci.collect.settings.extraHeaders, /orb_owner=1/);
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// 11.12.2026: Lighthouse на телефоне — главная 31, «Зал славы» 32, «Рубка» 42 из 100 из-за 3D, загружаемого сразу.
// three.js и модули голограмм на этих страницах грузит только lazy3d.js (после загрузки страницы и прокрутки до 3D).
test("home, hall and bridge load 3D lazily in all languages", () => {
  for (const lang of ["", "de/", "en/"]) for (const page of ["index", "hall", "bridge"]) {
    const s = readFileSync(new URL(`../public/${lang}${page}.html`, import.meta.url), "utf8");
    assert.ok(!s.includes("three.js/r128/three.min.js"), `${lang}${page}: three.js still loaded directly`);
    assert.ok(!/<script src="\/(hall3d|bridge3d|orbcore3d|factor3d|anna-robot)\.js"/.test(s), `${lang}${page}: 3D module still loaded directly`);
    assert.match(s, /<script src="\/lazy3d\.js"><\/script>/);
    assert.match(s, /Lazy3D\(/);
  }
});

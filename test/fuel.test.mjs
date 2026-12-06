import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fuelPassport, fuelReport, fuelData, dieselAlert, FUEL_RADIUS_KM, FUEL_TTL_MS } from "../src/fuel.js";

const S = (brand, place, diesel, extra = {}) => ({ brand, name: brand, place, street: "X", isOpen: true, diesel, e5: 1.8, e10: 1.75, ...extra });

test("fuel passport: closed, empty, impossible and outlier prices are dropped, prices never changed", () => {
  const st = [S("A", "Hamburg", 1.69), S("B", "Hamburg", 1.65), S("C", "Buxtehude", 1.72), S("D", "Harburg", 1.7),
    S("closed", "Hamburg", 1.5, { isOpen: false }), S("none", "Hamburg", null), S("false", "Hamburg", false), S("zero", "Hamburg", 0),
    S("range", "Hamburg", 0.999), S("typo", "Hamburg", 2.4)];
  const p = fuelPassport(st, "diesel");
  assert.equal(p.stations_total, 10);
  assert.equal(p.stations_passed, 4);
  assert.deepEqual(p.rejected, { closed: 1, no_price: 3, out_of_range: 1, outlier: 1 });
  assert.equal(p.lowest, 1.65);
  assert.ok(p.outlier_bounds.high > 1.9 && p.outlier_bounds.low < 1.6); // границы «необычной цены» для объяснения на странице
  assert.deepEqual(p.top.map((x) => x.price), [1.65, 1.69, 1.7, 1.72]); // цены ровно такие, как пришли
});

test("fuel report: attribution, passport note, no key, all three fuels", () => {
  const r = fuelReport([S("A", "Hamburg", 1.69)], Date.now());
  assert.equal(r.status, "ok");
  assert.match(r.attribution, /Tankerkönig\.de, CC BY 4\.0/);
  assert.deepEqual(Object.keys(r.fuels), ["diesel", "e5", "e10"]);
  assert.match(r.passport.note, /never changes a price/);
  assert.ok(!/apikey/i.test(JSON.stringify(r)));
});

test("fuel data: radius within API limit, shared cache is used, no key means unavailable, no call to the API while cache is fresh", async () => {
  assert.ok(FUEL_RADIUS_KM <= 25); assert.ok(FUEL_TTL_MS >= 5 * 60e3);
  const noKey = await fuelData({}, { sharedGet: async () => null, sharedPut: async () => {} });
  assert.equal(noKey.status, "unavailable");
  const cached = { stations: [S("A", "Hamburg", 1.69)], at: Date.now() };
  let fetched = false; const real = globalThis.fetch; globalThis.fetch = async () => { fetched = true; throw new Error("must not be called"); };
  try {
    const r = await fuelData({ TANKERKOENIG_KEY: "k" }, { sharedGet: async () => cached, sharedPut: async () => {} });
    assert.equal(r.status, "ok"); assert.equal(r.cached, true); assert.equal(fetched, false);
  } finally { globalThis.fetch = real; }
});

test("fuel: Stade is a separate circle, Hamburg numbers are not mixed with it, a failing Stade call does not break Hamburg", async () => {
  const r = fuelReport([S("A", "Hamburg", 1.69)], Date.now(), [S("B", "Stade", 1.99), S("C", "Stade", 2.01)]);
  assert.equal(r.fuels.diesel.median, 1.69);
  assert.equal(r.stade.fuels.diesel.stations_passed, 2);
  assert.equal(fuelReport([S("A", "Hamburg", 1.69)], Date.now()).stade, null);
  const urls = []; const real = globalThis.fetch; let put = null;
  globalThis.fetch = async (u) => { urls.push(String(u)); if (/lat=53\.5993/.test(u)) throw new Error("down"); return { ok: true, json: async () => ({ ok: true, stations: [S("A", "Hamburg", 1.69)] }) }; };
  try {
    const d = await fuelData({ TANKERKOENIG_KEY: "k" }, { sharedGet: async () => null, sharedPut: async (e, k, v) => { put = v; } });
    assert.equal(d.status, "ok"); assert.equal(d.stade, null); assert.equal(urls.length, 2);
    assert.ok(urls.every((u) => /rad=25&/.test(u)));
  } finally { globalThis.fetch = real; }
});

test("fuel drill 06.12.2026: diesel above 3.30 is seen, not dropped as implausible; an early jump at a minority is counted", () => {
  const mk = (n, f) => Array.from({ length: n }, (_, i) => S("S" + i, "Hamburg", f(i)));
  const rep = (st) => fuelReport(st, Date.now());
  const normal = rep(mk(300, () => 1.97)); assert.equal(dieselAlert(normal).length, 0);
  const spike = rep(mk(300, () => 3.3)); assert.equal(spike.fuels.diesel.stations_passed, 300); assert.equal(spike.fuels.diesel.median, 3.3);
  const a = dieselAlert(spike); assert.equal(a.length, 1); assert.equal(a[0].type, "value_fuel_diesel_high"); assert.equal(a[0].area, "Hamburg");
  const some = rep(mk(300, (i) => (i % 10 < 4 ? 3.3 : 1.97))); // 40 % уже дороже 2,60, средняя ещё спокойна
  assert.equal(some.fuels.diesel.median, 1.97); assert.ok(some.fuels.diesel.alert.share >= 0.39); assert.equal(dieselAlert(some).length, 1);
  assert.equal(dieselAlert(rep(mk(300, (i) => (i % 10 < 2 ? 3.3 : 1.97)))).length, 0); // 20 % — ещё не тревога
  assert.equal(dieselAlert(rep(mk(10, () => 3.3))).length, 0); // меньше 20 заправок — мало данных, не тревога
  const st = fuelReport(mk(300, () => 1.97), Date.now(), mk(100, () => 2.9)); assert.equal(dieselAlert(st)[0].area, "Stade");
  assert.equal(dieselAlert({ status: "unavailable" }).length, 0);
  assert.equal(fuelPassport([S("typo", "Hamburg", 19.9)], "diesel").rejected.out_of_range, 1); // опечатка всё ещё отсекается
});

test("fuel pages: three languages, canonical, hreflang, partner banners, attribution, share on X, in sitemap, route wired", () => {
  const rd = (f) => readFileSync(new URL("../" + f, import.meta.url), "utf8");
  for (const [f, lang] of [["public/tools/fuel.html", "ru"], ["public/de/tools/fuel.html", "de"], ["public/en/tools/fuel.html", "en"]]) {
    const h = rd(f);
    assert.match(h, new RegExp(`<html lang="${lang}">`));
    assert.match(h, /rel="canonical" href="https:\/\/orbstudio\.org[^"]*\/tools\/fuel"/);
    assert.match(h, /hreflang="de"/); assert.match(h, /\/go\/kraken\?from=fuel/); assert.match(h, /\/go\/starlink\?from=fuel/);
    assert.match(h, /tankerkoenig\.de/); assert.match(h, /CC BY 4\.0/); assert.match(h, /x\.com\/intent\/post/);
    assert.match(h, /\/api\/v1\/fuel-hamburg/); assert.match(h, /id="bar"/); assert.match(h, /id="rows"/); assert.ok(!/demo|демо/i.test(h));
  }
  const sm = rd("public/sitemap.xml");
  for (const u of ["/tools/fuel", "/de/tools/fuel", "/en/tools/fuel"]) assert.ok(sm.includes(`<loc>https://orbstudio.org${u}</loc>`));
  const w = rd("src/worker.js");
  assert.match(w, /p === "\/api\/v1\/fuel-hamburg"/); assert.match(w, /"tools\/fuel"/); assert.match(w, /"tools", "fuel", "court"/);
});

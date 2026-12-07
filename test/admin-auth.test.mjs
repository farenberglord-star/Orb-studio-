import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { adminAuth, adminLogin, adminLogout, safeNext, loginPage, MAX_FAILS, SESSION_COOKIE } from "../src/admin-auth.js";

const KEY = "test-key-not-a-secret";
function deps() {
  const db = { "admin-key": { key: KEY } };
  return { db, sharedGet: async (k) => (db[k] === undefined ? null : JSON.parse(JSON.stringify(db[k]))), sharedPut: async (k, v) => { db[k] = JSON.parse(JSON.stringify(v)); } };
}
const req = (url, init = {}) => new Request(url, { ...init, headers: { "cf-connecting-ip": "1.2.3.4", ...(init.headers || {}) } });

test("ключ в адресе (?key=) больше не принимается", async () => {
  const d = deps();
  const r = await adminAuth(d, req("https://orbstudio.org/api/v1/admin/live?key=" + KEY));
  assert.equal(r.ok, false);
  assert.equal(r.status, 403);
});

test("ключ в заголовке принимается (X-Admin-Key и Bearer)", async () => {
  const d = deps();
  assert.equal((await adminAuth(d, req("https://orbstudio.org/api/v1/admin/live", { headers: { "x-admin-key": KEY } }))).ok, true);
  assert.equal((await adminAuth(d, req("https://orbstudio.org/api/v1/admin/live", { headers: { authorization: "Bearer " + KEY } }))).ok, true);
  assert.equal((await adminAuth(d, req("https://orbstudio.org/api/v1/admin/live", { headers: { "x-admin-key": "wrong" } }))).ok, false);
});

test("вход по ключу даёт сессию: HttpOnly, Secure, SameSite=Strict; сессия работает и гаснет", async () => {
  const d = deps();
  const l = await adminLogin(d, req("https://orbstudio.org/api/v1/admin/login", { method: "POST" }), KEY);
  assert.equal(l.ok, true);
  assert.match(l.cookie, /HttpOnly/); assert.match(l.cookie, /Secure/); assert.match(l.cookie, /SameSite=Strict/);
  assert.ok(!l.cookie.includes(KEY));
  const token = l.cookie.split(";")[0].split("=")[1];
  const withCookie = (m = "GET", extra = {}) => req("https://orbstudio.org/api/v1/admin/live", { method: m, headers: { cookie: `${SESSION_COOKIE}=${token}`, ...extra } });
  assert.equal((await adminAuth(d, withCookie())).ok, true);
  // в базе лежит только хэш токена
  assert.ok(!JSON.stringify(d.db["admin-sessions"]).includes(token));
  // запрос, меняющий данные, с чужого сайта отклоняется
  assert.equal((await adminAuth(d, withCookie("POST", { origin: "https://evil.example" }))).ok, false);
  assert.equal((await adminAuth(d, withCookie("POST", { origin: "https://orbstudio.org" }))).ok, true);
  // выход гасит сессию
  await adminLogout(d, withCookie());
  assert.equal((await adminAuth(d, withCookie())).ok, false);
});

test("просроченная сессия не работает", async () => {
  const d = deps();
  const t0 = 1_800_000_000_000;
  const l = await adminLogin(d, req("https://orbstudio.org/api/v1/admin/login", { method: "POST" }), KEY, t0);
  const token = l.cookie.split(";")[0].split("=")[1];
  const r = req("https://orbstudio.org/api/v1/admin/live", { headers: { cookie: `${SESSION_COOKIE}=${token}` } });
  assert.equal((await adminAuth(d, r, t0 + 11 * 3600e3)).ok, true);
  assert.equal((await adminAuth(d, r, t0 + 13 * 3600e3)).ok, false);
});

test("лимит неудачных попыток: после MAX_FAILS ответ 429, даже с верным ключом", async () => {
  const d = deps();
  const t0 = 1_800_000_000_000;
  for (let i = 0; i < MAX_FAILS; i++) {
    const r = await adminLogin(d, req("https://orbstudio.org/api/v1/admin/login", { method: "POST" }), "wrong" + i, t0 + i);
    assert.equal(r.status, 403);
  }
  const blocked = await adminLogin(d, req("https://orbstudio.org/api/v1/admin/login", { method: "POST" }), KEY, t0 + 100);
  assert.equal(blocked.ok, false); assert.equal(blocked.status, 429); assert.ok(blocked.retry_after > 0);
  // другой адрес не затронут
  const other = await adminLogin(d, req("https://orbstudio.org/api/v1/admin/login", { method: "POST", headers: { "cf-connecting-ip": "9.9.9.9" } }), KEY, t0 + 100);
  assert.equal(other.ok, true);
  // через 15 минут окно проходит
  const later = await adminLogin(d, req("https://orbstudio.org/api/v1/admin/login", { method: "POST" }), KEY, t0 + 16 * 60e3);
  assert.equal(later.ok, true);
  // адрес посетителя в базе не хранится
  assert.ok(!JSON.stringify(d.db["admin-fails"] || {}).includes("1.2.3.4"));
});

test("адрес возврата после входа только свой: чужие и двойной слэш отбрасываются", () => {
  assert.equal(safeNext("/admin"), "/admin");
  assert.equal(safeNext("/me"), "/me");
  assert.equal(safeNext("//evil.example"), "/admin");
  assert.equal(safeNext("https://evil.example"), "/admin");
  assert.equal(safeNext("/\\evil.example"), "/admin");
  assert.ok(loginPage("//evil.example").includes('value="/admin"'));
});

test("в worker.js ключ из адреса не читается, у админ-адресов CORS снимается, CSP рабочий, Permissions-Policy есть", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.ok(!/searchParams\.get\("key"\)/.test(w), "ключ из адреса больше не читается");
  assert.match(w, /noCors\(res\)/);
  assert.match(w, /"Content-Security-Policy": CSP_POLICY/);
  assert.ok(!/"Content-Security-Policy-Report-Only"/.test(w));
  assert.match(w, /"Permissions-Policy": PERMISSIONS_POLICY/);
  const h = readFileSync(new URL("../public/_headers", import.meta.url), "utf8");
  assert.match(h, /^\s+Content-Security-Policy: /m);
  assert.ok(!/Report-Only/.test(h));
  assert.match(h, /Permissions-Policy: camera=\(\), microphone=\(\)/);
  assert.match(h, /media-src 'self' blob: data:/);
});

import test from "node:test";
import assert from "node:assert/strict";
import { getSwitches, setSwitches, isPaused, controlPage } from "../src/relay-control.js";
import { relayRun, relayStatus } from "../src/scout-relay.js";
import { discoveryRun } from "../src/discovery-relay.js";
import { readFileSync } from "node:fs";

// Мини-D1: только таблица shared (k, v, ts).
function fakeEnv(extra = {}) {
  const shared = new Map();
  const DB = { prepare(sql) { return { _a: [], bind(...a) { this._a = a; return this; },
    async run() { if (/INSERT INTO shared/.test(sql)) shared.set(this._a[0], { v: this._a[1], ts: this._a[2] }); return { meta: {} }; },
    async first() { if (/FROM shared/.test(sql)) return shared.get(this._a[0]) || null; return null; },
    async all() { return { results: [] }; } }; } };
  return { DB, DEEPSEEK_API_KEY: "x", ...extra };
}

test("relay switches: default on, pause/resume per target and all", async () => {
  const env = fakeEnv();
  assert.deepEqual(await getSwitches(env), { scout: true, discovery: true });
  assert.equal((await setSwitches(env, "scout", "pause")).ok, true);
  assert.deepEqual(await getSwitches(env), { scout: false, discovery: true });
  await setSwitches(env, "all", "pause");
  assert.equal(await isPaused(env, "discovery"), true);
  await setSwitches(env, "all", "resume");
  assert.deepEqual(await getSwitches(env), { scout: true, discovery: true });
  assert.equal((await setSwitches(env, "nope", "pause")).ok, false);
  assert.equal((await setSwitches(env, "all", "stop")).ok, false);
});

test("pause stops manual runs and cron (both relays); env switch still wins", async () => {
  const env = fakeEnv();
  await setSwitches(env, "all", "pause");
  assert.equal((await relayRun(env)).status, "paused");
  assert.equal((await relayRun(env, Date.now(), true)).status, "paused");
  assert.equal((await discoveryRun(env, [], Date.now(), true)).status, "paused");
  const off = fakeEnv({ SCOUT_RELAY: "0" });
  assert.equal((await relayRun(off)).status, "off");
});

test("status shows paused flag", async () => {
  const env = fakeEnv();
  await setSwitches(env, "scout", "pause");
  assert.equal((await relayStatus(env)).paused, true);
});

test("worker: relay run/control routes are owner-only, POST switches, force wired", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  assert.match(w, /\/api\/v1\/scout-relay\/run"\) \{[^]*?relayGuard\(\)[^]*?relayRun\(env, Date\.now\(\), url\.searchParams\.get\("force"\) === "1"\)/);
  assert.match(w, /\/api\/v1\/relays\/control"\) \{[^]*?relayGuard\(\)/);
  assert.match(w, /request\.method === "POST"[^]*?setSwitches/);
  assert.match(w, /Retry-After/);
});

test("control page posts to the control route and has no keys", () => {
  const h = controlPage();
  assert.match(h, /\/api\/v1\/relays\/control/);
  assert.ok(!/key|secret/i.test(h.replace(/autocomplete|keys/g, "")));
});

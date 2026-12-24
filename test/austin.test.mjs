import { test } from "node:test";
import assert from "node:assert/strict";
import { deadlineOf, isPromise, austinStories, austinReport, AUSTIN_STALL_DAYS } from "../src/austin.js";

const D = 864e5, now = Date.UTC(2026, 11, 24, 12);

test("austin: promise detection skips forecasts, denials and done steps", () => {
  assert.equal(isPromise("Government vows to cut energy prices"), true);
  assert.equal(isPromise("Regierung kündigt Rentenreform an"), true);
  assert.equal(isPromise("Oil could rise further"), false);
  assert.equal(isPromise("Iraq denies OPEC suspension plans"), false);
  assert.equal(isPromise("US shelves plans for business deals with Russia"), false);
  assert.equal(isPromise("Lehrer soll Schülerin bestohlen haben"), false);
  assert.equal(isPromise("Parliament approved the tariff law"), false);
});

test("austin: dates in headlines", () => {
  const t = Date.UTC(2026, 11, 1);
  assert.equal(deadlineOf("Minister plans tax cut by March 2027", t).kind, "month");
  assert.equal(deadlineOf("Thousands march in Berlin", t).has_date, false);
  assert.equal(new Date(deadlineOf("Regierung will Rente ab 1.7. erhöhen", t).deadline_ts).getUTCFullYear(), 2027);
  assert.equal(deadlineOf("Kanzler kündigt Reform für nächste Woche an", t).kind, "relative");
  assert.equal(deadlineOf("Путин пообещал ответить в декабре", t).kind, "month");
  assert.equal(deadlineOf("EU plans market reform", t).has_date, false);
});

test("austin: undated promise with no later event stalls; one with an event moves", () => {
  const rows = [
    { radar: "politics", source: "a", headline: "Government vows to cut grid fees for households", first_ts: now - 20 * D, n_max: 3 },
    { radar: "politics", source: "b", headline: "Minister pledges new harbour tunnel for Hamburg", first_ts: now - 20 * D, n_max: 3 },
    { radar: "politics", source: "c", headline: "Parliament approves new harbour tunnel for Hamburg", first_ts: now - 10 * D, n_max: 4 },
    { radar: "politics", source: "d", headline: "Ministry promises bridge repair in Kiel by March 2026", first_ts: now - 300 * D, n_max: 2 },
    { radar: "politics", source: "e", headline: "Council plans new tram line for Bremen", first_ts: now - 3 * D, n_max: 2 },
  ];
  const st = Object.fromEntries(austinStories(rows, now).map((s) => [s.headline.split(" ")[0], s.state]));
  assert.equal(st.Government, "stalled_no_date");
  assert.equal(st.Minister, "followed_by_event");
  assert.equal(st.Ministry, "deadline_passed");
  assert.equal(st.Council, "too_early");
  assert.ok(AUSTIN_STALL_DAYS >= 7);
});

test("austin: too few promises is collecting, never a verdict", () => {
  const r = austinReport([{ radar: "x", source: "a", headline: "Government vows to cut grid fees", first_ts: now - 20 * D, n_max: 3 }], now);
  assert.equal(r.verdict, "collecting");
  assert.equal(r.stalled_no_date, 1);
});

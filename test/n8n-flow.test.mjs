import { test } from "node:test";
import assert from "node:assert/strict";
import { flowStages, flowStats, flowReport, slimRunData, n8nFlowData, N8N_STAGES, filterBy } from "../src/n8n-flow.js";

const ok = () => [{ executionStatus: "success", data: { main: [[{ json: { secret: "PROMPT TEXT", url: "https://x.example" } }]] } }];
function fullRun() {
  const rd = {};
  for (const [id, nodes] of N8N_STAGES) if (id !== "p") for (const n of nodes) if (!/^4[fg]\. Mistral/.test(n)) rd[n] = ok(); // запасной фильтр в обычном прогоне не идёт
  rd["7c. Сводка отчёта"] = [{ executionStatus: "success", data: { main: [[{ json: { text: "secret text", summary: { stats: { queries: 20, gemini_found: 21, grounded: false, dup_seen: 0, fresh: 21, deepseek_passed: 13, deepseek_rejected: 8, url_verified: 1, url_failed: 12, claude_ok: 0, claude_maybe: 0, claude_no: 1 }, approved: [], queries: ["q1"] } } }]] } }];
  return rd;
}

test("n8n flow: stages and stats from a finished run, publish node shown as off", () => {
  const st = flowStages(fullRun(), true);
  assert.equal(st.trg, "done"); assert.equal(st.r, "done"); assert.equal(st.p, "off");
  const s = flowStats(fullRun());
  assert.equal(s.queries, 20); assert.equal(s.grounded, false); assert.equal(s.url_verified, 1); assert.equal(s.approved, 0);
});

test("n8n flow: a run in progress marks the next stage as running", () => {
  const rd = {}; for (const n of N8N_STAGES[0][1].concat(N8N_STAGES[1][1])) rd[n] = ok();
  const st = flowStages(rd, false);
  assert.equal(st.mem, "done"); assert.equal(st.q, "running"); assert.equal(st.g, "idle");
});

test("n8n flow: report exposes no prompts, links or node data; diagnosis flags missing Google search", () => {
  const r = flowReport({ active: false }, [{ id: "1", status: "success", mode: "manual", startedAt: "2026-12-17T17:36:51.410Z", stoppedAt: "2026-12-17T17:39:47.276Z" }], { data: { resultData: { runData: fullRun() } } }, Date.now());
  const txt = JSON.stringify(r);
  assert.ok(!/PROMPT TEXT|x\.example|secret text|q1/.test(txt));
  assert.equal(r.run.seconds, 176); assert.equal(r.workflow.active, false);
  assert.ok(r.diagnosis.some((d) => d.id === "no_google"));
  const slim = JSON.stringify(slimRunData(fullRun()));
  assert.ok(!/PROMPT TEXT|x\.example|secret text|q1/.test(slim));
  assert.equal(flowStats(slimRunData(fullRun())).queries, 20);
});

test("n8n flow: no key means unavailable, fresh cache is used without calling n8n", async () => {
  const none = await n8nFlowData({}, { sharedGet: async () => null, sharedPut: async () => {} });
  assert.equal(none.status, "unavailable");
  const orig = globalThis.fetch; let calls = 0; globalThis.fetch = async () => { calls++; throw new Error("no"); };
  try {
    const cached = { report: { status: "ok", run: { running: false } } };
    const r = await n8nFlowData({ N8N_API_KEY: "k", N8N_BASE_URL: "https://n.example" }, { sharedGet: async () => cached, sharedPut: async () => {} });
    assert.equal(r.status, "ok"); assert.equal(r.cached, true); assert.equal(calls, 0);
  } finally { globalThis.fetch = orig; }
});

import { nextRunAt } from "../src/n8n-flow.js";
import test2 from "node:test";
import assert2 from "node:assert/strict";
test2("n8n-flow: next run = last scheduled run + 12 h, moved past now; manual runs ignored", () => {
  const at = Date.parse("2026-12-18T06:45:00Z");
  const ex = [{ mode: "trigger", startedAt: "2026-12-18T06:18:05Z" }, { mode: "manual", startedAt: "2026-12-18T06:30:00Z" }, { mode: "trigger", startedAt: "2026-12-18T00:00:20Z" }];
  assert2.equal(nextRunAt(ex, at), "2026-12-18T12:00:00.000Z");
  assert2.equal(nextRunAt([{ mode: "trigger", startedAt: "2026-12-16T00:00:00Z" }], at), "2026-12-18T12:00:00.000Z");
  assert2.equal(nextRunAt([{ mode: "manual", startedAt: "2026-12-18T06:30:00Z" }], at), null);
});

test("n8n flow: publish node — off, nothing to publish, issue created; old disabled name never counts", () => {
  const rd = fullRun(); rd["7a. Публикация (выкл. в тесте)"] = ok();
  assert.equal(flowStages(rd, true, false).p, "off");
  assert.equal(flowStages(rd, true, true).p, "skip");
  const rd2 = fullRun(); rd2["7a. Публикация"] = ok();
  assert.equal(flowStages(rd2, true, true).p, "done");
  assert.equal(flowStages(rd2, true, false).p, "off");
  const r = flowReport({ active: true, nodes: [{ name: "7a. Публикация", disabled: false }] }, [], null, Date.now());
  assert.equal(r.workflow.publish, "on");
});

import { scheduleHours, flowDiagnosis } from "../src/n8n-flow.js";
test("n8n flow: Gemini search node switched off, Exa searches — no false «no Google» alarm", () => {
  const rd = fullRun(); delete rd["3. Gemini + Поиск"];
  Object.assign(rd["7c. Сводка отчёта"][0].data.main[0][0].json.summary.stats, { gemini_found: 0, grounded: false, exa_found: 32, url_verified: 7, deepseek_passed: 8 });
  const wf = { active: true, nodes: [{ name: "1. Cron (00:00)" }] };
  const ex = [{ id: "102", status: "success", mode: "trigger", startedAt: "2026-12-25T23:00:53.182Z", stoppedAt: "2026-12-25T23:02:38.110Z" }];
  for (const data of [rd, slimRunData(rd)]) { // свежий запуск и запуск из кэша
    const r = flowReport(wf, ex, { data: { resultData: { runData: data } } }, Date.parse("2026-12-26T08:43:00Z"));
    assert.deepEqual(r.diagnosis.map((d) => d.id), ["finished"]);
    assert.equal(r.stats.gemini_found, null); assert.equal(r.stats.exa_found, 32); assert.equal(r.stages.g, "done");
    assert.equal(r.workflow.schedule_hours, 24); assert.equal(r.workflow.next_run_at, "2026-12-26T23:00:00.000Z");
  }
  assert.equal(scheduleHours({ nodes: [] }), 12);
  assert.ok(flowDiagnosis({ grounded: null, exa_found: 0 }, "success").some((d) => d.id === "no_finds"));
});

test("n8n flow: report stage is done under the new node name and under the old one, not without either; a failed send is an error", () => {
  const NEW = "8. Grok Bot: Отчёт", OLD = "8. Telegram: Отчёт";
  for (const [keep, drop] of [[NEW, OLD], [OLD, NEW]]) {
    const rd = fullRun(); delete rd[drop];
    assert.equal(flowStages(rd, true).r, "done");
    assert.equal(flowStages(slimRunData(rd), true).r, "done"); // запуск из кэша
    rd[keep] = [{ executionStatus: "error", error: { message: "x" } }];
    assert.equal(flowStages(rd, true).r, "error");
  }
  const none = fullRun(); delete none[NEW]; delete none[OLD];
  assert.notEqual(flowStages(none, true).r, "done");
});

test("n8n flow: the error-handler run does not hide the failed relay run", async () => {
  const orig = globalThis.fetch; const rd = fullRun();
  delete rd["8. Grok Bot: Отчёт"]; rd["8. Telegram: Отчёт"] = [{ executionStatus: "error", error: { message: "message is too long" } }];
  const list = [{ id: "172", status: "success", mode: "error", startedAt: "2026-12-28T23:02:14Z", stoppedAt: "2026-12-28T23:02:15Z" }, { id: "171", status: "error", mode: "trigger", startedAt: "2026-12-28T23:00:53Z", stoppedAt: "2026-12-28T23:02:14Z" }];
  globalThis.fetch = async (u) => new Response(JSON.stringify(/executions\?/.test(u) ? { data: list } : /executions\/171/.test(u) ? { data: { resultData: { runData: rd } } } : { active: true, nodes: [] }));
  try {
    const r = await n8nFlowData({ N8N_API_KEY: "k", N8N_BASE_URL: "https://n.example" }, { sharedGet: async () => null, sharedPut: async () => {} });
    assert.equal(r.run.id, "171"); assert.equal(r.stages.r, "error"); assert.equal(r.stages.v, "done"); assert.equal(r.recent.length, 1);
    assert.ok(r.diagnosis.some((d) => d.id === "run_error"));
  } finally { globalThis.fetch = orig; }
});

test("n8n flow: Mistral fallback filter — optional in a normal run, saves stage f when DeepSeek fails", () => {
  const normal = fullRun();
  assert.equal(flowStages(normal, true).f, "done"); assert.equal(filterBy(normal), "deepseek");
  const fb = fullRun(); fb["4. DeepSeek: Фильтр"] = [{ executionStatus: "error", error: { message: "402" } }]; fb["4f. Mistral: запасной фильтр"] = ok(); fb["4g. Mistral: ответ фильтра"] = ok();
  assert.equal(filterBy(fb), "mistral"); assert.equal(flowStages(fb, true).f, "done");
  const r = flowReport({ active: true }, [{ id: "9", status: "success", mode: "trigger", startedAt: "2026-12-29T23:00:00Z", stoppedAt: "2026-12-29T23:02:00Z" }], { data: { resultData: { runData: fb } } }, Date.parse("2026-12-29T23:05:00Z"));
  assert.equal(r.filter, "mistral"); assert.ok(r.diagnosis.some((x) => x.id === "fallback_filter" && x.level === "warn"));
  const both = fullRun(); both["4. DeepSeek: Фильтр"] = [{ executionStatus: "error", error: true }]; both["4f. Mistral: запасной фильтр"] = [{ executionStatus: "error", error: true }];
  assert.equal(filterBy(both), "deepseek"); assert.equal(flowStages(both, false).f, "error");
  const slim = slimRunData(fb); assert.ok(slim["4f. Mistral: запасной фильтр"] && slim["4g. Mistral: ответ фильтра"]); assert.equal(filterBy(slim), "mistral");
});

test("n8n flow: early link check (3c–3g) belongs to the filter stage and is optional for older runs", () => {
  const early = N8N_STAGES.find(([id]) => id === "f")[1].filter((n) => /^3[c-g]\. /.test(n));
  assert.equal(early.length, 5);
  const old = fullRun(); for (const n of early) delete old[n];
  assert.equal(flowStages(old, true).f, "done");
  const bad = fullRun(); bad["3g. Метки данных"] = [{ executionStatus: "error", error: { message: "x" } }];
  assert.equal(flowStages(bad, true).f, "error");
});

import test from "node:test";
import assert from "node:assert/strict";
import { summarizePorts, summarizeRail, siriTime, isoDurationSec, combine } from "../src/digitraffic-fi.js";

// Синтетические данные по формату ответа Digitraffic (адреса из sandbox недоступны; формат подтверждён воркером 16.12.2026).
const ports = { dataUpdatedTime: "2026-12-16T09:45:00.117809Z", portCalls: [
  { portCallTimestamp: "2026-12-16T09:10:12.000Z", portToVisit: "FIHEL", imoLloyds: 9902419, vesselName: "Finnsirius" },
  { portCallTimestamp: "2026-12-16T08:00:00.000Z", portToVisit: "FIHEL", imoLloyds: 1, vesselName: "A" },
  { portCallTimestamp: "2026-12-15T21:00:00.000Z", portToVisit: "FILAN", imoLloyds: 1, vesselName: "A" } ] };
test("ports: counts, distinct vessels, window, top ports; unreadable/empty is no_signal, not zero", () => {
  const r = summarizePorts(ports, Date.parse("2026-12-16T09:55:00Z"));
  assert.equal(r.status, "ok"); assert.equal(r.calls, 3); assert.equal(r.distinct_vessels, 2); assert.equal(r.top_ports[0].locode, "FIHEL"); assert.equal(r.top_ports[0].calls, 2);
  assert.equal(r.window_hours, 12.2); assert.equal(r.data_age_min, 10);
  assert.equal(summarizePorts(null).status, "no_signal"); assert.equal(summarizePorts({ portCalls: [] }).status, "no_signal");
});
test("siri time: no zone means Helsinki (UTC+2 in winter, +3 in summer)", () => {
  assert.equal(new Date(siriTime("2026-12-16T11:48:13")).toISOString(), "2026-12-16T09:48:13.000Z");
  assert.equal(new Date(siriTime("2026-07-01T12:00:00")).toISOString(), "2026-07-01T09:00:00.000Z");
  assert.equal(siriTime("2026-12-16T09:00:00Z"), Date.parse("2026-12-16T09:00:00Z")); assert.equal(siriTime("junk"), null);
});
test("iso duration", () => { assert.equal(isoDurationSec("PT3M"), 180); assert.equal(isoDurationSec("-PT1M30S"), -90); assert.equal(isoDurationSec("PT0S"), 0); assert.equal(isoDurationSec(""), null); assert.equal(isoDurationSec("soon"), null); });
const act = (rec, until, line, delay) => `<VehicleActivity><RecordedAtTime>${rec}</RecordedAtTime><ValidUntilTime>${until}</ValidUntilTime><MonitoredVehicleJourney><LineRef>${line}</LineRef><VehicleMode>rail</VehicleMode>${delay ? `<Delay>${delay}</Delay>` : ""}</MonitoredVehicleJourney></VehicleActivity>`;
const head = `<Siri><ServiceDelivery><ResponseTimestamp>2026-12-16T11:48:13</ResponseTimestamp><VehicleMonitoringDelivery>`;
test("rail: live vs stale vehicles, lines; no delay tags means no_signal for delay, not zero", () => {
  const xml = head + act("2026-12-16T11:47:00", "2026-12-16T11:52:00", "IC-1") + act("2026-12-16T11:23:38", "2026-12-16T11:28:38", "IC-2") + "</VehicleMonitoringDelivery></ServiceDelivery></Siri>";
  const r = summarizeRail(xml, Date.parse("2026-12-16T09:50:00Z"));
  assert.equal(r.vehicles, 2); assert.equal(r.vehicles_live, 1); assert.equal(r.lines, 2); assert.equal(r.delay.status, "no_signal"); assert.equal(r.newest_position_age_min, 1);
  assert.equal(summarizeRail("<html>x</html>").status, "no_signal"); assert.equal(summarizeRail(null).status, "no_signal");
});
test("rail: delays need 5 values; median and late share", () => {
  const xml = head + ["PT0S", "PT1M", "PT10M", "PT2M", "PT6M"].map((d, i) => act("2026-12-16T11:47:00", "2026-12-16T11:52:00", "L" + i, d)).join("") + "</VehicleMonitoringDelivery></ServiceDelivery></Siri>";
  const r = summarizeRail(xml); assert.equal(r.delay.status, "ok"); assert.equal(r.delay.median_min, 2); assert.equal(r.delay.late_5min_or_more, 2); assert.equal(r.delay.share_late_pct, 40);
});
test("combine: ok if either feed reads; both dead is not ok", () => {
  assert.equal(combine({ status: "no_signal" }, { status: "no_signal" }).ok, false);
  assert.equal(combine({ status: "ok" }, { status: "no_signal" }).ok, true);
});

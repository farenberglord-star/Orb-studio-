import test from "node:test";
import assert from "node:assert/strict";
import { parseFeed, nvdUrl, summarize } from "../src/cyber-advisories.js";

const now = Date.parse("2026-12-11T10:00:00Z");
const rss = `<rss><channel><item><title><![CDATA[Critical flaw in Foo]]></title><link>https://cert.europa.eu/a1</link><pubDate>Wed, 10 Dec 2026 08:00:00 GMT</pubDate></item><item><title>Old &amp; patched</title><link>https://cert.europa.eu/a0</link><pubDate>Mon, 01 Dec 2026 08:00:00 GMT</pubDate></item></channel></rss>`;
const atom = `<feed><entry><title>BSI Warnung</title><link href="https://wid.cert-bund.de/x"/><updated>2026-12-11T07:00:00Z</updated></entry></feed>`;

test("cyber: parses RSS and Atom", () => {
  const a = parseFeed(rss); assert.equal(a.length, 2); assert.equal(a[0].title, "Critical flaw in Foo"); assert.equal(a[1].title, "Old & patched");
  const b = parseFeed(atom); assert.equal(b[0].url, "https://wid.cert-bund.de/x");
});

test("cyber: summary counts 7 days, null is not zero", () => {
  const r = summarize({ cert_eu: rss, cert_bund: null }, { all: { totalResults: 800 }, critical: { totalResults: 40 } }, now);
  assert.equal(r.ok, true);
  assert.equal(r.sources[0].count_7d, 1);
  assert.equal(r.sources[1].status, "no_signal"); assert.equal(r.sources[1].count_7d, null);
  assert.equal(r.nvd_7d.critical_share_pct, 5);
  assert.equal(summarize({}, {}, now).ok, false);
  assert.match(nvdUrl(now, 7, "CRITICAL"), /cvssV3Severity=CRITICAL/);
});

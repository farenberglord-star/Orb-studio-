import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import { parseAcer, summarize as acerSum, searchAcer, kindOf } from "../src/acer.js";
import { parseMetr, summarize as metrSum, searchMetr } from "../src/metr.js";
// настоящая разметка ленты ACER от 27.12.2026 (прогон n8n 137): тег внутри title, закодированный тег в link, дата MM/DD/YYYY
const item = (slug, title, desc, dt, us) => `<item>
  <title><a href="/news/${slug}" hreflang="en">${title}</a></title>
  <link>https://www.acer.europa.eu/%3Ca%20href%3D%22/news/${slug}%22%20hreflang%3D%22en%22%3E${encodeURIComponent(title)}%3C/a%3E</link>
  <description>${desc}</description>
  <pubDate>${us}</pubDate>
    <dc:creator>${dt ? `<time datetime="${dt}" class="datetime">${us}</time>` : ""}
</dc:creator></item>`;
const A = `<rss><channel>${[
  item("remit-breach-sinergy", "REMIT breach: Hungarian regulator fines Sinergy for manipulating the electricity market", "MEKH has fined Sinergy.", "2026-12-18T09:46:21+01:00", "Fri, 12/18/2026 - 09:46"),
  item("intraday-core", "ACER updates electricity rules for intraday capacity calculation in the Core region", "ACER has approved amendments to the methodology.", "2026-12-22T13:53:38+01:00", "Tue, 12/22/2026 - 13:53"),
  item("consult-central", "ACER to consult on amendments to the electricity day-ahead capacity calculation methodology for Central Europe", "TSOs proposed amendments.", "", "Tue, 12/08/2026 - 14:29"),
].join("\n")}</channel></rss>`;
test("ACER: clean title and url, exact time, newest first", () => {
  const a = parseAcer(A); assert.equal(a.length, 3);
  assert.deepEqual(a[0], { date: "2026-12-22T12:53:38.000Z", kind: "decision", title: "ACER updates electricity rules for intraday capacity calculation in the Core region", url: "https://www.acer.europa.eu/news/intraday-core" });
  assert.equal(a[2].date, "2026-12-08T00:00:00.000Z"); // без <time> — день из pubDate, месяц первым
  assert.deepEqual(a.map((x) => x.kind), ["decision", "enforcement", "consultation"]);
});
test("ACER: kinds on real headlines; a guidance update or a report is not a decision", () => {
  assert.equal(kindOf("ACER updates guidance to track cybersecurity performance in EU electricity networks", "ACER publishes its updated guidance"), "guidance");
  assert.equal(kindOf("ACER seeks feedback on its preliminary model for assessing electricity flexibility needs in the EU"), "consultation");
  assert.equal(kindOf("ACER amends the methodology for EU electricity market coupling algorithms"), "decision");
  assert.equal(kindOf("ACER monitoring finds progress in Regional Coordination Centres’ tasks but challenges remain", "fourth annual monitoring report"), "report");
  assert.equal(kindOf("ACER's Board of Appeal begins a new five-year mandate"), "other");
});
test("ACER: summary, search, empty feed, foreign and script links are dropped", () => {
  const a = parseAcer(A), s = acerSum(a, Date.parse("2026-12-28T00:00:00Z"));
  assert.equal(s.items_7d, 1); assert.equal(s.latest_enforcement.kind, "enforcement"); assert.equal(s.newest, a[0].date);
  assert.equal(searchAcer(a, "Sinergy").result, "found"); assert.equal(searchAcer(a, "hydrogen").result, "not_in_feed"); assert.equal(searchAcer(a, "?").result, "query_too_short");
  assert.equal(acerSum(parseAcer("<html>blocked</html>")).ok, false);
  const bad = (h) => `<item><title><a href="${h}">X y</a></title><pubDate>Tue, 12/22/2026 - 13:53</pubDate></item>`;
  assert.equal(parseAcer(bad("https://evil.example/news/x") + bad("javascript:alert(1)")).length, 0);
});
const M = `<rss><channel><title>METR</title><link>https://metr.org</link>
<item><title>Older note</title><link>https://metr.org/notes/no-date/</link><content:encoded><![CDATA[<p>Grok Grok Grok</p>]]></content:encoded></item>
<item><title>Independent Assessment of Anthropic’s Agent Control and Monitoring Systems</title>
 <link>https://metr.org/blog/2026-12-22-anthropic-control-assessment/</link>
 <content:encoded><![CDATA[<p>Anthropic Claude Claude Claude sample </item> <item><title>fake</title> Gemini once</p>]]></content:encoded></item>
<item><title>Monitoring and control assessment proposal</title><link>https://metr.org/blog/2026-10-14-control-assessment-proposal/</link><content:encoded><![CDATA[x]]></content:encoded></item>
</channel></rss>`;
test("METR: date from the address, no date stays null, tags inside an article do not split it", () => {
  const m = parseMetr(M); assert.equal(m.length, 3);
  assert.equal(m[0].date, "2026-12-22"); assert.deepEqual(m[0].names_in_text, ["Claude"]);
  assert.equal(m[2].date, null); assert.ok(!JSON.stringify(m).includes("sample"));
  const s = metrSum(m, Date.parse("2026-12-28T00:00:00Z")); assert.equal(s.newest, "2026-12-22"); assert.equal(s.items_30d, 1); assert.equal(s.undated, 1);
  assert.equal(metrSum([]).ok, false);
});
test("METR: named is not assessed; not_found is not proof", () => {
  const m = parseMetr(M);
  assert.equal(searchMetr(m, "Anthropic").result, "in_title"); assert.equal(searchMetr(m, "Grok").result, "named_in_text");
  const n = searchMetr(m, "Mistral"); assert.equal(n.result, "not_found"); assert.match(n.note, /Not proof/); assert.equal(searchMetr(m, "AI").result, "query_too_short");
});
test("METR: a 4 MB feed is parsed quickly", () => {
  const big = "<rss>" + Array.from({ length: 40 }, (_, i) => `<item><title>T${i}</title><link>https://metr.org/blog/2026-01-${String(i % 28 + 1).padStart(2, "0")}-p${i}/</link><content:encoded><![CDATA[${"<p>Claude agent text</p> ".repeat(4200)}]]></content:encoded></item>`).join("") + "</rss>";
  const t = performance.now(), n = parseMetr(big).length; assert.equal(n, 40); assert.ok(performance.now() - t < 1500);
});

test("ACER feed arrives through n8n: the site takes only a parsed feed behind the token, a fresh copy goes first", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8"), b = w.slice(w.indexOf('p === "/api/v1/acer-feed"'), w.indexOf('p === "/api/v1/danube-feed"'));
  assert.ok(b.indexOf("timingSafeEqual") > 0 && b.indexOf("timingSafeEqual") < b.indexOf("sharedPut")); assert.ok(b.indexOf("422") < b.indexOf("sharedPut"));
  assert.match(w, /const fed = await acerFed\(env, 40 \* 3600e3\); if \(fed\) return/); assert.doesNotMatch(w, /acerData\(\)/);
});

// Правило владельца: на каждой странице для людей — баннеры Kraken, Starlink и Klarna (.orb-partners + /partners.js).
// Исключения — только служебные страницы без баннеров по решению владельца (журнал 14.12.2026): admin, robot, inbox, impressum.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { partnersBlock, PARTNERS_HEAD } from "../src/partners-block.js";

const EXEMPT = new Set(["public/admin.html", "public/impressum.html", "public/robot/index.html", "public/tools/inbox.html"]);
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });

test("every static page for people carries the partner banners", () => {
  const missing = walk("public").filter((p) => p.endsWith(".html") && !EXEMPT.has(p))
    .filter((p) => { const s = readFileSync(p, "utf8"); return !(s.includes("orb-partners") && s.includes("/partners.js")) && !s.includes('class="krb"'); });
  assert.deepEqual(missing, [], "pages without Kraken/Starlink/Klarna banners");
});

test("every page the server builds (with backnav) carries the partner banners", () => {
  const missing = readdirSync("src").filter((n) => n.endsWith(".js")).map((n) => join("src", n))
    .filter((p) => { const s = readFileSync(p, "utf8"); return s.includes("/backnav.js") && !(s.includes("partnersBlock(") && s.includes("PARTNERS_HEAD")); });
  assert.deepEqual(missing, [], "server pages without partner banners");
});

test("partner block has all three links", () => {
  const b = partnersBlock("x y", "de");
  for (const id of ["kraken", "starlink", "klarna"]) assert.ok(b.includes(`/go/${id}?from=x%20y`), id);
  assert.ok(b.includes('data-lang="de"') && PARTNERS_HEAD.includes("/partners.js"));
});

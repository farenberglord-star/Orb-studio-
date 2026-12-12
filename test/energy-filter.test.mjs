import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("energy radar: Brent as a person is noise, Brent as oil stays", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
  const i0 = w.indexOf("const RADARS = ["), i1 = w.indexOf("\n];\n", i0);
  const R = new Function("gnews", "return " + w.slice(i0 + "const RADARS = ".length, i1 + 2))(() => "");
  const f = R.find((r) => r.id === "energy").filter;
  for (const t of ["Brent Vigen after Montana State’s FCS quarterfinal win over Mercer", "Virginia Tech football names Scott Symons new defensive coordinator, replacing Brent Fry", "Yankees sign Brent Suter to $4 million contract"])
    assert.equal(f.test(t), false, t);
  for (const t of ["Brent falls 6% on Dec 11 after US House votes to curb US involvement in Iran war", "Oil Price Today: Brent $84.77 After a 7.5% Weekly Drop", "Citi raises Brent forecast for 2026", "Brent declines as Trump gives diplomacy with Iran more time", "Brent crude steady", "Wood wins PMC contract for Iraq's first LNG import terminal", "Brent at $85 a barrel"])
    assert.equal(f.test(t), true, t);
});

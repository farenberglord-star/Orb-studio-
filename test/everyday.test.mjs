import { test } from "node:test";
import assert from "node:assert/strict";
import { stateCode, schoolHolidaysUrl, parseSchoolHolidays, SOCIAL_2026 } from "../src/everyday.js";

test("stateCode: коды и названия", () => {
  assert.equal(stateCode("HH"), "HH"); assert.equal(stateCode("de-by"), "BY"); assert.equal(stateCode("Hamburg"), "HH");
  assert.equal(stateCode("Nordrhein-Westfalen"), "NW"); assert.equal(stateCode("Thüringen"), "TH"); assert.equal(stateCode("Bavaria"), "BY"); assert.equal(stateCode("Atlantis"), null); assert.equal(stateCode(""), null);
});
test("schoolHolidaysUrl", () => assert.match(schoolHolidaysUrl("HH", "2026-12-01", "2028-01-05"), /subdivisionCode=DE-HH.*validFrom=2026-12-01&validTo=2028-01-05/));
test("parseSchoolHolidays: сейчас каникулы и следующие", () => {
  const list = [{ startDate: "2027-02-01", endDate: "2027-02-05", name: [{ language: "DE", text: "Winterferien" }] }, { startDate: "2026-12-23", endDate: "2027-01-02", name: [{ language: "DE", text: "Weihnachtsferien" }] }];
  const a = parseSchoolHolidays(list, "2026-12-24"); assert.equal(a.in_holiday_now, true); assert.equal(a.current.name, "Weihnachtsferien"); assert.equal(a.current.days, 11); assert.equal(a.current.last_day_in, 9); assert.equal(a.next.name, "Winterferien"); assert.equal(a.next.starts_in_days, 39);
  const b = parseSchoolHolidays(list, "2026-12-01"); assert.equal(b.in_holiday_now, false); assert.equal(b.next.name, "Weihnachtsferien");
  assert.equal(parseSchoolHolidays(null, "2026-12-01").ok, false);
});
test("SOCIAL_2026: сверенные значения", () => {
  assert.equal(SOCIAL_2026.pension_unemployment_ceiling.per_year_eur, 101400); assert.equal(SOCIAL_2026.health_care_ceiling.per_month_eur, 5812.5);
  assert.equal(SOCIAL_2026.health_insurance_obligation_threshold.per_year_eur, 77400); assert.equal(SOCIAL_2026.average_additional_health_contribution_pct, 2.9);
  assert.equal(SOCIAL_2026.pension_unemployment_ceiling.per_month_eur * 12, SOCIAL_2026.pension_unemployment_ceiling.per_year_eur);
});

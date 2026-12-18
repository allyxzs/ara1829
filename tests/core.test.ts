import { test } from "node:test";
import assert from "node:assert/strict";
import { breakEven, calculate, demoInput } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo totals", () => {
  const r = calculate(demoInput());
  assert.equal(r.stats.value, 143);
  assert.equal(r.stats.savings, 34);
  assert.equal(r.stats.roi_pct, 31.19);
  assert.equal(r.stats.break_even, 4);
  assert.equal(r.stats.hours_per_day, 5.25);
  assert.equal(r.verdict, "worth_it");
  assert.deepEqual(r.warnings, ["expensive_excluded"]);
});

test("break-even and verdicts", () => {
  const input = demoInput();
  assert.equal(breakEven(70, input.attractions.filter((x) => x.included)), 2);
  assert.equal(breakEven(999, input.attractions), -1);
  const pricey = calculate({ ...input, pass_price: 300 });
  assert.equal(pricey.verdict, "not_worth");
  assert.ok(pricey.warnings.includes("never_breaks_even"));
  const packed = calculate({ ...input, pass_days: 1 });
  assert.ok(packed.warnings.includes("too_many_hours"));
});

test("grafico deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("City pass"));
});

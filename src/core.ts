// Core: city pass break-even calculation (pure, testable).
export interface Attraction { name: string; price: number; hours: number; included: boolean }
export interface Input {
  pass_price: number; pass_days: number; transport_per_day: number;
  attractions: Attraction[];
}
export interface Result {
  stats: Record<string, number>; verdict: string; warnings: string[];
  rows: (string | number)[][];
}

export function demoInput(): Input {
  return {
    pass_price: 109, pass_days: 2, transport_per_day: 9,
    attractions: [
      { name: "City Museum", price: 38, hours: 3, included: true },
      { name: "Tower Deck", price: 34, hours: 1.5, included: true },
      { name: "River Cruise", price: 29, hours: 2, included: true },
      { name: "Zoo", price: 24, hours: 4, included: true },
      { name: "Palace", price: 31, hours: 2.5, included: false },
    ],
  };
}

const round2 = (x: number): number => Math.round(x * 100) / 100;

export function breakEven(passPrice: number, included: Attraction[]): number {
  const sorted = [...included].sort((x, y) => y.price - x.price);
  let sum = 0;
  for (let i = 0; i < sorted.length; i++) {
    sum += sorted[i].price;
    if (sum >= passPrice) return i + 1;
  }
  return -1;
}

export function calculate(input: Input): Result {
  const days = Math.max(input.pass_days, 1);
  const included = input.attractions.filter((x) => x.included);
  const includedValue = included.reduce((s, x) => s + x.price, 0);
  const value = round2(includedValue + input.transport_per_day * days);
  const savings = round2(value - input.pass_price);
  const hours = included.reduce((s, x) => s + x.hours, 0);
  const hoursPerDay = round2(hours / days);
  const be = breakEven(input.pass_price, included);
  const verdict = savings > input.pass_price * 0.1 ? "worth_it"
    : savings > -input.pass_price * 0.1 ? "borderline" : "not_worth";
  const warnings: string[] = [];
  if (hoursPerDay > 9) warnings.push("too_many_hours");
  if (input.attractions.some((x) => !x.included && x.price >= 30)) {
    warnings.push("expensive_excluded");
  }
  if (be === -1) warnings.push("never_breaks_even");
  return {
    stats: {
      pass_price: round2(input.pass_price), value, savings,
      roi_pct: input.pass_price > 0 ? round2((savings / input.pass_price) * 100) : 0,
      break_even: be, hours_per_day: hoursPerDay,
    },
    verdict, warnings,
    rows: input.attractions.map((x) => [x.name, x.price, x.included ? "✓" : "—", x.hours]),
  };
}

export function demoText(): string {
  const r = calculate(demoInput());
  return [
    "ARA 1829 — City Pass Calculator (demo, 2026-12-18)",
    "pass 109 · 2 days · transport 9/day · 4 included attractions",
    "included value " + r.stats.value + " · savings " + r.stats.savings +
      " · return " + r.stats.roi_pct + "% · break-even " + r.stats.break_even + " attractions",
  ].join("\n");
}

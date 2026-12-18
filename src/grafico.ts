// Deterministic SVG bar chart of the demo attraction prices vs the pass.
import { calculate, demoInput } from "./core.ts";

export function graficoSvg(): string {
  const input = demoInput();
  const items = input.attractions.map((x) => ({
    label: x.name, value: x.price, color: x.included ? "#e879f9" : "#475569",
  }));
  items.push({ label: "City pass", value: input.pass_price, color: "#818cf8" });
  const max = Math.max(...items.map((i) => i.value), 1);
  const bars = items.map((item, i) => {
    const w = Math.round((item.value / max) * 460);
    const y = 92 + i * 52;
    return '<text x="40" y="' + y + '" fill="#cbd5e1" font-size="17">' + item.label + "</text>" +
      '<rect x="230" y="' + (y - 20) + '" width="' + w + '" height="28" rx="8" fill="' + item.color + '"/>' +
      '<text x="' + (242 + w) + '" y="' + y + '" fill="#eef4ff" font-size="17" font-weight="700">' +
      item.value + "</text>";
  }).join("");
  void calculate(input);
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 440">' +
    '<rect width="820" height="440" rx="24" fill="#0a1020"/>' +
    '<text x="40" y="52" fill="#eef4ff" font-size="26" font-weight="800" font-family="sans-serif">' +
    "ARA 1829 — attraction prices vs city pass</text>" +
    '<g font-family="sans-serif">' + bars + "</g></svg>\n";
}

import { readFileSync } from "node:fs";
import { calculate, demoInput, demoText, type Input } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

const args = process.argv.slice(2);
const cmd = args[0];
if (cmd === "demo") {
  console.log(demoText());
} else if (cmd === "--version" || cmd === "version") {
  console.log("ara1829 1.0.0");
} else if (cmd === "grafico") {
  process.stdout.write(graficoSvg());
} else if (cmd === "calculate") {
  if (!args[1]) { console.error("usage: ara1829 calculate <file.json>"); process.exit(2); }
  const input: Input = { ...demoInput(), ...JSON.parse(readFileSync(args[1], "utf8")) };
  console.log(JSON.stringify(calculate(input)));
} else if (cmd === "serve") {
  serve();
} else {
  console.error("usage: ara1829 demo | calculate <file.json> | grafico | serve | --version");
  process.exit(2);
}

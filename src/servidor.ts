import { createServer } from "node:http";
import { calculate, demoInput, type Input } from "./core.ts";
import { paginaHtml } from "./pagina.ts";

export const PORT = 18290;

export function handler(req: any, res: any): void {
  const url = req.url || "/";
  const json = (body: unknown): void => {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(body));
  };
  if (url === "/api/health") {
    json({ ok: true, agente: "ara1829", porta: PORT });
  } else if (url === "/api/demo") {
    json(calculate(demoInput()));
  } else if (url === "/api/calculate" && req.method === "POST") {
    let data = "";
    req.on("data", (chunk: Buffer) => { data += chunk; });
    req.on("end", () => {
      let input: Input = demoInput();
      try { input = { ...demoInput(), ...JSON.parse(data) }; } catch { /* keep demo */ }
      json(calculate(input));
    });
  } else if (url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(paginaHtml());
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "not found" }));
  }
}

export function serve(): void {
  createServer(handler).listen(PORT, "127.0.0.1", () => {
    console.log("ARA 1829 at http://127.0.0.1:" + PORT);
  });
}

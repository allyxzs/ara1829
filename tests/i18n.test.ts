import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { I18N, paginaHtml } from "../src/pagina.ts";
import { PORT } from "../src/servidor.ts";

test("trilingual dictionaries have identical keys", () => {
  const en = Object.keys(I18N.en).sort();
  assert.deepEqual(Object.keys(I18N.pt).sort(), en);
  assert.deepEqual(Object.keys(I18N.es).sort(), en);
  assert.ok(en.length > 20);
});

test("page has selector, localStorage and stubs", () => {
  assert.equal(PORT, 18290);
  const page = paginaHtml();
  for (const marker of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"',
                        "localStorage", "stub", "ara1829-lang"]) {
    assert.ok(page.includes(marker), "page missing " + marker);
  }
});

test("three READMEs exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL("../" + f, import.meta.url), "utf8");
    assert.ok(text.includes("README.pt-BR.md") && text.includes("README.es.md"), f);
  }
});

import assert from "node:assert/strict";
import { test } from "node:test";
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import config from "../astro.config.mjs";

const markdown = await createMarkdownProcessor(config.markdown);

async function renderFence(language, source) {
  const { code } = await markdown.render(["```" + language, source, "```"].join("\n"));
  return code;
}

test("TLA+ excerpts highlight without a MODULE header under every fence alias", async () => {
  const formula = String.raw`Safe == [](x \in S /\ y \in T)`;
  for (const language of ["tlaplus", "tla", "tla+", "TLA+"]) {
    const html = await renderFence(language, formula);
    assert.match(html, />Safe<\/span>/);
    assert.match(html, />\[\]<\/span>/);
    assert.match(html, />\\in<\/span>/);
    assert.ok(html.includes(String.raw`>/\</span>`));
  }
});

test("complete TLA+ modules highlight the header and the body", async () => {
  const html = await renderFence("tlaplus", "---- MODULE Counter ----\nVARIABLE x\nNext == x' = x + 1\n====");
  assert.match(html, />MODULE<\/span>/);
  assert.match(html, />VARIABLE<\/span>/);
  assert.match(html, />Next<\/span>/);
});

test("TLC configuration directives are highlighted only in a tlc fence", async () => {
  const config = "SPECIFICATION GlibcSpec\nINVARIANT NoEarlyQuery\nPROPERTY Progress";
  const html = await renderFence("tlc", config);
  assert.match(html, />SPECIFICATION<\/span>/);
  assert.match(html, />INVARIANT<\/span>/);
  assert.match(html, />PROPERTY<\/span>/);
  assert.doesNotMatch(await renderFence("text", config), /<span style=/);
});

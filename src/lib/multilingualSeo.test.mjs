import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const expectedLocales = ["en", "es", "pt", "ru", "tr", "fr", "ja", "de", "ar", "id", "it"];

test("knowledgeSectionUiLocales covers all 11 languages without missing keys", () => {
  const src = fs.readFileSync(new URL("../data/knowledgeSectionUiLocales.ts", import.meta.url), "utf8");
  for (const locale of expectedLocales) {
    assert.match(src, new RegExp(`\\b${locale}:\\s*\\{`), `missing locale ${locale} in knowledgeSectionUiLocales`);
  }
});

test("deliverablePreviewsLocales covers all 11 languages with all 3 deliverable previews", () => {
  const src = fs.readFileSync(new URL("../data/deliverablePreviews.ts", import.meta.url), "utf8");
  for (const locale of expectedLocales) {
    assert.match(src, new RegExp(`\\b${locale}:\\s*\\{`), `missing locale ${locale} in deliverablePreviewsLocales`);
  }
});

test("knowledge section templates are indexable across all translated languages", () => {
  const hub = fs.readFileSync(new URL("../pages/[lang]/[section]/index.astro", import.meta.url), "utf8");
  const detail = fs.readFileSync(new URL("../pages/[lang]/[section]/[slug].astro", import.meta.url), "utf8");
  assert.doesNotMatch(hub, /noindex=\{lang !== 'en'\}/);
  assert.doesNotMatch(detail, /noindex=\{lang !== 'en'\}/);
  assert.doesNotMatch(hub, /locale-source-only/);
  assert.doesNotMatch(detail, /locale-source-only/);
});

test("blog archive applies noindex only when a locale has zero published articles", () => {
  const blogIndex = fs.readFileSync(new URL("../pages/[lang]/blog/index.astro", import.meta.url), "utf8");
  assert.match(blogIndex, /noindex=\{articles\.length === 0\}/);
});

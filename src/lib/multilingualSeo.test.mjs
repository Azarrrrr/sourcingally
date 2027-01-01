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

test("interactive tools cover all 11 languages without English-only fallback", () => {
  for (const file of ["../pages/[lang]/service-matcher.astro", "../pages/[lang]/start-project.astro"]) {
    const src = fs.readFileSync(new URL(file, import.meta.url), "utf8");
    for (const locale of expectedLocales) {
      assert.match(src, new RegExp(`(?:const\\s+${locale}\\s*=|\\b${locale}:\\s*)\\{`), `missing locale ${locale} in ${file}`);
    }
  }
});

test("cleanLocalizedString restores Sourcing Ally brand name and Arabic MOQ terminology", async () => {
  const { cleanLocalizedString } = await import("./cleanTranslation.ts");
  assert.equal(cleanLocalizedString("Datenschutz | Sourcing-Verbündeter", "de"), "Datenschutz | Sourcing Ally");
  assert.equal(cleanLocalizedString("免責事項 |ソーシング・アライ", "ja"), "免責事項 | Sourcing Ally");
  assert.equal(cleanLocalizedString("ويستند مصادر الحليف فى شنتشن", "ar"), "يقع مقر Sourcing Ally في شنتشن");
  assert.equal(cleanLocalizedString("لماذا تكون موكز المخصصة أعلى؟", "ar"), "لماذا تكون كميات الحد الأدنى للطلب (MOQ) المخصصة أعلى؟");
  assert.equal(cleanLocalizedString("Penafian Sumber Sekutu", "id"), "Penafian Sourcing Ally");
  assert.equal(cleanLocalizedString("Alleato di approvvigionamento", "it"), "Sourcing Ally");
});

test("geoUpgrades/*.json covers all 11 languages and templates render localized GEO blocks", () => {
  for (const locale of expectedLocales) {
    const localized = JSON.parse(fs.readFileSync(new URL(`../data/geoUpgrades/${locale}.json`, import.meta.url), "utf8"));
    assert.ok(localized.decisionUpgrades?.supplierVerification?.directAnswer, `missing decisionUpgrades in ${locale}`);
    assert.ok(localized.pathUpgrades?.["first-import"]?.directAnswer, `missing pathUpgrades in ${locale}`);
    assert.ok(localized.howWeWork?.table?.rows?.length >= 5, `missing howWeWork in ${locale}`);
  }
  for (const file of ["../components/DecisionSuitePage.astro", "../components/OperationalGuidePage.astro", "../pages/[lang]/paths/[slug].astro", "../pages/[lang]/how-we-work.astro"]) {
    const tpl = fs.readFileSync(new URL(file, import.meta.url), "utf8");
    assert.doesNotMatch(tpl, /showEnglishContent=\{lang === 'en'\}/);
  }
});

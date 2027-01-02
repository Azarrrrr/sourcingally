import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampMetaDescription,
  clampMetaTitle,
  expandMetaDescription,
  extractFaqs,
  formatMetaTitle,
  parseMarkdownBlocks,
} from './markdownBlocks.ts';

test('parseMarkdownBlocks strips duplicate leading H1, duplicate description paragraph, and parses H2/H3/lists/tables/links', () => {
  const md = [
    '# Buying Toys in Yiwu',
    '',
    'District 1 is where most toy stalls sit in Yiwu International Trade City before you pay any deposit.',
    '',
    '## Where are stalls?',
    '',
    'Use [our brief guide](/en/guides/how-to-write-a-product-brief-for-china-sourcing/) before paying **any deposit**.',
    '',
    '| Check | Target |',
    '| --- | --- |',
    '| MOQ | 1 carton |',
    '',
    '### What next?',
    '',
    '1. Walk District 1',
    '2. Log samples',
    '',
    '## FAQ',
    '',
    '### Is Yiwu a factory?',
    '',
    'Mostly stalls and trading offices.',
  ].join('\n');

  const { blocks, headings } = parseMarkdownBlocks(md, 'es', {
    description: 'District 1 is where most toy stalls sit in Yiwu International Trade City before you pay any deposit.',
  });
  assert.equal(headings.length, 2);
  assert.equal(blocks[0].type, 'h2');
  assert.equal(blocks[1].type, 'p');
  const linkRun = blocks[1].runs.find((r) => r.type === 'link');
  assert.equal(linkRun?.href, '/es/start-project/');
  assert.equal(blocks[2].type, 'table');
  assert.equal(blocks[3].type, 'h3');
  assert.equal(blocks[4].type, 'ol');

  const faqs = extractFaqs(blocks);
  assert.equal(faqs.length, 1);
  assert.equal(faqs[0].question, 'Is Yiwu a factory?');
  assert.equal(faqs[0].answer, 'Mostly stalls and trading offices.');
});

test('clampMetaDescription trims on word boundaries cleanly', () => {
  const long = 'This buying toys in Yiwu market guide answers the core question directly with clear steps for inspecting samples, confirming MOQs, and checking safety paperwork before paying a deposit.';
  const out = clampMetaDescription(long, 158);
  assert.ok(out.length <= 158);
  assert.ok(out.endsWith('.'));
});

test('clampMetaTitle leaves <= 56 char titles intact and clamps longer titles cleanly', () => {
  const short = 'How to Verify a Chinese Factory Before Paying a Deposit';
  assert.equal(short.length, 55);
  assert.equal(clampMetaTitle(short, 56), short);

  const exact = 'How to Verify a Chinese Factory Before Paying a Deposits';
  assert.equal(exact.length, 56);
  assert.equal(clampMetaTitle(exact, 56), exact);

  const long = "CPSIA and Children's Products: US Requirements When Sourcing from China";
  const clamped = clampMetaTitle(long, 56);
  assert.ok(clamped.length <= 56);
  assert.equal(clamped, "CPSIA and Children's Products: US Requirements When");

  const withParens = 'Ningbo: Port City Sourcing Guide (Stationery, Small Appliances & More)';
  const clampedParens = clampMetaTitle(withParens, 56);
  assert.ok(clampedParens.length <= 56);
  assert.equal(clampedParens, 'Ningbo: Port City Sourcing Guide');

  const japanese = '中国の工場訪問チェックリストとサンプル確認で失敗を防ぐための実務的な完全ガイドおよび交渉の手順まとめ詳細解説追加テキスト';
  assert.ok(japanese.length > 56);
  const clampedJa = clampMetaTitle(japanese, 56);
  assert.equal(clampedJa.length, 56);
});

test('formatMetaTitle clamps over-long non-blog titles while preserving | Sourcing Ally suffix', () => {
  const shortBlog = 'Verify a China Factory Before Paying | Sourcing Ally';
  assert.equal(formatMetaTitle(shortBlog, 56), shortBlog);

  const longFrCity = "Approvisionnement depuis Shenzhen : électronique, matériel et chaînes d'approvisionnement à rotation rapide | Sourcing Ally";
  const formatted = formatMetaTitle(longFrCity, 56);
  assert.ok(formatted.endsWith(' | Sourcing Ally'));
  assert.ok(formatted.length <= 56 + ' | Sourcing Ally'.length);
  assert.ok(!formatted.startsWith('undefined'));
});

test('expandMetaDescription expands short summaries using localized intro without exceeding 158 chars', () => {
  const shortSummary = 'Practical communication and follow-up during manufacturing.';
  const intro = 'Production follow-up connects the approved requirements with what is actually happening at the factory. It helps avoid late surprises.';
  const expanded = expandMetaDescription(shortSummary, intro, 'en');
  assert.ok(expanded.length >= 90 && expanded.length <= 158);
  assert.ok(expanded.startsWith(shortSummary));

  const alreadyLong = 'A practical China sourcing checklist covering supplier verification, sample review, quality control checkpoints, and shipping readiness before you pay a deposit.';
  assert.equal(expandMetaDescription(alreadyLong, intro, 'en'), clampMetaDescription(alreadyLong, 158));

  const jaSummary = '東莞の製造環境をバイヤー向けに紹介。';
  assert.equal(expandMetaDescription(jaSummary, '詳細説明テキスト。', 'ja'), jaSummary);
});

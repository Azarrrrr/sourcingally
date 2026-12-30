import test from 'node:test';
import assert from 'node:assert/strict';
import { clampMetaDescription, extractFaqs, parseMarkdownBlocks } from './markdownBlocks.ts';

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

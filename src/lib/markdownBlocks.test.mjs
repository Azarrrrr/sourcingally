import assert from 'node:assert/strict';
import test from 'node:test';
import { clampMetaDescription, parseInlineMarkdown, parseMarkdownBlocks } from './markdownBlocks.ts';

test('strips leading H1 and parses H2, H3, lists, tables, and inline markdown', () => {
  const sample = [
    '# Buying Toys in Yiwu',
    'Intro with **bold term** and [service link](/en/services/).',
    '## District 1 overview',
    '### Safety paperwork checks',
    '- Check EN71 test reports\n- Confirm CPSIA compliance',
    '1. Request factory business license\n2. Confirm MOQ by carton',
    '| Document | Purpose |\n| --- | --- |\n| EN71 | EU toy safety |',
  ].join('\n\n');

  const { blocks, headings } = parseMarkdownBlocks(sample);
  assert.equal(headings.length, 1);
  assert.equal(headings[0].id, 'field-guide-section-1');
  assert.equal(headings[0].text, 'District 1 overview');
  assert.equal(blocks[0].type, 'p');
  assert.equal(blocks[1].type, 'h2');
  assert.equal(blocks[2].type, 'h3');
  assert.equal(blocks[3].type, 'ul');
  assert.equal(blocks[4].type, 'ol');
  assert.equal(blocks[5].type, 'table');
  assert.equal(blocks[5].headers.length, 2);
  assert.equal(blocks[5].rows.length, 1);
});

test('rejects unsafe link protocols in inline markdown', () => {
  const runs = parseInlineMarkdown('[bad](javascript:alert(1)) and [ok](https://sourcingally.com)');
  assert.equal(runs.some((r) => r.type === 'link' && r.href.startsWith('javascript:')), false);
  assert.equal(runs.some((r) => r.type === 'link' && r.href === 'https://sourcingally.com'), true);
});

test('clamps long meta descriptions cleanly at word boundaries', () => {
  const long = 'This buying toys in Yiwu market guide answers the core question directly: District 1 of the Yiwu International Trade City is where most toy stalls sit and safety paperwork starts before deposit.';
  const clamped = clampMetaDescription(long, 158);
  assert.ok(clamped.length <= 159);
  assert.ok(clamped.endsWith('.'));
});

test('normalizes broken guide links and localizes internal paths', () => {
  const { blocks } = parseMarkdownBlocks(
    'See [brief](/es/guides/how-to-write-a-product-brief-for-china-sourcing/) and [verify](/en/supplier-verification/).',
    'es',
  );
  const p = blocks[0];
  assert.equal(p.type, 'p');
  const links = p.runs.filter((r) => r.type === 'link');
  assert.equal(links[0].href, '/es/start-project/');
  assert.equal(links[1].href, '/es/supplier-verification/');
});

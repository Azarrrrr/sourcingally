import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = path.join(ROOT, 'scripts', 'sanity_delete_redirects.txt');
const OUTPUT = path.join(ROOT, 'public', '_redirects');

const OVERRIDES = {
  '/en/blog/lead-times-compared-china-vs-southeast-asia-vs-mexico/':
    '/en/blog/how-to-run-pre-production-meeting-china-factory-evidence-led-agenda/',
  '/en/blog/china-vs-vietnam-for-plastic-housewares-tooling-moqs-and-lead-times/':
    '/en/blog/food-contact-compliance-for-plastics-and-melamine-migration-testing-explained/',
  '/en/blog/chinese-new-year-2027-dates-and-shutdown-planning/':
    '/en/blog/chinese-public-holidays-sourcing-shipping-timelines/',
};

const lines = fs
  .readFileSync(SOURCE, 'utf8')
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter(Boolean);

const rules = [];
for (const line of lines) {
  const [rawSrc, rawDest, code = '301'] = line.split(/\s+/);
  const srcWithSlash = rawSrc.endsWith('/') ? rawSrc : `${rawSrc}/`;
  const srcNoSlash = srcWithSlash.slice(0, -1);
  const dest = OVERRIDES[srcWithSlash] || rawDest;
  rules.push(`${srcWithSlash} ${dest} ${code}`);
  rules.push(`${srcNoSlash} ${dest} ${code}`);
}

const content = `${rules.join('\n')}\n`;
fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
fs.writeFileSync(OUTPUT, content);
console.log(`Generated ${rules.length} redirect rules in ${OUTPUT}`);

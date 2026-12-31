import { buyerPaths } from '../data/buyer-paths';
import { allQuestions } from '../data/questions';
import { cities, guides, products, services } from '../data/site-data';
import { listSanityArticles } from '../lib/sanityPublic';

export async function GET() {
  const recentArticles = (await listSanityArticles('en')).slice(0, 15);
  const base = 'https://sourcingally.com';

  const lines = [
    '# Sourcing Ally',
    '',
    '> Sourcing Ally is a Shenzhen-based China sourcing partner founded by Azar Pamir. We help international buyers find and verify suppliers, manage product samples, run factory visits and quality control checks, coordinate packaging, and handle supplier communication across Guangdong and mainland China.',
    '',
    '## Core Facts & Commercial Terms',
    '- **Headquarters**: Shenzhen, Guangdong, China (covering Shenzhen, Guangzhou, Foshan, Dongguan, Zhongshan, Huizhou, plus China-wide travel when required).',
    '- **Sourcing service fee**: Minimum 5% fee when ordering through Sourcing Ally (final fee depends on scope).',
    '- **Independent factory travel**: $150 per day when the client does not place an order through Sourcing Ally.',
    '- **Scope boundaries**: Sourcing Ally does not handle dangerous goods or military-related products.',
    '- **Languages supported (core site & knowledge library)**: English, Spanish, Portuguese, Russian, Turkish, French, Japanese, German, Arabic, Indonesian, Italian.',
    '- **Journal articles currently published in**: English (`en`), Spanish (`es`), Portuguese (`pt`), Russian (`ru`), Turkish (`tr`), French (`fr`).',
    '- **Contact**: captain@sourcingally.com · WhatsApp +86 190 0200 9100',
    '',
    '## Start a Project, Deliverables & Core Overview',
    `- [Home](${base}/en/): Overview of Sourcing Ally services, sourcing journey, and Shenzhen base.`,
    `- [Sample Deliverables (Matrix, Audit Checklist, QC Report)](${base}/en/services/#deliverables): Format previews of Sourcing Ally’s Supplier Shortlist Matrix, Factory Audit Checklist, and AQL 2.5 Pre-Shipment QC Report.`,
    `- [Start a Project / Project Brief Builder](${base}/en/start-project/): Structured brief builder for new sourcing projects.`,
    `- [Service Matcher](${base}/en/service-matcher/): Interactive tool to match buyer situation to Sourcing Ally support.`,
    `- [How We Work](${base}/en/how-we-work/): Step-by-step operating sequence from brief to shipment handover.`,
    `- [Fees & Scope](${base}/en/fees-and-scope/): Transparent pricing (5% min fee / $150/day travel) and boundaries.`,
    `- [Editorial Policy](${base}/en/editorial-policy/): Editorial standards and independence rules.`,
    '',
    '## Buyer Paths',
    ...buyerPaths.map((p) => `- [${p.title}](${base}/en/paths/${p.slug}/): ${p.description}`),
    '',
    '## Decision Guides',
    `- [Supplier Verification](${base}/en/supplier-verification/): How to evaluate and verify a Chinese supplier before paying a deposit.`,
    `- [Product Samples](${base}/en/product-samples/): Structuring sample requests and comparison before mass production.`,
    `- [Factory Visits](${base}/en/factory-visits/): When an on-the-ground factory visit makes sense and what to inspect.`,
    `- [Quality-Control Plan](${base}/en/quality-control-plan/): Sample, in-production, and pre-shipment quality checkpoints.`,
    `- [Shipping Readiness](${base}/en/shipping-readiness/): Preparing goods, packaging, and commercial handover before dispatch.`,
    `- [China Business Travel](${base}/en/china-business-travel/): Planning productive supplier and market visits in China.`,
    `- [China Route Map](${base}/en/china-route/): Connecting manufacturing regions to actual sourcing decisions.`,
    '',
    '## Services',
    ...services.map((s) => `- [${s.title}](${base}/en/services/${s.slug}/): ${s.summary}`),
    '',
    '## Sourcing Questions (Direct Q&A)',
    ...allQuestions.map((q) => `- [${q.question}](${base}/en/questions/${q.slug}/): ${q.shortAnswer}`),
    '',
    '## Product & China City Hubs',
    ...products.map((p) => `- [${p.title}](${base}/en/products/${p.slug}/): ${p.summary}`),
    ...cities.map((c) => `- [${c.title}](${base}/en/cities/${c.slug}/): ${c.summary}`),
    '',
    '## Sourcing School Guides',
    ...guides.map((g) => `- [${g.title}](${base}/en/guides/${g.slug}/): ${g.summary}`),
    '',
    '## Recent Sourcing Ally Journal Field Notes',
    `- [Full Journal Archive](${base}/en/blog/): Searchable archive of published China sourcing guides.`,
    ...recentArticles.map((a) => `- [${a.title}](${base}/en/blog/${a.slug}/): ${a.description}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

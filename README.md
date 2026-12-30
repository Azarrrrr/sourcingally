# Sourcing Ally

A multilingual China sourcing platform for **Sourcing Ally** (`https://sourcingally.com`), a Shenzhen-based sourcing partner helping international buyers find suppliers, verify factories, manage samples, coordinate packaging, and run quality control across China.

## Architecture

- **Framework**: Astro static site (`dist/`) supporting 11 buyer languages (`en`, `es`, `pt`, `ru`, `tr`, `fr`, `ja`, `de`, `ar`, `id`, `it`).
- **Journal CMS**: Published Sanity articles (`projectId: jbonouxr`, `dataset: production`, `siteKey == "sourcing-ally"`) fetched at build time via `src/lib/sanityPublic.ts` and `scripts/generate-blog-route-map.mjs`.
- **Deployment**: Pull requests merge into `main`, which automatically builds and deploys `dist/` to Cloudflare Pages (`npm run build`).

## Local development

```bash
npm install
npm test
npm run dev
npm run build
```

Validate internal links and route coverage after building:

```bash
node scripts/audit-platform.mjs
```

## Key endpoints & technical SEO/GEO

- `src/pages/robots.txt.ts` — Search & AI crawler directives (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`).
- `src/pages/llms.txt.ts` — Structured entity summary, commercial terms, and curated guide index for AI engines.
- `src/pages/sitemap.xml.ts` — Dynamic XML sitemap across localized hubs, decision guides, and all published Sanity articles with `<lastmod>`.
- `src/pages/[lang]/blog/` — Paginated (12/page), topic-filterable, searchable Journal archive plus full Markdown/FAQ/schema article reader.

## Claims policy

Publish only facts confirmed by Sourcing Ally: its Shenzhen base, Pearl River Delta and China-wide travel coverage, listed services, contact details (`captain@sourcingally.com`, WhatsApp `+86 190 0200 9100`), 11 language options, the minimum 5% sourcing fee on managed orders, the $150/day independent factory-travel support fee, and the exclusion of dangerous or military-related goods. Do not add unverified statistics, client counts, results, certifications, guarantees, or testimonials.

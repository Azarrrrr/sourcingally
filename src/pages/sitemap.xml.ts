import { listSanityArticles } from '../lib/sanityPublic';
import { allQuestions } from '../data/questions';
import { buyerPaths } from '../data/buyer-paths';
import { cities, guides, products, services } from '../data/site-data';

const base = 'https://sourcingally.com';
const languages = ['en', 'es', 'pt', 'ru', 'tr', 'fr', 'ja', 'de', 'ar', 'id', 'it'];

const allLocaleRoutes = languages.flatMap((lang) => [
  `/${lang}/`,
  `/${lang}/paths/`,
  `/${lang}/questions/`,
  `/${lang}/services/`,
  `/${lang}/products/`,
  `/${lang}/cities/`,
  `/${lang}/guides/`,
  `/${lang}/china-route/`,
  `/${lang}/supplier-verification/`,
  `/${lang}/product-samples/`,
  `/${lang}/factory-visits/`,
  `/${lang}/quality-control-plan/`,
  `/${lang}/shipping-readiness/`,
  `/${lang}/china-business-travel/`,
  `/${lang}/how-we-work/`,
  `/${lang}/fees-and-scope/`,
  `/${lang}/start-project/`,
  `/${lang}/service-matcher/`,
  `/${lang}/privacy/`,
  `/${lang}/terms/`,
  `/${lang}/disclaimer/`,
  `/${lang}/editorial-policy/`,
  ...buyerPaths.map((item) => `/${lang}/paths/${item.slug}/`),
  ...allQuestions.map((item) => `/${lang}/questions/${item.slug}/`),
  ...services.map((item) => `/${lang}/services/${item.slug}/`),
  ...products.map((item) => `/${lang}/products/${item.slug}/`),
  ...cities.map((item) => `/${lang}/cities/${item.slug}/`),
  ...guides.map((item) => `/${lang}/guides/${item.slug}/`),
]);

const xmlEscape = (value: string) => value.replace(/[<>&'"]/g, (character) => ({
  '<': '&lt;',
  '>': '&gt;',
  '&': '&amp;',
  "'": '&apos;',
  '"': '&quot;',
}[character] ?? character));

function toIsoDate(value?: string): string | undefined {
  if (!value) return undefined;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return parsed.toISOString().slice(0, 10);
}

export async function GET() {
  const articlesByLang = await Promise.all(
    languages.map(async (lang) => ({
      lang,
      articles: await listSanityArticles(lang),
    })),
  );

  // Include /{lang}/blog/ archive pages ONLY for languages that have published Sanity articles
  const activeBlogArchiveRoutes = articlesByLang
    .filter(({ articles }) => articles.length > 0)
    .map(({ lang }) => `/${lang}/blog/`);

  const staticEntries = [...new Set([...allLocaleRoutes, ...activeBlogArchiveRoutes])]
    .sort()
    .map((url) => ({
      loc: `${base}${url}`,
      lastmod: undefined as string | undefined,
    }));

  const articleEntries = articlesByLang.flatMap(({ lang, articles }) =>
    articles
      .filter((article) => typeof article.slug === 'string' && article.slug.length > 0)
      .map((article) => ({
        loc: `${base}/${lang}/blog/${article.slug}/`,
        lastmod: toIsoDate(article._updatedAt ?? article.publishedAt),
      })),
  );

  const deduped = new Map<string, string | undefined>();
  for (const entry of staticEntries) deduped.set(entry.loc, entry.lastmod);
  for (const entry of articleEntries) {
    if (!deduped.has(entry.loc)) deduped.set(entry.loc, entry.lastmod);
  }

  const urlsXml = [...deduped.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([loc, lastmod]) =>
      lastmod
        ? `<url><loc>${xmlEscape(loc)}</loc><lastmod>${xmlEscape(lastmod)}</lastmod></url>`
        : `<url><loc>${xmlEscape(loc)}</loc></url>`,
    )
    .join('');

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urlsXml}</urlset>`;

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

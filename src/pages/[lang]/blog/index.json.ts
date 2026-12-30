import type { APIRoute } from 'astro';
import { classifyJournalTopic, JOURNAL_TOPICS } from '../../../lib/sanityPublic';

const LOCALES = ['en', 'es', 'pt', 'ru', 'tr', 'fr', 'ja', 'de', 'ar', 'id', 'it'];
const ENDPOINT = 'https://jbonouxr.api.sanity.io/v2025-02-19/data/query/production';
const QUERY = '*[_type == "article" && siteKey == "sourcing-ally" && locale == $locale] | order(publishedAt desc){title,slug,description,publishedAt,wordCount,cluster}';

export function getStaticPaths() {
  return LOCALES.map((lang) => ({ params: { lang }, props: { lang } }));
}

export const GET: APIRoute = async ({ props }) => {
  const lang = String(props.lang || 'en');
  const url = new URL(ENDPOINT);
  url.searchParams.set('query', QUERY);
  url.searchParams.set('$locale', JSON.stringify(lang));

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Unable to load published SourcingAlly articles: ${response.status}`);
  }
  const articles = ((await response.json()) as {
    result: { title: string; slug: string; description: string; publishedAt: string; wordCount?: number; cluster?: string }[];
  }).result;

  const formatDate = (value: string) =>
    new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : lang, {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(value));
  const minutes = (wordCount?: number) => Math.max(1, Math.ceil((Number(wordCount) || 220) / 220));

  const items = articles.map((article) => {
    const topicIdx = Math.max(0, JOURNAL_TOPICS.indexOf(classifyJournalTopic(article)));
    return [
      article.slug,
      article.title,
      article.description,
      formatDate(article.publishedAt),
      minutes(article.wordCount),
      topicIdx,
    ];
  });

  return new Response(JSON.stringify({ items }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};

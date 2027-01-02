export type InlineRun =
  | { type: 'text'; value: string }
  | { type: 'strong'; value: string }
  | { type: 'em'; value: string }
  | { type: 'code'; value: string }
  | { type: 'link'; label: string; href: string };

export type MarkdownBlock =
  | { type: 'h2'; id: string; text: string; runs: InlineRun[] }
  | { type: 'h3'; text: string; runs: InlineRun[] }
  | { type: 'ul'; items: InlineRun[][] }
  | { type: 'ol'; items: InlineRun[][] }
  | { type: 'blockquote'; runs: InlineRun[] }
  | { type: 'table'; headers: InlineRun[][]; rows: InlineRun[][][] }
  | { type: 'p'; runs: InlineRun[] };

const SAFE_URL_RE = /^(https?:\/\/|\/(?!\/))/i;

const LOCALIZED_PREFIX_RE = /^\/(?:en|es|pt|ru|tr|fr|ja|de|ar|id|it)\/(start-project|supplier-verification|factory-visits|product-samples|quality-control-plan|shipping-readiness|china-business-travel|how-we-work|fees-and-scope|service-matcher|china-route|paths|questions)(?:\/|$)/i;

function normalizeInternalHref(href: string, locale = 'en'): string {
  const clean = href.trim();
  if (/^\/(?:en|es|pt|ru|tr|fr|ja|de|ar|id|it)\/guides\/how-to-write-a-product-brief-for-china-sourcing\/?$/i.test(clean)) {
    return `/${locale}/start-project/`;
  }
  if (locale !== 'en' && clean.startsWith('/en/') && LOCALIZED_PREFIX_RE.test(clean)) {
    return clean.replace(/^\/en(?=\/)/i, `/${locale}`);
  }
  return clean;
}

export function parseInlineMarkdown(input: string, locale = 'en'): InlineRun[] {
  const runs: InlineRun[] = [];
  const tokenRe = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRe.exec(input)) !== null) {
    if (match.index > lastIndex) {
      runs.push({ type: 'text', value: input.slice(lastIndex, match.index) });
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      runs.push({ type: 'strong', value: token.slice(2, -2) });
    } else if (token.startsWith('*') && token.endsWith('*')) {
      runs.push({ type: 'em', value: token.slice(1, -1) });
    } else if (token.startsWith('`') && token.endsWith('`')) {
      runs.push({ type: 'code', value: token.slice(1, -1) });
    } else if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch && SAFE_URL_RE.test(linkMatch[2].trim())) {
        runs.push({ type: 'link', label: linkMatch[1], href: normalizeInternalHref(linkMatch[2], locale) });
      } else {
        runs.push({ type: 'text', value: token });
      }
    }
    lastIndex = tokenRe.lastIndex;
  }

  if (lastIndex < input.length) {
    runs.push({ type: 'text', value: input.slice(lastIndex) });
  }
  return runs.length ? runs : [{ type: 'text', value: input }];
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  const cells = splitTableRow(line);
  return cells.length > 0 && cells.every((cell) => /^:?-{2,}:?$/.test(cell));
}

function normalizeForCompare(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\u00c0-\u024f\u0400-\u04ff]+/gi, ' ').trim();
}

export function parseMarkdownBlocks(
  markdown: string,
  locale = 'en',
  options: { description?: string } = {},
): {
  blocks: MarkdownBlock[];
  headings: { id: string; text: string }[];
} {
  const rawBlocks = (markdown ?? '')
    .replace(/\r\n/g, '\n')
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  const blocks: MarkdownBlock[] = [];
  const headings: { id: string; text: string }[] = [];
  const descPrefix = options.description ? normalizeForCompare(options.description).slice(0, 72) : '';
  let skippedDuplicateIntro = false;

  for (let i = 0; i < rawBlocks.length; i += 1) {
    const raw = rawBlocks[i];
    const lines = raw.split('\n').map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;

    // Strip redundant leading H1 (# Title) since template renders <h1> separately
    if (i === 0 && lines.length === 1 && /^#\s+/.test(lines[0])) {
      continue;
    }

    const headingLineMatch = lines[0].match(/^(#{1,4})\s+(.+)$/);
    if (headingLineMatch && lines.length === 1) {
      const level = headingLineMatch[1].length;
      const text = headingLineMatch[2].trim();
      if (level === 1) continue;
      if (level === 2) {
        const id = `field-guide-section-${headings.length + 1}`;
        headings.push({ id, text });
        blocks.push({ type: 'h2', id, text, runs: parseInlineMarkdown(text, locale) });
      } else {
        blocks.push({ type: 'h3', text, runs: parseInlineMarkdown(text, locale) });
      }
      continue;
    }

    // Markdown table
    if (lines.length >= 2 && lines[0].includes('|') && isTableSeparator(lines[1])) {
      const headers = splitTableRow(lines[0]).map((c) => parseInlineMarkdown(c, locale));
      const rows = lines.slice(2).map((row) => splitTableRow(row).map((c) => parseInlineMarkdown(c, locale)));
      blocks.push({ type: 'table', headers, rows });
      continue;
    }

    // Unordered list
    if (lines.every((l) => /^[-*]\s+/.test(l))) {
      blocks.push({
        type: 'ul',
        items: lines.map((l) => parseInlineMarkdown(l.replace(/^[-*]\s+/, ''), locale)),
      });
      continue;
    }

    // Ordered list
    if (lines.every((l) => /^\d+\.\s+/.test(l))) {
      blocks.push({
        type: 'ol',
        items: lines.map((l) => parseInlineMarkdown(l.replace(/^\d+\.\s+/, ''), locale)),
      });
      continue;
    }

    // Blockquote
    if (lines.every((l) => /^>\s?/.test(l))) {
      const text = lines.map((l) => l.replace(/^>\s?/, '')).join(' ');
      blocks.push({ type: 'blockquote', runs: parseInlineMarkdown(text, locale) });
      continue;
    }

    const joined = lines.join(' ');
    if (!skippedDuplicateIntro && blocks.length === 0 && descPrefix.length >= 35) {
      const paraNorm = normalizeForCompare(joined);
      if (paraNorm.startsWith(descPrefix)) {
        skippedDuplicateIntro = true;
        continue;
      }
    }

    blocks.push({ type: 'p', runs: parseInlineMarkdown(joined, locale) });
  }

  return { blocks, headings };
}

export function clampMetaDescription(value: string, maxLength = 158): string {
  const clean = (value ?? '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  const sliced = clean.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const trimmed = lastSpace > Math.floor(maxLength * 0.65) ? sliced.slice(0, lastSpace) : sliced;
  return `${trimmed.replace(/[,:;.\-\s]+$/, '')}.`;
}

export function expandMetaDescription(
  summary: string,
  fallbackDetail?: string,
  lang = 'en',
  minLength = 90,
  maxLength = 158,
): string {
  const cleanSummary = (summary ?? '').replace(/\s+/g, ' ').trim();
  if (lang === 'ja' || cleanSummary.length >= minLength || !fallbackDetail) {
    return clampMetaDescription(cleanSummary, maxLength);
  }
  const cleanDetail = fallbackDetail.replace(/\s+/g, ' ').trim();
  if (!cleanDetail || cleanSummary.toLowerCase().includes(cleanDetail.toLowerCase())) {
    return clampMetaDescription(cleanSummary, maxLength);
  }
  const sentences = cleanDetail.split(/(?<=[.!?؟])\s+/).filter(Boolean);
  let combined = cleanSummary;
  for (const sentence of sentences) {
    const candidate = `${combined} ${sentence}`.trim();
    if (candidate.length <= maxLength) {
      combined = candidate;
      if (combined.length >= minLength) break;
    } else {
      if (combined.length < minLength) {
        return clampMetaDescription(candidate, maxLength);
      }
      break;
    }
  }
  return clampMetaDescription(combined, maxLength);
}

export function clampMetaTitle(value: string, maxLength = 56): string {
  const clean = (value ?? '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  const sliced = clean.slice(0, maxLength);
  const endsAtWordBoundary = /\s/.test(clean[maxLength] ?? '');
  const lastSpace = sliced.lastIndexOf(' ');
  let trimmed =
    !endsAtWordBoundary && lastSpace > Math.floor(maxLength * 0.65)
      ? sliced.slice(0, lastSpace)
      : sliced;
  const openParens = (trimmed.match(/\(/g) ?? []).length;
  const closeParens = (trimmed.match(/\)/g) ?? []).length;
  if (openParens > closeParens) {
    const lastOpen = trimmed.lastIndexOf('(');
    if (lastOpen > Math.floor(maxLength * 0.4)) {
      trimmed = trimmed.slice(0, lastOpen);
    }
  }
  return trimmed.replace(/[,:;.\-\s–—|/]+$/, '');
}

export function formatMetaTitle(value: string, maxPrefixLength = 56): string {
  const clean = (value ?? '').replace(/\s+/g, ' ').trim();
  const brandSuffix = ' | Sourcing Ally';
  if (clean.endsWith(brandSuffix)) {
    const prefix = clean.slice(0, -brandSuffix.length).trim();
    return `${clampMetaTitle(prefix, maxPrefixLength)}${brandSuffix}`;
  }
  return clampMetaTitle(clean, maxPrefixLength + brandSuffix.length);
}

export function extractFaqs(blocks: MarkdownBlock[]): { question: string; answer: string }[] {
  const faqs: { question: string; answer: string }[] = [];
  let inFaq = false;
  let currentQ: string | null = null;
  let currentA: string[] = [];

  const runsToText = (runs: InlineRun[]) =>
    runs
      .map((r) => (r.type === 'link' ? r.label : r.value))
      .join('')
      .trim();

  const flush = () => {
    if (currentQ && currentA.length) {
      faqs.push({ question: currentQ, answer: currentA.join(' ').trim() });
    }
    currentQ = null;
    currentA = [];
  };

  for (const block of blocks) {
    if (block.type === 'h2') {
      flush();
      inFaq = /^(faq|frequently asked questions|preguntas frecuentes|perguntas frequentes|частые вопросы|sık sorulan sorular|questions fréquentes)/i.test(
        block.text.trim(),
      );
      continue;
    }
    if (!inFaq) continue;
    if (block.type === 'h3') {
      flush();
      currentQ = block.text.trim();
      continue;
    }
    if (currentQ) {
      if (block.type === 'p' || block.type === 'blockquote') {
        currentA.push(runsToText(block.runs));
      } else if (block.type === 'ul' || block.type === 'ol') {
        currentA.push(block.items.map(runsToText).join('; '));
      }
    }
  }
  flush();
  return faqs;
}

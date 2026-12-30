export type SanityArticle = {
  _id: string;
  _updatedAt?: string;
  title: string;
  slug: string;
  description: string;
  bodyMarkdown?: string;
  publishedAt: string;
  wordCount?: number;
  cluster?: string;
  intent?: string;
  primaryKeyword?: string;
  author?: string;
  locale?: string;
};

const endpoint = 'https://jbonouxr.api.sanity.io/v2025-02-19/data/query/production';

async function query<T>(groq: string, params: Record<string, string> = {}) {
  const url = new URL(endpoint);
  url.searchParams.set('query', groq);
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(`$${key}`, JSON.stringify(value)));
  const response = await fetch(url.toString(), { headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error(`Sanity request failed with ${response.status}`);
  return ((await response.json()) as { result: T }).result;
}

export const listSanityArticles = (locale: string) =>
  query<SanityArticle[]>(
    '*[_type == "article" && siteKey == "sourcing-ally" && locale == $locale] | order(publishedAt desc){_id,_updatedAt,title,slug,description,publishedAt,wordCount,cluster,intent,primaryKeyword,author}',
    { locale },
  );

export const listAllSanityArticles = () =>
  query<SanityArticle[]>(
    '*[_type == "article" && siteKey == "sourcing-ally" && defined(locale) && defined(slug)] | order(publishedAt desc){_id,_updatedAt,title,slug,description,bodyMarkdown,publishedAt,wordCount,cluster,intent,primaryKeyword,author,locale}',
  );

export const getSanityArticle = (locale: string, slug: string) =>
  query<SanityArticle | null>(
    '*[_type == "article" && siteKey == "sourcing-ally" && locale == $locale && slug == $slug][0]{_id,_updatedAt,title,slug,description,bodyMarkdown,publishedAt,wordCount,cluster,intent,primaryKeyword,author,locale}',
    { locale, slug },
  );

export type JournalTopicId =
  | 'suppliers'
  | 'quality'
  | 'shipping'
  | 'markets'
  | 'products'
  | 'compliance'
  | 'packaging'
  | 'strategy';

export const JOURNAL_TOPICS: JournalTopicId[] = [
  'suppliers',
  'quality',
  'shipping',
  'markets',
  'products',
  'compliance',
  'packaging',
  'strategy',
];

export const JOURNAL_TOPIC_LABELS: Record<string, Record<JournalTopicId | 'all', string>> = {
  en: {
    all: 'All notes',
    suppliers: 'Suppliers & vetting',
    quality: 'Quality & inspections',
    shipping: 'Shipping & customs',
    markets: 'Cities & markets',
    products: 'Product sourcing',
    compliance: 'Compliance & tariffs',
    packaging: 'Private label & OEM',
    strategy: 'Strategy & finance',
  },
  es: {
    all: 'Todas',
    suppliers: 'Proveedores y verificación',
    quality: 'Calidad e inspecciones',
    shipping: 'Envíos y aduanas',
    markets: 'Ciudades y mercados',
    products: 'Productos y nichos',
    compliance: 'Normativa y aranceles',
    packaging: 'Marca propia y embalaje',
    strategy: 'Estrategia y finanzas',
  },
  pt: {
    all: 'Todas',
    suppliers: 'Fornecedores e verificação',
    quality: 'Qualidade e inspeções',
    shipping: 'Frete e alfândega',
    markets: 'Cidades e mercados',
    products: 'Produtos e nichos',
    compliance: 'Conformidade e tarifas',
    packaging: 'Marca própria e embalagem',
    strategy: 'Estratégia e finanças',
  },
  ru: {
    all: 'Все статьи',
    suppliers: 'Поставщики и проверка',
    quality: 'Качество и инспекции',
    shipping: 'Доставка и таможня',
    markets: 'Города и рынки',
    products: 'Товары и ниши',
    compliance: 'Сертификация и пошлины',
    packaging: 'СТМ и упаковка',
    strategy: 'Стратегия и финансы',
  },
  tr: {
    all: 'Tümü',
    suppliers: 'Tedarikçi ve doğrulama',
    quality: 'Kalite ve denetim',
    shipping: 'Nakliye ve gümrük',
    markets: 'Şehirler ve pazarlar',
    products: 'Ürün rehberleri',
    compliance: 'Uyumluluk ve gümrük vergisi',
    packaging: 'Özel marka ve ambalaj',
    strategy: 'Strateji ve finans',
  },
  fr: {
    all: 'Tous les guides',
    suppliers: 'Fournisseurs & vérification',
    quality: 'Qualité & inspections',
    shipping: 'Transport & douane',
    markets: 'Villes & marchés',
    products: 'Guides produits',
    compliance: 'Conformité & droits',
    packaging: 'Marque propre & emballage',
    strategy: 'Stratégie & finance',
  },
};

export function classifyJournalTopic(article: Pick<SanityArticle, 'cluster' | 'title' | 'slug'>): JournalTopicId {
  const hay = `${article.cluster ?? ''} ${article.title ?? ''} ${article.slug ?? ''}`.toLowerCase();
  if (/quality|inspection|qc\b|defect|sample|factory audit|factory gate|aql/.test(hay)) return 'quality';
  if (/shipping|freight|port|customs|incoterm|importing from china to|destination-country|tariff|ieepa|duty|mva|vat|container|air freight|sea freight/.test(hay)) return 'shipping';
  if (/compliance|certification|cpsia|ce mark|rohs|fda|regulatory|testing|legal|ip protection|esg/.test(hay)) return 'compliance';
  if (/packaging|private label|branding|label|oem|odm|product development/.test(hay)) return 'packaging';
  if (/yiwu|shenzhen|guangzhou|foshan|dongguan|zhongshan|ningbo|shanghai|hangzhou|wholesale market|trade show|canton fair|cities|industrial cluster/.test(hay)) return 'markets';
  if (/supplier|1688|taobao|alibaba|moq|rfq|sourcing agent|foundation|relationship|beginner mistake/.test(hay)) return 'suppliers';
  if (/product niche|stationery|toys|electronics|furniture|lighting|apparel|home & living|consumer goods|product-market|product trend|product research|where to source/.test(hay)) return 'products';
  return 'strategy';
}

export type RecommendedLink = {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
};

export function getRecommendedResources(
  article: Pick<SanityArticle, 'cluster' | 'title' | 'slug'>,
  lang = 'en',
): RecommendedLink[] {
  const topic = classifyJournalTopic(article);
  const hay = `${article.title ?? ''} ${article.slug ?? ''} ${article.cluster ?? ''}`.toLowerCase();
  const secPrefix = `/${lang}`;

  const recs: RecommendedLink[] = [];

  if (hay.includes('yiwu')) {
    recs.push({
      eyebrow: 'CITY GUIDE',
      title: 'Yiwu Sourcing & Wholesale Market Guide',
      description: 'How Yiwu stalls differ from factories, what to verify, and how to plan a market walk.',
      href: `${secPrefix}/cities/yiwu/`,
    });
  } else if (hay.includes('shenzhen')) {
    recs.push({
      eyebrow: 'CITY GUIDE',
      title: 'Shenzhen Sourcing & Electronics Hub',
      description: 'Inside Sourcing Ally’s home base for electronics, prototyping, and Pearl River Delta factories.',
      href: `${secPrefix}/cities/shenzhen/`,
    });
  } else if (hay.includes('ningbo')) {
    recs.push({
      eyebrow: 'CITY GUIDE',
      title: 'Ningbo Sourcing & Port Manufacturing Guide',
      description: 'Planning supplier checks and export shipments around Ningbo and Zhejiang clusters.',
      href: `${secPrefix}/cities/ningbo/`,
    });
  }

  if (topic === 'quality') {
    recs.push(
      {
        eyebrow: 'SERVICE',
        title: 'Quality Control & Pre-Shipment Checks',
        description: 'Define inspection checkpoints before goods leave the factory floor.',
        href: `${secPrefix}/services/quality-control/`,
      },
      {
        eyebrow: 'DECISION GUIDE',
        title: 'Quality-Control Plan',
        description: 'Compare sample checks, in-production monitoring, and final inspection timing.',
        href: `/${lang}/quality-control-plan/`,
      },
    );
  } else if (topic === 'shipping') {
    recs.push(
      {
        eyebrow: 'DECISION GUIDE',
        title: 'Shipping Readiness Checklist',
        description: 'Verify packing lists, carton markings, and handover responsibilities before dispatch.',
        href: `/${lang}/shipping-readiness/`,
      },
      {
        eyebrow: 'GUIDE',
        title: 'Shipping from China & Incoterms',
        description: 'Understand EXW, FOB, CIF, and DDP trade responsibilities before quoting.',
        href: `${secPrefix}/guides/shipping-from-china/`,
      },
    );
  } else if (topic === 'packaging') {
    recs.push(
      {
        eyebrow: 'SERVICE',
        title: 'Packaging & Private-Label Coordination',
        description: 'Coordinate artwork proofs, inserts, barcodes, and export carton specifications.',
        href: `${secPrefix}/services/packaging/`,
      },
      {
        eyebrow: 'DECISION GUIDE',
        title: 'Product Samples & Approval',
        description: 'Turn a physical sample and packaging proof into your production standard.',
        href: `/${lang}/product-samples/`,
      },
    );
  } else if (topic === 'markets') {
    recs.push(
      {
        eyebrow: 'INTERACTIVE MAP',
        title: 'China Sourcing Route Map',
        description: 'Match manufacturing cities and wholesale markets to your sourcing goal.',
        href: `/${lang}/china-route/`,
      },
      {
        eyebrow: 'DECISION GUIDE',
        title: 'Factory Visits in China ($150/day)',
        description: 'When an independent on-site visit makes sense and what evidence we document.',
        href: `/${lang}/factory-visits/`,
      },
    );
  } else if (topic === 'compliance') {
    recs.push(
      {
        eyebrow: 'GUIDE',
        title: 'Product Certification & Compliance',
        description: 'Structure destination-market testing and labeling questions before paying a deposit.',
        href: `${secPrefix}/guides/product-certification-and-compliance/`,
      },
      {
        eyebrow: 'DECISION GUIDE',
        title: 'Supplier Verification',
        description: 'Separate verified manufacturers from trading companies before commitment.',
        href: `/${lang}/supplier-verification/`,
      },
    );
  } else {
    recs.push(
      {
        eyebrow: 'SERVICE',
        title: 'China Supplier Sourcing',
        description: 'Compare qualified Chinese manufacturers against one consistent written brief.',
        href: `${secPrefix}/services/supplier-sourcing/`,
      },
      {
        eyebrow: 'DECISION GUIDE',
        title: 'Supplier Verification',
        description: 'Check business details, capability, and quote assumptions before paying a deposit.',
        href: `/${lang}/supplier-verification/`,
      },
    );
  }

  recs.push({
    eyebrow: 'PRICING & SCOPE',
    title: 'Fees & Scope (5%+ / $150/day)',
    description: 'See how managed sourcing and independent factory travel support work.',
    href: `/${lang}/fees-and-scope/`,
  });

  const seen = new Set<string>();
  return recs.filter((item) => {
    if (seen.has(item.href)) return false;
    seen.add(item.href);
    return true;
  }).slice(0, 3);
}

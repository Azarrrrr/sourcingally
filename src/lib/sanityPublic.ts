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
  ja: {
    all: 'すべて',
    suppliers: 'サプライヤー選定・確認',
    quality: '品質管理・検品',
    shipping: '配送・通関',
    markets: '都市・卸売市場',
    products: '製品別ガイド',
    compliance: '認証・関税',
    packaging: 'OEM・パッケージ',
    strategy: '戦略・コスト',
  },
  de: {
    all: 'Alle Artikel',
    suppliers: 'Lieferanten & Prüfung',
    quality: 'Qualität & Inspektionen',
    shipping: 'Versand & Zoll',
    markets: 'Städte & Märkte',
    products: 'Produkt-Guides',
    compliance: 'Compliance & Zölle',
    packaging: 'Eigenmarke & Verpackung',
    strategy: 'Strategie & Finanzen',
  },
  ar: {
    all: 'جميع المقالات',
    suppliers: 'الموردون والتحقق',
    quality: 'الجودة والفحص',
    shipping: 'الشحن والجمارك',
    markets: 'المدن والأسواق',
    products: 'أدلة المنتجات',
    compliance: 'الامتثال والرسوم',
    packaging: 'العلامة الخاصة والتغليف',
    strategy: 'الاستراتيجية والتكلفة',
  },
  id: {
    all: 'Semua catatan',
    suppliers: 'Pemasok & verifikasi',
    quality: 'Kualitas & inspeksi',
    shipping: 'Pengiriman & bea cukai',
    markets: 'Kota & pasar',
    products: 'Panduan produk',
    compliance: 'Kepatuhan & tarif',
    packaging: 'Merek sendiri & kemasan',
    strategy: 'Strategi & biaya',
  },
  it: {
    all: 'Tutte le note',
    suppliers: 'Fornitori e verifica',
    quality: 'Qualità e ispezioni',
    shipping: 'Spedizioni e dogana',
    markets: 'Città e mercati',
    products: 'Guide prodotto',
    compliance: 'Conformità e dazi',
    packaging: 'Private label e packaging',
    strategy: 'Strategia e costi',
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

type ResourceKey =
  | 'yiwu'
  | 'shenzhen'
  | 'ningbo'
  | 'qcService'
  | 'qcPlan'
  | 'shippingReadiness'
  | 'shippingGuide'
  | 'packagingService'
  | 'samplesGuide'
  | 'chinaRoute'
  | 'factoryVisits'
  | 'complianceGuide'
  | 'supplierVerification'
  | 'supplierSourcing'
  | 'feesScope';

const resourceCopyByLang: Record<string, Record<ResourceKey, { eyebrow: string; title: string; description: string }>> = {
  en: {
    yiwu: { eyebrow: 'CITY GUIDE', title: 'Yiwu Sourcing & Wholesale Market Guide', description: 'How Yiwu stalls differ from factories, what to verify, and how to plan a market walk.' },
    shenzhen: { eyebrow: 'CITY GUIDE', title: 'Shenzhen Sourcing & Electronics Hub', description: 'Inside Sourcing Ally’s home base for electronics, prototyping, and Pearl River Delta factories.' },
    ningbo: { eyebrow: 'CITY GUIDE', title: 'Ningbo Sourcing & Port Manufacturing Guide', description: 'Planning supplier checks and export shipments around Ningbo and Zhejiang clusters.' },
    qcService: { eyebrow: 'SERVICE', title: 'Quality Control & Pre-Shipment Checks', description: 'Define inspection checkpoints before goods leave the factory floor.' },
    qcPlan: { eyebrow: 'DECISION GUIDE', title: 'Quality-Control Plan', description: 'Compare sample checks, in-production monitoring, and final inspection timing.' },
    shippingReadiness: { eyebrow: 'DECISION GUIDE', title: 'Shipping Readiness Checklist', description: 'Verify packing lists, carton markings, and handover responsibilities before dispatch.' },
    shippingGuide: { eyebrow: 'GUIDE', title: 'Shipping from China & Incoterms', description: 'Understand EXW, FOB, CIF, and DDP trade responsibilities before quoting.' },
    packagingService: { eyebrow: 'SERVICE', title: 'Packaging & Private-Label Coordination', description: 'Coordinate artwork proofs, inserts, barcodes, and export carton specifications.' },
    samplesGuide: { eyebrow: 'DECISION GUIDE', title: 'Product Samples & Approval', description: 'Turn a physical sample and packaging proof into your production standard.' },
    chinaRoute: { eyebrow: 'INTERACTIVE MAP', title: 'China Sourcing Route Map', description: 'Match manufacturing cities and wholesale markets to your sourcing goal.' },
    factoryVisits: { eyebrow: 'DECISION GUIDE', title: 'Factory Visits in China ($150/day)', description: 'When an independent on-site visit makes sense and what evidence we document.' },
    complianceGuide: { eyebrow: 'GUIDE', title: 'Product Certification & Compliance', description: 'Structure destination-market testing and labeling questions before paying a deposit.' },
    supplierVerification: { eyebrow: 'DECISION GUIDE', title: 'Supplier Verification', description: 'Separate verified manufacturers from trading companies before commitment.' },
    supplierSourcing: { eyebrow: 'SERVICE', title: 'China Supplier Sourcing', description: 'Compare qualified Chinese manufacturers against one consistent written brief.' },
    feesScope: { eyebrow: 'PRICING & SCOPE', title: 'Fees & Scope (5%+ / $150/day)', description: 'See how managed sourcing and independent factory travel support work.' },
  },
  es: {
    yiwu: { eyebrow: 'GUÍA DE CIUDAD', title: 'Guía del mercado mayorista de Yiwu', description: 'En qué se diferencian los puestos de Yiwu de las fábricas y cómo planificar la visita.' },
    shenzhen: { eyebrow: 'GUÍA DE CIUDAD', title: 'Shenzhen: polo de electrónica y sourcing', description: 'Nuestra base en Shenzhen para electrónica, prototipos y fábricas del Delta del Río Perla.' },
    ningbo: { eyebrow: 'GUÍA DE CIUDAD', title: 'Guía de compras y puerto de Ningbo', description: 'Planifique verificaciones de proveedores y embarques desde Ningbo y Zhejiang.' },
    qcService: { eyebrow: 'SERVICIO', title: 'Control de calidad e inspección final', description: 'Defina puntos de control antes de que la mercancía salga de planta.' },
    qcPlan: { eyebrow: 'GUÍA DE DECISIÓN', title: 'Plan de control de calidad', description: 'Compare revisión de muestras, seguimiento en línea e inspección pre-embarque.' },
    shippingReadiness: { eyebrow: 'GUÍA DE DECISIÓN', title: 'Checklist de preparación del envío', description: 'Verifique lista de empaque, marcas de caja y responsabilidades antes de despachar.' },
    shippingGuide: { eyebrow: 'GUÍA', title: 'Envíos desde China e Incoterms', description: 'Comprenda EXW, FOB, CIF y DDP antes de comparar cotizaciones.' },
    packagingService: { eyebrow: 'SERVICIO', title: 'Embalaje y marca privada', description: 'Coordine artes finales, insertos, códigos de barras y especificaciones de caja.' },
    samplesGuide: { eyebrow: 'GUÍA DE DECISIÓN', title: 'Muestras de producto y aprobación', description: 'Convierta la muestra física y el arte de empaque en su estándar de producción.' },
    chinaRoute: { eyebrow: 'MAPA INTERACTIVO', title: 'Mapa de rutas en China', description: 'Relacione ciudades industriales y mercados mayoristas con su objetivo de compra.' },
    factoryVisits: { eyebrow: 'GUÍA DE DECISIÓN', title: 'Visitas a fábricas en China ($150/día)', description: 'Cuándo conviene una visita presencial y qué evidencias documentamos.' },
    complianceGuide: { eyebrow: 'GUÍA', title: 'Certificación y normativa de producto', description: 'Ordene ensayos y etiquetado del país de destino antes de pagar un anticipo.' },
    supplierVerification: { eyebrow: 'GUÍA DE DECISIÓN', title: 'Verificación de proveedores', description: 'Distinga fabricantes reales de intermediarios antes de comprometer fondos.' },
    supplierSourcing: { eyebrow: 'SERVICIO', title: 'Búsqueda de proveedores en China', description: 'Compare fábricas calificadas bajo un mismo brief técnico por escrito.' },
    feesScope: { eyebrow: 'TARIFAS Y ALCANCE', title: 'Tarifas y alcance (5%+ / $150/día)', description: 'Compare pedidos gestionados con visitas independientes a fábrica.' },
  },
  pt: {
    yiwu: { eyebrow: 'GUIA DE CIDADE', title: 'Guia de sourcing e mercado em Yiwu', description: 'Como os estandes de Yiwu diferem de fábricas e como organizar a visita.' },
    shenzhen: { eyebrow: 'GUIA DE CIDADE', title: 'Shenzhen: polo de eletrônicos e sourcing', description: 'Nossa base em Shenzhen para eletrônicos, protótipos e fábricas do Delta do Rio das Pérolas.' },
    ningbo: { eyebrow: 'GUIA DE CIDADE', title: 'Guia de compras e porto de Ningbo', description: 'Planeje checagens de fornecedores e embarques em Ningbo e Zhejiang.' },
    qcService: { eyebrow: 'SERVICIO', title: 'Controle de qualidade e pré-embarque', description: 'Defina pontos de inspeção antes da saída dos lotes da fábrica.' },
    qcPlan: { eyebrow: 'GUIA DE DECISÃO', title: 'Plano de controle de qualidade', description: 'Compare análise de amostra, acompanhamento em produção e checagem final.' },
    shippingReadiness: { eyebrow: 'GUIA DE DECISÃO', title: 'Checklist de prontidão para envio', description: 'Confira romaneio, marcações das caixas e responsabilidades antes do despacho.' },
    shippingGuide: { eyebrow: 'GUIA', title: 'Frete da China e Incoterms', description: 'Entenda EXW, FOB, CIF e DDP antes de fechar cotação.' },
    packagingService: { eyebrow: 'SERVIÇO', title: 'Embalagem e marca própria', description: 'Coordene provas gráficas, encartes, códigos de barras e caixa master.' },
    samplesGuide: { eyebrow: 'GUIA DE DECISÃO', title: 'Amostras de produto e aprovação', description: 'Transforme amostra física e prova de embalagem no padrão de série.' },
    chinaRoute: { eyebrow: 'MAPA INTERATIVO', title: 'Mapa de rotas na China', description: 'Conecte cidades industriais e mercados ao objetivo da sua compra.' },
    factoryVisits: { eyebrow: 'GUIA DE DECISÃO', title: 'Visitas a fábricas ($150/dia)', description: 'Quando uma visita presencial independente faz sentido e o que registramos.' },
    complianceGuide: { eyebrow: 'GUIA', title: 'Certificação e conformidade', description: 'Estruture testes e rotulagem do mercado de destino antes do sinal.' },
    supplierVerification: { eyebrow: 'GUIA DE DECISÃO', title: 'Verificação de fornecedores', description: 'Separe fabricantes reais de tradings antes de assumir compromisso.' },
    supplierSourcing: { eyebrow: 'SERVIÇO', title: 'Busca de fornecedores na China', description: 'Compare fabricantes qualificados com base em um único briefing escrito.' },
    feesScope: { eyebrow: 'TAXAS E ESCOPO', title: 'Taxas e escopo (5%+ / $150/dia)', description: 'Veja como funcionam pedidos gerenciados e visitas independentes.' },
  },
  ru: {
    yiwu: { eyebrow: 'ГИД ПО ГОРОДУ', title: 'Рынок Иу: гид по закупкам', description: 'Чем павильоны Иу отличаются от фабрик и как спланировать обход.' },
    shenzhen: { eyebrow: 'ГИД ПО ГОРОДУ', title: 'Шэньчжэнь: центр электроники', description: 'Наша база в Шэньчжэне для электроники, прототипов и заводов Гуандуна.' },
    ningbo: { eyebrow: 'ГИД ПО ГОРОДУ', title: 'Нинбо: производство и порт', description: 'Планирование проверок поставщиков и экспортных отгрузок в Нинбо и Чжэцзяне.' },
    qcService: { eyebrow: 'УСЛУГА', title: 'Контроль качества и инспекции', description: 'Определите точки проверки до выхода партии с фабрики.' },
    qcPlan: { eyebrow: 'ГИД ДЛЯ РЕШЕНИЙ', title: 'План контроля качества', description: 'Сравните проверку образца, контроль в линии и финальную приёмку.' },
    shippingReadiness: { eyebrow: 'ГИД ДЛЯ РЕШЕНИЙ', title: 'Чек-лист готовности к отгрузке', description: 'Проверьте упаковочные листы, маркировку коробов и зону ответственности.' },
    shippingGuide: { eyebrow: 'ГИД', title: 'Доставка из Китая и Инкотермс', description: 'Разберите EXW, FOB, CIF и DDP до согласования финальной цены.' },
    packagingService: { eyebrow: 'УСЛУГА', title: 'Упаковка и частная марка', description: 'Согласуйте макеты, вкладыши, штрихкоды и требования к экспортному коробу.' },
    samplesGuide: { eyebrow: 'ГИД ДЛЯ РЕШЕНИЙ', title: 'Образцы продукции и утверждение', description: 'Превратите согласованный образец и макет упаковки в эталон серии.' },
    chinaRoute: { eyebrow: 'КАРТА МАРШРУТОВ', title: 'Карта закупок по Китаю', description: 'Сопоставьте промышленные города и рынки с задачей вашего заказа.' },
    factoryVisits: { eyebrow: 'ГИД ДЛЯ РЕШЕНИЙ', title: 'Визиты на фабрики ($150/день)', description: 'Когда нужен независимый выезд на производство и что мы фиксируем.' },
    complianceGuide: { eyebrow: 'ГИД', title: 'Сертификация и требования рынка', description: 'Сформируйте перечень испытаний и маркировки до внесения предоплаты.' },
    supplierVerification: { eyebrow: 'ГИД ДЛЯ РЕШЕНИЙ', title: 'Проверка поставщика', description: 'Отделите реального производителя от посредника до перевода денег.' },
    supplierSourcing: { eyebrow: 'УСЛУГА', title: 'Поиск поставщиков в Китае', description: 'Сравните профильные фабрики по единому письменному брифу.' },
    feesScope: { eyebrow: 'СТОИМОСТЬ И УСЛОВИЯ', title: 'Тарифы и объём (5%+ / $150/день)', description: 'Как устроены сопровождение заказа и независимый выезд на завод.' },
  },
  tr: {
    yiwu: { eyebrow: 'ŞEHİR REHBERİ', title: 'Yiwu Tedarik ve Toptan Pazar Rehberi', description: 'Yiwu stantlarının fabrikalardan farkı ve verimli pazar gezisi planı.' },
    shenzhen: { eyebrow: 'ŞEHİR REHBERİ', title: 'Shenzhen Elektronik ve Tedarik Merkezi', description: 'Elektronik, prototip ve İnci Nehri Deltası fabrikaları için merkez üssümüz.' },
    ningbo: { eyebrow: 'ŞEHİR REHBERİ', title: 'Ningbo Üretim ve Liman Rehberi', description: 'Ningbo ve Zhejiang kümelerinde tedarikçi kontrolü ve ihracat planlaması.' },
    qcService: { eyebrow: 'HİZMET', title: 'Kalite Kontrol ve Yükleme Öncesi', description: 'Ürünler fabrikadan çıkmadan önce muayene noktalarını belirleyin.' },
    qcPlan: { eyebrow: 'KARAR REHBERİ', title: 'Kalite Kontrol Planı', description: 'Numune kontrolü, üretim içi takip ve son muayene zamanlamasını kıyaslayın.' },
    shippingReadiness: { eyebrow: 'KARAR REHBERİ', title: 'Sevkiyat Hazırlığı Kontrol Listesi', description: 'Sevkiyat öncesi çeki listesi, koli işaretleri ve teslim sorumluluklarını doğrulayın.' },
    shippingGuide: { eyebrow: 'REHBER', title: 'Çin’den Nakliye ve Incoterms', description: 'Teklif almadan önce EXW, FOB, CIF ve DDP sorumluluklarını netleştirin.' },
    packagingService: { eyebrow: 'HİZMET', title: 'Ambalaj ve Özel Marka Koordinasyonu', description: 'Baskı onayları, broşürler, barkodlar ve ihracat kolisi özelliklerini yönetin.' },
    samplesGuide: { eyebrow: 'KARAR REHBERİ', title: 'Ürün Numuneleri ve Onay', description: 'Fiziksel numuneyi ve ambalaj provasını seri üretim standardına dönüştürün.' },
    chinaRoute: { eyebrow: 'İNTERAKTİF HARİTA', title: 'Çin Tedarik Rota Haritası', description: 'Üretim şehirlerini ve toptan pazarları tedarik hedefinizle eşleştirin.' },
    factoryVisits: { eyebrow: 'KARAR REHBERİ', title: 'Çin Fabrika Ziyaretleri ($150/gün)', description: 'Bağımsız saha ziyaretinin ne zaman gerekli olduğu ve topladığımız kanıtlar.' },
    complianceGuide: { eyebrow: 'REHBER', title: 'Ürün Sertifikasyonu ve Uyumluluk', description: 'Ön ödeme öncesi hedef pazar test ve etiket gereksinimlerini planlayın.' },
    supplierVerification: { eyebrow: 'KARAR REHBERİ', title: 'Tedarikçi Doğrulama', description: 'Taahhüt vermeden önce gerçek üreticileri aracı firmalardan ayırt edin.' },
    supplierSourcing: { eyebrow: 'HİZMET', title: 'Çin Tedarikçi Bulma', description: 'Nitelikli Çinli üreticileri tek bir yazılı brief üzerinden karşılaştırın.' },
    feesScope: { eyebrow: 'ÜCRET VE KAPSAM', title: 'Ücretler ve Kapsam (%5+ / $150/gün)', description: 'Yönetilen tedarik ve bağımsız fabrika ziyaretinin işleyişini görün.' },
  },
  fr: {
    yiwu: { eyebrow: 'GUIDE VILLE', title: 'Guide sourcing & marché de Yiwu', description: 'Différences entre stands et usines à Yiwu, points à vérifier et parcours.' },
    shenzhen: { eyebrow: 'GUIDE VILLE', title: 'Shenzhen : pôle électronique & sourcing', description: 'Notre base à Shenzhen pour l’électronique, le prototypage et le Delta de la Rivière des Perles.' },
    ningbo: { eyebrow: 'GUIDE VILLE', title: 'Guide sourcing & port de Ningbo', description: 'Organiser vérifications fournisseurs et expéditions autour de Ningbo et du Zhejiang.' },
    qcService: { eyebrow: 'SERVICE', title: 'Contrôle qualité & pré-expédition', description: 'Définissez vos points de contrôle avant la sortie d’usine.' },
    qcPlan: { eyebrow: 'GUIDE DÉCISION', title: 'Plan de contrôle qualité', description: 'Comparez validation d’échantillon, suivi en ligne et inspection finale.' },
    shippingReadiness: { eyebrow: 'GUIDE DÉCISION', title: 'Checklist préparation expédition', description: 'Vérifiez liste de colisage, marquages cartons et responsabilités avant départ.' },
    shippingGuide: { eyebrow: 'GUIDE', title: 'Expédier depuis la Chine & Incoterms', description: 'Maîtrisez EXW, FOB, CIF et DDP avant de comparer des devis.' },
    packagingService: { eyebrow: 'SERVICE', title: 'Emballage & marque propre', description: 'Coordonnez BAT, notices, codes-barres et spécifications cartons export.' },
    samplesGuide: { eyebrow: 'GUIDE DÉCISION', title: 'Échantillons produit & validation', description: 'Faites de l’échantillon et du BAT emballage votre standard de série.' },
    chinaRoute: { eyebrow: 'CARTE INTERACTIVE', title: 'Carte des itinéraires en Chine', description: 'Reliez villes industrielles et marchés de gros à votre objectif.' },
    factoryVisits: { eyebrow: 'GUIDE DÉCISION', title: 'Visites d’usine en Chine (150 $/jour)', description: 'Quand une visite indépendante est pertinente et quelles preuves sont relevées.' },
    complianceGuide: { eyebrow: 'GUIDE', title: 'Certification & conformité produit', description: 'Structurez essais et marquages du marché cible avant tout acompte.' },
    supplierVerification: { eyebrow: 'GUIDE DÉCISION', title: 'Vérification des fournisseurs', description: 'Distinguez fabricants vérifiés et sociétés de négoce avant engagement.' },
    supplierSourcing: { eyebrow: 'SERVICE', title: 'Recherche de fournisseurs en Chine', description: 'Comparez des usines qualifiées à partir d’un brief écrit unique.' },
    feesScope: { eyebrow: 'TARIFS & PÉRIMÈTRE', title: 'Tarifs et périmètre (5%+ / 150 $/jour)', description: 'Découvrez le fonctionnement du suivi complet et des visites à la journée.' },
  },
  ja: {
    yiwu: { eyebrow: '都市ガイド', title: '義烏（Yiwu）仕入れ・卸売市場ガイド', description: '義烏のブースと工場の違い、確認事項、市場調査の組み方。' },
    shenzhen: { eyebrow: '都市ガイド', title: '深セン調達・エレクトロニクス拠点', description: '電子機器や試作、珠江デルタ工場に対応するSourcing Allyの拠点案内。' },
    ningbo: { eyebrow: '都市ガイド', title: '寧波（Ningbo）工場・港湾調達ガイド', description: '寧波・浙江省クラスターでの工場確認と輸出船積みの計画方法。' },
    qcService: { eyebrow: 'サービス', title: '品質管理・出荷前検査', description: '工場出荷前に確認すべき検査チェックポイントを定義します。' },
    qcPlan: { eyebrow: '判断ガイド', title: '品質管理プラン', description: 'サンプル確認、製造中監視、出荷前最終検品のタイミングを比較。' },
    shippingReadiness: { eyebrow: '判断ガイド', title: '出荷準備チェックリスト', description: '出荷前にパッキングリスト、外箱表記、責任分担を確認します。' },
    shippingGuide: { eyebrow: 'ガイド', title: '中国からの輸送とインコタームズ', description: '見積り前にEXW・FOB・CIF・DDPの責任範囲を把握します。' },
    packagingService: { eyebrow: 'サービス', title: 'パッケージ・OEM仕様調整', description: '版下確認、同梱物、バーコード、輸出用外箱仕様を一括調整。' },
    samplesGuide: { eyebrow: '判断ガイド', title: '製品サンプルと承認手順', description: '実物サンプルと包装校正を量産基準として確定させます。' },
    chinaRoute: { eyebrow: 'ルートマップ', title: '中国調達ルートマップ', description: '製造都市と卸売市場を調達目的に合わせて整理します。' },
    factoryVisits: { eyebrow: '判断ガイド', title: '中国工場訪問（$150/日）', description: '独立した現地訪問が有効な場面と記録する証拠資料。' },
    complianceGuide: { eyebrow: 'ガイド', title: '製品認証・法規コンプライアンス', description: '入金前に仕向地市場の試験や表示要件を整理します。' },
    supplierVerification: { eyebrow: '判断ガイド', title: 'サプライヤー検証', description: '契約前に実工場と商社・仲介業者を見分けます。' },
    supplierSourcing: { eyebrow: 'サービス', title: '中国サプライヤー探索', description: '統一した製品ブリーフをもとに適格工場を横並び比較します。' },
    feesScope: { eyebrow: '料金・対応範囲', title: '料金体系と対応範囲（5%〜 / $150/日）', description: '管理発注サポートと独立工場訪問の仕組みを確認できます。' },
  },
  de: {
    yiwu: { eyebrow: 'STADT-GUIDE', title: 'Yiwu Sourcing & Großhandelsmarkt', description: 'Wie sich Yiwu-Stände von Fabriken unterscheiden und wie ein Besuch gelingt.' },
    shenzhen: { eyebrow: 'STADT-GUIDE', title: 'Shenzhen Sourcing & Elektronik-Hub', description: 'Unser Standort für Elektronik, Prototyping und Fabriken im Perlflussdelta.' },
    ningbo: { eyebrow: 'STADT-GUIDE', title: 'Ningbo Sourcing & Hafenfertigung', description: 'Lieferantenprüfungen und Exporttransporte rund um Ningbo und Zhejiang.' },
    qcService: { eyebrow: 'SERVICE', title: 'Qualitätskontrolle vor Versand', description: 'Prüfpunkte festlegen, bevor die Ware das Werk verlässt.' },
    qcPlan: { eyebrow: 'ENTSCHEIDUNGSHILFE', title: 'Qualitätskontroll-Plan', description: 'Musterprüfung, laufende Fertigungskontrolle und Endabnahme vergleichen.' },
    shippingReadiness: { eyebrow: 'ENTSCHEIDUNGSHILFE', title: 'Checkliste Versandbereitschaft', description: 'Packlisten, Kartonmarkierungen und Übergabe vor Versand prüfen.' },
    shippingGuide: { eyebrow: 'GUIDE', title: 'Versand aus China & Incoterms', description: 'EXW, FOB, CIF und DDP vor der Angebotsanfrage sauber abgrenzen.' },
    packagingService: { eyebrow: 'SERVICE', title: 'Verpackung & Private-Label', description: 'Druckfreigaben, Beileger, Barcodes und Exportkartons koordinieren.' },
    samplesGuide: { eyebrow: 'ENTSCHEIDUNGSHILFE', title: 'Produktmuster & Freigabe', description: 'Aus physischem Muster und Verpackungsproof den Serienstandard machen.' },
    chinaRoute: { eyebrow: 'ROUTENKARTE', title: 'China Sourcing-Routenkarte', description: 'Produktionsstädte und Großhandelsmärkte auf Ihr Ziel abstimmen.' },
    factoryVisits: { eyebrow: 'ENTSCHEIDUNGSHILFE', title: 'Fabrikbesuche in China ($150/Tag)', description: 'Wann ein unabhängiger Vor-Ort-Termin sinnvoll ist und was wir belegen.' },
    complianceGuide: { eyebrow: 'GUIDE', title: 'Produktzertifizierung & Compliance', description: 'Prüf- und Kennzeichnungspflichten vor der Anzahlung strukturieren.' },
    supplierVerification: { eyebrow: 'ENTSCHEIDUNGSHILFE', title: 'Lieferantenprüfung', description: 'Geprüfte Hersteller vor Zahlungszusage sicher von Händlern trennen.' },
    supplierSourcing: { eyebrow: 'SERVICE', title: 'China-Lieferantensuche', description: 'Qualifizierte chinesische Hersteller anhand eines einheitlichen Briefings vergleichen.' },
    feesScope: { eyebrow: 'PREISE & UMFANG', title: 'Gebühren & Umfang (5 %+ / $150/Tag)', description: 'Wie verwaltete Aufträge und unabhängige Fabrikbesuche funktionieren.' },
  },
  ar: {
    yiwu: { eyebrow: 'دليل المدينة', title: 'دليل التوريد وسوق إيوو للجملة', description: 'الفرق بين أكشاك إيوو والمصانع وما يجب التحقق منه أثناء الزيارة.' },
    shenzhen: { eyebrow: 'دليل المدينة', title: 'شنتشن: مركز الإلكترونيات والتوريد', description: 'مقرنا الرئيسي لدعم الإلكترونيات والنماذج الأولية ومصانع دلتا نهر اللؤلؤ.' },
    ningbo: { eyebrow: 'دليل المدينة', title: 'دليل التصنيع والميناء في نينغبو', description: 'تخطيط فحص الموردين والشحن التصديري عبر نينغبو وتشجيانغ.' },
    qcService: { eyebrow: 'خدمة', title: 'ضبط الجودة والفحص قبل الشحن', description: 'حدد نقاط الفحص قبل مغادرة البضائع لأرض المصنع.' },
    qcPlan: { eyebrow: 'دليل القرار', title: 'خطة مراقبة الجودة', description: 'قارن بين فحص العينات والمتابعة أثناء الإنتاج والفحص النهائي.' },
    shippingReadiness: { eyebrow: 'دليل القرار', title: 'قائمة الجاهزية للشحن', description: 'تحقق من قوائم التعبئة وملصقات الكراتين والمسؤوليات قبل الإرسال.' },
    shippingGuide: { eyebrow: 'دليل', title: 'الشحن من الصين وقواعد Incoterms', description: 'افهم التزامات EXW وFOB وCIF وDDP قبل طلب الأسعار.' },
    packagingService: { eyebrow: 'خدمة', title: 'تنسيق التغليف والعلامة الخاصة', description: 'تنسيق بروفات التصميم والملصقات والباركود ومواصفات كرتون التصدير.' },
    samplesGuide: { eyebrow: 'دليل القرار', title: 'عينات المنتجات والاعتماد', description: 'حوّل العينة الفعلية وبروفة التغليف إلى معيار للإنتاج الكمي.' },
    chinaRoute: { eyebrow: 'خريطة تفاعلية', title: 'خريطة مسارات التوريد في الصين', description: 'اربط مدن التصنيع وأسواق الجملة بهدف مشروعك.' },
    factoryVisits: { eyebrow: 'دليل القرار', title: 'زيارات المصانع في الصين (150$/يوم)', description: 'متى تكون الزيارة الميدانية المستقلة مجدية وما الأدلة التي نوثقها.' },
    complianceGuide: { eyebrow: 'دليل', title: 'شهادات المنتج والامتثال', description: 'رتّب أسئلة الاختبارات والملصقات لسوق الوجهة قبل دفع العربون.' },
    supplierVerification: { eyebrow: 'دليل القرار', title: 'التحقق من الموردين', description: 'ميّز المصانع الحقيقية عن الشركات التجارية قبل الالتزام المالي.' },
    supplierSourcing: { eyebrow: 'خدمة', title: 'البحث عن موردين في الصين', description: 'قارن المصانع المؤهلة وفق ملخص مكتوب وموحد.' },
    feesScope: { eyebrow: 'الرسوم والنطاق', title: 'الرسوم ونطاق العمل (5%+ / 150$/يوم)', description: 'تعرّف على آلية الطلبات المُدارة وزيارات المصانع المستقلة.' },
  },
  id: {
    yiwu: { eyebrow: 'PANDUAN KOTA', title: 'Panduan Pasar Grosir & Sourcing Yiwu', description: 'Perbedaan stan Yiwu dan pabrik serta cara merencanakan kunjungan pasar.' },
    shenzhen: { eyebrow: 'PANDUAN KOTA', title: 'Hub Elektronik & Sourcing Shenzhen', description: 'Basis operasional Sourcing Ally untuk elektronik, prototipe, dan pabrik Pearl River Delta.' },
    ningbo: { eyebrow: 'PANDUAN KOTA', title: 'Panduan Manufaktur & Pelabuhan Ningbo', description: 'Mengatur cek pemasok dan ekspor di sekitar klaster Ningbo dan Zhejiang.' },
    qcService: { eyebrow: 'LAYANAN', title: 'Kontrol Kualitas & Cek Pra-Kirim', description: 'Tetapkan titik inspeksi sebelum barang keluar dari lantai pabrik.' },
    qcPlan: { eyebrow: 'PANDUAN KEPUTUSAN', title: 'Rencana Kontrol Kualitas', description: 'Bandingkan cek sampel, pemantauan produksi, dan waktu inspeksi akhir.' },
    shippingReadiness: { eyebrow: 'PANDUAN KEPUTUSAN', title: 'Checklist Kesiapan Pengiriman', description: 'Verifikasi packing list, tanda karton, dan tanggung jawab serah terima.' },
    shippingGuide: { eyebrow: 'PANDUAN', title: 'Pengiriman dari Tiongkok & Incoterms', description: 'Pahami tanggung jawab EXW, FOB, CIF, dan DDP sebelum meminta harga.' },
    packagingService: { eyebrow: 'LAYANAN', title: 'Koordinasi Kemasan & Merek Sendiri', description: 'Atur proof desain, sisipan, barcode, dan spesifikasi karton ekspor.' },
    samplesGuide: { eyebrow: 'PANDUAN KEPUTUSAN', title: 'Sampel Produk & Persetujuan', description: 'Jadikan sampel fisik dan proof kemasan sebagai standar produksi massal.' },
    chinaRoute: { eyebrow: 'PETA INTERAKTIF', title: 'Peta Rute Sourcing Tiongkok', description: 'Cocokkan kota manufaktur dan pasar grosir dengan target proyek Anda.' },
    factoryVisits: { eyebrow: 'PANDUAN KEPUTUSAN', title: 'Kunjungan Pabrik di Tiongkok ($150/hari)', description: 'Kapan kunjungan independen diperlukan dan bukti apa yang kami catat.' },
    complianceGuide: { eyebrow: 'PANDUAN', title: 'Sertifikasi & Kepatuhan Produk', description: 'Susun pertanyaan uji lab dan pelabelan pasar tujuan sebelum deposit.' },
    supplierVerification: { eyebrow: 'PANDUAN KEPUTUSAN', title: 'Verifikasi Pemasok', description: 'Bedakan pabrik terverifikasi dari perusahaan dagang sebelum komitmen.' },
    supplierSourcing: { eyebrow: 'LAYANAN', title: 'Pencarian Pemasok Tiongkok', description: 'Bandingkan pabrik berkualifikasi menggunakan satu brief tertulis yang sama.' },
    feesScope: { eyebrow: 'BIAYA & CAKUPAN', title: 'Biaya & Cakupan (5%+ / $150/hari)', description: 'Lihat cara kerja layanan terkelola dan kunjungan pabrik independen.' },
  },
  it: {
    yiwu: { eyebrow: 'GUIDA CITTÀ', title: 'Guida al mercato all’ingrosso di Yiwu', description: 'Differenze tra stand e fabbriche a Yiwu e come pianificare la visita.' },
    shenzhen: { eyebrow: 'GUIDA CITTÀ', title: 'Shenzhen: hub elettronica e sourcing', description: 'La nostra base a Shenzhen per elettronica, prototipi e fabbriche del Delta.' },
    ningbo: { eyebrow: 'GUIDA CITTÀ', title: 'Guida manifattura e porto di Ningbo', description: 'Pianificare verifiche fornitori e spedizioni da Ningbo e Zhejiang.' },
    qcService: { eyebrow: 'SERVIZIO', title: 'Controllo qualità e pre-spedizione', description: 'Definisci i punti di ispezione prima che la merce lasci la fabbrica.' },
    qcPlan: { eyebrow: 'GUIDA DECISIONE', title: 'Piano di controllo qualità', description: 'Confronta verifica campioni, monitoraggio in linea e ispezione finale.' },
    shippingReadiness: { eyebrow: 'GUIDA DECISIONE', title: 'Checklist preparazione spedizione', description: 'Verifica packing list, sigle dei cartoni e responsabilità prima del ritiro.' },
    shippingGuide: { eyebrow: 'GUIDA', title: 'Spedire dalla Cina e Incoterms', description: 'Chiarisci EXW, FOB, CIF e DDP prima di confrontare i preventivi.' },
    packagingService: { eyebrow: 'SERVIZIO', title: 'Packaging e Private Label', description: 'Coordina prove grafiche, inserti, codici a barre e cartoni export.' },
    samplesGuide: { eyebrow: 'GUIDA DECISIONE', title: 'Campioni prodotto e approvazione', description: 'Trasforma campione fisico e prova packaging nello standard di serie.' },
    chinaRoute: { eyebrow: 'MAPPA INTERATTIVA', title: 'Mappa dei percorsi in Cina', description: 'Collega città manifatturiere e mercati all’obiettivo del tuo progetto.' },
    factoryVisits: { eyebrow: 'GUIDA DECISIONE', title: 'Visite in fabbrica in Cina ($150/giorno)', description: 'Quando serve una visita indipendente e quali prove documentiamo.' },
    complianceGuide: { eyebrow: 'GUIDA', title: 'Certificazioni e conformità prodotto', description: 'Imposta test ed etichettatura del mercato finale prima dell’acconto.' },
    supplierVerification: { eyebrow: 'GUIDA DECISIONE', title: 'Verifica dei fornitori', description: 'Distingui produttori reali da intermediari prima di impegnarti.' },
    supplierSourcing: { eyebrow: 'SERVIZIO', title: 'Ricerca fornitori in Cina', description: 'Confronta fabbriche qualificate partendo da un unico brief scritto.' },
    feesScope: { eyebrow: 'TARIFFE E AMBITO', title: 'Tariffe e ambito (5%+ / $150/giorno)', description: 'Scopri come funzionano ordini gestiti e visite indipendenti in fabbrica.' },
  },
};

export function getRecommendedResources(
  article: Pick<SanityArticle, 'cluster' | 'title' | 'slug'>,
  lang = 'en',
): RecommendedLink[] {
  const topic = classifyJournalTopic(article);
  const hay = `${article.title ?? ''} ${article.slug ?? ''} ${article.cluster ?? ''}`.toLowerCase();
  const secPrefix = `/${lang}`;
  const copy = resourceCopyByLang[lang] ?? resourceCopyByLang.en;

  const recs: RecommendedLink[] = [];

  if (hay.includes('yiwu')) {
    recs.push({ ...copy.yiwu, href: `${secPrefix}/cities/yiwu/` });
  } else if (hay.includes('shenzhen')) {
    recs.push({ ...copy.shenzhen, href: `${secPrefix}/cities/shenzhen/` });
  } else if (hay.includes('ningbo')) {
    recs.push({ ...copy.ningbo, href: `${secPrefix}/cities/ningbo/` });
  }

  if (topic === 'quality') {
    recs.push(
      { ...copy.qcService, href: `${secPrefix}/services/quality-control/` },
      { ...copy.qcPlan, href: `/${lang}/quality-control-plan/` },
    );
  } else if (topic === 'shipping') {
    recs.push(
      { ...copy.shippingReadiness, href: `/${lang}/shipping-readiness/` },
      { ...copy.shippingGuide, href: `${secPrefix}/guides/shipping-from-china/` },
    );
  } else if (topic === 'packaging') {
    recs.push(
      { ...copy.packagingService, href: `${secPrefix}/services/packaging/` },
      { ...copy.samplesGuide, href: `/${lang}/product-samples/` },
    );
  } else if (topic === 'markets') {
    recs.push(
      { ...copy.chinaRoute, href: `/${lang}/china-route/` },
      { ...copy.factoryVisits, href: `/${lang}/factory-visits/` },
    );
  } else if (topic === 'compliance') {
    recs.push(
      { ...copy.complianceGuide, href: `${secPrefix}/guides/product-certification-and-compliance/` },
      { ...copy.supplierVerification, href: `/${lang}/supplier-verification/` },
    );
  } else {
    recs.push(
      { ...copy.supplierSourcing, href: `${secPrefix}/services/supplier-sourcing/` },
      { ...copy.supplierVerification, href: `/${lang}/supplier-verification/` },
    );
  }

  recs.push({ ...copy.feesScope, href: `/${lang}/fees-and-scope/` });

  const seen = new Set<string>();
  return recs.filter((item) => {
    if (seen.has(item.href)) return false;
    seen.add(item.href);
    return true;
  }).slice(0, 3);
}

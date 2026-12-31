import geoEn from './geoUpgrades/en.json';
import geoEs from './geoUpgrades/es.json';
import geoPt from './geoUpgrades/pt.json';
import geoRu from './geoUpgrades/ru.json';
import geoTr from './geoUpgrades/tr.json';
import geoFr from './geoUpgrades/fr.json';
import geoJa from './geoUpgrades/ja.json';
import geoDe from './geoUpgrades/de.json';
import geoAr from './geoUpgrades/ar.json';
import geoId from './geoUpgrades/id.json';
import geoIt from './geoUpgrades/it.json';

export type UpgradeTable = {
  heading: string;
  columns: [string, string, string];
  rows: [string, string, string][];
};

export type UpgradeFaq = {
  q: string;
  a: string;
};

export type PageUpgradeBlock = {
  directAnswer: string;
  table: UpgradeTable;
  faqs: UpgradeFaq[];
  journalLinks: { label: string; href: string }[];
  editorialImage?: {
    src: string;
    alt: string;
    caption: string;
  };
};

export const uiLabels11 = {
  en: {
    directAnswer: 'Direct answer',
    deepDives: 'Deep-dive Journal guides',
    faqHeading: 'Frequently asked questions',
    englishArticleBadge: 'English guide',
    copyBrief: 'Copy brief text',
    copiedBrief: 'Copied to clipboard',
    briefPreviewTitle: 'Live brief preview',
    briefPreviewEmpty: 'Fill in any fields above to preview your formatted message.',
    cityMatrixTitle: 'China manufacturing clusters at a glance',
  },
  es: {
    directAnswer: 'Respuesta directa',
    deepDives: 'Guías detalladas del Journal',
    faqHeading: 'Preguntas frecuentes',
    englishArticleBadge: 'Guía en inglés',
    copyBrief: 'Copiar texto del briefing',
    copiedBrief: 'Copiado al portapapeles',
    briefPreviewTitle: 'Vista previa del briefing',
    briefPreviewEmpty: 'Complete cualquier campo arriba para ver el mensaje generado.',
    cityMatrixTitle: 'Resumen de polos industriales en China',
  },
  pt: {
    directAnswer: 'Resposta direta',
    deepDives: 'Guias detalhados do Journal',
    faqHeading: 'Perguntas frequentes',
    englishArticleBadge: 'Guia em inglês',
    copyBrief: 'Copiar texto do briefing',
    copiedBrief: 'Copiado para a área de transferência',
    briefPreviewTitle: 'Pré-visualização do briefing',
    briefPreviewEmpty: 'Preencha qualquer campo acima para visualizar a mensagem.',
    cityMatrixTitle: 'Resumo dos polos industriais da China',
  },
  ru: {
    directAnswer: 'Краткий ответ',
    deepDives: 'Подробные руководства Журнала',
    faqHeading: 'Частые вопросы',
    englishArticleBadge: 'Статья на английском',
    copyBrief: 'Скопировать текст брифа',
    copiedBrief: 'Скопировано в буфер обмена',
    briefPreviewTitle: 'Предпросмотр брифа',
    briefPreviewEmpty: 'Заполните любые поля выше, чтобы увидеть готовое сообщение.',
    cityMatrixTitle: 'Обзор производственных кластеров Китая',
  },
  tr: {
    directAnswer: 'Doğrudan yanıt',
    deepDives: 'Detaylı Dergi rehberleri',
    faqHeading: 'Sık sorulan sorular',
    englishArticleBadge: 'İngilizce rehber',
    copyBrief: 'Özet metnini kopyala',
    copiedBrief: 'Panoya kopyalandı',
    briefPreviewTitle: 'Canlı özet önizlemesi',
    briefPreviewEmpty: 'Hazır mesajı görmek için yukarıdaki alanları doldurun.',
    cityMatrixTitle: 'Çin üretim kümelerine genel bakış',
  },
  fr: {
    directAnswer: 'Réponse directe',
    deepDives: 'Guides approfondis du Journal',
    faqHeading: 'Questions fréquentes',
    englishArticleBadge: 'Guide en anglais',
    copyBrief: 'Copier le texte du brief',
    copiedBrief: 'Copié dans le presse-papiers',
    briefPreviewTitle: 'Aperçu du brief en direct',
    briefPreviewEmpty: 'Remplissez les champs ci-dessus pour prévisualiser le message.',
    cityMatrixTitle: 'Aperçu des pôles industriels en Chine',
  },
  ja: {
    directAnswer: '要点まとめ',
    deepDives: 'ジャーナル詳細ガイド',
    faqHeading: 'よくある質問',
    englishArticleBadge: '英語ガイド',
    copyBrief: 'ブリーフ文をコピー',
    copiedBrief: 'コピーしました',
    briefPreviewTitle: 'メッセージプレビュー',
    briefPreviewEmpty: '上の項目を入力すると送信メッセージのプレビューが表示されます。',
    cityMatrixTitle: '中国の主要生産クラスター一覧',
  },
  de: {
    directAnswer: 'Direkte Antwort',
    deepDives: 'Vertiefende Journal-Leitfäden',
    faqHeading: 'Häufig gestellte Fragen',
    englishArticleBadge: 'Leitfaden auf Englisch',
    copyBrief: 'Brieftext kopieren',
    copiedBrief: 'In die Zwischenablage kopiert',
    briefPreviewTitle: 'Live-Vorschau des Briefings',
    briefPreviewEmpty: 'Füllen Sie oben Felder aus, um die Nachricht zu sehen.',
    cityMatrixTitle: 'Chinas Fertigungscluster im Überblick',
  },
  ar: {
    directAnswer: 'الإجابة المباشرة',
    deepDives: 'أدلة مفصلة في المجلة',
    faqHeading: 'الأسئلة الشائعة',
    englishArticleBadge: 'دليل بالإنجليزية',
    copyBrief: 'نسخ نص الملخص',
    copiedBrief: 'تم النسخ إلى الحافظة',
    briefPreviewTitle: 'معاينة الملخص المباشرة',
    briefPreviewEmpty: 'املأ الحقول أعلاه لمعاينة الرسالة الجاهزة.',
    cityMatrixTitle: 'نظرة عامة على مراكز التصنيع في الصين',
  },
  id: {
    directAnswer: 'Jawaban langsung',
    deepDives: 'Panduan mendalam Journal',
    faqHeading: 'Pertanyaan yang sering diajukan',
    englishArticleBadge: 'Panduan bahasa Inggris',
    copyBrief: 'Salin teks brief',
    copiedBrief: 'Tersalin ke papan klip',
    briefPreviewTitle: 'Pratinjau brief langsung',
    briefPreviewEmpty: 'Isi kolom di atas untuk melihat draf pesan Anda.',
    cityMatrixTitle: 'Ringkasan klaster manufaktur Tiongkok',
  },
  it: {
    directAnswer: 'Risposta diretta',
    deepDives: 'Guide approfondite del Journal',
    faqHeading: 'Domande frequenti',
    englishArticleBadge: 'Guida in inglese',
    copyBrief: 'Copia il testo del brief',
    copiedBrief: 'Copiato negli appunti',
    briefPreviewTitle: 'Anteprima del brief',
    briefPreviewEmpty: 'Compila i campi sopra per vedere l’anteprima del messaggio.',
    cityMatrixTitle: 'Panoramica dei poli produttivi in Cina',
  },
} as const;

export const decisionUpgrades: Record<string, PageUpgradeBlock> = {
  supplierVerification: {
    directAnswer:
      'Chinese supplier verification combines legal identity checks (Chinese company registration and business scope), payment-beneficiary alignment, technical specification responses, and physical workshop evidence before any deposit is sent.',
    table: {
      heading: 'Manufacturer vs. trading company signals before you pay',
      columns: ['Verification layer', 'Direct factory signals', 'Warning / trader signals'],
      rows: [
        ['Business license scope', 'Includes manufacturing / processing (生产 / 制造)', 'Lists only wholesale, retail, or import/export'],
        ['Address & facility', 'Industrial park workshop with matching machinery', 'Downtown office suite unwilling to show production'],
        ['Technical answers', 'Specific tolerance, tooling & BOM feedback', 'Instant "yes" to everything without questions'],
        ['Bank beneficiary', 'Matches licensed Chinese entity on invoice', 'Personal account or unrelated offshore shell'],
      ],
    },
    faqs: [
      {
        q: 'Is an online platform badge enough to verify a Chinese supplier?',
        a: 'No. Platform badges confirm paid membership or a past snapshot, not current line capability, sub-contracting, or whether the bank account matches the actual workshop.',
      },
      {
        q: 'When should I step up from document checks to an on-site visit?',
        a: 'When order value is significant, tooling or customization is involved, or remote photos leave unanswered questions about production capacity and quality control.',
      },
      {
        q: 'How much does Sourcing Ally charge to verify a factory on site?',
        a: 'For orders managed through Sourcing Ally, verification sits inside our 5%+ sourcing scope. For direct-order buyers needing an independent on-site check, factory travel is $150/day.',
      },
    ],
    journalLinks: [
      { label: 'Supplier Verification Checklist Guide', href: '/en/blog/supplier-verification-checklist-guide/' },
      { label: 'Alibaba Gold Supplier vs. Verified Supplier', href: '/en/blog/alibaba-gold-supplier-vs-verified-supplier-what-the-badges-actually-mean/' },
      { label: 'Supplier Verification Services: What They Check', href: '/en/blog/supplier-verification-services-what-they-actually-check/' },
    ],
    editorialImage: {
      src: '/images/journal/purchase-order-editorial.webp',
      alt: 'Supplier verification and purchase-order documentation workflow diagram',
      caption: 'Align legal identity, quotation scope, and bank details on one verified purchase record before any deposit.',
    },
  },

  productSamples: {
    directAnswer:
      'Use samples to test function, material accuracy, dimensional tolerances, and packaging fit—and seal a signed golden sample before production so the factory has an exact physical benchmark to match.',
    table: {
      heading: 'Sample progression from concept to golden sample sign-off',
      columns: ['Sample milestone', 'Purpose', 'Lock before moving on'],
      rows: [
        ['1. Stock / reference sample', 'Evaluate factory workmanship & base materials', 'Confirm whether supplier meets baseline quality'],
        ['2. Custom / prototype sample', 'Verify custom dimensions, colors & branding', 'Log all revisions with annotated photos'],
        ['3. Pre-production sample (PPS)', 'Confirm bulk materials, molds & retail packaging', 'Sign & seal Golden Sample for buyer, plant & QC'],
      ],
    },
    faqs: [
      {
        q: 'Why can a mass-production batch turn out worse than a great initial sample?',
        a: 'Sales teams sometimes hand-build early samples or use higher-grade stock parts. Locking BOM specs and inspecting a pre-production sample from bulk materials closes that gap.',
      },
      {
        q: 'Should Sourcing Ally consolidate samples from multiple factories?',
        a: 'Yes. Collecting competing samples at our Shenzhen base lets us inspect dimensions and finish side by side before shipping one consolidated parcel internationally.',
      },
      {
        q: 'What should I record when reviewing a sample?',
        a: 'Document exact weight, outer/inner dimensions, material feel, functional stress tests, packaging fit, and numbered photo annotations for any defects or revisions.',
      },
    ],
    journalLinks: [
      { label: 'Golden Sample Approval Form: Locking the Reference', href: '/en/blog/golden-sample-approval-form-locking-the-reference-sample/' },
      { label: 'Free vs. Paid Samples: What Each Signals', href: '/en/blog/free-vs-paid-samples-what-each-signals-about-a-supplier/' },
      { label: 'Comparing Supplier Samples at Scale', href: '/en/blog/ai-sample-evaluation-comparing-supplier-samples-at-scale/' },
    ],
  },

  factoryVisits: {
    directAnswer:
      'An on-site factory visit in China proves real machinery, active production lines, warehouse handling, and workshop communication—available via Sourcing Ally inside managed orders (5%+ fee) or as independent travel support ($150/day).',
    table: {
      heading: 'What a focused 1-day factory visit covers',
      columns: ['Inspection zone', 'What we observe & photograph', 'Decision value'],
      rows: [
        ['Workshop & equipment', 'Active lines, mold storage, assembly capacity', 'Confirms real in-house capability vs subcontracting'],
        ['Incoming & raw stock', 'Material storage, resin/fabric labeling, moisture', 'Reveals material traceability & inventory habits'],
        ['In-line & final QC bench', 'Testing rigs, gauges, reject bins, packing flow', 'Shows whether factory actually checks output'],
        ['Sample room & meeting', 'Live review of your specs, tolerances & packaging', 'Resolves engineering questions face to face'],
      ],
    },
    faqs: [
      {
        q: 'How many factories should I schedule per day in Guangdong?',
        a: 'Two to three factories within the same district is optimal. More than three across separate cities forces rushed walkthroughs and cuts time for sample and QC checks.',
      },
      {
        q: 'Does Sourcing Ally offer factory visits if I already found my supplier?',
        a: 'Yes. Independent factory-travel support is $150/day when you do not place your order through Sourcing Ally, with photo, video, and written visit findings.',
      },
      {
        q: 'Can you visit factories outside Shenzhen?',
        a: 'Yes. We cover Shenzhen, Dongguan, Guangzhou, Foshan, Zhongshan, and Huizhou directly, and travel elsewhere in mainland China when scheduled for your project.',
      },
    ],
    journalLinks: [
      { label: 'China Factory Audit Report: What Buyers Receive', href: '/en/blog/china-factory-audit-report/' },
      { label: 'Factory Audit Checklist Before Ordering', href: '/en/blog/factory-audit-checklist-what-to-check-before-placing-an-order/' },
      { label: 'Attending the Canton Fair vs. Sending an Agent', href: '/en/blog/attending-the-canton-fair-yourself-vs-sending-an-agent/' },
    ],
  },

  qualityControlPlan: {
    directAnswer:
      'A quality-control plan connects written tolerances, defect classifications (Critical, Major, Minor), inspection timing (pre-production, during production, pre-shipment), and packing checks so defects are resolved before balance payment.',
    table: {
      heading: 'Quality-control plan stages & defect thresholds',
      columns: ['Stage', 'Order completion', 'Focus & pass/fail rule'],
      rows: [
        ['Pre-production & PPS', '0% (before mass cut/mold)', 'Verify raw materials, BOM & approved Golden Sample'],
        ['During-production (DUPRO)', '20%–50% produced', 'Catch early assembly drift & verify schedule'],
        ['Pre-shipment (PSI)', '80%–100% export-packed', 'Statistical AQL check (Critical 0 / Major 2.5 / Minor 4.0)'],
        ['Loading supervision', 'Container / truck dispatch', 'Verify carton count, dry condition & seal number'],
      ],
    },
    faqs: [
      {
        q: 'When should final balance payment be released to a factory?',
        a: 'Always tie final balance payment to passing your pre-shipment inspection—never pay 100% upfront or release final funds before reviewing defect photos and counts.',
      },
      {
        q: 'Does factory inspection replace lab compliance testing?',
        a: 'No. Factory inspection checks workmanship, function, dimensions, and packaging against your spec; regulated chemical, electrical, and child-safety tests require accredited labs.',
      },
      {
        q: 'What makes a QC checklist enforceable with Chinese factories?',
        a: 'Attaching the checklist and defect definitions directly to the purchase order in English and Chinese before deposit payment.',
      },
    ],
    journalLinks: [
      { label: 'Quality Control in China Sourcing: Complete Guide', href: '/en/blog/quality-control-in-china-sourcing/' },
      { label: 'AQL 1.0 vs. 2.5 vs. 4.0: Choosing Your Inspection Level', href: '/en/blog/aql-1-0-vs-2-5-vs-4-0-how-to-choose-the-right-aql-level/' },
      { label: 'AI Photo QC: Getting a Second Opinion on Reports', href: '/en/blog/ai-photo-qc-getting-a-second-opinion-on-your-inspection-reports/' },
    ],
    editorialImage: {
      src: '/images/journal/supplier-change-control-editorial.webp',
      alt: 'Supplier quality and change-control tracking diagram',
      caption: 'Freeze every spec and revision before inspection so QC checks measure against one agreed baseline.',
    },
  },

  shippingReadiness: {
    directAnswer:
      'Shipping readiness means locking finished unit counts, export carton strength, barcodes/shipping marks, Incoterms (EXW, FOB, DDP), and Commercial Invoice / Packing List accuracy before cargo leaves the factory floor.',
    table: {
      heading: 'Pre-dispatch shipping readiness checklist',
      columns: ['Readiness layer', 'What must be verified', 'Common handover error avoided'],
      rows: [
        ['Cartons & barcodes', 'Exact units/carton, gross/net kg, CBM, scannable labels', 'Warehouse rejection or unexpected freight surcharges'],
        ['Trade term & port', 'Named Incoterm (EXW factory vs FOB Shenzhen/Ningbo)', 'Surprise local trucking or export-clearance charges'],
        ['Export documents', 'Commercial Invoice, Packing List, HS codes & certs', 'Customs holds at origin or destination port'],
        ['Final QC clearance', 'Pre-shipment report signed off before pickup', 'Shipping defective goods across the ocean'],
      ],
    },
    faqs: [
      {
        q: 'Should buyers confirm carton dimensions before or after production?',
        a: 'Confirm target carton dimensions and units-per-carton before production, then re-verify actual packed weight and CBM during pre-shipment inspection so forwarder quotes stay accurate.',
      },
      {
        q: 'What is the safest Incoterm for first-time sea/air importers?',
        a: 'FOB (at the nearest major Chinese port) gives your own freight forwarder full control over international shipping and destination arrival fees without opaque CIF markups.',
      },
      {
        q: 'Does Sourcing Ally act as a licensed customs broker?',
        a: 'No. We coordinate factory readiness, packing verification, and document handoff with your designated freight forwarder or customs broker.',
      },
    ],
    journalLinks: [
      { label: 'Incoterms Explained: EXW, FOB, CIF, DAP & DDP', href: '/en/blog/incoterms-explained-exw-fob-cif-dap-ddp-in-plain-english/' },
      { label: 'Incoterms Decision Matrix by Shipment', href: '/en/blog/incoterms-decision-matrix-choosing-terms-by-shipment/' },
      { label: 'Port Choice in China: Shenzhen, Guangzhou, Shanghai or Ningbo', href: '/en/blog/port-choice-in-china-shenzhen-guangzhou-shanghai-or-ningbo-for-your-cargo/' },
    ],
    editorialImage: {
      src: '/images/journal/packaging-approval-editorial.webp',
      alt: 'Export carton, barcode, and packaging readiness checklist illustration',
      caption: 'Confirm carton strength, barcodes, and shipping marks before booking forwarder pickup.',
    },
  },

  chinaBusinessTravel: {
    directAnswer:
      'A productive China sourcing trip groups confirmed factories by industrial cluster (for example, Shenzhen + Dongguan, or Foshan + Zhongshan), schedules realistic travel buffers, and brings written specs and sample benchmarks to every visit.',
    table: {
      heading: 'Realistic Pearl River Delta & China visit pacing',
      columns: ['Route pairing', 'Typical travel time from Shenzhen', 'Recommended daily cap'],
      rows: [
        ['Shenzhen / Dongguan', '45–90 min by car or rail', '2–3 pre-confirmed factories/day'],
        ['Guangzhou / Foshan', '45–110 min by high-speed rail/road', '1 market zone or 2 factories/day'],
        ['Zhongshan / Huizhou', '45–80 min by road', '2–3 specialist plants/day'],
        ['Yiwu / Ningbo / Shanghai', 'Flight or multi-day rail itinerary', 'Plan dedicated 2–4 day regional block'],
      ],
    },
    faqs: [
      {
        q: 'Can Sourcing Ally accompany or represent me on China factory visits?',
        a: 'Yes. Independent factory-travel support is $150/day when you do not order through us (plus agreed out-of-area travel), or integrated inside managed sourcing projects (5%+ fee).',
      },
      {
        q: 'Should I visit trade fairs or factories first?',
        a: 'Trade fairs like Canton Fair help you meet dozens of suppliers quickly; scheduled factory visits verify real production lines, sample rooms, and capacity for your top 2–4 finalists.',
      },
      {
        q: 'What should be confirmed before booking flights or train routes?',
        a: 'Confirm Chinese factory addresses, key decision-maker attendance, whether production lines will be running (avoiding Chinese New Year/Golden Week), and your written visit checklist.',
      },
    ],
    journalLinks: [
      { label: 'Attending the Canton Fair Yourself vs. Sending an Agent', href: '/en/blog/attending-the-canton-fair-yourself-vs-sending-an-agent/' },
      { label: 'Canton Fair Phase 1, 2 & 3: What Sells in Each Phase', href: '/en/blog/canton-fair-phase-1-2-3-what-sells-in-each-phase/' },
      { label: 'Factory Audit Checklist Before Ordering', href: '/en/blog/factory-audit-checklist-what-to-check-before-placing-an-order/' },
    ],
  },
};

export const pathUpgrades: Record<string, PageUpgradeBlock> = {
  'first-import': {
    directAnswer:
      'For a first China import, keep scope tight: start with 1–2 core SKUs, compare 3–5 verified suppliers against one written brief, approve a physical sample before paying deposits, and run a pre-shipment check before shipping.',
    table: {
      heading: 'First-import budget & timeline checkpoints',
      columns: ['Milestone', 'What to verify', 'Typical guardrails'],
      rows: [
        ['Brief & landed budget', 'Target unit cost, freight, duty & test budget', 'Do not budget on factory EXW price alone'],
        ['Samples & spec sheet', 'Physical comparison + golden sample lock', 'Keep one sealed reference unit'],
        ['Production & inspection', '30% deposit / 70% after passing PSI check', 'Hold balance until defects are resolved'],
      ],
    },
    faqs: [
      {
        q: 'Do I need a huge order quantity to work with Sourcing Ally?',
        a: 'No. We evaluate each project on clarity and fit rather than forcing a generic volume minimum—while explaining honestly when factory MOQs require adjusting packaging or variants.',
      },
      {
        q: 'How do Sourcing Ally fees work on a first import?',
        a: 'Managed orders carry a minimum 5% sourcing fee agreed upfront by scope; independent factory-travel visits without ordering through us are $150/day.',
      },
    ],
    journalLinks: [
      { label: 'How to Import from China: First Order Guide', href: '/en/blog/how-to-import-from-china-first-order/' },
      { label: 'First-Order Budget Breakdown', href: '/en/blog/first-order-budget-breakdown-where-the-money-actually-goes/' },
      { label: 'The True Total Cost of an Import', href: '/en/blog/the-true-total-cost-of-an-import-every-line-item-itemized/' },
    ],
  },
  'brand-private-label': {
    directAnswer:
      'Private-label sourcing succeeds when custom logos, Pantone finishes, retail packaging dielines, and inserts are locked via pre-production physical proofs rather than digital mockups alone.',
    table: {
      heading: 'Private-label customization & tooling checkpoints',
      columns: ['Custom element', 'Pre-production proof required', 'Long-term protection'],
      rows: [
        ['Logo & finish', 'Pantone code + actual material print/etch sample', 'Match color under natural light'],
        ['Retail box & inserts', 'Physical structural dieline + barcode scan test', 'Confirm board weight & drop safety'],
        ['Custom molds / dies', 'T1 sample & dimensional tolerance check', 'Written tooling ownership record'],
      ],
    },
    faqs: [
      {
        q: 'Can I customize packaging without meeting a huge product MOQ?',
        a: 'Often yes—many factories allow smaller initial product runs if you print packaging at its minimum box threshold (e.g. 500–1,000 boxes) and store extra flat boxes for reorders.',
      },
      {
        q: 'Does Sourcing Ally coordinate packaging separately from the product factory?',
        a: 'Yes. We can manage specialist printing/box vendors in Guangdong alongside your product factory and verify assembly alignment before dispatch.',
      },
    ],
    journalLinks: [
      { label: 'Approve Packaging Before China Production', href: '/en/blog/approve-packaging-china-order-before-production/' },
      { label: 'Sourcing Private-Label Goods for Marketplaces', href: '/en/blog/sourcing-private-label-goods-for-walmart-marketplace/' },
      { label: 'Golden Sample Approval Form', href: '/en/blog/golden-sample-approval-form-locking-the-reference-sample/' },
    ],
  },
  'marketplace-seller': {
    directAnswer:
      'Marketplace sellers (Amazon FBA, Walmart WFS, Shopify) must tie China factory QC directly to carton-pack counts, scannable FNSKU/UPC barcodes, drop-test packaging, and strict replenishment lead-time buffers.',
    table: {
      heading: 'Marketplace-ready China sourcing controls',
      columns: ['Fulfillment rule', 'China-side verification', 'Preventable penalty'],
      rows: [
        ['Unit & carton labels', 'Scan test FNSKU/UPC & master carton labels at QC', 'Inbound prep fees or stranded inventory'],
        ['Drop & retail pack', 'Verify inner box protection & carton weight limits', 'High return rates or overweight fees'],
        ['Lead-time buffer', 'Track factory schedule around CNY & Golden Week', 'Stockouts & lost listing rank'],
      ],
    },
    faqs: [
      {
        q: 'Can Sourcing Ally verify FBA/WFS packaging and barcode placement during QC?',
        a: 'Yes. Label accuracy, scannability, unit-per-carton counts, and carton dimensions/weights are core items in our pre-shipment and packaging checks.',
      },
      {
        q: 'How should marketplace sellers verify compliance before listing?',
        a: 'Confirm destination safety rules (such as CPSIA, FCC, UL, or CE) and obtain accredited lab reports before shipping goods into fulfillment centers.',
      },
    ],
    journalLinks: [
      { label: 'Amazon Frustration-Free Packaging Rules Explained', href: '/en/blog/amazon-s-frustration-free-packaging-rules-explained/' },
      { label: 'Product Compliance 101 for US Importers', href: '/en/blog/product-compliance-101-for-us-importers-fcc-cpsia-ul-fda/' },
      { label: 'Incoterms Decision Matrix by Shipment', href: '/en/blog/incoterms-decision-matrix-choosing-terms-by-shipment/' },
    ],
  },
  'product-development': {
    directAnswer:
      'Developing a customized or new product in China requires iterating technical drawings, BOM specifications, and tooling prototypes in staged checkpoints—never jumping straight from an idea sketch to bulk production.',
    table: {
      heading: 'Custom product development milestones',
      columns: ['Stage', 'Engineering focus', 'Gate before next spend'],
      rows: [
        ['1. Spec & DFM review', 'Materials, wall thickness, tolerances & assembly', 'Factory engineer sign-off on feasibility'],
        ['2. Prototype / T1 sample', 'Fit, function, durability & ergonomics', 'Written revision log & dimension table'],
        ['3. Pilot / PP run', 'Bulk-material run, tooling wear & QC gauges', 'Signed Golden Sample + lab compliance test'],
      ],
    },
    faqs: [
      {
        q: 'Which China region is strongest for rapid custom prototyping?',
        a: 'Shenzhen and neighboring Dongguan offer unmatched density for PCBAs, CNC parts, plastic injection molds, and hardware assembly.',
      },
      {
        q: 'How should custom tooling ownership be handled?',
        a: 'Document mold specifications, expected shot life, and exclusive ownership rights in writing before paying tooling deposits.',
      },
    ],
    journalLinks: [
      { label: 'Golden Sample Approval Form', href: '/en/blog/golden-sample-approval-form-locking-the-reference-sample/' },
      { label: 'China Hi-Tech Fair Shenzhen: Hardware & Prototyping', href: '/en/blog/china-hi-tech-fair-shenzhen-gadgets-components-and-new-technology/' },
      { label: 'Dongguan: Precision Molds & Manufacturing', href: '/en/blog/dongguan-the-manufacturing-hub-between-guangzhou-and-shenzhen/' },
    ],
  },
  'china-visit': {
    directAnswer:
      'Group your China visits by industrial city (e.g., Shenzhen + Dongguan or Guangzhou + Foshan), verify factory addresses beforehand, and use $150/day independent support when you want bilingual on-site execution without switching your supplier order setup.',
    table: {
      heading: 'China supplier trip checklist',
      columns: ['Trip phase', 'Action to complete', 'Outcome'],
      rows: [
        ['Pre-trip (2–3 weeks)', 'Confirm plant addresses, contacts & 2–3 stops/day', 'Focused itinerary with zero wasted transit'],
        ['On-site visit', 'Inspect workshops, samples, QC bench & BOM specs', 'Comparable photos & factual plant scorecards'],
        ['Post-visit follow-up', 'Send bilingual summary & sample request schedule', 'Clear next steps before flying home'],
      ],
    },
    faqs: [
      {
        q: 'What does Sourcing Ally’s $150/day factory-travel fee include?',
        a: 'On-the-ground bilingual attendance, supplier/factory questioning, photo/video documentation, and visit notes when you order direct (travel outside Shenzhen is agreed beforehand).',
      },
      {
        q: 'Should I visit Canton Fair or individual factories?',
        a: 'Both serve different stages: Canton Fair is efficient for wide discovery, while direct factory visits confirm actual production capability.',
      },
    ],
    journalLinks: [
      { label: 'Attending the Canton Fair vs. Sending an Agent', href: '/en/blog/attending-the-canton-fair-yourself-vs-sending-an-agent/' },
      { label: 'China Factory Audit Report: What Buyers Receive', href: '/en/blog/china-factory-audit-report/' },
      { label: 'Factory Audit Checklist', href: '/en/blog/factory-audit-checklist-what-to-check-before-placing-an-order/' },
    ],
  },
  'existing-supplier-rescue': {
    directAnswer:
      'When an active China order stalls on late deliveries, quality drift, or unclear WeChat promises, start by consolidating all specs, payment terms, and sample baselines into one verifiable status check on the ground.',
    table: {
      heading: 'Stabilizing an active or troubled supplier order',
      columns: ['Symptom', 'Immediate fact check', 'Corrective step'],
      rows: [
        ['Repeated shipping delays', 'Verify raw material & semi-finished stock on site', 'Lock milestone proof before releasing funds'],
        ['Sample vs batch mismatch', 'Compare production unit directly to Golden Sample', 'Document defects & require sorting/rework'],
        ['Communication breakdown', 'Move off scattered voice notes into bilingual summary', 'Confirm written action items & owner'],
      ],
    },
    faqs: [
      {
        q: 'Can Sourcing Ally check a supplier I already paid a deposit to?',
        a: 'Yes. We can step in for an independent $150/day on-site factory check or pre-shipment inspection—or evaluate transition options if a supplier cannot deliver.',
      },
      {
        q: 'Should I pay the balance to speed up a delayed supplier?',
        a: 'Never release final balance without documented pre-shipment verification of finished, packed goods.',
      },
    ],
    journalLinks: [
      { label: 'WeChat-Only Agreements: Why Chat History Is Not a Contract', href: '/en/blog/wechat-only-agreements-why-chat-history-is-not-a-contract/' },
      { label: 'Deposit Structures Compared: 30/70, 50/50 & Milestones', href: '/en/blog/deposit-structures-compared-30-70-50-50-and-milestone-payments-for-beginners/' },
      { label: 'Quality Control in China Sourcing', href: '/en/blog/quality-control-in-china-sourcing/' },
    ],
  },
};

export const chinaCityMatrix = [
  { slug: 'shenzhen', city: 'Shenzhen', cluster: 'Electronics, PCBA & prototyping', hub: 'Yantian / Shekou Port', base: 'Sourcing Ally Home Base' },
  { slug: 'dongguan', city: 'Dongguan', cluster: 'Injection molds, CNC, apparel & assembly', hub: 'Shenzhen / Guangzhou Ports', base: '~45–90 min from Shenzhen' },
  { slug: 'guangzhou', city: 'Guangzhou', cluster: 'Canton Fair, apparel, bags & beauty pack', hub: 'Nansha Port / Baiyun Air', base: '~35–60 min rail from Shenzhen' },
  { slug: 'foshan', city: 'Foshan', cluster: 'Furniture, ceramics, hardware & appliances', hub: 'Nansha / Shenzhen Ports', base: '~1.5–2 hrs from Shenzhen' },
  { slug: 'zhongshan', city: 'Zhongshan', cluster: 'Guzhen LED lighting, locks & appliances', hub: 'Shenzhen / Nansha Ports', base: '~45–75 min via SZ–ZS Link' },
  { slug: 'huizhou', city: 'Huizhou', cluster: 'Batteries, electronics & footwear plants', hub: 'Yantian Port (Shenzhen)', base: '~60 min east of Shenzhen' },
  { slug: 'yiwu', city: 'Yiwu', cluster: 'Small commodities & multi-SKU wholesale', hub: 'Ningbo Port', base: 'Scheduled Zhejiang travel' },
  { slug: 'ningbo', city: 'Ningbo', cluster: 'Plastic housewares, stationery & appliances', hub: 'Ningbo-Zhoushan Port', base: 'Scheduled Zhejiang travel' },
  { slug: 'shanghai', city: 'Shanghai', cluster: 'Trade shows, cosmetics & industrial HQs', hub: 'Port of Shanghai / PVG', base: 'Scheduled YRD travel' },
  { slug: 'suzhou-hangzhou', city: 'Suzhou & Hangzhou', cluster: 'Textiles, silk, outdoor gear & precision parts', hub: 'Shanghai / Ningbo Ports', base: 'Scheduled YRD travel' },
] as const;

export const questionCategoryJournals: Record<string, { label: string; href: string }[]> = {
  'Choosing an agent': [
    { label: '10 Red Flags When Choosing a Sourcing Agent', href: '/en/blog/10-red-flags-when-choosing-a-sourcing-agent/' },
    { label: 'The True Total Cost of an Import', href: '/en/blog/the-true-total-cost-of-an-import-every-line-item-itemized/' },
  ],
  'Suppliers and samples': [
    { label: 'Supplier Verification Checklist Guide', href: '/en/blog/supplier-verification-checklist-guide/' },
    { label: 'Golden Sample Approval Form', href: '/en/blog/golden-sample-approval-form-locking-the-reference-sample/' },
  ],
  'Factory visits and quality': [
    { label: 'China Factory Audit Report', href: '/en/blog/china-factory-audit-report/' },
    { label: 'Quality Control in China Sourcing', href: '/en/blog/quality-control-in-china-sourcing/' },
  ],
  'Cities and geography': [
    { label: 'Port Choice in China: Shenzhen, Guangzhou, Shanghai or Ningbo', href: '/en/blog/port-choice-in-china-shenzhen-guangzhou-shanghai-or-ningbo-for-your-cargo/' },
    { label: 'Consolidation Warehouses Compared', href: '/en/blog/consolidation-warehouses-compared-guangzhou-yiwu-and-shenzhen/' },
  ],
  'Shipping, compliance, and communication': [
    { label: 'Incoterms Explained: EXW, FOB, CIF, DAP & DDP', href: '/en/blog/incoterms-explained-exw-fob-cif-dap-ddp-in-plain-english/' },
    { label: 'Product Compliance 101 for US Importers', href: '/en/blog/product-compliance-101-for-us-importers-fcc-cpsia-ul-fda/' },
  ],
};

export const howWeWorkTable: UpgradeTable = {
  heading: '5-stage sourcing deliverables & documented records',
  columns: ['Stage', 'What you provide', 'Documented Sourcing Ally output'],
  rows: [
    ['01 · Brief & scope', 'Product idea, photos, target qty, market & timing', 'Structured bilingual brief & scope/fee confirmation'],
    ['02 · Supplier shortlist', 'Key specs, material & MOQ priorities', 'Normalized comparison sheet + verification notes'],
    ['03 · Sample validation', 'Functional tests & feedback on prototypes', 'Measured sample photos + signed Golden Sample spec'],
    ['04 · Production & QC', 'Approved packaging dielines & QC tolerance sheet', 'Milestone updates + Pre-Shipment Inspection report'],
    ['05 · Export handover', 'Forwarder contact & destination Incoterm', 'Verified carton count, packing list & dispatch record'],
  ],
};

type LocalizedSuiteBundle = {
  decisionUpgrades: Record<string, PageUpgradeBlock>;
  pathUpgrades: Record<string, PageUpgradeBlock>;
  howWeWork: {
    table: UpgradeTable;
    editorialImage: { src: string; alt: string; caption: string };
  };
};

const localizedBundles = {
  en: geoEn,
  es: geoEs,
  pt: geoPt,
  ru: geoRu,
  tr: geoTr,
  fr: geoFr,
  ja: geoJa,
  de: geoDe,
  ar: geoAr,
  id: geoId,
  it: geoIt,
} as Record<string, LocalizedSuiteBundle>;

export function getDecisionUpgrade(key: string, lang = 'en'): PageUpgradeBlock | undefined {
  return localizedBundles[lang]?.decisionUpgrades?.[key] ?? decisionUpgrades[key];
}

export function getPathUpgrade(slug: string, lang = 'en'): PageUpgradeBlock | undefined {
  return localizedBundles[lang]?.pathUpgrades?.[slug] ?? pathUpgrades[slug];
}

export function getHowWeWorkGeo(lang = 'en'): LocalizedSuiteBundle['howWeWork'] {
  return localizedBundles[lang]?.howWeWork ?? localizedBundles.en.howWeWork;
}

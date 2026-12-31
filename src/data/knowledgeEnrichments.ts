export type KnowledgeSpecTable = {
  heading: string;
  columns: [string, string, string];
  rows: [string, string, string][];
};

export type KnowledgeFaq = {
  q: string;
  a: string;
};

export type KnowledgeEditorialImage = {
  src: string;
  alt: string;
  caption: string;
};

export type KnowledgeEnrichment = {
  seoDescription: string;
  directAnswer: string;
  specTable: KnowledgeSpecTable;
  faqs: KnowledgeFaq[];
  journalLinks: { label: string; href: string }[];
  editorialImage?: KnowledgeEditorialImage;
};

export const knowledgeEnrichments: Record<string, KnowledgeEnrichment> = {
  // =========================
  // SERVICES (8)
  // =========================
  'supplier-sourcing': {
    seoDescription:
      'Find and compare verified Chinese manufacturers against one written brief. Shenzhen-based supplier sourcing with transparent 5%+ managed fees.',
    directAnswer:
      'Effective China supplier sourcing starts by sending the same written product specification, target quantity, packaging scope, and destination market to a focused pool of factories—not chasing the lowest quote. Sourcing Ally builds a side-by-side shortlist comparing MOQ, tooling, sample terms, communication responsiveness, and business verification.',
    specTable: {
      heading: 'Supplier sourcing deliverables & decision checkpoints',
      columns: ['Stage', 'What we evaluate', 'Documented output'],
      rows: [
        ['1. Brief alignment', 'Materials, tolerances, target MOQ, market requirements', 'Standardized bilingual RFQ'],
        ['2. Factory screening', 'Manufacturer vs trader signals, category fit, capacity', 'Candidate longlist & notes'],
        ['3. Quote normalization', 'Unit price, tooling, Incoterms, packaging inclusions', 'Side-by-side comparison sheet'],
        ['4. Next-step selection', 'Sample availability, lead time, factory-visit worthiness', 'Approved shortlist for sampling'],
      ],
    },
    faqs: [
      {
        q: 'How many suppliers should I compare before ordering samples?',
        a: 'Comparing 3 to 5 qualified suppliers against the exact same written brief is usually enough to spot outliers in pricing, MOQ, or technical understanding without wasting weeks on unvetted quotes.',
      },
      {
        q: 'Can Sourcing Ally source products that are not listed on your website?',
        a: 'Yes. The product guides on our site are educational examples—not a fixed catalog. As long as the product is not dangerous or military-related, share your brief and we will evaluate manufacturing clusters and factory options.',
      },
      {
        q: 'What should I send before supplier research starts?',
        a: 'Send reference photos or links, target materials and dimensions, estimated order quantity, destination country, target timing, and any packaging or labeling requirements. Anything still open can be marked as a question to clarify.',
      },
      {
        q: 'How do Sourcing Ally fees apply to supplier sourcing?',
        a: 'When you place and manage your order through Sourcing Ally, our minimum sourcing service fee is 5% (agreed upfront by scope). If you only need independent on-site factory visits without ordering through us, travel support is $150/day.',
      },
    ],
    journalLinks: [
      { label: 'Alibaba vs. 1688: Which Platform Should Importers Use?', href: '/en/blog/alibaba-vs-1688-which-platform-should-importers-use/' },
      { label: '10 Red Flags When Choosing a Sourcing Agent', href: '/en/blog/10-red-flags-when-choosing-a-sourcing-agent/' },
      { label: 'Canton Fair vs. Alibaba vs. 1688', href: '/en/blog/canton-fair-vs-alibaba-vs-1688-where-should-you-source/' },
    ],
    editorialImage: {
      src: '/images/journal/purchase-order-editorial.webp',
      alt: 'Illustrated desk layout showing purchase order specifications, supplier comparison records, and quality checkpoints',
      caption: 'Comparing suppliers against one structured brief prevents hidden exclusions in quotes and purchase orders.',
    },
  },

  'sample-sourcing': {
    seoDescription:
      'Manage product samples from China before mass production: prototype vs production samples, revision tracking, consolidation, and golden sample sign-off.',
    directAnswer:
      'Product samples in China should prove function, materials, dimensions, and packaging fit before any production deposit is paid. Sourcing Ally coordinates sample requests, consolidates multiple factory samples in Shenzhen when practical, documents measurements with photos, and locks an approved golden sample.',
    specTable: {
      heading: 'Sample stages & what each stage verifies',
      columns: ['Sample type', 'When to request', 'Key verification focus'],
      rows: [
        ['Off-the-shelf / stock', 'Early concept & supplier screening', 'Baseline workmanship, material feel, structural fit'],
        ['Customized prototype', 'Custom branding, color, or tooling', 'Dimensions, tolerances, logo placement, assembly'],
        ['Pre-production (PP)', 'After tooling & before mass run', 'Production-line materials, finish, packaging fit'],
        ['Golden sample (signed)', 'Before mass production begins', 'Physical benchmark kept by buyer, factory & QC'],
      ],
    },
    faqs: [
      {
        q: 'How many samples should I order from competing factories?',
        a: 'Order samples from 2 to 3 shortlisted suppliers that passed initial screening and quote comparison. Evaluating identical tests side by side reveals differences in material thickness, finish, and attention to detail.',
      },
      {
        q: 'What prevents mass production from differing from the approved sample?',
        a: 'Write every approved measurement, material grade, finish, and tolerance onto a signed specification sheet paired with a sealed golden sample—and verify against that record during production and pre-shipment inspection.',
      },
      {
        q: 'Who pays for product samples and courier shipping?',
        a: 'Buyers normally pay sample fees and international express freight directly. Many factories credit sample or tooling costs partially toward a confirmed bulk order if agreed in writing upfront.',
      },
    ],
    journalLinks: [
      { label: 'Golden Sample Approval Form: Locking the Reference Sample', href: '/en/blog/golden-sample-approval-form-locking-the-reference-sample/' },
      { label: 'Free vs. Paid Samples: What Each Signals About a Supplier', href: '/en/blog/free-vs-paid-samples-what-each-signals-about-a-supplier/' },
      { label: 'Budgeting Samples Across Ten Suppliers', href: '/en/blog/budgeting-samples-across-ten-suppliers-a-realistic-sample-plan/' },
    ],
  },

  'supplier-factory-checks': {
    seoDescription:
      'On-the-ground China factory and supplier verification from Shenzhen: confirm real production lines, sample rooms, and working practices before paying.',
    directAnswer:
      'A factory check verifies whether the entity quoting you actually manufactures the product, operates suitable equipment, and answers technical questions consistently. Based in Shenzhen, Sourcing Ally conducts targeted visits across Guangdong and mainland China and delivers unedited photos, videos, and written findings.',
    specTable: {
      heading: 'What an on-site factory check documents vs. what it cannot replace',
      columns: ['Area', 'Verified on site', 'Still required separately'],
      rows: [
        ['Identity & facility', 'Physical address, signage, workshop vs office', 'Formal legal & contract review'],
        ['Production capability', 'Machinery, assembly lines, active tooling, QC bench', 'Lab testing for chemical/safety rules'],
        ['Sample & spec fit', 'Sample room alignment with your written brief', 'Signed golden sample & PO terms'],
        ['Commercial model', 'Managed order (5% min) or independent ($150/day)', 'Pre-shipment quality inspection'],
      ],
    },
    faqs: [
      {
        q: 'Do you visit every factory before quoting?',
        a: 'No. We screen suppliers remotely first, compare written quotes, and recommend a factory visit when order size, customization, or verification questions make on-the-ground inspection worthwhile.',
      },
      {
        q: 'Can I join a live video walkthrough during the factory visit?',
        a: 'Yes, when scheduled in advance and supported by mobile reception at the facility, we can connect via video call and follow up with full photo, video, and written notes.',
      },
      {
        q: 'What does an independent factory visit cost?',
        a: 'When you are ordering direct from a supplier and only need independent factory-travel support, the fee is $150 per day plus agreed travel expenses when outside our local Shenzhen area.',
      },
    ],
    journalLinks: [
      { label: 'China Factory Audit Report: What Buyers Actually Receive', href: '/en/blog/china-factory-audit-report/' },
      { label: 'Factory Audit Checklist: What to Check Before Ordering', href: '/en/blog/factory-audit-checklist-what-to-check-before-placing-an-order/' },
      { label: 'Alibaba Gold Supplier vs. Verified Supplier Explained', href: '/en/blog/alibaba-gold-supplier-vs-verified-supplier-what-the-badges-actually-mean/' },
    ],
  },

  'quality-control': {
    seoDescription:
      'Independent China quality control inspections: pre-production, during-production, and pre-shipment checks against your approved specs and golden sample.',
    directAnswer:
      'Quality control in China only works when measurable tolerances, defect categories, packaging rules, and testing requirements are written down before production starts. Sourcing Ally checks goods against your approved sample and specification sheet at key milestones so defects are caught before balance payment and loading.',
    specTable: {
      heading: 'Quality control checkpoints across the production cycle',
      columns: ['Checkpoint', 'Timing', 'Primary inspection scope'],
      rows: [
        ['Pre-production check', 'Before mass run starts', 'Raw materials, components, packaging artwork & spec lock'],
        ['During-production (DUPRO)', '20%–50% units finished', 'Early defect patterns, workmanship drift, schedule tracking'],
        ['Pre-shipment (PSI)', '80%–100% packed', 'Visual, function, dimensions, barcode, drop/carton checks'],
        ['Container loading', 'At factory / warehouse dispatch', 'Carton count, SKU mix, moisture/damage check, seal record'],
      ],
    },
    faqs: [
      {
        q: 'Can a pre-shipment inspection guarantee zero defects?',
        a: 'No inspection inspects 100% of every internal component or replaces lab compliance testing. Inspections use agreed sampling plans to catch workmanship, cosmetic, functional, and packaging issues before shipment.',
      },
      {
        q: 'When is the best time to run a pre-shipment inspection?',
        a: 'Schedule inspection when at least 80% to 100% of units are finished and export-packed—and always before releasing your final balance payment or booking container pickup.',
      },
      {
        q: 'Do I still need third-party lab testing if you inspect quality?',
        a: 'Yes, for regulated categories (toys, electronics, food-contact, cosmetics, children’s goods), accredited lab testing is separate from visual and functional factory inspection.',
      },
    ],
    journalLinks: [
      { label: 'Quality Control in China Sourcing: Complete Buyer Guide', href: '/en/blog/quality-control-in-china-sourcing/' },
      { label: 'AQL 1.0 vs. 2.5 vs. 4.0: How to Choose Your Inspection Level', href: '/en/blog/aql-1-0-vs-2-5-vs-4-0-how-to-choose-the-right-aql-level/' },
      { label: 'AI Photo QC: Getting a Second Opinion on Inspection Reports', href: '/en/blog/ai-photo-qc-getting-a-second-opinion-on-your-inspection-reports/' },
    ],
  },

  'production-monitoring': {
    seoDescription:
      'Keep China manufacturing on schedule with bilingual production monitoring, milestone evidence, change-control records, and early delay escalation.',
    directAnswer:
      'Production monitoring bridges the gap between deposit payment and shipment readiness by tracking factory milestones, verifying material readiness, and documenting any specification or packaging changes in writing. Consistent bilingual follow-up surfaces bottlenecks weeks before your vessel cut-off.',
    specTable: {
      heading: 'Production monitoring workflow & change-control guardrails',
      columns: ['Milestone', 'What is tracked', 'Why it prevents delays'],
      rows: [
        ['Post-deposit kickoff', 'Material procurement & tooling start', 'Confirms factory actually queued your order'],
        ['Mid-run evidence', 'Line photos, semi-finished assemblies, sub-parts', 'Flags component shortages or spec drift early'],
        ['Change control', 'Written approval for any revision or substitution', 'Stops unapproved material or print swaps'],
        ['Pre-inspection lock', 'Packing completion & carton marking status', 'Ensures QC and forwarder dates stay aligned'],
      ],
    },
    faqs: [
      {
        q: 'How often should I expect updates during production?',
        a: 'Update cadence is agreed by order length—typically weekly or tied to concrete milestones (material arrival, first-article output, 50% completion, packing start).',
      },
      {
        q: 'What happens if a factory falls behind schedule?',
        a: 'Early tracking lets us verify whether the bottleneck is raw material, sub-supplier backlog, or line capacity so you can adjust partial shipments, air-sea splits, or inspection dates proactively.',
      },
      {
        q: 'Why is written change control critical with Chinese suppliers?',
        a: 'Informal WeChat voice notes or verbal changes easily get lost between sales reps and workshop supervisors. Every change to dimension, color, or packaging should be logged in one bilingual record.',
      },
    ],
    journalLinks: [
      { label: 'Deposit Structures Compared: 30/70, 50/50 & Milestones', href: '/en/blog/deposit-structures-compared-30-70-50-50-and-milestone-payments-for-beginners/' },
      { label: 'Pre-Production Meeting Agenda for China Factories', href: '/en/blog/how-to-run-pre-production-meeting-china-factory-evidence-led-agenda/' },
    ],
    editorialImage: {
      src: '/images/journal/supplier-change-control-editorial.webp',
      alt: 'Editorial diagram illustrating supplier change-control checkpoints from specification update to production sign-off',
      caption: 'Logging every revision in one change-control sheet stops informal substitutions mid-run.',
    },
  },

  'packaging': {
    seoDescription:
      'Coordinate custom product packaging, dielines, barcodes, inserts, and master cartons in China with print proofing before bulk production.',
    directAnswer:
      'Product packaging in China is often produced by specialist printing factories separate from your main product manufacturer. Sourcing Ally coordinates dielines, color/material proofs, barcode placement, inner inserts, and export master-carton strength so packaging arrives matching your brand and freight plan.',
    specTable: {
      heading: 'Packaging coordination layers & pre-print checks',
      columns: ['Packaging layer', 'Key specifications', 'Pre-production proof'],
      rows: [
        ['Primary / retail box', 'Board weight, finish, Pantone/CMYK, dieline fit', 'Digital layout + physical print proof'],
        ['Inserts & manuals', 'Paper stock, fold format, language & warnings', 'Spelling, barcode & layout sign-off'],
        ['Unit & FBA labels', 'UPC/EAN/FNSKU, origin mark, batch/date code', 'Scan test on printed label sample'],
        ['Export master carton', '5-ply/ECT strength, units/carton, gross weight', 'Drop/stack check & shipping marks'],
      ],
    },
    faqs: [
      {
        q: 'What artwork files should I prepare for custom packaging in China?',
        a: 'Prepare editable vector files (AI, PDF, or EPS) with outlined fonts, embedded or linked high-resolution images, Pantone color references, and exact dieline measurements confirmed with the factory.',
      },
      {
        q: 'Should packaging be ordered from the product factory or a dedicated printer?',
        a: 'Most product factories outsource boxes and bags to nearby packaging printers anyway. Sourcing Ally can coordinate through your factory or source specialist packaging directly to keep quality and unit costs transparent.',
      },
      {
        q: 'Does Sourcing Ally approve legal compliance text on packaging?',
        a: 'We check print accuracy against your approved artwork files, but legal warnings, recycling marks, and country-specific labeling rules must be verified by your compliance advisor for your destination market.',
      },
    ],
    journalLinks: [
      { label: 'How to Approve Packaging Before China Production', href: '/en/blog/approve-packaging-china-order-before-production/' },
      { label: 'Amazon Frustration-Free Packaging Rules Explained', href: '/en/blog/amazon-s-frustration-free-packaging-rules-explained/' },
      { label: 'California SB 54 Packaging EPR Rules for Sellers', href: '/en/blog/california-sb-54-packaging-epr-rules-for-sellers/' },
    ],
    editorialImage: {
      src: '/images/journal/packaging-approval-editorial.webp',
      alt: 'Editorial illustration of packaging dieline proof, barcode check, and carton inspection before production',
      caption: 'Confirm dielines, barcode scannability, and carton dimensions on physical proofs before printing thousands of boxes.',
    },
  },

  'translation': {
    seoDescription:
      'Bilingual Chinese-English sourcing communication and technical translation that keeps tolerances, pricing scope, and deadlines accurate.',
    directAnswer:
      'Most sourcing disputes in China come from lost technical context rather than bad intent—unclear units, vague quality adjectives, or assumptions hidden in WeChat threads. Sourcing Ally translates commercial and technical details accurately between English and Mandarin so both sides agree on the exact same requirement.',
    specTable: {
      heading: 'Common buyer-supplier communication gaps & fixes',
      columns: ['Risk area', 'Where misunderstandings start', 'How structured translation fixes it'],
      rows: [
        ['Dimensions & specs', 'Imperial vs metric, missing tolerances', 'Convert to mm/g with explicit +/- tolerances'],
        ['Quality expectations', 'Subjective terms like "high quality"', 'Reference approved sample + defect criteria'],
        ['Commercial scope', 'Freight, tax, tooling ownership omitted', 'Bilingual itemized term & Incoterm summary'],
        ['Chat approvals', 'Voice notes & scattered WeChat edits', 'Consolidated written confirmation email/spec'],
      ],
    },
    faqs: [
      {
        q: 'Can you join supplier calls or WeChat groups to translate in real time?',
        a: 'Yes. For managed projects or scheduled factory visits, we translate live conversations and follow up with a concise bilingual written summary of decisions and open items.',
      },
      {
        q: 'Why do factories say "yes" even when a requirement is unclear?',
        a: 'Sales staff may agree quickly to win an inquiry and only escalate technical questions to engineers after receiving a deposit. Written bilingual spec tables force engineering questions upfront.',
      },
      {
        q: 'Is WeChat chat history enough to protect an order?',
        a: 'No. Informal chat threads easily miss scope details and get buried. Key specifications, pricing, and delivery dates should always be consolidated into a formal bilingual purchase specification.',
      },
    ],
    journalLinks: [
      { label: 'How to Communicate with Chinese Suppliers (WeChat & Email)', href: '/en/blog/how-to-communicate-with-chinese-suppliers-wechat-email-and-time-zones/' },
      { label: 'WeChat-Only Agreements: Why Chat History Is Not a Contract', href: '/en/blog/wechat-only-agreements-why-chat-history-is-not-a-contract/' },
      { label: 'Negotiation Scripts for Price Talks with Chinese Suppliers', href: '/en/blog/ai-negotiation-scripts-preparing-for-price-talks-with-chinese-suppliers/' },
    ],
  },

  'factory-travel': {
    seoDescription:
      'Independent factory and wholesale market visit support in Shenzhen, Guangdong, and China at $150/day when ordering direct from suppliers.',
    directAnswer:
      'Whether you are flying to Guangdong yourself or need eyes on the ground for suppliers you already found, Sourcing Ally supports factory and trade-fair visits from our Shenzhen base. Independent factory-travel support is $150/day when you do not order through us—with clear scheduling, bilingual notes, and photo documentation.',
    specTable: {
      heading: 'Independent factory travel vs. managed sourcing',
      columns: ['Comparison point', 'Independent travel ($150/day)', 'Managed sourcing (5%+ fee)'],
      rows: [
        ['Best fit', 'You already selected suppliers & order direct', 'You want Sourcing Ally to run sourcing & orders'],
        ['Pricing structure', 'Flat $150/day (+ agreed out-of-area travel)', 'Minimum 5% of managed order value'],
        ['On-site scope', 'Scheduled factory/market visits & translation', 'Shortlisting, samples, production, QC & packaging'],
        ['Deliverable', 'On-site photos, video & written visit notes', 'End-to-end project documentation & handover'],
      ],
    },
    faqs: [
      {
        q: 'Which areas can you reach easily from Shenzhen?',
        a: 'From Shenzhen, we cover Pearl River Delta manufacturing hubs—Dongguan, Guangzhou, Foshan, Zhongshan, and Huizhou—on single-day routes, and travel elsewhere in China (such as Yiwu, Ningbo, or Shanghai) when scheduled.',
      },
      {
        q: 'How many factories can realistically be visited in one day?',
        a: 'In Guangdong, 2 to 3 factories in the same industrial district is realistic for thorough inspections. Packing more than 3 stops in different cities usually reduces each visit to a rushed tour.',
      },
      {
        q: 'What should I prepare before booking a $150/day visit?',
        a: 'Share exact factory addresses, Chinese contact details, product specs or samples to compare, and the specific questions you want verified on site so the route and checklist are locked before travel.',
      },
    ],
    journalLinks: [
      { label: 'Attending the Canton Fair Yourself vs. Sending an Agent', href: '/en/blog/attending-the-canton-fair-yourself-vs-sending-an-agent/' },
      { label: 'Canton Fair Phase 1, 2 & 3: What Sells in Each Phase', href: '/en/blog/canton-fair-phase-1-2-3-what-sells-in-each-phase/' },
      { label: 'Factory Audit Checklist Before Placing an Order', href: '/en/blog/factory-audit-checklist-what-to-check-before-placing-an-order/' },
    ],
  },

  // =========================
  // PRODUCTS (7)
  // =========================
  'toys': {
    seoDescription:
      'Sourcing toys from China: Chenghai & Yiwu clusters, ASTM/EN71/CPSIA safety planning, small-parts testing, and pre-shipment QC checkpoints.',
    directAnswer:
      'Toy sourcing in China centers heavily around Shantou (Chenghai) for plastic/electronic toys, Dongguan/Shenzhen for higher-spec OEM items, and Yiwu for wholesale small goods. Because children’s products face strict chemical, mechanical, and age-grade labeling regulations, safety testing and factory capability checks must happen before mass production.',
    specTable: {
      heading: 'Toy sourcing profile: clusters, checks & compliance gates',
      columns: ['Dimension', 'What applies to toys', 'Buyer action'],
      rows: [
        ['Main China hubs', 'Chenghai (plastic), Dongguan (plush/OEM), Yiwu (stock)', 'Match hub to custom vs ready-made'],
        ['Mechanical & physical QC', 'Drop test, sharp edges, seam pull, battery doors', 'Verify on pre-production & PSI samples'],
        ['Chemical & safety testing', 'EN71 (EU/UK), ASTM F963 & CPSIA (US)', 'Budget accredited lab tests per SKU'],
        ['Labeling & warnings', 'Age grading, choking hazards, tracking labels', 'Lock artwork before packaging print'],
      ],
    },
    faqs: [
      {
        q: 'Can I rely on a factory’s existing test report for toys?',
        a: 'Only as a starting signal. Existing reports may cover a different batch, material lot, or buyer brand—confirm whether your destination rules require testing under your own importer/SKU record.',
      },
      {
        q: 'What is the difference between sourcing toys in Chenghai vs. Yiwu?',
        a: 'Chenghai is a dense manufacturing base for plastic and motorized toys (better for direct factory customization), while Yiwu excels at low-MOQ mixed wholesale stock where strict compliance paperwork requires careful vetting.',
      },
      {
        q: 'What defects fail toy shipments most often?',
        a: 'Loose small parts, unsecured coin/button battery compartments, weak plush stitching, paint/ink rub-off, and missing age/choking warnings on retail packaging.',
      },
    ],
    journalLinks: [
      { label: 'Buying Toys in Yiwu District 1: Stalls, MOQs & Paperwork', href: '/en/blog/buying-toys-in-yiwu-district-1-stalls-moqs-and-safety-paperwork/' },
      { label: 'Chemical Testing for Toys: Phthalates, Lead & Azo Dyes', href: '/en/blog/chemical-testing-for-toys-phthalates-lead-and-azo-dyes/' },
      { label: 'CPSIA & Children’s Products: US Requirements', href: '/en/blog/cpsia-and-children-s-products-us-requirements-when-sourcing-from-china/' },
    ],
  },

  'clothing-textiles': {
    seoDescription:
      'Sourcing clothing and textiles from China: Guangzhou, Dongguan & Yangtze hubs, GSM fabric specs, sizing grading, shrinkage tests, and AQL garment QC.',
    directAnswer:
      'Apparel and textile sourcing in China depends on fabric availability, stitching specialization, and realistic cut-and-sew MOQs—not just garment photos. Buyers should specify fiber composition, GSM weight, colorfastness, and a full measurement grading table before ordering pre-production samples.',
    specTable: {
      heading: 'Apparel & textile sourcing checkpoints',
      columns: ['Stage', 'Technical detail to lock', 'Common risk avoided'],
      rows: [
        ['Fabric & trims', 'Fiber blend %, GSM weight, shrinkage, zipper/button spec', 'Substituted thin fabric or bleeding dye'],
        ['Pattern & grading', 'Measurement chart (S–XXL) with +/- cm tolerances', 'Inconsistent fit across size runs'],
        ['Pre-production (PP)', 'PPS made from bulk dye-lot fabric & actual trims', 'Color mismatch vs lab-dip / sample'],
        ['Finished garment QC', 'Stitch density, loose threads, wash-care labels, needle check', 'Mixed sizes or missing fiber-content tags'],
      ],
    },
    faqs: [
      {
        q: 'Why do clothing factories quote lower prices until you specify fabric GSM?',
        a: 'Two t-shirts or hoodies can look identical in photos while using 160 GSM vs. 280 GSM fabric or different cotton/poly blends. Specifying GSM and fiber % makes quotes comparable.',
      },
      {
        q: 'Where are China’s main apparel clusters located?',
        a: 'Guangzhou (Zhongda fabric market & fast-turn woven/knitwear), Dongguan (knitwear/sportswear/OEM), and Zhejiang/Jiangsu cities like Hangzhou, Shaoxing, and Changshu (silk, fabrics, and outerwear).',
      },
      {
        q: 'What labels are mandatory on imported clothing?',
        a: 'Most markets require permanent care labels, exact fiber composition percentages, country of origin, and importer/brand identifiers—verify exact rules for your destination.',
      },
    ],
    journalLinks: [
      { label: 'How to Find a Clothing Manufacturer in China (Not a Trader)', href: '/en/blog/how-to-find-a-clothing-manufacturer-in-china-not-just-a-trader/' },
      { label: 'Baby Clothing Inspection: Snap Strength, Seams & Labels', href: '/en/blog/baby-clothing-inspection-snap-strength-seams-and-label-placement/' },
      { label: 'Changshu Garment City: Mid-Range Clothing Wholesale', href: '/en/blog/changshu-garment-city-mid-range-clothing-wholesale-in-jiangsu/' },
    ],
  },

  'electronics': {
    seoDescription:
      'Sourcing electronics from China (Shenzhen & Dongguan): BOM lock, PCBA & battery rules, FCC/CE/RoHS/UN38.3 testing, and functional QC.',
    directAnswer:
      'Shenzhen and Dongguan form the world’s densest electronics hardware and assembly ecosystem, giving buyers rapid prototyping and component access. Successful electronics sourcing requires locking your Bill of Materials (BOM), firmware/power specs, battery transport paperwork (UN38.3), and 100% functional aging checks before shipping.',
    specTable: {
      heading: 'Electronics sourcing specification & compliance matrix',
      columns: ['System layer', 'Specification to lock', 'Compliance / shipping impact'],
      rows: [
        ['Core BOM & ICs', 'Exact MCU, sensor, memory & power-chip grade', 'Prevents silent chip swaps mid-run'],
        ['Battery & power', 'Cell model, mAh, protection IC, adapter plug/voltage', 'UN38.3 + MSDS required for air/sea freight'],
        ['Wireless / RF', 'Bluetooth/Wi-Fi module certs & antenna layout', 'FCC (US), CE-RED (EU), UKCA, TELEC'],
        ['Factory QC & burn-in', 'Power-on, load/charging test, Hi-Pot (AC), firmware check', 'Catches DOA units before export'],
      ],
    },
    faqs: [
      {
        q: 'Why is Shenzhen the primary hub for electronics sourcing?',
        a: 'Shenzhen combines component markets (such as Huaqiangbei), rapid PCB/PCBA fabrication, enclosure molders, and final assembly lines within short driving distance—cutting iteration cycles sharply.',
      },
      {
        q: 'What makes shipping lithium-battery products harder?',
        a: 'Batteries are regulated dangerous/restricted cargo if undocumented; carriers require valid UN38.3 test summaries, MSDS, and compliant inner packaging. Note Sourcing Ally does not handle dangerous goods outside standard commercial compliance boundaries.',
      },
      {
        q: 'How should I stop factories from swapping components after my sample?',
        a: 'Maintain a locked BOM naming critical parts, verify internal boards during during-production and pre-shipment inspections, and tie balance payment to functional sample pass rates.',
      },
    ],
    journalLinks: [
      { label: 'China Hi-Tech Fair Shenzhen: Gadgets & Components', href: '/en/blog/china-hi-tech-fair-shenzhen-gadgets-components-and-new-technology/' },
      { label: 'Huizhou Electronics & Battery Manufacturing Next to Shenzhen', href: '/en/blog/huizhou-electronics-and-battery-manufacturing-next-to-shenzhen/' },
      { label: 'Product Compliance 101 for US Importers: FCC, CPSIA, UL & FDA', href: '/en/blog/product-compliance-101-for-us-importers-fcc-cpsia-ul-fda/' },
    ],
  },

  'light-furniture': {
    seoDescription:
      'Sourcing light furniture from Foshan & China: flat-pack engineering, wood/metal moisture & finish QC, drop-test packaging, and container loading.',
    directAnswer:
      'Light furniture—chairs, side tables, shelving, flat-pack storage, and accent pieces—is heavily concentrated around Foshan (Shunde/Lecong) and Zhejiang/Jiangsu hubs. Because shipping air destroys unit margins, flat-pack engineering, hardware kit verification, and ISTA-style carton drop protection are just as important as the frame finish.',
    specTable: {
      heading: 'Light furniture sourcing & packaging priorities',
      columns: ['Check area', 'What matters most', 'Inspection step'],
      rows: [
        ['Materials & moisture', 'Solid wood moisture %, MDF density, powder-coat adhesion', 'Pre-production material & finish check'],
        ['Joinery & hardware', 'Pre-drilled alignment, screw kit count, Allen key/instructions', 'Trial assembly during factory QC'],
        ['Flat-pack & CBM', 'Disassembled box volume, weight limit, corner protectors', 'Measure packed CBM before booking'],
        ['Drop & transit safety', 'Double-wall cartons, EPE foam/honeycomb guards', 'Carton drop check & container loading'],
      ],
    },
    faqs: [
      {
        q: 'Why does Foshan lead China’s furniture sourcing?',
        a: 'Foshan hosts both massive showroom centers (Lecong) and specialized component/finished factories across Shunde and Nanhai—making it straightforward to compare materials, upholstery, and hardware.',
      },
      {
        q: 'What is the #1 mistake first-time furniture importers make?',
        a: 'Underestimating transit damage and CBM freight cost. Always run a full trial assembly and carton drop test on packed units before approving shipment.',
      },
      {
        q: 'Are there wood or chemical rules on imported furniture?',
        a: 'Depending on destination, solid wood may require fumigation/heat-treatment marks (ISPM 15 for pallets) or species documentation, while composite boards may face formaldehyde emission rules (e.g., CARB/TSCA in the US).',
      },
    ],
    journalLinks: [
      { label: 'Foshan: The Complete Furniture Sourcing Guide', href: '/en/blog/foshan-the-complete-furniture-sourcing-guide/' },
      { label: 'How to Buy Furniture in Foshan Without Getting Burned', href: '/en/blog/how-to-buy-furniture-in-foshan-without-getting-burned/' },
      { label: 'Worked Landed Cost Example: Furniture to the EU', href: '/en/blog/a-worked-landed-cost-example-with-stated-assumptions-furniture-to-the-eu/' },
    ],
  },

  'lighting': {
    seoDescription:
      'Sourcing LED & lighting products from Zhongshan (Guzhen) & Guangdong: driver specs, flicker/lumen checks, UL/CE compliance, and transit protection.',
    directAnswer:
      'China’s lighting industry revolves around Zhongshan (especially Guzhen), Shenzhen, and Ningbo, where LED chips, aluminum housings, drivers, and glass shades sit within one supply network. Because drivers and electrical safety determine returns and liability, verify driver branding, thermal management, aging tests, and destination electrical certifications upfront.',
    specTable: {
      heading: 'Lighting sourcing specifications & QC priorities',
      columns: ['Component / test', 'What to specify', 'Risk if skipped'],
      rows: [
        ['LED driver & power', 'Input voltage, PF, isolated vs non-isolated, brand/IC', 'Flicker, early failure, failed safety audit'],
        ['Light output & color', 'CCT (Kelvin), CRI (Ra), wattage, lumen tolerance', 'Inconsistent color temperature across batch'],
        ['Safety & market certs', 'CE/LVD/EMC (EU), UL/ETL/FCC (US), SAA (AU)', 'Customs seizure or marketplace delisting'],
        ['Factory aging & pack', '4–24 hr burn-in test, Hi-Pot, molded foam for glass', 'High DOA rate or shattered diffusers'],
      ],
    },
    faqs: [
      {
        q: 'What is the difference between Guzhen (Zhongshan) and Shenzhen for lighting?',
        a: 'Guzhen in Zhongshan specializes heavily in decorative, architectural, and commercial fixtures, while Shenzhen factories often focus on high-efficiency LED strips, industrial drivers, and smart lighting.',
      },
      {
        q: 'Why must LED drivers be checked carefully before ordering?',
        a: 'The driver is the most common failure point in lighting. Factories can hit a lower target price by swapping to non-isolated or undersized drivers unless your BOM locks exact specs.',
      },
      {
        q: 'What electrical checks should happen during inspection?',
        a: 'Inspectors should verify Hi-Pot dielectric strength, ground continuity (where applicable), power draw, CCT visual consistency, and aging-rack logs.',
      },
    ],
    journalLinks: [
      { label: 'Compliance for LED Lighting: Drivers, Flicker & Safety', href: '/en/blog/compliance-for-led-lighting-drivers-flicker-and-photobiological-safety/' },
      { label: 'Guangzhou Lighting Fair + Guzhen: Pairing Show & Town', href: '/en/blog/guangzhou-lighting-fair-plus-guzhen-pairing-the-show-with-the-lighting-town/' },
      { label: 'Guangzhou International Lighting Exhibition Guide', href: '/en/blog/guangzhou-international-lighting-exhibition-led-and-lighting-sourcing/' },
    ],
  },

  'packaging-products': {
    seoDescription:
      'Sourcing custom boxes, mailers, pouches, and rigid packaging directly from Chinese print factories: MOQs, Pantone proofing, and tooling costs.',
    directAnswer:
      'Sourcing custom packaging directly from specialist factories in Guangdong, Yiwu, or Zhejiang gives brands tighter control over board weight, rigid box construction, flexible pouches, and unit pricing. Success hinges on confirming print plates/dies, physical Pantone color drawdowns, and flat-packed shipping volume before bulk printing.',
    specTable: {
      heading: 'Custom packaging types & sourcing parameters',
      columns: ['Format', 'Typical specs to confirm', 'Key cost/MOQ driver'],
      rows: [
        ['Folding / corrugated boxes', 'GSM/flute (E/B), CMYK vs Pantone, matte/UV finish', 'Printing plate setup & box dimensions'],
        ['Rigid / gift boxes', 'Greyboard mm, wrap paper, EVA/paper insert, magnet', 'Manual assembly labor & packed CBM'],
        ['Flexible pouches / bags', 'Barrier layers (PET/AL/PE), zipper, thickness (microns)', 'Cylinder/rotogravure vs digital print MOQ'],
        ['Labels & stickers', 'Roll core size, unwind direction, adhesive temp rating', 'Die-cut shape & specialty foil/emboss'],
      ],
    },
    faqs: [
      {
        q: 'Why can shipping empty rigid boxes cost more than the boxes themselves?',
        a: 'Pre-assembled rigid boxes ship mostly air. Ask factories about collapsible magnetic rigid box designs or local packing at your product factory to cut sea-freight volume.',
      },
      {
        q: 'What MOQ is realistic for custom printed packaging in China?',
        a: 'Digital printing can run as low as 100–300 units at higher unit cost, whereas offset boxes and rotogravure pouches typically start around 500–3,000+ units per SKU for economical pricing.',
      },
      {
        q: 'Can you match a specific brand color accurately?',
        a: 'Provide Pantone (PMS) coated/uncoated codes rather than RGB/screen screenshots, and approve a physical wet proof or press sample under natural light before mass printing.',
      },
    ],
    journalLinks: [
      { label: 'How to Brief Custom Packaging to a Chinese Supplier', href: '/en/blog/how-to-brief-custom-packaging-to-a-chinese-supplier/' },
      { label: 'Approve Packaging Before China Order Production', href: '/en/blog/approve-packaging-china-order-before-production/' },
      { label: 'Amazon Frustration-Free Packaging Rules Explained', href: '/en/blog/amazon-s-frustration-free-packaging-rules-explained/' },
    ],
    editorialImage: {
      src: '/images/journal/packaging-approval-editorial.webp',
      alt: 'Editorial diagram showing custom packaging structural proof, color matching, and carton specs',
      caption: 'Lock board weight, Pantone codes, and dieline fit on physical proofs before full-run printing.',
    },
  },

  'home-goods': {
    seoDescription:
      'Sourcing home goods & kitchenware from China (Ningbo, Yiwu, Foshan): food-contact rules, mold ownership, surface finish QC, and retail packing.',
    directAnswer:
      'Home goods—from kitchen storage and bath hardware to stainless drinkware and seasonal decor—are spread across Ningbo/Yuyao (plastics & small appliances), Yangjiang/Chaozhou (knives, stainless steel & ceramics), Foshan, and Yiwu. Buyers should verify food-contact material grades upfront and inspect surface finishes, lid seals, and retail drop packaging before shipment.',
    specTable: {
      heading: 'Home goods & kitchenware checkpoints',
      columns: ['Category focus', 'Critical specification', 'Required verification'],
      rows: [
        ['Food-contact plastics/silicone', 'BPA-free PP/Tritan/platinum silicone resin grade', 'FDA / LFGB migration testing'],
        ['Stainless steel & cookware', '304 vs 201 grade, wall thickness, coating spec', 'Material verification & coating adhesion'],
        ['Ceramics & glass', 'Glaze pinholes, thermal shock, rim chip checks', 'Partitioned carton + drop test'],
        ['Custom plastic molds', 'Tooling ownership contract & cavity count', 'Written mold agreement & T1 sample'],
      ],
    },
    faqs: [
      {
        q: 'Which Chinese cities specialize in home goods and kitchenware?',
        a: 'Ningbo and Taizhou lead in injection-molded plastics and storage; Yangjiang specializes in kitchen knives and tools; Chaozhou leads in ceramics; Yongkang produces stainless drinkware; and Yiwu covers broad multi-SKU wholesale.',
      },
      {
        q: 'Do food-contact items need special testing even if they are simple plastics?',
        a: 'Yes. Products touching food or beverages typically require FDA (US) or LFGB/EU 1935/2004 compliance—confirm exact resin grades so factories do not mix recycled material.',
      },
      {
        q: 'What happens if I pay for a custom injection mold?',
        a: 'Put tooling ownership, maintenance terms, and exclusivity in writing before paying mold deposits so the factory cannot run your custom design for other buyers.',
      },
    ],
    journalLinks: [
      { label: 'Buying Home Goods in Yiwu District 4: Daily Necessities', href: '/en/blog/buying-home-goods-in-yiwu-district-4-daily-necessities-at-scale/' },
      { label: 'Food-Contact Compliance for Plastics and Melamine', href: '/en/blog/food-contact-compliance-for-plastics-and-melamine-migration-testing-explained/' },
      { label: 'Air Fryer Adoption & Western Kitchen Trends for Importers', href: '/en/blog/air-fryer-adoption-western-kitchen-trends-importers-should-know/' },
    ],
  },

  // =========================
  // CITIES (10)
  // =========================
  'shenzhen': {
    seoDescription:
      'Sourcing from Shenzhen, China: consumer electronics, hardware prototyping, Huaqiangbei components, Yantian port, and Sourcing Ally’s local base.',
    directAnswer:
      'Shenzhen is Sourcing Ally’s home base and China’s premier hub for consumer electronics, smart hardware, PCB assembly, rapid prototyping, and cross-border consolidation via Yantian and Shekou ports. Because many Shenzhen offices are sales headquarters for factories in Dongguan or Huizhou, always verify the actual production floor address.',
    specTable: {
      heading: 'Shenzhen sourcing cluster snapshot',
      columns: ['Cluster attribute', 'Shenzhen reality', 'Planning takeaway'],
      rows: [
        ['Core specialties', 'Electronics, PCBA, smart devices, audio, drones, prototypes', 'Unmatched speed for hardware & BOM'],
        ['Trade & port links', 'Yantian, Shekou ports; Hong Kong border & Bao’an Airport', 'Ideal for air/courier & sea consolidation'],
        ['Common supplier trap', 'Nanshan/Futian office quoting as a factory', 'Verify Bao’an/Longgang or Dongguan plant'],
        ['Sourcing Ally coverage', 'Home base — direct local support & sample hub', 'Managed (5%+) or $150/day visits'],
      ],
    },
    faqs: [
      {
        q: 'Are all suppliers with a Shenzhen address actual factories?',
        a: 'No. Many Shenzhen companies keep commercial offices in Futian, Nanshan, or Huaqiangbei while running production in Bao’an, Longgang, Dongguan, or Huizhou. Always verify the workshop address.',
      },
      {
        q: 'Is Shenzhen only useful for electronics?',
        a: 'No. Shenzhen also hosts strong packaging printers, precision CNC/plastic molders, accessories brands, and international freight consolidators serving Guangdong.',
      },
      {
        q: 'How does Sourcing Ally use Shenzhen as a hub?',
        a: 'We receive and compare multi-factory samples here, coordinate local supplier meetings, and dispatch across Guangdong or China-wide when visits are required.',
      },
    ],
    journalLinks: [
      { label: 'China Hi-Tech Fair Shenzhen: Gadgets & Components', href: '/en/blog/china-hi-tech-fair-shenzhen-gadgets-components-and-new-technology/' },
      { label: 'Consolidation Warehouses Compared: Guangzhou, Yiwu & Shenzhen', href: '/en/blog/consolidation-warehouses-compared-guangzhou-yiwu-and-shenzhen/' },
      { label: 'Port Choice in China: Shenzhen, Guangzhou, Shanghai or Ningbo', href: '/en/blog/port-choice-in-china-shenzhen-guangzhou-shanghai-or-ningbo-for-your-cargo/' },
    ],
  },

  'dongguan': {
    seoDescription:
      'Sourcing from Dongguan, China: injection molding, CNC hardware, packaging, footwear, apparel & OEM factories just north of Shenzhen.',
    directAnswer:
      'Located right between Shenzhen and Guangzhou, Dongguan is one of China’s deepest pure-manufacturing belts—specializing in injection molding, precision metal/CNC machining, electronics assembly, knitwear (Dalang), footwear, and rigid packaging. It is a prime single-day factory-visit destination from Shenzhen.',
    specTable: {
      heading: 'Dongguan industrial towns & specialties',
      columns: ['Town / zone', 'Manufacturing focus', 'Visit notes from Shenzhen'],
      rows: [
        ['Chang’an', 'Precision molds, CNC metal parts, hardware', '~45–70 min drive from Shenzhen'],
        ['Humen / Dalang', 'Apparel, knitwear/sweaters, fashion accessories', 'Pair fabric specs with workshop check'],
        ['Songshan Lake / Tangxia', 'Electronics assembly, robotics, consumer tech', 'Check clean-room & aging test lines'],
        ['Houjie', 'Footwear, furniture hardware, packaging', 'Combine with Foshan or Shenzhen stops'],
      ],
    },
    faqs: [
      {
        q: 'How long does it take to visit Dongguan factories from Shenzhen?',
        a: 'Most Dongguan industrial towns are 45 to 90 minutes from Shenzhen by car or high-speed rail, making 2 to 3 targeted factory checks realistic in a single day.',
      },
      {
        q: 'Why do Shenzhen sellers manufacture in Dongguan?',
        a: 'Dongguan offers larger industrial parks, lower factory floor rents, and deep tier-2 tooling/plating/molding supply chains right next to Shenzhen engineering teams.',
      },
      {
        q: 'What should I verify during a Dongguan factory visit?',
        a: 'Check whether injection molding, stamping, or surface finishing is done in-house or subcontracted nearby, and inspect sample-room tolerances and QC records.',
      },
    ],
    journalLinks: [
      { label: 'Dongguan: The Manufacturing Hub Between Guangzhou & Shenzhen', href: '/en/blog/dongguan-the-manufacturing-hub-between-guangzhou-and-shenzhen/' },
      { label: 'Chang’an Molds, Hardware & Machinery in Dongguan', href: '/en/blog/chang-an-molds-hardware-and-machinery-in-dongguan-s-industrial-belt/' },
      { label: 'Dalang Knitwear Wholesale in Dongguan’s Sweater Town', href: '/en/blog/dalang-knitwear-wholesale-in-dongguans-sweater-town/' },
    ],
  },

  'guangzhou': {
    seoDescription:
      'Sourcing from Guangzhou, China: Canton Fair, apparel & leather markets, cosmetics packaging, consolidation warehouses, and Nansha port.',
    directAnswer:
      'Guangzhou combines massive wholesale markets (apparel, leather bags, beauty/cosmetics packaging, auto parts), the twice-yearly Canton Fair, and major air/sea consolidation via Baiyun Airport and Nansha Port. While ideal for discovery and trade fairs, verify whether market booths own factories in surrounding districts like Baiyun, Huadu, or Panyu.',
    specTable: {
      heading: 'Guangzhou sourcing districts & trade infrastructure',
      columns: ['Area / venue', 'Primary use', 'Buyer guardrail'],
      rows: [
        ['Pazhou (Canton Fair)', 'Cross-industry factory & trader discovery', 'Verify factory license vs trading booth'],
        ['Zhongda / Shisanhang', 'Fabrics, trims & fast-turn apparel sourcing', 'Confirm dye-lot repeat & wash shrinkage'],
        ['Baiyun / Huadu', 'Cosmetics packaging, luggage, leather goods', 'Check formula/packaging compatibility'],
        ['Nansha Port / Baiyun Air', 'Sea & air freight consolidation hubs', 'Plan inspection before warehouse drop'],
      ],
    },
    faqs: [
      {
        q: 'Are Guangzhou wholesale market vendors direct manufacturers?',
        a: 'Some own workshops in Huadu, Baiyun, Panyu, or nearby Foshan/Dongguan; many others are wholesalers or export traders. Ask for factory addresses and verify before large custom runs.',
      },
      {
        q: 'Can Sourcing Ally support Canton Fair follow-ups or pre-fair factory checks?',
        a: 'Yes. From Shenzhen, Guangzhou is ~30–60 minutes by high-speed train, allowing fast follow-up visits to shortlisted Canton Fair exhibitors.',
      },
      {
        q: 'When should buyers use Guangzhou consolidation warehouses?',
        a: 'When combining orders from multiple Pearl River Delta suppliers into one LCL/FCL shipment—provided each supplier’s batch is inspected before warehouse handover.',
      },
    ],
    journalLinks: [
      { label: 'Canton Fair Phase 1, 2 & 3: What Sells in Each Phase', href: '/en/blog/canton-fair-phase-1-2-3-what-sells-in-each-phase/' },
      { label: 'Consolidation Warehouses Compared: Guangzhou, Yiwu & Shenzhen', href: '/en/blog/consolidation-warehouses-compared-guangzhou-yiwu-and-shenzhen/' },
      { label: 'Attending the Canton Fair Yourself vs. Sending an Agent', href: '/en/blog/attending-the-canton-fair-yourself-vs-sending-an-agent/' },
    ],
  },

  'foshan': {
    seoDescription:
      'Sourcing from Foshan, China: furniture (Lecong/Shunde), ceramic tiles, kitchen/bath hardware, aluminum profiles, and custom home products.',
    directAnswer:
      'Foshan is China’s flagship manufacturing cluster for furniture, building materials, aluminum extrusions, ceramics, and home appliances (Shunde). Buyers sourcing in Foshan need strict packaging/drop-test rules, moisture/material specs, and verification separating Lecong showroom dealers from actual Shunde/Nanhai production plants.',
    specTable: {
      heading: 'Foshan sourcing hubs & verification priorities',
      columns: ['Foshan sub-hub', 'Core products', 'Key inspection priority'],
      rows: [
        ['Lecong / Longjiang', 'Upholstered, wood & commercial furniture', 'Showroom dealer vs actual factory check'],
        ['Shunde', 'Small kitchen appliances, lighting, cabinetry', 'Electrical specs, safety certs, carton drop'],
        ['Nanhai / Dali', 'Aluminum profiles, doors/windows, hardware', 'Alloy grade, extrusion thickness, finish'],
        ['Chancheng / Shiwan', 'Ceramics, sanitaryware, tiles', 'Shade batch matching & pallet crating'],
      ],
    },
    faqs: [
      {
        q: 'Why is Foshan different for small importers vs. container buyers?',
        a: 'Many Foshan furniture showrooms sell individual pieces locally, while export factories require higher MOQs and export crating. Clarify export readiness and CBM volume before paying deposits.',
      },
      {
        q: 'Can Sourcing Ally visit Foshan factories from Shenzhen?',
        a: 'Yes. Foshan is within our regular Guangdong route (roughly 1.5–2 hours from Shenzhen), enabling efficient factory and showroom verification.',
      },
      {
        q: 'How do you prevent furniture transit damage from Foshan?',
        a: 'We confirm flat-pack vs assembled construction, foam corner protection, 5-ply master cartons, and moisture/loading conditions prior to container dispatch.',
      },
    ],
    journalLinks: [
      { label: 'Foshan: The Complete Furniture Sourcing Guide', href: '/en/blog/foshan-the-complete-furniture-sourcing-guide/' },
      { label: 'How to Buy Furniture in Foshan Without Getting Burned', href: '/en/blog/how-to-buy-furniture-in-foshan-without-getting-burned/' },
      { label: 'Worked Landed Cost Example: Furniture to the EU', href: '/en/blog/a-worked-landed-cost-example-with-stated-assumptions-furniture-to-the-eu/' },
    ],
  },

  'zhongshan': {
    seoDescription:
      'Sourcing from Zhongshan, China: Guzhen lighting & LED fixtures, Xiaolan locks & hardware, Shaxi apparel, and Pearl River Delta appliances.',
    directAnswer:
      'Zhongshan sits across the Pearl River Delta from Shenzhen and is renowned for Guzhen (China’s lighting capital), Xiaolan (locks, architectural hardware & electronics), Shaxi (casual apparel), and small household appliances. Always match lighting or electrical quotes to verified driver and compliance specifications.',
    specTable: {
      heading: 'Zhongshan specialist towns & sourcing checks',
      columns: ['Town', 'Specialty cluster', 'What to verify'],
      rows: [
        ['Guzhen / Henglan', 'Indoor, outdoor & decorative LED lighting', 'Driver brand, CCT/CRI, CE/UL compliance'],
        ['Xiaolan', 'Door locks, smart hardware, precision parts', 'Cycle testing, zinc/steel grade, keyway'],
        ['Nantou / Dongfeng', 'Small kitchen & household appliances', 'Power plug, heating safety, thermal cutoff'],
        ['Shaxi', 'Casual wear, knitwear & denim', 'Fabric GSM, wash shrinkage, stitch QC'],
      ],
    },
    faqs: [
      {
        q: 'Is Guzhen better for lighting brands or wholesale traders?',
        a: 'Both. Guzhen offers massive wholesale lighting malls for quick market buys and hundreds of OEM factories around Henglan and Guzhen for custom architectural/commercial fixtures.',
      },
      {
        q: 'How easily can Sourcing Ally reach Zhongshan?',
        a: 'Via the Shenzhen–Zhongshan Link, Zhongshan is now roughly 45–75 minutes from Shenzhen by road, making same-day lighting and hardware factory checks fast and practical.',
      },
      {
        q: 'What is the biggest QC risk in Zhongshan lighting orders?',
        a: 'Component substitution on drivers and insufficient shock protection for glass shades during export transit.',
      },
    ],
    journalLinks: [
      { label: 'Guangzhou Lighting Fair + Guzhen: Pairing Show & Town', href: '/en/blog/guangzhou-lighting-fair-plus-guzhen-pairing-the-show-with-the-lighting-town/' },
      { label: 'Xiaolan Locks & Hardware in Zhongshan', href: '/en/blog/xiaolan-locks-and-hardware-in-zhongshan-s-specialist-town/' },
      { label: 'Shaxi Casualwear & Denim Wholesale in Zhongshan', href: '/en/blog/shaxi-casualwear-and-denim-wholesale-in-zhongshan/' },
    ],
  },

  'huizhou': {
    seoDescription:
      'Sourcing from Huizhou, China: lithium batteries, electronics assembly, footwear, and Guangdong OEM factories expanding east of Shenzhen.',
    directAnswer:
      'Bordering Shenzhen to the northeast, Huizhou hosts large-scale electronics, lithium-battery, PCB, audio, and footwear manufacturing plants that relocated from central Shenzhen for bigger campuses. It is an immediate day-trip industrial zone from Sourcing Ally’s Shenzhen office.',
    specTable: {
      heading: 'Huizhou sourcing profile next to Shenzhen',
      columns: ['Industry zone', 'Core manufacturing', 'Buyer check'],
      rows: [
        ['Zhongkai High-Tech', 'Consumer electronics, batteries, displays', 'Clean-room, aging & UN38.3 docs'],
        ['Daya Bay / Huiyang', 'PCBs, enclosures, LEDs, home electronics', 'Confirm Shenzhen HQ vs Huizhou plant'],
        ['Huidong', 'Women’s & casual footwear manufacturing', 'Glue bonding, sole flex & sizing QC'],
        ['Logistics link', 'Direct highway to Yantian Port (Shenzhen)', 'Smooth consolidation into Shenzhen'],
      ],
    },
    faqs: [
      {
        q: 'Why do many Shenzhen electronics companies have their factory in Huizhou?',
        a: 'Huizhou offers larger industrial land and lower operating costs within ~1 hour of Shenzhen engineering teams and Yantian Port.',
      },
      {
        q: 'Can Huizhou factories handle smaller trial orders?',
        a: 'Larger campuses in Huizhou often require higher MOQs than small Bao’an workshops, though mid-sized assembly and footwear plants vary—confirm MOQ early.',
      },
      {
        q: 'Does Sourcing Ally cover Huizhou on local Shenzhen routes?',
        a: 'Yes. Huizhou is directly adjacent to Shenzhen and part of our core Pearl River Delta coverage.',
      },
    ],
    journalLinks: [
      { label: 'Huizhou Electronics & Battery Manufacturing Next to Shenzhen', href: '/en/blog/huizhou-electronics-and-battery-manufacturing-next-to-shenzhen/' },
      { label: 'China Hi-Tech Fair Shenzhen: Gadgets & Components', href: '/en/blog/china-hi-tech-fair-shenzhen-gadgets-components-and-new-technology/' },
      { label: 'Consolidation Warehouses Compared: Guangzhou, Yiwu & Shenzhen', href: '/en/blog/consolidation-warehouses-compared-guangzhou-yiwu-and-shenzhen/' },
    ],
  },

  'yiwu': {
    seoDescription:
      'Sourcing from Yiwu, China: International Trade City Districts 1–5, low-MOQ multi-SKU wholesale, seasonal goods, and container consolidation.',
    directAnswer:
      'Yiwu (Zhejiang) is the world’s largest small-commodities wholesale market—centered on the 5 districts of Yiwu International Trade City. It is unbeatable for low-MOQ, multi-SKU consolidation across seasonal goods, crafts, stationery, accessories, and everyday housewares, but requires rigorous pre-shipment inspection because many booths act as distributors rather than factories.',
    specTable: {
      heading: 'Yiwu International Trade City district breakdown',
      columns: ['District', 'Main product categories', 'Key buyer check'],
      rows: [
        ['District 1', 'Toys, artificial flowers, jewelry, crafts', 'Toy safety rules (EN71/CPSIA) & lead'],
        ['District 2', 'Bags, hardware, tools, umbrellas, clocks', 'Zipper/seam quality & plating specs'],
        ['District 3', 'Stationery, cosmetics, sports, eyewear', 'Cosmetic/ink rules & packaging marks'],
        ['District 4 & 5', 'Socks, home goods, bedding, auto, imports', 'Fiber labels, size grading & carton count'],
      ],
    },
    faqs: [
      {
        q: 'Are Yiwu market booths direct factories or middlemen?',
        a: 'Many booths represent family factories in Zhejiang/Fujian or act as trading outlets sourcing from nearby workshops. Always inspect actual packed stock before consolidating a container.',
      },
      {
        q: 'Is Yiwu good for custom private-label manufacturing?',
        a: 'Yiwu excels at ready stock, light logo printing, and multi-SKU bundles; for complex custom tooling or regulated electronics, direct factories in Guangdong or Ningbo are usually stronger.',
      },
      {
        q: 'Can Sourcing Ally support Yiwu visits or inspections?',
        a: 'Yes. While based in Shenzhen, we arrange planned travel and inspection work in Yiwu and surrounding Zhejiang hubs when project scope calls for it.',
      },
    ],
    journalLinks: [
      { label: 'Buying Toys in Yiwu District 1: Stalls, MOQs & Paperwork', href: '/en/blog/buying-toys-in-yiwu-district-1-stalls-moqs-and-safety-paperwork/' },
      { label: 'Buying Bags & Suitcases in Yiwu District 2', href: '/en/blog/buying-bags-and-suitcases-in-yiwu-district-2-a-buyer-s-walkthrough/' },
      { label: 'Buying Home Goods in Yiwu District 4', href: '/en/blog/buying-home-goods-in-yiwu-district-4-daily-necessities-at-scale/' },
    ],
  },

  'ningbo': {
    seoDescription:
      'Sourcing from Ningbo, China: plastic housewares, stationery, small appliances, auto parts, and direct deep-water port export logistics.',
    directAnswer:
      'Ningbo (Zhejiang) pairs one of the world’s busiest deep-water ports (Ningbo-Zhoushan) with deep manufacturing clusters in injection-molded housewares, stationery, small home appliances (Cixi/Yuyao), power tools, and automotive parts. Sourcing near Ningbo can reduce inland trucking costs for heavy or bulky container goods.',
    specTable: {
      heading: 'Ningbo manufacturing zones & logistics advantage',
      columns: ['Ningbo sub-hub', 'Core categories', 'Buyer takeaway'],
      rows: [
        ['Yuyao / Beilun', 'Injection-molded plastics, molds, housewares', 'Confirm custom mold ownership & resin'],
        ['Cixi', 'Small kitchen appliances, heaters, fans', 'Lock voltage, plug & CE/UL test reports'],
        ['Ninghai', 'Stationery, office supplies, flashlights', 'Check ink/battery & retail packing specs'],
        ['Ningbo-Zhoushan Port', 'Direct FCL/LCL ocean export gateway', 'Lowers inland drayage on heavy cargo'],
      ],
    },
    faqs: [
      {
        q: 'When should a buyer look at Ningbo instead of Shenzhen?',
        a: 'Choose Ningbo when sourcing injection-molded plastic housewares, stationery, small seasonal appliances, or auto/hardware parts where Zhejiang has denser factory specialization and direct port access.',
      },
      {
        q: 'Does Sourcing Ally work with suppliers in Ningbo?',
        a: 'Yes. We manage supplier research, sample comparison, and scheduled factory travel or quality control in Ningbo and across the Yangtze River Delta when projects require it.',
      },
      {
        q: 'What should be inspected before Ningbo port loading?',
        a: 'Run pre-shipment checks on resin/color consistency, appliance safety/function, carton durability, and container count before goods move to Ningbo-Zhoushan Port.',
      },
    ],
    journalLinks: [
      { label: 'Ningbo Port-City Sourcing Guide: Stationery & Appliances', href: '/en/blog/ningbo-port-city-sourcing-guide-stationery-small-appliances-more/' },
      { label: 'China Stationery Fair Ningbo: Office & School Supplies', href: '/en/blog/china-stationery-fair-ningbo-office-and-school-supply-sourcing/' },
      { label: 'Port Choice in China: Shenzhen, Guangzhou, Shanghai or Ningbo', href: '/en/blog/port-choice-in-china-shenzhen-guangzhou-shanghai-or-ningbo-for-your-cargo/' },
    ],
  },

  'shanghai': {
    seoDescription:
      'Sourcing via Shanghai, China: trade shows, cosmetics & machinery headquarters, Yangtze River Delta factories, and Port of Shanghai exports.',
    directAnswer:
      'Shanghai is China’s commercial gateway, major trade-fair host (CIIE, China Beauty Expo, CIHS Hardware, China Toy Expo), and export headquarters for factories across Jiangsu and Zhejiang. Because high operating costs keep most mass manufacturing outside central Shanghai, verify where the real production plant sits—often in Kunshan, Suzhou, Wuxi, or Ningbo.',
    specTable: {
      heading: 'Shanghai sourcing realities & regional links',
      columns: ['Shanghai role', 'What happens locally', 'Where factories usually sit'],
      rows: [
        ['Trade shows & HQs', 'Major exhibitions, commercial & QA teams', 'Suzhou, Kunshan, Changzhou, Jiaxing'],
        ['Beauty & personal care', 'Formula R&D, luxury packaging suppliers', 'Fengxian, Jiangsu & Zhejiang plants'],
        ['Tools & machinery', 'Engineering offices & export sales', 'Taizhou, Yongkang, Nantong, Wuxi'],
        ['Export logistics', 'Port of Shanghai & Pudong (PVG) air cargo', 'Consolidate YRD orders cleanly'],
      ],
    },
    faqs: [
      {
        q: 'Are factories actually located inside downtown Shanghai?',
        a: 'Rarely. Commercial offices sit in Shanghai while factories operate in outer industrial parks (Fengxian, Songjiang, Jiading) or nearby Jiangsu/Zhejiang cities 1–2 hours away.',
      },
      {
        q: 'Which trade shows make Shanghai worth visiting?',
        a: 'Shanghai hosts specialized vertical fairs—China Beauty Expo, China International Hardware Show, China Toy Expo, and CIFF Shanghai—often deeper per niche than general shows.',
      },
      {
        q: 'How should buyers verify a Shanghai-headquartered supplier?',
        a: 'Request the exact manufacturing plant address and schedule an on-site check at the actual production town before locking production.',
      },
    ],
    journalLinks: [
      { label: 'Yangtze River Delta Guide: Shanghai, Hangzhou, Ningbo, Suzhou', href: '/en/blog/yangtze-river-delta-sourcing-guide-shanghai-hangzhou-ningbo-suzhou/' },
      { label: 'China Beauty Expo Shanghai: Cosmetics & Packaging', href: '/en/blog/china-beauty-expo-shanghai-cosmetics-and-beauty-supply-sourcing/' },
      { label: 'China International Hardware Show in Shanghai', href: '/en/blog/china-international-hardware-show-tools-and-hardware-sourcing-in-shanghai/' },
    ],
  },

  'suzhou-hangzhou': {
    seoDescription:
      'Sourcing from Suzhou & Hangzhou (Yangtze River Delta): textiles, silk, outdoor gear, precision components, e-commerce ecosystems, and OEM plants.',
    directAnswer:
      'Suzhou and Hangzhou anchor the southern Yangtze River Delta manufacturing belt alongside Changshu, Shaoxing, and Jiaxing. This region excels in technical fabrics, silk/apparel, home textiles, outdoor/camping gear, precision hardware, and e-commerce-ready consumer goods shipping through Shanghai or Ningbo ports.',
    specTable: {
      heading: 'Suzhou & Hangzhou sub-cluster guide',
      columns: ['City / belt', 'Key specialties', 'Nearby export port'],
      rows: [
        ['Suzhou / Kunshan', 'Precision parts, medical/lab plastic, electronics', 'Port of Shanghai (~1–1.5 hrs)'],
        ['Changshu / Wujiang', 'Outerwear, woven garments, synthetic fabrics', 'Port of Shanghai'],
        ['Hangzhou / Xiaoshan', 'Home textiles, silk, e-commerce consumer goods', 'Ningbo or Shanghai Port'],
        ['Shaoxing / Keqiao', 'Global textile & curtain/blinds fabric hub', 'Ningbo Port'],
      ],
    },
    faqs: [
      {
        q: 'How do Suzhou/Hangzhou suppliers compare with Guangdong suppliers?',
        a: 'Yangtze River Delta suppliers often specialize in textiles, apparel, outdoor goods, precision machining, and household products, whereas Guangdong dominates consumer electronics, lighting, furniture, and rapid hardware.',
      },
      {
        q: 'Are Suzhou and Hangzhou easy to cover together on a factory trip?',
        a: 'Yes. High-speed rail connects Shanghai, Suzhou, Hangzhou, and Ningbo in 30 to 90 minutes, making multi-stop YRD itineraries practical when planned around confirmed plant addresses.',
      },
      {
        q: 'Can Sourcing Ally help with Yangtze River Delta projects?',
        a: 'Yes. We research suppliers across Jiangsu and Zhejiang and arrange scheduled on-site checks or travel support when projects call for it.',
      },
    ],
    journalLinks: [
      { label: 'Yangtze River Delta Sourcing Guide: Shanghai, Hangzhou, Ningbo, Suzhou', href: '/en/blog/yangtze-river-delta-sourcing-guide-shanghai-hangzhou-ningbo-suzhou/' },
      { label: 'Jiangsu’s Sourcing Clusters Mapped: Suzhou & Changshu', href: '/en/blog/jiangsu-s-sourcing-clusters-mapped-suzhou-changshu-and-the-yangtze-south/' },
      { label: 'Changshu Garment City: Mid-Range Clothing Wholesale', href: '/en/blog/changshu-garment-city-mid-range-clothing-wholesale-in-jiangsu/' },
    ],
  },

  // =========================
  // GUIDES / SOURCING SCHOOL (10)
  // =========================
  'how-to-import-from-china': {
    seoDescription:
      'Step-by-step guide to importing from China: product brief, supplier comparison, samples, quality checks, Incoterms, and first-order budget planning.',
    directAnswer:
      'Importing from China safely follows a five-step sequence: define a written product brief and landed-cost budget, compare 3–5 verified suppliers against identical specs, test physical samples before paying deposits, inspect finished goods before balance payment, and lock Incoterms plus destination compliance before booking freight.',
    specTable: {
      heading: 'First-time China import roadmap (brief to delivery)',
      columns: ['Phase', 'Core buyer decision', 'Critical document / proof'],
      rows: [
        ['1. Scope & budget', 'Target unit cost, MOQ, freight & duty estimate', 'Written product brief + landed-cost sheet'],
        ['2. Shortlist & verify', 'Manufacturer vs trader check, quote comparison', 'Normalized RFQ comparison + license check'],
        ['3. Sample & spec lock', 'Prototype evaluation & revision approval', 'Signed Golden Sample + spec sheet'],
        ['4. Production & QC', 'Deposit terms (e.g., 30/70) + pre-shipment check', 'Inspection report passed before balance'],
        ['5. Freight & customs', 'EXW/FOB/DDP selection, HS code, compliance certs', 'Commercial Invoice, Packing List, B/L'],
      ],
    },
    faqs: [
      {
        q: 'How much capital do I need for a first import from China?',
        a: 'Total capital depends on MOQ, tooling/packaging setup, sample fees, testing, and freight—not just unit factory price. Always build a complete landed-cost budget including customs duties and buffer for inspection.',
      },
      {
        q: 'Should beginners use Alibaba, 1688, or a sourcing agent?',
        a: 'Alibaba is accessible in English for direct screening; 1688 serves domestic Chinese wholesale/factory prices (requiring Chinese communication and local inspection); a sourcing partner helps verify factories, consolidate samples, and manage QC on the ground.',
      },
      {
        q: 'What is the single biggest mistake first-time importers make?',
        a: 'Paying a deposit based on a casual chat quote without a written specification, packaging dieline, golden sample, or pre-shipment inspection plan.',
      },
    ],
    journalLinks: [
      { label: 'How to Import from China: First Order Guide', href: '/en/blog/how-to-import-from-china-first-order/' },
      { label: 'First-Order Budget Breakdown: Where the Money Actually Goes', href: '/en/blog/first-order-budget-breakdown-where-the-money-actually-goes/' },
      { label: 'Best Products to Import from China with a Small Budget', href: '/en/blog/best-products-to-import-from-china-with-a-small-starting-budget/' },
    ],
  },

  'china-sourcing-agent-fees': {
    seoDescription:
      'Compare China sourcing agent fee models: percentage commission (Sourcing Ally 5%+), flat day rates ($150/day travel), and hidden-markup checks.',
    directAnswer:
      'China sourcing agent pricing typically uses percentage commission on order value, flat project/retainer fees, or daily rates for independent factory visits. At Sourcing Ally, managed orders carry a minimum 5% sourcing fee agreed upfront by scope, while independent factory-travel support is $150/day when you order direct.',
    specTable: {
      heading: 'How sourcing fee models compare',
      columns: ['Fee model', 'How it works', 'What Sourcing Ally offers & what to verify'],
      rows: [
        ['Managed % commission', 'Percentage on verified factory order value', 'Sourcing Ally starts at 5% min; check factory invoice transparency'],
        ['Independent day rate', 'Flat fee per inspection or factory-visit day', 'Sourcing Ally is $150/day when not ordering through us'],
        ['"Free" or 0% agent', 'No visible service fee charged upfront', 'High risk of hidden factory price markups or kickbacks'],
        ['Flat project / retainer', 'Fixed fee for research or multi-month work', 'Confirm exact deliverables, sample count & exit terms'],
      ],
    },
    faqs: [
      {
        q: 'Why can a "free" or ultra-low-fee sourcing agent cost more?',
        a: 'If an agent earns nothing visibly from the buyer, margins are often recovered through inflated factory quotes, hidden supplier commissions, or cheaper substituted materials.',
      },
      {
        q: 'What does Sourcing Ally’s minimum 5% fee depend on?',
        a: 'Final fee scope depends on order value, number of SKUs, customization complexity, inspection intensity, and coordination workload—always agreed in writing before you commit.',
      },
      {
        q: 'When does the $150/day independent travel option make more sense?',
        a: 'When you already selected factories and pay them directly, and simply want independent local eyes, bilingual factory notes, and photos/videos for a specific visit day.',
      },
    ],
    journalLinks: [
      { label: '10 Red Flags When Choosing a Sourcing Agent', href: '/en/blog/10-red-flags-when-choosing-a-sourcing-agent/' },
      { label: 'AI vs. Traditional Sourcing Agents: Cost & Accuracy Compared', href: '/en/blog/ai-vs-traditional-sourcing-agents-cost-speed-and-accuracy-compared/' },
      { label: 'The True Total Cost of an Import: Every Line Item', href: '/en/blog/the-true-total-cost-of-an-import-every-line-item-itemized/' },
    ],
  },

  'supplier-verification-checklist': {
    seoDescription:
      'Verify Chinese suppliers before paying deposits: business license scope, manufacturer vs trading company signals, bank account matching, and audits.',
    directAnswer:
      'Never verify a Chinese supplier solely by a platform badge or PDF certificate. Cross-check the Chinese legal entity name, registered business scope (manufacturing vs wholesale/trade), bank beneficiary match, export history, and physical workshop evidence before sending any deposit.',
    specTable: {
      heading: '8-point China supplier verification checklist',
      columns: ['Verification check', 'What to look for', 'Warning sign'],
      rows: [
        ['Chinese business license', 'Unified Social Credit Code & manufacturing scope', 'Scope lists only "trading / retail / consulting"'],
        ['Address consistency', 'Office address vs actual factory floor location', 'Refusal to share workshop address or live video'],
        ['Beneficiary bank name', 'Company bank name matches verified Chinese entity', 'Personal account or unrelated HK/offshore shell'],
        ['Product specialization', 'Coherent line of related products & machinery', 'Catalog spans 20 unrelated product categories'],
        ['Sample & spec control', 'Clear BOM answers & engineering feedback', 'Blind "yes to everything" with zero questions'],
        ['Compliance certificates', 'Lab name, report number, matching SKU & date', 'Blurry PDF, expired date, or different company name'],
      ],
    },
    faqs: [
      {
        q: 'Does an Alibaba "Verified" or "Gold Supplier" badge guarantee a direct factory?',
        a: 'No. Paid platform memberships and third-party snapshots confirm basic registration or a specific audit date, but trading companies can also hold Gold or Verified status.',
      },
      {
        q: 'Is buying from a trading company always bad?',
        a: 'Not always—good traders can help consolidate low-MOQ multi-SKU orders or offer smoother English service. The danger is a trader pretending to be a factory, hiding quality/sub-supplier changes.',
      },
      {
        q: 'Can you check a Chinese supplier’s bank and business details before paying?',
        a: 'Yes. Verifying that the invoice entity, Chinese registration scope, and wire beneficiary match—and running an on-site check for larger orders—dramatically reduces fraud risk.',
      },
    ],
    journalLinks: [
      { label: 'Supplier Verification Checklist Guide', href: '/en/blog/supplier-verification-checklist-guide/' },
      { label: 'Alibaba Gold Supplier vs. Verified Supplier Explained', href: '/en/blog/alibaba-gold-supplier-vs-verified-supplier-what-the-badges-actually-mean/' },
      { label: 'Supplier Verification Services: What They Actually Check', href: '/en/blog/supplier-verification-services-what-they-actually-check/' },
    ],
  },

  'moq-and-order-quantities': {
    seoDescription:
      'MOQ in China sourcing explained: why factories set minimum order quantities and 6 practical ways buyers negotiate lower trial MOQs.',
    directAnswer:
      'Minimum Order Quantity (MOQ) is driven by raw-material purchasing minimums, machine setup downtime, custom packaging runs, and printing/dye-lot thresholds—not arbitrary refusal. Buyers can often lower trial MOQs by keeping stock materials/colors, paying setup costs separately, or splitting packaging and SKU complexity.',
    specTable: {
      heading: 'Why MOQ exists & proven levers to lower your first order',
      columns: ['MOQ bottleneck', 'Why the factory enforces it', 'Buyer negotiation lever'],
      rows: [
        ['Base material / dye lot', 'Fabric mills or resin vendors require batch minimums', 'Use factory in-stock colors/materials for trial'],
        ['Custom logo / mold', 'Setup time, silk-screen plates, or tooling amortization', 'Pay a clear setup fee or use laser/sticker logo'],
        ['Printed retail box', 'Offset print runs rarely drop below 500–1,000 boxes', 'Pre-print 1,000 boxes, store balance for reorder'],
        ['Multiple SKU variants', 'Each color/size stops and resets the assembly line', 'Launch with 1–2 hero variants first'],
      ],
    },
    faqs: [
      {
        q: 'Why does a factory agree to a lower MOQ only at a higher unit price?',
        a: 'Machine setup, line changeover, and administration take nearly the same time for 200 units as for 2,000 units. Paying a transparent setup premium often unlocks a safer market test.',
      },
      {
        q: 'Is MOQ calculated per order or per SKU/color?',
        a: 'Usually per SKU, color, or print version—especially in apparel, packaging, and coated hardware. Confirm exact per-variant rules in writing.',
      },
      {
        q: 'What is a reasonable trial order strategy if budget is tight?',
        a: 'Focus budget on 1–2 core SKUs using standard materials and simple branded packaging rather than spreading thin across 10 variations.',
      },
    ],
    journalLinks: [
      { label: 'Best Low-MOQ Products to Import for a First Test Order', href: '/en/blog/best-low-moq-products-to-import-for-a-first-test-order/' },
      { label: 'MOQ Planning: Ordering Enough Without Overcommitting', href: '/en/blog/ai-moq-planning-ordering-enough-without-overcommitting/' },
      { label: 'Free vs. Paid Samples: What Each Signals About a Supplier', href: '/en/blog/free-vs-paid-samples-what-each-signals-about-a-supplier/' },
    ],
  },

  'quality-control-checklist': {
    seoDescription:
      'Build a China quality control checklist: classify critical, major, and minor defects, AQL sampling, functional tests, and packaging checks.',
    directAnswer:
      'A practical China QC checklist classifies defects into Critical (safety/regulatory), Major (functional/unsellable), and Minor (cosmetic) against your golden sample and written spec sheet. Sharing this checklist with the factory before production begins sets clear pass/fail standards long before pre-shipment inspection.',
    specTable: {
      heading: 'Quality control defect classification & inspection standard',
      columns: ['Defect class', 'Examples', 'Typical AQL / action'],
      rows: [
        ['Critical defect', 'Sharp edge, exposed wiring, wrong safety label, mold', 'AQL 0 (zero tolerance — automatic fail/rework)'],
        ['Major defect', 'Product fails function, wrong dimension, dead LED, torn seam', 'Typically AQL 2.5 (or 1.0–1.5 for strict SKUs)'],
        ['Minor defect', 'Small scuff on hidden area, slight thread tail, box crease', 'Typically AQL 4.0'],
        ['Packaging & barcode', 'Unreadable UPC/FNSKU, wet carton, wrong qty/carton', 'Must match PO & destination shipping mark'],
      ],
    },
    faqs: [
      {
        q: 'What does AQL 2.5 / 4.0 mean on an inspection report?',
        a: 'AQL (Acceptable Quality Limit) defines how many major (commonly 2.5) and minor (commonly 4.0) defects are allowed within a statistical random sample drawn from finished packed cartons.',
      },
      {
        q: 'Should I share my QC checklist with the factory before production?',
        a: 'Yes—always. Sharing your inspection checklist with the purchase order prevents disputes later over what counts as a pass or fail.',
      },
      {
        q: 'What happens if an order fails pre-shipment inspection?',
        a: 'Hold final balance payment, review photo/video evidence of every defect category, agree on 100% factory sorting/rework, and schedule a re-inspection before releasing cargo.',
      },
    ],
    journalLinks: [
      { label: 'Quality Control in China Sourcing: Complete Guide', href: '/en/blog/quality-control-in-china-sourcing/' },
      { label: 'AQL 1.0 vs. 2.5 vs. 4.0: Choosing the Right Level', href: '/en/blog/aql-1-0-vs-2-5-vs-4-0-how-to-choose-the-right-aql-level/' },
      { label: 'AI Photo QC: Second Opinion on Inspection Reports', href: '/en/blog/ai-photo-qc-getting-a-second-opinion-on-your-inspection-reports/' },
    ],
  },

  'shipping-from-china': {
    seoDescription:
      'Shipping from China explained: EXW, FOB, CIF, DAP, and DDP Incoterms, air vs sea freight timelines, customs documents, and port planning.',
    directAnswer:
      'Shipping from China starts by choosing clear Incoterms (most often EXW or FOB so you control your own forwarder, or DDP when confirmed end-to-end) and matching freight mode—express courier, air freight, LCL sea, or FCL container—to product weight, volume, and launch deadline.',
    specTable: {
      heading: 'Incoterms & freight mode decision table',
      columns: ['Term / mode', 'Who handles China export & main freight', 'Best buyer fit'],
      rows: [
        ['EXW (Ex Works)', 'Buyer’s forwarder picks up at factory gate', 'Multi-factory consolidation or full cost visibility'],
        ['FOB (Free On Board)', 'Supplier delivers & clears China export at named port', 'Most standard sea/air shipments with own forwarder'],
        ['CIF / CFR', 'Supplier books sea freight to destination port', 'Watch for high destination arrival/handling fees'],
        ['DDP (Delivered Duty Paid)', 'Seller/forwarder handles freight & import clearance', 'Verify importer-of-record & genuine duty receipts'],
      ],
    },
    faqs: [
      {
        q: 'Why do experienced importers prefer FOB over CIF?',
        a: 'On CIF, a low ocean quote from the supplier’s agent is frequently offset by inflated destination port and deconsolidation fees charged when your cargo arrives. FOB lets your forwarder control total landed freight.',
      },
      {
        q: 'What core documents are needed for customs clearance?',
        a: 'Typically a Commercial Invoice, Packing List, Bill of Lading or Air Waybill, accurate HS codes, plus any product-specific certificates (e.g., Certificate of Origin, test reports, fumigation).',
      },
      {
        q: 'When should I pick LCL sea vs. air freight?',
        a: 'Courier/air freight suits light, urgent, or high-value launch batches under ~150–300 kg; LCL sea becomes cost-effective above ~1–2 CBM; FCL (20ft/40ft) wins once volume fills ~15+ CBM.',
      },
    ],
    journalLinks: [
      { label: 'Incoterms Explained: EXW, FOB, CIF, DAP & DDP', href: '/en/blog/incoterms-explained-exw-fob-cif-dap-ddp-in-plain-english/' },
      { label: 'Incoterms Decision Matrix: Choosing Terms by Shipment', href: '/en/blog/incoterms-decision-matrix-choosing-terms-by-shipment/' },
      { label: 'Port Choice in China: Shenzhen, Guangzhou, Shanghai or Ningbo', href: '/en/blog/port-choice-in-china-shenzhen-guangzhou-shanghai-or-ningbo-for-your-cargo/' },
    ],
  },

  'chinese-holidays-and-sourcing': {
    seoDescription:
      'Chinese New Year, Golden Week, and holiday planning for importers: factory shutdown timelines, post-holiday labor shifts, and order cutoffs.',
    directAnswer:
      'China’s manufacturing calendar revolves around Chinese New Year (Spring Festival, typically late January–February, disrupting factories for 3–5 weeks) and National Day Golden Week (October 1–7). Place deposits, approve samples, and book vessel space weeks ahead of cutoffs to avoid pre-holiday rush defects and post-holiday worker turnover delays.',
    specTable: {
      heading: 'Major China factory holiday windows & buyer schedule rules',
      columns: ['Holiday window', 'Typical operational impact', 'Recommended buyer action'],
      rows: [
        ['Chinese New Year (Jan–Feb)', '2–4 week plant closure + pre/post ramp-up', 'Confirm orders 6–8 weeks prior; inspect early'],
        ['Qingming & Labor Day (Apr–May)', '1–5 day pauses & port/freight congestion', 'Confirm inspection slots before holiday week'],
        ['Dragon Boat & Mid-Autumn', '1–3 day factory breaks', 'Buffer lead times by ~5–7 calendar days'],
        ['Golden Week (Oct 1–7)', '1-week national shutdown + tight Q4 cargo', 'Ship Q4 stock before mid-September cutoff'],
      ],
    },
    faqs: [
      {
        q: 'Why do quality defects spike right before Chinese New Year?',
        a: 'Factories rush to ship open orders before workers depart for their home provinces. Never skip pre-shipment inspection during the pre-CNY shipping rush.',
      },
      {
        q: 'What happens immediately after factories reopen from Spring Festival?',
        a: 'Some production workers change employers after the holiday, causing slower ramp-up, higher error rates on complex items, and delayed component sub-suppliers for 2–3 weeks.',
      },
      {
        q: 'How far ahead should I book Q4 Christmas/holiday inventory?',
        a: 'Start supplier & sample finalization by May–June and aim to ship sea freight before China’s October Golden Week.',
      },
    ],
    journalLinks: [
      { label: 'How Chinese Public Holidays Affect Sourcing and Shipping', href: '/en/blog/chinese-public-holidays-sourcing-shipping-timelines/' },
      { label: 'Chinese New Year: How the 3-Week Shutdown Affects Supply Chains', href: '/en/blog/chinese-new-year-how-the-3-week-shutdown-affects-your-supply-chain/' },
      { label: 'Chinese New Year Production Calendar: Ordering Around Shutdown', href: '/en/blog/chinese-new-year-production-calendar-ordering-around-the-shutdown/' },
    ],
  },

  'china-sourcing-culture-and-communication': {
    seoDescription:
      'Build stronger relationships with Chinese factories: face-saving communication, structured written specs, realistic timelines, and bilingual clarity.',
    directAnswer:
      'Strong supplier relationships in China combine respectful, long-term communication with crystal-clear written accountability. Avoid open-ended ambiguity or aggressive bluffing; instead, share realistic volume expectations, treat samples seriously, confirm decisions in writing, and verify milestones politely and consistently.',
    specTable: {
      heading: 'Practical norms for communicating with Chinese factories',
      columns: ['Situation', 'Ineffective habit', 'High-trust alternative'],
      rows: [
        ['First inquiry', 'Promising huge future orders on day one', 'State realistic trial volume + growth plan'],
        ['Technical specs', 'Long dense English paragraphs or idioms', 'Numbered bilingual bullet points + photos'],
        ['Problem resolution', 'Public blame or emotional escalation', 'Focus on root cause, evidence & rework plan'],
        ['Urgent changes', 'Casual voice notes across multiple chats', 'Single updated spec sheet + written sign-off'],
      ],
    },
    faqs: [
      {
        q: 'Should I use WeChat or email with Chinese suppliers?',
        a: 'Use WeChat for fast daily check-ins, photos, and scheduling—and use email or formal purchase orders to lock prices, specifications, and delivery dates in one searchable record.',
      },
      {
        q: 'Why do factories sometimes hesitate to say "no" directly?',
        a: 'Direct refusal can feel confrontational in business culture. Ask open verification questions ("Which step takes longest?" or "Send a photo of the material stock") to surface real constraints early.',
      },
      {
        q: 'How can small buyers earn responsiveness from better factories?',
        a: 'Arrive prepared with clean drawings/specs, pay promptly for fair samples, communicate clearly, and work through a local bilingual partner when needed.',
      },
    ],
    journalLinks: [
      { label: 'How to Communicate with Chinese Suppliers (WeChat & Email)', href: '/en/blog/how-to-communicate-with-chinese-suppliers-wechat-email-and-time-zones/' },
      { label: 'WeChat-Only Agreements: Why Chat History Is Not a Contract', href: '/en/blog/wechat-only-agreements-why-chat-history-is-not-a-contract/' },
      { label: 'Negotiation Scripts for Price Talks with Chinese Suppliers', href: '/en/blog/ai-negotiation-scripts-preparing-for-price-talks-with-chinese-suppliers/' },
    ],
  },

  'china-currency-and-costs': {
    seoDescription:
      'Understand RMB vs USD supplier quotes, wire fees, FX buffers, and total landed cost calculation when importing products from China.',
    directAnswer:
      'Factory quotes in USD often bake in an exchange-rate buffer against RMB fluctuations, while domestic RMB quotes (common on 1688) exclude export tax/handling and international wire rules. Always calculate total landed cost—unit price, tooling, packaging, QC, freight, insurance, duties, and FX spread—before setting retail prices.',
    specTable: {
      heading: 'True landed-cost components beyond factory unit price',
      columns: ['Cost layer', 'Typical items included', 'What to verify upfront'],
      rows: [
        ['Ex-factory cost', 'Unit price, custom tooling/molds, retail packaging', 'Currency (USD vs RMB) & validity window'],
        ['China local & QC', 'Sample shipping, lab tests, QC inspection, port trucking', 'Confirm FOB vs EXW inclusion'],
        ['International freight', 'Air/sea freight, export/import customs brokerage, insurance', 'Verify CBM/volumetric weight calculation'],
        ['Destination & FX', 'Import duty, VAT/GST, bank wire / FX spread', 'Check HS code duty rate before ordering'],
      ],
    },
    faqs: [
      {
        q: 'Why does an RMB quote from 1688 look much cheaper than a USD quote?',
        a: '1688 domestic RMB prices usually exclude export packaging, export customs declaration, VAT/tax invoicing, and international commercial warranties.',
      },
      {
        q: 'How should buyers manage USD/RMB exchange rate swings?',
        a: 'Check quote validity dates (often 15–30 days), avoid comparing quotes dated months apart, and clarify currency clauses on repeat production runs.',
      },
      {
        q: 'What payment terms are standard for China manufacturing?',
        a: '30% deposit to start production and 70% balance upon passing pre-shipment inspection (before cargo release) is the standard structure for confirmed orders.',
      },
    ],
    journalLinks: [
      { label: 'Currency & Exchange Costs: The Quiet Margin Leak', href: '/en/blog/currency-and-exchange-costs-the-quiet-margin-leak-in-every-import/' },
      { label: 'The True Total Cost of an Import: Every Line Item', href: '/en/blog/the-true-total-cost-of-an-import-every-line-item-itemized/' },
      { label: 'Paying for Imports: Bank Wire vs. Platforms vs. Cards', href: '/en/blog/paying-for-imports-bank-wire-vs-payment-platforms-vs-cards-fees-and-protections-compared/' },
    ],
  },

  'product-certification-and-compliance': {
    seoDescription:
      'Plan product compliance when importing from China: US (FCC, CPSIA, FDA), EU/UK (CE, RoHS, REACH, GPSR), and supplier test verification.',
    directAnswer:
      'Product compliance is the importer’s legal responsibility in the destination country—not the Chinese factory’s. Confirm mandatory safety standards, lab tests, technical files, and product/packaging markings before production starts so goods are not held at customs or delisted by marketplaces.',
    specTable: {
      heading: 'Common destination-market compliance frameworks (educational overview)',
      columns: ['Target market', 'Common frameworks', 'Typical categories affected'],
      rows: [
        ['United States', 'FCC, CPSIA, ASTM F963, UL/ETL, FDA, Prop 65', 'Electronics, toys/kids, food-contact, electrical'],
        ['European Union', 'CE (LVD/EMC/RED/Toy), RoHS, REACH, GPSR', 'Electronics, toys, general consumer goods'],
        ['United Kingdom', 'UKCA / CE recognition rules, UK REACH', 'Electrical, toys, PPE, consumer goods'],
        ['Australia / Canada', 'RCM / EESS, Health Canada / CCPSA', 'Mains-powered goods, kids, cosmetics'],
      ],
    },
    faqs: [
      {
        q: 'Can Sourcing Ally certify that my product complies with US or EU law?',
        a: 'No. Sourcing Ally provides sourcing coordination and general educational guidance—not legal or regulatory certification. Always verify product-specific rules with an accredited testing lab or compliance specialist.',
      },
      {
        q: 'How can I spot a fake or mismatched factory test certificate?',
        a: 'Check the exact lab name, report number, testing date, product model/photo inside the report, and whether the lab can verify the report number directly.',
      },
      {
        q: 'When should compliance testing happen?',
        a: 'Test pre-production or initial production samples built with actual bulk materials and components—never only an unrepresentative early prototype.',
      },
    ],
    journalLinks: [
      { label: 'Product Compliance 101 for US Importers: FCC, CPSIA, UL & FDA', href: '/en/blog/product-compliance-101-for-us-importers-fcc-cpsia-ul-fda/' },
      { label: 'CPSIA & Children’s Products: US Requirements', href: '/en/blog/cpsia-and-children-s-products-us-requirements-when-sourcing-from-china/' },
      { label: 'Chemical Testing for Toys: Phthalates, Lead & Azo Dyes', href: '/en/blog/chemical-testing-for-toys-phthalates-lead-and-azo-dyes/' },
    ],
  },
};

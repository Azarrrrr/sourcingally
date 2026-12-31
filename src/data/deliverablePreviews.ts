export interface DeliverablePreviewsCopy {
  eyebrow: string;
  title: string;
  intro: string;
  badge: string;
  disclaimer: string;
  tabs: {
    id: 'matrix' | 'audit' | 'qc';
    number: string;
    label: string;
    sublabel: string;
  }[];
  matrix: {
    heading: string;
    scopeNote: string;
    columns: [string, string, string, string];
    rows: [string, string, string, string][];
    footerNote: string;
  };
  audit: {
    heading: string;
    scopeNote: string;
    columns: [string, string, string];
    rows: [string, string, string][];
    footerNote: string;
  };
  qc: {
    heading: string;
    scopeNote: string;
    summaryPills: { label: string; value: string }[];
    columns: [string, string, string];
    rows: [string, string, string][];
    footerNote: string;
  };
  ctaTitle: string;
  ctaCopy: string;
  ctaBrief: string;
  ctaWhatsapp: string;
  ctaEmail: string;
}

export const deliverablePreviewsLocales: Record<string, DeliverablePreviewsCopy> = {
  en: {
    eyebrow: 'WHAT YOUR DELIVERABLES LOOK LIKE',
    title: 'Clear written outputs—before you pay a deposit or release balance.',
    intro: 'Below is the exact structure we use when comparing suppliers, checking a factory on-site, and inspecting finished cartons before shipment. Format preview only—every real project is built around your product specification.',
    badge: 'FORMAT PREVIEW · SAMPLE STRUCTURE',
    disclaimer: 'Illustrative format example (no invented client results). Managed sourcing starts at 5% when ordering through Sourcing Ally; independent factory visits are $150/day.',
    tabs: [
      { id: 'matrix', number: '01', label: 'Supplier Shortlist Matrix', sublabel: 'Compare 3+ quotes apples-to-apples' },
      { id: 'audit', number: '02', label: 'Factory Audit & Visit Checklist', sublabel: 'On-site evidence before deposits' },
      { id: 'qc', number: '03', label: 'Pre-Shipment QC Report', sublabel: 'AQL 2.5 check before final balance' },
    ],
    matrix: {
      heading: '01 · Supplier Shortlist Matrix (Sample Format)',
      scopeNote: 'Delivered during initial sourcing (included in 5%+ managed orders)',
      columns: ['Evaluation Criterion', 'Supplier A · Direct Factory', 'Supplier B · Specialist OEM', 'Supplier C · Trading Co. (Flagged)'],
      rows: [
        ['Business Type & City', 'Manufacturer · Dongguan, Guangdong', 'OEM Assembler · Shenzhen, Guangdong', 'Trading intermediary · Unverified address'],
        ['MOQ & FOB Unit Basis', '500 pcs · Sample quote tiers documented', '1,000 pcs · Volume break at 2,500 pcs', '300 pcs · Margin markup + no direct QC'],
        ['Tooling & Packaging', 'Existing mold + custom insert / dieline', 'Custom logo plate + retail barcode box', 'Stock carton only; resists custom print'],
        ['Sample & Bulk Lead Time', '7–10 days sample · 25–30 days bulk', '10–12 days sample · 30–35 days bulk', '14 days sample · Unconfirmed sub-factory'],
        ['Verification Notes', 'License & export scope matched; photos logged', 'In-house assembly line confirmed; specs clear', 'Excluded from shortlist until factory disclosed'],
      ],
      footerNote: 'You receive side-by-side unit economics, tooling terms, lead times, and red flags so you choose which factory deserves a sample order.',
    },
    audit: {
      heading: '02 · Factory Audit & Visit Checklist (Sample Format)',
      scopeNote: 'Available as $150/day independent support or inside 5%+ managed projects',
      columns: ['On-Site Checkpoint', 'What We Verify on the Floor', 'Recorded Output'],
      rows: [
        ['License & Export Scope', 'Unified Social Credit Code, registered address vs. factory gate, direct export capability', 'Verified · License photo & gate match'],
        ['Production Line & Equipment', 'Active machinery, assembly workflow, tooling ownership, and visible bottlenecks', 'Photo Log · Line capacity recorded'],
        ['Sample vs. Mass Capability', 'Whether the sample-room process can actually repeat consistently at your target MOQ', 'Confirm Before Deposit · Tolerance notes'],
        ['Incoming Materials & QC', 'Raw material storage, incoming inspection records, and batch separation', 'Checked · Material spec sheet attached'],
        ['Packaging & Warehouse', 'Moisture protection, finished carton stacking, labeling zone, and loading dock access', 'Verified · Storage & carton notes'],
      ],
      footerNote: 'Every visit produces timestamped photos, video walkthroughs, and a written summary of what passed and what needs clarification.',
    },
    qc: {
      heading: '03 · Pre-Shipment QC Inspection Report (Sample Format)',
      scopeNote: 'Completed before releasing final supplier balance payment',
      columns: ['Inspection Checkpoint', 'Standard & Check Method', 'Sample Disposition Format'],
      rows: [
        ['Lot & Carton Count', '100% carton count against PO packing list across finished pallets', 'Pass / Match · Exact carton tally logged'],
        ['AQL 2.5 Visual & Function', 'Random pull per ISO 2859-1 (Critical: 0 · Major: AQL 2.5 · Minor: AQL 4.0)', 'Defect Table · Critical / Major / Minor counts'],
        ['Dimensions & Weight', 'Unit weight, key tolerances, and outer carton CBM measured on-site', 'Measured · Within agreed spec band'],
        ['Drop-Test & Barcode Scan', 'Carton drop check, inner protection review, and UPC/FNSKU scan test', 'Pass · Scannable & transit-ready'],
        ['Markings & Origin Labels', 'Made in China mark, warning text, master carton shipping marks verified', 'Hold / Rework if any label is missing'],
      ],
      footerNote: 'You see defect photos, exact counts, and a clear recommendation—Pass, Rework, or Re-inspect—before paying the remaining balance.',
    },
    ctaTitle: 'Want this structure built for your product?',
    ctaCopy: 'Share your product, target quantity, and destination market. We reply with practical next steps under either the 5%+ managed model or $150/day factory visit scope.',
    ctaBrief: 'Build your project brief',
    ctaWhatsapp: 'WhatsApp +86 190 0200 9100',
    ctaEmail: 'Email captain@sourcingally.com',
  },
  es: {
    eyebrow: 'CÓMO SE VEN SUS ENTREGABLES',
    title: 'Documentos escritos claros antes de pagar un anticipo o liberar el saldo.',
    intro: 'Esta es la estructura exacta que usamos al comparar proveedores, revisar una fábrica en persona e inspeccionar cajas terminadas antes del embarque. Vista previa de formato: cada proyecto real se adapta a su producto.',
    badge: 'VISTA PREVIA DE FORMATO · ESTRUCTURA TIPO',
    disclaimer: 'Ejemplo ilustrativo de formato (sin métricas inventadas). El sourcing gestionado parte del 5% mediante Sourcing Ally; las visitas independientes cuestan $150/día.',
    tabs: [
      { id: 'matrix', number: '01', label: 'Matriz de Proveedores', sublabel: 'Compare 3+ cotizaciones en igualdad' },
      { id: 'audit', number: '02', label: 'Checklist de Auditoría', sublabel: 'Evidencia en planta antes del anticipo' },
      { id: 'qc', number: '03', label: 'Informe QC Pre-Embarque', sublabel: 'Revisión AQL 2.5 antes del saldo final' },
    ],
    matrix: {
      heading: '01 · Matriz Comparativa de Proveedores (Formato de Muestra)',
      scopeNote: 'Entregado en la fase inicial (incluido en pedidos gestionados desde 5%)',
      columns: ['Criterio de Evaluación', 'Proveedor A · Fábrica Directa', 'Proveedor B · OEM Especialista', 'Proveedor C · Trading (Alerta)'],
      rows: [
        ['Tipo y Ciudad', 'Fabricante · Dongguan, Guangdong', 'Ensamblador OEM · Shenzhen, Guangdong', 'Intermediario · Dirección sin verificar'],
        ['MOQ y Base FOB', '500 uds · Tramos de precio documentados', '1.000 uds · Descuento desde 2.500 uds', '300 uds · Margen añadido + sin QC directo'],
        ['Moldes y Embalaje', 'Molde existente + inserto / troquel propio', 'Placa de logo + caja con código de barras', 'Solo caja estándar; rechaza impresión'],
        ['Plazo Muestra / Serie', '7–10 días muestra · 25–30 días serie', '10–12 días muestra · 30–35 días serie', '14 días muestra · Subfábrica sin confirmar'],
        ['Notas de Verificación', 'Licencia y alcance exportador verificados', 'Línea propia confirmada; especificaciones claras', 'Excluido hasta revelar fabricante real'],
      ],
      footerNote: 'Recibe costos comparables, condiciones de molde, plazos y alertas para decidir qué fábrica merece una muestra.',
    },
    audit: {
      heading: '02 · Checklist de Visita y Auditoría de Fábrica (Formato)',
      scopeNote: 'Disponible por $150/día de forma independiente o dentro del servicio del 5%+',
      columns: ['Punto de Control en Planta', 'Qué Verificamos en Persona', 'Registro Entregado'],
      rows: [
        ['Licencia y Exportación', 'Código social unificado, dirección registrada frente a puerta real y capacidad exportadora', 'Verificado · Foto de licencia y acceso'],
        ['Línea y Maquinaria', 'Equipos activos, flujo de montaje, propiedad de moldes y cuellos de botella', 'Registro Fotográfico · Capacidad anotada'],
        ['Muestra vs. Producción', 'Si el proceso de la sala de muestras puede repetirse de forma estable al MOQ objetivo', 'Confirmar antes del anticipo · Tolerancias'],
        ['Materiales y QC Interno', 'Almacenamiento de materia prima, control de entrada y trazabilidad de lotes', 'Revisado · Ficha de materiales adjunta'],
        ['Embalaje y Almacén', 'Protección contra humedad, apilado de cajas, zona de etiquetado y carga', 'Verificado · Notas de almacén y cartón'],
      ],
      footerNote: 'Cada visita entrega fotos con hora, recorridos en video y un resumen escrito de lo aprobado y lo que requiere aclaración.',
    },
    qc: {
      heading: '03 · Informe de Inspección QC Pre-Embarque (Formato)',
      scopeNote: 'Realizado antes de liberar el pago final al proveedor',
      columns: ['Punto de Inspección', 'Estándar y Método de Control', 'Formato de Dictamen'],
      rows: [
        ['Conteo de Lote y Cajas', 'Conteo de cajas al 100% frente a la lista de empaque del pedido', 'Aprobado / Coincide · Conteo exacto'],
        ['Defectos Visuales AQL 2.5', 'Muestreo aleatorio ISO 2859-1 (Crítico: 0 · Mayor: AQL 2.5 · Menor: AQL 4.0)', 'Tabla de Defectos · Conteo por nivel'],
        ['Medidas y Peso', 'Peso unitario, tolerancias clave y volumen CBM de caja master medidos', 'Medido · Dentro del rango acordado'],
        ['Prueba de Caída y Códigos', 'Prueba de caída en caja master, protección interna y escaneo UPC/FNSKU', 'Aprobado · Legible y apto para tránsito'],
        ['Marcado y Origen', 'Etiqueta Made in China, advertencias y marcas de caja master verificadas', 'Retener / Retrabajar si falta etiqueta'],
      ],
      footerNote: 'Ve fotos de defectos, conteos exactos y una recomendación clara —Aprobar, Retrabajar o Reinspeccionar— antes de pagar el saldo.',
    },
    ctaTitle: '¿Quiere esta estructura aplicada a su producto?',
    ctaCopy: 'Comparta su producto, cantidad estimada y mercado de destino. Respondemos con los siguientes pasos bajo el modelo desde 5% o visita de $150/día.',
    ctaBrief: 'Crear brief de proyecto',
    ctaWhatsapp: 'WhatsApp +86 190 0200 9100',
    ctaEmail: 'Email captain@sourcingally.com',
  },
  pt: {
    eyebrow: 'COMO SÃO OS SEUS ENTREGÁVEIS',
    title: 'Relatórios escritos claros antes de pagar sinal ou liberar saldo.',
    intro: 'Veja a estrutura exata usada ao comparar fornecedores, inspecionar uma fábrica presencialmente e conferir caixas prontas antes do embarque. Prévia de formato: cada projeto real segue a especificação do seu produto.',
    badge: 'PRÉVIA DE FORMATO · ESTRUTURA MODELO',
    disclaimer: 'Exemplo ilustrativo de formato (sem números inventados). O sourcing gerenciado começa em 5% via Sourcing Ally; visitas independentes custam $150/dia.',
    tabs: [
      { id: 'matrix', number: '01', label: 'Matriz de Fornecedores', sublabel: 'Compare 3+ cotações no mesmo critério' },
      { id: 'audit', number: '02', label: 'Checklist de Auditoria', sublabel: 'Provas na fábrica antes do sinal' },
      { id: 'qc', number: '03', label: 'Relatório QC Pré-Embarque', sublabel: 'Checagem AQL 2.5 antes do saldo' },
    ],
    matrix: {
      heading: '01 · Matriz Comparativa de Fornecedores (Formato Modelo)',
      scopeNote: 'Entregue na fase inicial (incluído em pedidos gerenciados a partir de 5%)',
      columns: ['Critério de Avaliação', 'Fornecedor A · Fábrica Direta', 'Fornecedor B · OEM Especialista', 'Fornecedor C · Trading (Alerta)'],
      rows: [
        ['Tipo e Cidade', 'Fabricante · Dongguan, Guangdong', 'Montador OEM · Shenzhen, Guangdong', 'Intermediário · Endereço sem verificação'],
        ['MOQ e Base FOB', '500 un. · Faixas de preço documentadas', '1.000 un. · Quebra de preço em 2.500 un.', '300 un. · Margem extra + sem QC direto'],
        ['Molde e Embalagem', 'Molde existente + berço / faca própria', 'Placa de logo + caixa com código de barras', 'Apenas caixa padrão; recusa impressão'],
        ['Prazo Amostra / Lote', '7–10 dias amostra · 25–30 dias lote', '10–12 dias amostra · 30–35 dias lote', '14 dias amostra · Subfábrica não confirmada'],
        ['Notas de Verificação', 'Licença e escopo exportador conferidos', 'Linha própria confirmada; specs claras', 'Excluído até revelar fabricante real'],
      ],
      footerNote: 'Você recebe comparativo de custos, termos de ferramental, prazos e alertas para escolher qual fábrica merece amostra.',
    },
    audit: {
      heading: '02 · Checklist de Visita e Auditoria de Fábrica (Formato)',
      scopeNote: 'Disponível por $150/dia de forma independente ou dentro do escopo 5%+',
      columns: ['Ponto de Verificação', 'O Que Conferimos no Local', 'Registro Entregue'],
      rows: [
        ['Licença e Exportação', 'Código social unificado, endereço registrado vs. portão real e escopo exportador', 'Verificado · Foto da licença e fachada'],
        ['Linha e Equipamentos', 'Máquinas ativas, fluxo de montagem, posse de moldes e gargalos visíveis', 'Registro Fotográfico · Capacidade anotada'],
        ['Amostra vs. Série', 'Se o processo da sala de amostras se repete com estabilidade no MOQ alvo', 'Confirmar antes do sinal · Tolerâncias'],
        ['Matéria-Prima e QC', 'Estoque de insumos, inspeção de entrada e rastreabilidade de lotes', 'Checado · Ficha técnica anexada'],
        ['Embalagem e Depósito', 'Proteção contra umidade, empilhamento, área de rótulos e doca', 'Verificado · Notas de armazenagem'],
      ],
      footerNote: 'Cada visita gera fotos datadas, vídeos do chão de fábrica e resumo por escrito do que foi aprovado ou exige ajuste.',
    },
    qc: {
      heading: '03 · Relatório de Inspeção QC Pré-Embarque (Formato)',
      scopeNote: 'Executado antes de liberar o pagamento final ao fornecedor',
      columns: ['Ponto de Inspeção', 'Padrão e Método de Checagem', 'Formato do Parecer'],
      rows: [
        ['Contagem de Lote e Caixas', 'Conferência de 100% das caixas contra o romaneio do pedido', 'Aprovado / Confere · Contagem exata'],
        ['Defeitos Visuais AQL 2.5', 'Amostragem ISO 2859-1 (Crítico: 0 · Maior: AQL 2.5 · Menor: AQL 4.0)', 'Tabela de Defeitos · Contagem por nível'],
        ['Dimensões e Peso', 'Peso unitário, tolerâncias principais e cubagem CBM da caixa master', 'Medido · Dentro da faixa combinada'],
        ['Teste de Queda e Código', 'Teste de queda da caixa, proteção interna e leitura UPC/FNSKU', 'Aprovado · Código legível e seguro'],
        ['Rótulos e Origem', 'Marca Made in China, avisos obrigatórios e marcações de caixa master', 'Reter / Retrabalhar se faltar rótulo'],
      ],
      footerNote: 'Você visualiza fotos de defeitos, contagens exatas e recomendação clara — Aprovar, Retrabalhar ou Reinspecionar — antes de pagar o saldo.',
    },
    ctaTitle: 'Quer essa estrutura aplicada ao seu produto?',
    ctaCopy: 'Envie produto, quantidade e país de destino. Respondemos com os próximos passos no modelo de 5%+ ou visita de $150/dia.',
    ctaBrief: 'Criar briefing de projeto',
    ctaWhatsapp: 'WhatsApp +86 190 0200 9100',
    ctaEmail: 'E-mail captain@sourcingally.com',
  },
  ru: {
    eyebrow: 'КАК ВЫГЛЯДЯТ ИТОГОВЫЕ МАТЕРИАЛЫ',
    title: 'Понятные письменные отчёты до внесения предоплаты или финального расчёта.',
    intro: 'Ниже показан формат документов, по которому мы сравниваем поставщиков, проверяем фабрику на месте и инспектируем готовый груз перед отгрузкой. Это образец структуры: каждый реальный отчёт строится под ваш товар.',
    badge: 'ОБРАЗЕЦ ФОРМАТА · СТРУКТУРА ОТЧЁТА',
    disclaimer: 'Иллюстративный шаблон (без вымышленных цифр клиентов). Комиссия при заказе через Sourcing Ally от 5%; независимый выезд на фабрику — $150/день.',
    tabs: [
      { id: 'matrix', number: '01', label: 'Матрица поставщиков', sublabel: 'Сравнение 3+ предложений по единым критериям' },
      { id: 'audit', number: '02', label: 'Чек-лист визита на фабрику', sublabel: 'Факты на месте до предоплаты' },
      { id: 'qc', number: '03', label: 'Отчёт QC перед отгрузкой', sublabel: 'Проверка AQL 2.5 до финального платежа' },
    ],
    matrix: {
      heading: '01 · Сравнительная матрица поставщиков (образец формата)',
      scopeNote: 'Готовится на этапе подбора (входит в сопровождение от 5%)',
      columns: ['Критерий оценки', 'Поставщик A · Прямая фабрика', 'Поставщик B · Профильный OEM', 'Поставщик C · Посредник (Риск)'],
      rows: [
        ['Тип и город', 'Производитель · Дунгуань, Гуандун', 'OEM-сборка · Шэньчжэнь, Гуандун', 'Торговая компания · Адрес не подтверждён'],
        ['MOQ и условия FOB', '500 шт. · Ценовая сетка зафиксирована', '1 000 шт. · Скидка от 2 500 шт.', '300 шт. · Наценка + нет прямого QC'],
        ['Оснастка и упаковка', 'Готовая форма + свой вкладыш/штамп', 'Клише логотипа + коробка со штрихкодом', 'Только стандартная коробка без печати'],
        ['Срок образца и партии', '7–10 дн. образец · 25–30 дн. партия', '10–12 дн. образец · 30–35 дн. партия', '14 дн. образец · Субподрядчик скрыт'],
        ['Заметки проверки', 'Лицензия и экспортный профиль сверены', 'Своя линия подтверждена; ТЗ согласовано', 'Исключён до раскрытия реального завода'],
      ],
      footerNote: 'Вы получаете сопоставимые цены, условия оснастки, сроки и красные флаги, чтобы осознанно выбрать фабрику для заказа образцов.',
    },
    audit: {
      heading: '02 · Чек-лист аудита и визита на фабрику (формат)',
      scopeNote: 'Доступно как отдельный выезд за $150/день или в рамках заказа от 5%',
      columns: ['Точка проверки на месте', 'Что проверяем в цехе', 'Фиксируемый результат'],
      rows: [
        ['Лицензия и экспорт', 'Единый код USCC, фактический адрес у проходной, право экспорта', 'Проверено · Фото лицензии и ворот'],
        ['Линия и оборудование', 'Работающие станки, участок сборки, право на пресс-формы, узкие места', 'Фотоотчёт · Мощность линии записана'],
        ['Образец и серия', 'Способна ли основная линия стабильно повторять качество образца на вашем MOQ', 'Уточнить до аванса · Допуски'],
        ['Сырьё и входной QC', 'Хранение материалов, журналы входного контроля, разделение партий', 'Проверено · Спецификация приложена'],
        ['Упаковка и склад', 'Защита от влаги, штабелирование коробов, зона маркировки и погрузки', 'Проверено · Замечания по хранению'],
      ],
      footerNote: 'По итогам визита вы получаете фото с отметкой времени, видео из цеха и письменное резюме по всем пунктам.',
    },
    qc: {
      heading: '03 · Предотгрузочный отчёт QC (формат)',
      scopeNote: 'Проводится до перевода финального остатка поставщику',
      columns: ['Узел инспекции', 'Стандарт и метод проверки', 'Формат заключения'],
      rows: [
        ['Пересчёт партии и коробов', '100% сверка готовых коробов с упаковочным листом заказа', 'Принято / Сходится · Точный счёт'],
        ['Выборка по AQL 2.5', 'Случайная выборка по ISO 2859-1 (Критич.: 0 · Крупн.: AQL 2.5 · Мелк.: 4.0)', 'Таблица дефектов · Разбивка по уровням'],
        ['Габариты и вес', 'Замеры массы единицы, ключевых допусков и объёма CBM короба', 'Измерено · В пределах допуска'],
        ['Дроп-тест и штрихкоды', 'Тест падения мастер-короба, внутренняя защита, скан UPC/FNSKU', 'Пройдено · Коды читаются'],
        ['Маркировка и происхождение', 'Проверка Made in China, предупреждений и транспортных меток', 'Задержать / Доработать при пропуске'],
      ],
      footerNote: 'Вы видите фото дефектов, точные цифры и чёткий статус — Принять, Доработать или Перепроверить — до финального платежа.',
    },
    ctaTitle: 'Нужен такой комплект отчётов под ваш товар?',
    ctaCopy: 'Пришлите описание товара, объём и страну назначения. Предложим формат работы: сопровождение от 5% или выезд за $150/день.',
    ctaBrief: 'Создать бриф проекта',
    ctaWhatsapp: 'WhatsApp +86 190 0200 9100',
    ctaEmail: 'Email captain@sourcingally.com',
  },
  tr: {
    eyebrow: 'TESLİMATLARINIZ NASIL GÖRÜNÜR',
    title: 'Ön ödeme yapmadan veya bakiye göndermeden önce net yazılı çıktılar.',
    intro: 'Aşağıda tedarikçileri kıyaslarken, fabrikayı yerinde denetlerken ve yükleme öncesi kolileri kontrol ederken kullandığımız gerçek belge yapısı yer alır. Yalnızca format önizlemesidir; her proje kendi ürün teknik şartına göre hazırlanır.',
    badge: 'FORMAT ÖNİZLEMESİ · ÖRNEK YAPI',
    disclaimer: 'Örnek şablon yapısıdır (uydurma müşteri verisi içermez). Sourcing Ally üzerinden yönetilen siparişlerde komisyon %5’ten başlar; bağımsız fabrika ziyaretleri günlük $150’dır.',
    tabs: [
      { id: 'matrix', number: '01', label: 'Tedarikçi Kıyaslama Matrisi', sublabel: '3+ teklifi aynı kriterlerle karşılaştırın' },
      { id: 'audit', number: '02', label: 'Fabrika Ziyareti Kontrol Listesi', sublabel: 'Ön ödeme öncesi sahadan kanıt' },
      { id: 'qc', number: '03', label: 'Sevkiyat Öncesi QC Raporu', sublabel: 'Son ödeme öncesi AQL 2.5 kontrolü' },
    ],
    matrix: {
      heading: '01 · Tedarikçi Kısa Liste Matrisi (Örnek Format)',
      scopeNote: 'İlk tedarik araştırmasında teslim edilir (%5+ yönetilen siparişlere dahildir)',
      columns: ['Değerlendirme Kriteri', 'Tedarikçi A · Doğrudan Fabrika', 'Tedarikçi B · Uzman OEM', 'Tedarikçi C · Aracı Firma (Uyarı)'],
      rows: [
        ['Firma Tipi ve Şehir', 'Üretici · Dongguan, Guangdong', 'OEM Montaj · Shenzhen, Guangdong', 'Ticaret aracısı · Adres doğrulanmadı'],
        ['MOQ ve FOB Birim Bazı', '500 adet · Kademeli fiyatlar kayıtlı', '1.000 adet · 2.500 adette fiyat kırılımı', '300 adet · Aracı kârı + doğrudan QC yok'],
        ['Kalıp ve Ambalaj', 'Mevcut kalıp + özel iç seperatör/kutu', 'Özel logo plakası + barkodlu perakende kutu', 'Yalnızca standart koli; özel baskı yok'],
        ['Numune / Seri Süresi', '7–10 gün numune · 25–30 gün seri', '10–12 gün numune · 30–35 gün seri', '14 gün numune · Alt üretici belirsiz'],
        ['Doğrulama Notları', 'Lisans ve ihracat kapsamı eşleşti', 'Kendi üretim hattı doğrulandı; net teknik detay', 'Gerçek üretici açıklanana kadar elendi'],
      ],
      footerNote: 'Hangi fabrikadan numune isteneceğine karar vermeniz için karşılaştırmalı maliyet, kalıp şartı, termin ve risk notlarını alırsınız.',
    },
    audit: {
      heading: '02 · Fabrika Denetimi ve Ziyaret Kontrol Listesi (Format)',
      scopeNote: 'Bağımsız $150/gün ziyaret veya %5+ yönetilen kapsam içinde sunulur',
      columns: ['Sahadaki Kontrol Noktası', 'Üretim Alanında Doğrulananlar', 'Kaydedilen Çıktı'],
      rows: [
        ['Lisans ve İhracat Kapsamı', 'Birleşik Sosyal Kredi Kodu, kayıtlı adres ile fabrika kapısı uyumu, ihracat yetkisi', 'Doğrulandı · Lisans ve giriş fotoğrafı'],
        ['Üretim Hattı ve Ekipman', 'Aktif makineler, montaj akışı, kalıp mülkiyeti ve olası darboğazlar', 'Fotoğraf Kaydı · Hat kapasitesi not edildi'],
        ['Numune vs. Seri Uyumluluğu', 'Numune odasındaki işçiliğin hedef MOQ seviyesinde korunup korunamayacağı', 'Ön Ödeme Öncesi Teyit · Tolerans notu'],
        ['Hammadde ve Giriş QC', 'Hammadde depolama, giriş kalite kayıtları ve parti ayrımı', 'Kontrol Edildi · Malzeme föyü eklendi'],
        ['Ambalaj ve Depo Alanı', 'Nem koruması, koli istifleme, etiketleme alanı ve yükleme rampası', 'Doğrulandı · Depo ve koli notları'],
      ],
      footerNote: 'Her ziyaret zaman damgalı fotoğraflar, hat videoları ve geçen/açıklama bekleyen noktaların yazılı özetini üretir.',
    },
    qc: {
      heading: '03 · Sevkiyat Öncesi QC Muayene Raporu (Format)',
      scopeNote: 'Tedarikçiye kalan bakiye ödenmeden önce tamamlanır',
      columns: ['Muayene Noktası', 'Standart ve Kontrol Yöntemi', 'Örnek Karar Formatı'],
      rows: [
        ['Parti ve Koli Sayımı', 'Hazır paletlerdeki kolilerin PO çeki listesiyle %100 karşılaştırılması', 'Geçti / Eşleşti · Tam koli adedi'],
        ['AQL 2.5 Kusur Kontrolü', 'ISO 2859-1 rastgele örnekleme (Kritik: 0 · Majör: AQL 2.5 · Minör: AQL 4.0)', 'Kusur Tablosu · Seviyelere göre sayım'],
        ['Ölçü ve Ağırlık', 'Birim ağırlık, kritik ölçüler ve ana koli CBM hacim ölçümü', 'Ölçüldü · Onaylı tolerans aralığında'],
        ['Düşme Testi ve Barkod', 'Koli düşme kontrolü, iç koruma ve UPC/FNSKU barkod okuma testi', 'Geçti · Okunabilir ve sevke hazır'],
        ['Etiket ve Menşe İşaretleri', 'Made in China ibaresi, uyarılar ve ana koli sevkiyat işaretleri', 'Eksik etikette Beklet / Yeniden İşle'],
      ],
      footerNote: 'Bakiye ödemesi öncesi kusur fotoğraflarını, net adetleri ve açık öneriyi (Onay / Düzeltme / Yeniden Muayene) görürsünüz.',
    },
    ctaTitle: 'Bu yapının kendi ürününüz için hazırlanmasını ister misiniz?',
    ctaCopy: 'Ürününüzü, tahmini adedi ve hedef pazarı paylaşın. %5+ yönetilen tedarik veya $150/gün ziyaret kapsamıyla sonraki adımı iletelim.',
    ctaBrief: 'Proje özetinizi oluşturun',
    ctaWhatsapp: 'WhatsApp +86 190 0200 9100',
    ctaEmail: 'E-posta captain@sourcingally.com',
  },
  fr: {
    eyebrow: 'À QUOI RESSEMBLENT VOS LIVRABLES',
    title: 'Des documents écrits clairs avant tout acompte ou règlement du solde.',
    intro: 'Voici la structure exacte utilisée pour comparer les fournisseurs, auditer une usine sur place et inspecter les cartons finis avant expédition. Aperçu de format uniquement : chaque mission réelle s’adapte à votre produit.',
    badge: 'APERÇU DE FORMAT · STRUCTURE TYPE',
    disclaimer: 'Exemple illustratif de format (aucune statistique client inventée). Commande gérée dès 5 % via Sourcing Ally ; visite d’usine indépendante à 150 $/jour.',
    tabs: [
      { id: 'matrix', number: '01', label: 'Matrice Fournisseurs', sublabel: 'Comparer 3+ devis à périmètre égal' },
      { id: 'audit', number: '02', label: 'Checklist Audit Usine', sublabel: 'Preuves sur place avant acompte' },
      { id: 'qc', number: '03', label: 'Rapport QC Pré-Expédition', sublabel: 'Contrôle AQL 2.5 avant solde final' },
    ],
    matrix: {
      heading: '01 · Matrice de Présélection Fournisseurs (Format Type)',
      scopeNote: 'Livrée dès la recherche initiale (incluse dans les commandes gérées dès 5 %)',
      columns: ['Critère d’Évaluation', 'Fournisseur A · Usine Directe', 'Fournisseur B · OEM Spécialisé', 'Fournisseur C · Négoce (Alerte)'],
      rows: [
        ['Type et Ville', 'Fabricant · Dongguan, Guangdong', 'Assembleur OEM · Shenzhen, Guangdong', 'Intermédiaire · Adresse non vérifiée'],
        ['MOQ et Base FOB', '500 pcs · Paliers de prix documentés', '1 000 pcs · Palier volume dès 2 500 pcs', '300 pcs · Marge ajoutée + sans QC direct'],
        ['Outillage & Packaging', 'Moule existant + insert / découpe dédiée', 'Plaque logo + boîte code-barres retail', 'Carton standard ; refuse l’impression'],
        ['Délai Échantillon / Série', '7–10 j échantillon · 25–30 j série', '10–12 j échantillon · 30–35 j série', '14 j échantillon · Sous-traitant flou'],
        ['Notes de Vérification', 'Licence et capacité export vérifiées', 'Ligne interne confirmée ; specs claires', 'Écarté tant que l’usine reste cachée'],
      ],
      footerNote: 'Vous recevez coûts comparés, conditions d’outillage, délais et signaux d’alerte pour choisir à qui commander un échantillon.',
    },
    audit: {
      heading: '02 · Checklist d’Audit & Visite d’Usine (Format Type)',
      scopeNote: 'Proposée à 150 $/jour en visite indépendante ou incluse dans le suivi dès 5 %',
      columns: ['Point de Contrôle sur Place', 'Ce que Nous Vérifions dans l’Atelier', 'Preuve Enregistrée'],
      rows: [
        ['Licence & Portée Export', 'Code social unifié, adresse légale vs portail d’usine, capacité export', 'Vérifié · Photo licence et façade'],
        ['Ligne & Équipements', 'Machines actives, chaîne d’assemblage, propriété des moules, goulots', 'Journal Photo · Capacité relevée'],
        ['Échantillon vs Série', 'Capacité à reproduire la qualité de l’échantillon au MOQ visé', 'À confirmer avant acompte · Tolérances'],
        ['Matières & QC Entrant', 'Stockage des matières premières, contrôles d’entrée, traçabilité lots', 'Vérifié · Fiche matière jointe'],
        ['Emballage & Entrepôt', 'Protection humidité, palettisation, zone d’étiquetage et quai de chargement', 'Vérifié · Notes entrepôt et cartons'],
      ],
      footerNote: 'Chaque visite fournit photos horodatées, vidéos de l’atelier et synthèse écrite des points conformes ou à clarifier.',
    },
    qc: {
      heading: '03 · Rapport d’Inspection QC Pré-Expédition (Format Type)',
      scopeNote: 'Réalisé avant de libérer le solde final au fournisseur',
      columns: ['Point d’Inspection', 'Norme & Méthode de Contrôle', 'Format de Décision'],
      rows: [
        ['Comptage Lot & Cartons', 'Comptage 100 % des cartons face à la liste de colisage du PO', 'Conforme · Décompte exact relevé'],
        ['Défauts AQL 2.5', 'Échantillonnage ISO 2859-1 (Critique : 0 · Majeur : AQL 2.5 · Mineur : 4.0)', 'Tableau Défauts · Décompte par niveau'],
        ['Dimensions & Poids', 'Poids unitaire, tolérances clés et volume CBM du carton master', 'Mesuré · Dans la tolérance convenue'],
        ['Test de Chute & Code-Barres', 'Test de chute carton, calage interne et scan UPC/FNSKU', 'Conforme · Lisible et prêt au transit'],
        ['Marquages & Origine', 'Mention Made in China, avertissements et marquages carton master', 'Bloquer / Reprendre si étiquette absente'],
      ],
      footerNote: 'Vous consultez les photos de défauts, les relevés exacts et la recommandation — Valider, Reprendre ou Réinspecter — avant de solder.',
    },
    ctaTitle: 'Vous voulez cette structure adaptée à votre produit ?',
    ctaCopy: 'Partagez votre produit, la quantité visée et le marché de destination. Nous répondons avec les prochaines étapes (gestion dès 5 % ou visite à 150 $/jour).',
    ctaBrief: 'Créer votre brief projet',
    ctaWhatsapp: 'WhatsApp +86 190 0200 9100',
    ctaEmail: 'Email captain@sourcingally.com',
  },
  ja: {
    eyebrow: 'ご提供する成果物のイメージ',
    title: '前払い金や残金支払いの前に、明確な書面レポートを確認できます。',
    intro: '以下は、サプライヤー比較・工場現地視察・出荷前検品で実際に使用する書面フォーマットの例です。形式イメージのみであり、実際の案件は貴社製品の仕様に合わせて作成します。',
    badge: 'フォーマット例 · 成果物構成',
    disclaimer: '構成イメージのサンプルです（架空の顧客実績は掲載していません）。当社経由の発注は手数料5%〜、独立工場訪問サポートは1日$150です。',
    tabs: [
      { id: 'matrix', number: '01', label: 'サプライヤー比較表', sublabel: '3社以上の見積りを同条件で比較' },
      { id: 'audit', number: '02', label: '工場監査チェックリスト', sublabel: '入金前の現地確認記録' },
      { id: 'qc', number: '03', label: '出荷前QC検品レポート', sublabel: '残金支払い前のAQL 2.5検査' },
    ],
    matrix: {
      heading: '01 · サプライヤー比較マトリクス（フォーマット例）',
      scopeNote: '初期調査フェーズで提出（5%〜の管理発注に含まれます）',
      columns: ['評価項目', '候補A · 直接工場', '候補B · OEM専門工場', '候補C · 商社（要注意）'],
      rows: [
        ['業態・所在地', '製造工場 · 広東省東莞市', 'OEM組立 · 広東省深セン市', '仲介商社 · 実住所未確認'],
        ['MOQ・FOB単価条件', '500個 · 数量別見積りを記録', '1,000個 · 2,500個以上で単価調整', '300個 · 中間マージン＋直接QC不可'],
        ['金型・パッケージ', '既存金型＋専用中仕切り対応', 'ロゴ版＋小売バーコード箱対応', '既製箱のみ・特注印刷に非対応'],
        ['サンプル・量産納期', 'サンプル7–10日 · 量産25–30日', 'サンプル10–12日 · 量産30–35日', 'サンプル14日 · 下請工場が不明'],
        ['確認メモ', '営業許可・輸出範囲の一致を確認', '自社組立ライン確認済・仕様明確', '実工場開示まで候補から除外'],
      ],
      footerNote: '単価条件、金型条件、リードタイム、注意点を横並びで整理し、サンプル依頼先の判断材料をお渡しします。',
    },
    audit: {
      heading: '02 · 工場監査・訪問チェックリスト（フォーマット例）',
      scopeNote: '1日$150の独立訪問、または5%〜の管理発注内で実施',
      columns: ['現地確認項目', '工場フロアで確認する内容', '記録される成果物'],
      rows: [
        ['営業許可・輸出資格', '統一社会信用コード、登記住所と工場入口の一致、直接輸出対応', '確認済 · 許可証と入口写真を記録'],
        ['生産ライン・設備', '稼働中の設備、組立工程、金型所有権、ボトルネックの有無', '写真ログ · 生産能力を記録'],
        ['サンプルと量産の差', '試作室レベルの品質を目標MOQの量産でも安定維持できるか', '入金前に確認 · 公差メモを記録'],
        ['原材料・受入検査', '原材料の保管状況、受入検査記録、ロット区分の管理状態', '確認済 · 材料仕様シート添付'],
        ['梱包・保管倉庫', '防湿対策、完成カートン積み付け、表示作業エリアと出荷ドック', '確認済 · 保管・カートン記録'],
      ],
      footerNote: '各訪問では日時入り写真、工場内動画、合格項目と要確認事項の書面サマリーをご提出します。',
    },
    qc: {
      heading: '03 · 出荷前QC検品レポート（フォーマット例）',
      scopeNote: 'サプライヤーへの残金支払い前に実施',
      columns: ['検査項目', '基準および検査方法', '判定フォーマット'],
      rows: [
        ['数量・カートン数照合', '完成パレットのカートン全数をPOパッキングリストと照合', '合格 / 一致 · 実数カウント記録'],
        ['AQL 2.5 外観・機能検査', 'ISO 2859-1抜取（致命: 0 · 重欠点: AQL 2.5 · 軽欠点: 4.0）', '欠点一覧表 · ランク別集計'],
        ['寸法・重量測定', '製品単体重量、主要寸法公差、外箱CBMの実測確認', '実測済 · 合意公差範囲内'],
        ['落下試験・バーコード', '外箱落下チェック、内装保護確認、UPC/FNSKUスキャン確認', '合格 · 読取可・輸送耐性確認'],
        ['表示・原産国マーク', 'Made in China表記、警告文、外箱シッピングマークの確認', '表示欠落時は保留／手直し指示'],
      ],
      footerNote: '残金送金前に、不良箇所の写真・実測数・明確な判定（合格／手直し／再検査）をご確認いただけます。',
    },
    ctaTitle: '貴社製品向けにこの構成で進めませんか？',
    ctaCopy: '製品内容、予定数量、仕向地をお知らせください。5%〜の管理発注または1日$150の工場訪問にて最適な進め方をご案内します。',
    ctaBrief: 'プロジェクトブリーフを作成',
    ctaWhatsapp: 'WhatsApp +86 190 0200 9100',
    ctaEmail: 'メール captain@sourcingally.com',
  },
  de: {
    eyebrow: 'SO SEHEN IHRE ERGEBNISSE AUS',
    title: 'Klare schriftliche Nachweise, bevor Sie anzahlen oder den Restbetrag freigeben.',
    intro: 'Unten sehen Sie die genaue Struktur unserer Lieferantenvergleiche, Fabrik-Audits vor Ort und Vorab-Qualitätskontrollen vor Versand. Reine Formatvorschau: Jedes reale Projekt richtet sich nach Ihrer Produktspezifikation.',
    badge: 'FORMATVORSCHAU · MUSTERSTRUKTUR',
    disclaimer: 'Beispielhafte Berichtsstruktur (keine erfundenen Kundendaten). Verwaltete Beschaffung ab 5 % über Sourcing Ally; unabhängige Fabrikbesuche $150/Tag.',
    tabs: [
      { id: 'matrix', number: '01', label: 'Lieferanten-Matrix', sublabel: '3+ Angebote direkt vergleichen' },
      { id: 'audit', number: '02', label: 'Fabrik-Audit-Checkliste', sublabel: 'Vor-Ort-Belege vor Anzahlung' },
      { id: 'qc', number: '03', label: 'QC-Bericht vor Versand', sublabel: 'AQL-2.5-Prüfung vor Restzahlung' },
    ],
    matrix: {
      heading: '01 · Lieferanten-Shortlist-Matrix (Formatbeispiel)',
      scopeNote: 'In der ersten Beschaffungsphase geliefert (bei Aufträgen ab 5 % enthalten)',
      columns: ['Bewertungskriterium', 'Lieferant A · Direkte Fabrik', 'Lieferant B · OEM-Spezialist', 'Lieferant C · Händler (Hinweis)'],
      rows: [
        ['Typ & Standort', 'Hersteller · Dongguan, Guangdong', 'OEM-Montage · Shenzhen, Guangdong', 'Handelsmittler · Adresse ungeprüft'],
        ['MOQ & FOB-Basis', '500 Stk. · Preisstaffeln dokumentiert', '1.000 Stk. · Staffel ab 2.500 Stk.', '300 Stk. · Aufschlag + kein direktes QC'],
        ['Werkzeuge & Verpackung', 'Vorhandene Form + eigenes Inlay', 'Logodruckplatte + Barcode-Verkaufsbox', 'Nur Standardkarton; kein Eigendruck'],
        ['Muster- & Serienzeit', '7–10 Tage Muster · 25–30 Tage Serie', '10–12 Tage Muster · 30–35 Tage Serie', '14 Tage Muster · Unterlieferant offen'],
        ['Prüfhinweise', 'Lizenz & Exportumfang abgeglichen', 'Eigene Montagelinie bestätigt', 'Ausgeschlossen bis Fabrik offengelegt'],
      ],
      footerNote: 'Sie erhalten vergleichbare Stückkosten, Werkzeugkonditionen, Lieferzeiten und Warnsignale für Ihre Musterentscheidung.',
    },
    audit: {
      heading: '02 · Fabrik-Audit- & Besuchs-Checkliste (Format)',
      scopeNote: 'Als unabhängiger Tageseinsatz für $150/Tag oder im 5%+-Auftrag',
      columns: ['Prüfpunkt vor Ort', 'Was wir in der Halle prüfen', 'Dokumentiertes Ergebnis'],
      rows: [
        ['Lizenz & Exportrecht', 'Einheitlicher Registercode, registrierte Adresse vs. Werkstor, Exportumfang', 'Geprüft · Lizenz- & Torfoto abgeglichen'],
        ['Linie & Maschinen', 'Laufende Anlagen, Montageablauf, Werkzeugeigentum, Engpässe', 'Fotoprotokoll · Linienkapazität notiert'],
        ['Muster vs. Serie', 'Ob die Musterqualität bei Ihrem Ziel-MOQ stabil reproduzierbar ist', 'Vor Anzahlung klären · Toleranznotiz'],
        ['Wareneingang & Material', 'Rohstofflagerung, Eingangsprüfung und Chargentrennung', 'Geprüft · Materialblatt beigefügt'],
        ['Verpackung & Lager', 'Feuchtigkeitsschutz, Kartonstapelung, Etikettierbereich, Laderampe', 'Geprüft · Lager- & Kartonhinweise'],
      ],
      footerNote: 'Jeder Besuch liefert datierte Fotos, Hallenvideos und eine schriftliche Auswertung bestandener und offener Punkte.',
    },
    qc: {
      heading: '03 · Vorab-QC-Inspektionsbericht vor Versand (Format)',
      scopeNote: 'Durchgeführt vor Freigabe der Restzahlung an den Lieferanten',
      columns: ['Inspektionspunkt', 'Standard & Prüfmethode', 'Ergebnisformat'],
      rows: [
        ['Mengen- & Kartonzählung', '100 % Zählung aller fertigen Kartons gegen die PO-Packliste', 'Bestanden / Stimmt · Exakte Stückzahl'],
        ['AQL 2.5 Sicht & Funktion', 'Stichprobe nach ISO 2859-1 (Kritisch: 0 · Hauptfehler: AQL 2.5 · Neben: 4.0)', 'Fehlertabelle · Auswertung nach Klasse'],
        ['Maße & Gewicht', 'Stückgewicht, Haupttoleranzen und Karton-CBM vor Ort gemessen', 'Gemessen · Im vereinbarten Bereich'],
        ['Falltest & Barcode-Scan', 'Karton-Falltest, Innenpolsterung und UPC/FNSKU-Scantest', 'Bestanden · Lesbar & versandbereit'],
        ['Kennzeichnung & Herkunft', 'Made in China, Warnhinweise und Umkarton-Markierungen geprüft', 'Sperren / Nacharbeiten bei Fehlern'],
      ],
      footerNote: 'Sie sehen Fehlerfotos, exakte Zählungen und eine klare Empfehlung — Freigabe, Nacharbeit oder Nachprüfung — vor der Schlusszahlung.',
    },
    ctaTitle: 'Möchten Sie diese Struktur für Ihr Produkt nutzen?',
    ctaCopy: 'Senden Sie Produkt, geplante Stückzahl und Zielmarkt. Wir antworten mit den nächsten Schritten im 5%+-Modell oder als $150/Tag-Besuch.',
    ctaBrief: 'Projekt-Briefing erstellen',
    ctaWhatsapp: 'WhatsApp +86 190 0200 9100',
    ctaEmail: 'E-Mail captain@sourcingally.com',
  },
  ar: {
    eyebrow: 'شكل مخرجات العمل التي تستلمها',
    title: 'تقارير مكتوبة واضحة قبل دفع العربون أو تحويل الدفعة النهائية.',
    intro: 'فيما يلي البنية الفعلية التي نستخدمها عند مقارنة الموردين، وفحص المصنع ميدانياً، وتدقيق الكراتين الجاهزة قبل الشحن. هذه معاينة للشكل فقط؛ ويُبنى كل ملف فعلي وفق مواصفات منتجك.',
    badge: 'معاينة الشكل · نموذج الهيكلة',
    disclaimer: 'نموذج توضيحي للشكل فقط (دون أرقام عملاء مختلقة). تبدأ عمولة الإدارة عبر Sourcing Ally من 5%، وتبلغ الزيارة المستقلة للمصنع 150 دولاراً في اليوم.',
    tabs: [
      { id: 'matrix', number: '01', label: 'مصفوفة مقارنة الموردين', sublabel: 'مقارنة 3+ عروض وفق معايير موحدة' },
      { id: 'audit', number: '02', label: 'قائمة تدقيق المصنع', sublabel: 'أدلة ميدانية قبل دفع العربون' },
      { id: 'qc', number: '03', label: 'تقرير الفحص قبل الشحن', sublabel: 'فحص AQL 2.5 قبل سداد الرصيد' },
    ],
    matrix: {
      heading: '01 · مصفوفة القائمة المختصرة للموردين (نموذج الشكل)',
      scopeNote: 'تُسلّم في مرحلة البحث الأولي (مشمولة في الطلبات المُدارة من 5%+)',
      columns: ['معيار التقييم', 'المورد A · مصنع مباشر', 'المورد B · مصنع OEM متخصص', 'المورد C · شركة تجارية (تنبيه)'],
      rows: [
        ['النوع والمدينة', 'مصنع · دونغقوان، قوانغدونغ', 'تجميع OEM · شنتشن، قوانغدونغ', 'وسيط تجاري · عنوان غير موثق'],
        ['الحد الأدنى وسعر FOB', '500 قطعة · شرائح الأسعار موثقة', '1,000 قطعة · خصم عند 2,500 قطعة', '300 قطعة · هامش إضافي دون فحص مباشر'],
        ['القوالب والتغليف', 'قالب متوفر + بطانة وعلبة مخصصة', 'لوحة شعار خاصة + علبة بباركود بيع', 'كرتون قياسي فقط دون طباعة خاصة'],
        ['مدة العينة والإنتاج', '7–10 أيام عينة · 25–30 يوماً إنتاج', '10–12 يوماً عينة · 30–35 يوماً إنتاج', '14 يوماً عينة · مصنع فرعي غير مؤكد'],
        ['ملاحظات التحقق', 'تطابق الرخصة ونطاق التصدير موثق', 'خط تجميع داخلي مؤكد ومواصفات واضحة', 'مستبعد لحين الإفصاح عن المصنع الفعلي'],
      ],
      footerNote: 'تستلم مقارنة متكاملة للأسعار وشروط القوالب والمدد والملاحظات لتقرر أي مصنع يستحق طلب عينة.',
    },
    audit: {
      heading: '02 · قائمة فحص وزيارة المصنع (نموذج الشكل)',
      scopeNote: 'متاحة كزيارة مستقلة بـ 150$/يوم أو ضمن نطاق الطلبات المُدارة من 5%+',
      columns: ['نقطة التحقق الميدانية', 'ما نفحصه داخل المصنع', 'المخرجات الموثقة'],
      rows: [
        ['الرخصة ونطاق التصدير', 'الرمز الائتماني الموحد، مطابقة العنوان المسجل لبوابة المصنع، أهلية التصدير', 'موثق · صورة الرخصة والمدخل'],
        ['خط الإنتاج والمعدات', 'الآلات العاملة، تسلسل التجميع، ملكية القوالب، ونقاط الاختناق', 'سجل صور · توثيق الطاقة الإنتاجية'],
        ['العينة مقابل الإنتاج الكمي', 'هل يمكن تكرار جودة العينة بثبات عند الحد الأدنى لطلبك', 'يُحسم قبل العربون · ملاحظات التفاوت'],
        ['المواد الخام وفحص الدخول', 'تخزين المواد الخام، سجلات الفحص الأولي، وفصل الدفعات', 'تم الفحص · إرفاق مواصفات المواد'],
        ['التغليف والمستودع', 'الحماية من الرطوبة، تكديس الكراتين، منطقة الملصقات ورصيف التحميل', 'موثق · ملاحظات التخزين والكرتون'],
      ],
      footerNote: 'كل زيارة تنتج صوراً مؤرخة ومقاطع فيديو من أرض المصنع وملخصاً مكتوباً لما اجتاز الفحص وما يحتاج إلى توضيح.',
    },
    qc: {
      heading: '03 · تقرير فحص الجودة قبل الشحن QC (نموذج الشكل)',
      scopeNote: 'يُنفَّذ قبل تحويل الدفعة النهائية للمورد',
      columns: ['نقطة الفحص', 'المعيار وطريقة التحقق', 'صيغة القرار النهائي'],
      rows: [
        ['عدّ الدفعة والكراتين', 'مطابقة 100% للكراتين الجاهزة مع قائمة التعبئة في أمر الشراء', 'مطابق · توثيق العدد الدقيق'],
        ['عيوب الشكل والأداء AQL 2.5', 'سحب عشوائي وفق ISO 2859-1 (حرج: 0 · رئيسي: AQL 2.5 · ثانوي: 4.0)', 'جدول العيوب · تفصيل حسب الدرجة'],
        ['الأبعاد والأوزان', 'قياس وزن القطعة والتفاوتات الأساسية وحجم CBM للكرتون الرئيسي', 'تم القياس · ضمن النطاق المتفق عليه'],
        ['اختبار السقوط والباركود', 'اختبار سقوط الكرتون والحماية الداخلية ومسح رموز UPC/FNSKU', 'ناجح · قابل للمسح وجاهز للشحن'],
        ['الملصقات وبلد المنشأ', 'التحقق من علامة Made in China والتحذيرات وعلامات الشحن الخارجية', 'إيقاف / إعادة عمل عند نقص أي ملصق'],
      ],
      footerNote: 'ترى صور العيوب والأرقام الدقيقة والتوصية الصريحة — اعتماد أو تعديل أو إعادة فحص — قبل دفع الرصيد المتبقي.',
    },
    ctaTitle: 'هل تريد تجهيز هذا الملف لمنتجك؟',
    ctaCopy: 'شاركنا نوع المنتج والكمية المستهدفة وسوق الوجهة، وسنرد بالخطوة التالية المناسبة ضمن خدمة 5%+ أو زيارة المصنع بـ 150$/يوم.',
    ctaBrief: 'أنشئ ملخص مشروعك',
    ctaWhatsapp: 'واتساب +86 190 0200 9100',
    ctaEmail: 'البريد captain@sourcingally.com',
  },
  id: {
    eyebrow: 'SEPERTI APA HASIL LAPORAN ANDA',
    title: 'Dokumen tertulis yang jelas sebelum membayar deposit atau melunasi saldo.',
    intro: 'Berikut struktur persis yang kami pakai saat membandingkan pemasok, mengaudit pabrik di lokasi, dan memeriksa karton jadi sebelum pengapalan. Pratinjau format saja: setiap proyek nyata disusun sesuai spesifikasi produk Anda.',
    badge: 'PRATINJAU FORMAT · STRUKTUR CONTOH',
    disclaimer: 'Contoh struktur format (tanpa angka klien fiktif). Layanan terkelola mulai 5% melalui Sourcing Ally; kunjungan pabrik independen $150/hari.',
    tabs: [
      { id: 'matrix', number: '01', label: 'Matriks Pemasok', sublabel: 'Bandingkan 3+ penawaran secara setara' },
      { id: 'audit', number: '02', label: 'Checklist Audit Pabrik', sublabel: 'Bukti lapangan sebelum deposit' },
      { id: 'qc', number: '03', label: 'Laporan QC Pra-Kirim', sublabel: 'Cek AQL 2.5 sebelum pelunasan' },
    ],
    matrix: {
      heading: '01 · Matriks Daftar Pendek Pemasok (Format Contoh)',
      scopeNote: 'Diserahkan pada tahap awal pencarian (termasuk dalam pesanan 5%+)',
      columns: ['Kriteria Evaluasi', 'Pemasok A · Pabrik Langsung', 'Pemasok B · OEM Spesialis', 'Pemasok C · Trading (Waspada)'],
      rows: [
        ['Tipe & Kota', 'Pabrikan · Dongguan, Guangdong', 'Perakit OEM · Shenzhen, Guangdong', 'Perantara dagang · Alamat belum diverifikasi'],
        ['MOQ & Basis FOB', '500 pcs · Tingkat harga terdokumentasi', '1.000 pcs · Potongan harga di 2.500 pcs', '300 pcs · Markup + tanpa QC langsung'],
        ['Cetakan & Kemasan', 'Cetakan ada + sisipan / dieline khusus', 'Pelat logo + kotak ritel barcode', 'Hanya karton stok; menolak cetak khusus'],
        ['Waktu Sampel / Massal', '7–10 hari sampel · 25–30 hari massal', '10–12 hari sampel · 30–35 hari massal', '14 hari sampel · Sub-pabrik belum jelas'],
        ['Catatan Verifikasi', 'Izin usaha & ekspor cocok; foto tercatat', 'Lini perakitan internal terkonfirmasi', 'Dikeluarkan hingga pabrik asli dibuka'],
      ],
      footerNote: 'Anda mendapat perbandingan biaya unit, syarat cetakan, waktu produksi, dan catatan risiko untuk memilih pabrik pembuat sampel.',
    },
    audit: {
      heading: '02 · Checklist Audit & Kunjungan Pabrik (Format Contoh)',
      scopeNote: 'Tersedia sebagai kunjungan independen $150/hari atau bagian dari paket 5%+',
      columns: ['Titik Cek di Lapangan', 'Apa yang Kami Verifikasi di Lantai Pabrik', 'Output Tercatat'],
      rows: [
        ['Izin & Ruang Lingkup Ekspor', 'Kode kredit sosial, alamat terdaftar vs gerbang pabrik, izin ekspor', 'Terverifikasi · Foto izin & gerbang cocok'],
        ['Lini Produksi & Mesin', 'Mesin aktif, alur perakitan, kepemilikan cetakan, dan titik hambatan', 'Log Foto · Kapasitas lini dicatat'],
        ['Sampel vs Produksi Massal', 'Apakah kualitas ruang sampel dapat diulang konsisten pada MOQ Anda', 'Pastikan Sebelum Deposit · Catatan toleransi'],
        ['Bahan Baku & QC Masuk', 'Penyimpanan material, catatan cek bahan masuk, pemisahan batch', 'Diperiksa · Lembar spek material dilampirkan'],
        ['Kemasan & Gudang', 'Perlindungan lembap, tumpukan karton, area label, dan dermaga muat', 'Terverifikasi · Catatan gudang & karton'],
      ],
      footerNote: 'Setiap kunjungan menghasilkan foto berstempel waktu, video lantai produksi, dan ringkasan tertulis poin lolos serta poin klarifikasi.',
    },
    qc: {
      heading: '03 · Laporan Inspeksi QC Pra-Pengapalan (Format Contoh)',
      scopeNote: 'Diselesaikan sebelum pelunasan saldo akhir ke pemasok',
      columns: ['Titik Inspeksi', 'Standar & Metode Pemeriksaan', 'Format Keputusan'],
      rows: [
        ['Hitung Lot & Karton', 'Hitung 100% karton terhadap packing list PO di seluruh palet', 'Lolos / Cocok · Jumlah karton tercatat'],
        ['Cacat Visual & Fungsi AQL 2.5', 'Sampling acak ISO 2859-1 (Kritis: 0 · Mayor: AQL 2.5 · Minor: 4.0)', 'Tabel Cacat · Jumlah per tingkatan'],
        ['Dimensi & Berat', 'Berat unit, toleransi utama, dan volume CBM karton induk diukur', 'Terukur · Dalam batas spek yang disepakati'],
        ['Uji Jatuh & Scan Barcode', 'Cek jatuh karton, pelindung dalam, serta uji pindai UPC/FNSKU', 'Lolos · Terbaca & siap kirim'],
        ['Label & Tanda Asal', 'Label Made in China, teks peringatan, dan tanda karton induk dicek', 'Tahan / Perbaiki jika ada label kurang'],
      ],
      footerNote: 'Anda melihat foto cacat, hitungan persis, dan rekomendasi jelas — Lolos, Perbaiki, atau Inspeksi Ulang — sebelum membayar sisa saldo.',
    },
    ctaTitle: 'Ingin struktur ini dibuat khusus untuk produk Anda?',
    ctaCopy: 'Bagikan produk, perkiraan jumlah, dan negara tujuan Anda. Kami membalas dengan langkah konkret via model 5%+ atau kunjungan $150/hari.',
    ctaBrief: 'Buat brief proyek Anda',
    ctaWhatsapp: 'WhatsApp +86 190 0200 9100',
    ctaEmail: 'Email captain@sourcingally.com',
  },
  it: {
    eyebrow: 'COME SI PRESENTANO I TUOI DELIVERABLE',
    title: 'Documenti scritti chiari prima di versare acconti o saldare la fornitura.',
    intro: 'Ecco la struttura esatta che utilizziamo per confrontare i fornitori, ispezionare una fabbrica sul posto e controllare i cartoni finiti prima della spedizione. Anteprima di formato: ogni progetto reale viene costruito sulle specifiche del tuo prodotto.',
    badge: 'ANTEPRIMA FORMATO · STRUTTURA TIPO',
    disclaimer: 'Esempio illustrativo di formato (nessun dato cliente inventato). Sourcing gestito dal 5% tramite Sourcing Ally; visite indipendenti a $150/giorno.',
    tabs: [
      { id: 'matrix', number: '01', label: 'Matrice Fornitori', sublabel: 'Confronta 3+ offerte a parità di brief' },
      { id: 'audit', number: '02', label: 'Checklist Audit Fabbrica', sublabel: 'Prove sul posto prima dell’acconto' },
      { id: 'qc', number: '03', label: 'Report QC Pre-Spedizione', sublabel: 'Controllo AQL 2.5 prima del saldo' },
    ],
    matrix: {
      heading: '01 · Matrice Shortlist Fornitori (Formato Esempio)',
      scopeNote: 'Consegnata nella fase iniziale (inclusa negli ordini gestiti dal 5%)',
      columns: ['Criterio di Valutazione', 'Fornitore A · Fabbrica Diretta', 'Fornitore B · OEM Specializzato', 'Fornitore C · Trading (Avviso)'],
      rows: [
        ['Tipologia e Città', 'Produttore · Dongguan, Guangdong', 'Assemblatore OEM · Shenzhen, Guangdong', 'Intermediario · Indirizzo non verificato'],
        ['MOQ e Base FOB', '500 pz · Fasce prezzo documentate', '1.000 pz · Scaglione a 2.500 pz', '300 pz · Ricarico + nessun QC diretto'],
        ['Stampi e Imballaggio', 'Stampo esistente + inserto / fustella', 'Piastra logo + scatola barcode retail', 'Solo cartone standard; niente stampa'],
        ['Tempi Campione / Serie', '7–10 gg campione · 25–30 gg serie', '10–12 gg campione · 30–35 gg serie', '14 gg campione · Sub-fabbrica incerta'],
        ['Note di Verifica', 'Licenza e portata export verificate', 'Linea interna confermata; specs chiare', 'Escluso finché non dichiara la fabbrica'],
      ],
      footerNote: 'Ricevi costi comparabili, condizioni stampo, tempi di consegna e segnali di rischio per decidere a quale fabbrica ordinare il campione.',
    },
    audit: {
      heading: '02 · Checklist Audit & Visita in Fabbrica (Formato)',
      scopeNote: 'Disponibile come visita indipendente a $150/giorno o nei progetti dal 5%+',
      columns: ['Punto di Verifica sul Posto', 'Cosa Controlliamo in Reparto', 'Esito Registrato'],
      rows: [
        ['Licenza & Ambito Export', 'Codice sociale unificato, indirizzo legale vs ingresso reale, export diretto', 'Verificato · Foto licenza e ingresso'],
        ['Linea & Macchinari', 'Macchine attive, flusso assemblaggio, proprietà stampi e colli di bottiglia', 'Log Foto · Capacità linea annotata'],
        ['Campione vs Serie', 'Se la qualità del reparto campioni è ripetibile in modo stabile sul MOQ', 'Conferma prima dell’acconto · Tolleranze'],
        ['Materie Prime & QC Ingresso', 'Stoccaggio materiali, controlli in entrata e tracciabilità lotti', 'Controllato · Scheda materiali allegata'],
        ['Imballaggio & Magazzino', 'Protezione umidità, stoccaggio cartoni, area etichette e baia carico', 'Verificato · Note magazzino e cartoni'],
      ],
      footerNote: 'Ogni visita produce foto datate, video dei reparti e un riepilogo scritto di ciò che è conforme o richiede chiarimenti.',
    },
    qc: {
      heading: '03 · Report Ispezione QC Pre-Spedizione (Formato)',
      scopeNote: 'Eseguito prima di autorizzare il saldo finale al fornitore',
      columns: ['Punto di Ispezione', 'Standard & Metodo di Controllo', 'Formato dell’Esito'],
      rows: [
        ['Conteggio Lotto & Cartoni', 'Conteggio al 100% dei cartoni pronti rispetto alla packing list PO', 'Conforme / Corrisponde · Conteggio esatto'],
        ['Difetti Visivi AQL 2.5', 'Campionamento ISO 2859-1 (Critici: 0 · Maggiori: AQL 2.5 · Minori: 4.0)', 'Tabella Difetti · Conteggio per livello'],
        ['Dimensioni & Peso', 'Peso unitario, tolleranze chiave e volume CBM del cartone master', 'Misurato · Entro la tolleranza concordata'],
        ['Drop-Test & Scan Barcode', 'Prova caduta cartone, protezione interna e lettura UPC/FNSKU', 'Superato · Leggibile e pronto al trasporto'],
        ['Marcature & Origine', 'Marchio Made in China, avvertenze e sigle cartone master verificati', 'Fermare / Rilavorare se manca etichetta'],
      ],
      footerNote: 'Vedi foto dei difetti, conteggi precisi e raccomandazione chiara — Approvare, Rilavorare o Reispezionare — prima di pagare il saldo.',
    },
    ctaTitle: 'Vuoi questa struttura applicata al tuo prodotto?',
    ctaCopy: 'Condividi prodotto, quantità prevista e mercato di destinazione. Rispondiamo con i passi successivi nel modello 5%+ o visita da $150/giorno.',
    ctaBrief: 'Crea il brief di progetto',
    ctaWhatsapp: 'WhatsApp +86 190 0200 9100',
    ctaEmail: 'Email captain@sourcingally.com',
  },
};

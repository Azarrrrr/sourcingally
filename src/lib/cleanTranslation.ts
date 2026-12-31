export function cleanLocalizedString(text: string, lang: string): string {
  if (!text) return text;
  let out = text;

  if (lang === 'ja') {
    out = out
      .replace(/\|\s*ソーシング・アライ/g, '| Sourcing Ally')
      .replace(/ソーシング・アライの免責事項/g, 'Sourcing Ally 免責事項')
      .replace(/ソーシング・アライ/g, 'Sourcing Ally')
      .replace(/ソーシング・アリー/g, 'Sourcing Ally')
      .replace(/ソーシングアライ/g, 'Sourcing Ally');
  } else if (lang === 'de') {
    out = out
      .replace(/E-Mail-Sourcing-Verbündeter/gi, 'E-Mail an Sourcing Ally')
      .replace(/Sourcing[- ]Verbündeter/gi, 'Sourcing Ally');
  } else if (lang === 'ar') {
    out = out
      .replace(/ويستند مصادر الحليف فى شنتشن/g, 'يقع مقر Sourcing Ally في شنتشن')
      .replace(/ويستند حليف المصادر في شنتشن/g, 'يقع مقر Sourcing Ally في شنتشن')
      .replace(/عن مصادر الحليف/g, 'الخاص بـ Sourcing Ally')
      .replace(/ومصادر الحليف/g, 'وSourcing Ally')
      .replace(/ل[حمص]+ادر الحليف/g, 'لـ Sourcing Ally')
      .replace(/حليف المصادر|مصادر الحليف|حليف التوريد/g, 'Sourcing Ally')
      .replace(/موكز المخصصة/g, 'كميات الحد الأدنى للطلب (MOQ) المخصصة')
      .replace(/موكز/g, 'كميات الحد الأدنى للطلب (MOQ)')
      .replace(/(?<![\w\u0600-\u06FF])موك(?![\w\u0600-\u06FF])/g, 'الحد الأدنى للطلب (MOQ)');
  } else if (lang === 'id') {
    out = out
      .replace(/Sekutu Sumber Email/gi, 'Email Sourcing Ally')
      .replace(/Penafian Sumber Sekutu/gi, 'Penafian Sourcing Ally')
      .replace(/(?:Sumber Sekutu|Sekutu Sumber|Sumber Ally|Sekutu Pengadaan)/gi, 'Sourcing Ally');
  } else if (lang === 'it') {
    out = out
      .replace(/approvvigionamento di Ally/gi, 'Sourcing Ally')
      .replace(/Alleato di approvvigionamento/gi, 'Sourcing Ally')
      .replace(/Alleato di Sourcing/gi, 'Sourcing Ally');
  }

  return out;
}

export function cleanLocalizedDeep<T>(value: T, lang: string): T {
  if (typeof value === 'string') return cleanLocalizedString(value, lang) as T;
  if (Array.isArray(value)) return value.map((item) => cleanLocalizedDeep(item, lang)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, entry]) => [key, cleanLocalizedDeep(entry, lang)]),
    ) as T;
  }
  return value;
}

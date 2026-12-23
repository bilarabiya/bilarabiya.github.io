type Both = Record<'ar' | 'en', string>;

export const names: Record<string, Both> = {
  '\u200c': { ar: 'فاصل خفي', en: 'non joiner' },
  '\u200d': { ar: 'واصل خفي', en: 'joiner' },
  '\u200e': { ar: 'اتجاه لليسار', en: 'left to right' },
  '\u200f': { ar: 'اتجاه لليمين', en: 'right to left' },
  'ـ': { ar: 'تطويل', en: 'tatweel' },
  ' ': { ar: 'مسافة', en: 'space' },
  '\u064b': { ar: 'فتحتان', en: 'fathatan' },
  '\u064c': { ar: 'ضمتان', en: 'dammatan' },
  '\u064d': { ar: 'كسرتان', en: 'kasratan' },
  '\u064e': { ar: 'فتحة', en: 'fatha' },
  '\u064f': { ar: 'ضمة', en: 'damma' },
  '\u0650': { ar: 'كسرة', en: 'kasra' },
  '\u0651': { ar: 'شدة', en: 'shadda' },
  '\u0652': { ar: 'سكون', en: 'sukun' },
  '\u0653': { ar: 'مدة', en: 'madda' },
  '\u0654': { ar: 'همزة فوق', en: 'hamza above' },
  '\u0655': { ar: 'همزة تحت', en: 'hamza below' },
  '\u0670': { ar: 'ألف صغيرة', en: 'small alef' },
};

import search from './search/rules.json';

export const repo = 'https://github.com/bilarabiya/arabic-reference';
export const topic = search;

export const levels = [
  { id: 'basic', name: 'أساسي', line: 'مخالفته خلل في البرنامج.' },
  { id: 'forgiving', name: 'متسامح', line: 'حروف يكتبها الناس بعضها مكان بعض، وتساوي بينها بيانات يونيكود.' },
  { id: 'choice', name: 'اختيار', line: 'توصيتنا حيث لا يحسم مصدر رسمي. من خالفها لم يخطئ.' },
] as const;

export const later = [
  { name: 'النسخ واستخراج النص', line: 'أن يخرج النص من الملف كما كتب، بترتيبه ومسافاته.' },
  { name: 'وصل الحروف والتشكيل', line: 'أي شكل يأخذ الحرف، وأين تقع العلامة.' },
  { name: 'الاتجاه والنص المختلط', line: 'الأسماء والأرقام والشفرة وسط الكلام العربي.' },
  { name: 'الترتيب', line: 'أي كلمة تأتي قبل الأخرى في القائمة.' },
  { name: 'الأرقام والتواريخ', line: 'شكل الرقم والشهر والعملة في كل بلد.' },
  { name: 'الكتابة والتحرير', line: 'حركة المؤشر والحذف والتحديد ولوحة المفاتيح.' },
];

export interface Law {
  name: string;
  level: (typeof levels)[number]['id'];
  group: string;
  title: { ar: string; en: string };
  short?: string;
  rule: string;
  why: string;
  examples: { query: string; text: string; match: boolean }[];
  sources: string[];
  check: string;
}
export const laws = topic.rules as Law[];
export const groups = [
  { id: 'letters', title: 'قواعد الحروف' },
  { id: 'behaviour', title: 'قواعد السلوك' },
].map((g) => ({ ...g, laws: laws.filter((r) => r.group === g.id) }));

export const levelOf = (law: Law) => levels.find((l) => l.id === law.level)!;

export const parts = [
  { to: '/reference/search/', text: 'القواعد' },
  { to: '/reference/search/use/', text: 'طبقها في برنامجك' },
  { to: '/reference/search/results/', text: 'نتائج البرامج' },
];

export const names: Record<string, string> = {
  '\u200c': 'فاصل خفي', '\u200d': 'واصل خفي', '\u200e': 'اتجاه لليسار', '\u200f': 'اتجاه لليمين', 'ـ': 'تطويل', ' ': 'مسافة',
  '\u064b': 'فتحتان', '\u064c': 'ضمتان', '\u064d': 'كسرتان', '\u064e': 'فتحة', '\u064f': 'ضمة', '\u0650': 'كسرة', '\u0651': 'شدة', '\u0652': 'سكون',
  '\u0653': 'مدة', '\u0654': 'همزة فوق', '\u0655': 'همزة تحت', '\u0670': 'ألف صغيرة',
};

export const unseen = (text: string) => {
  const found = [...text].flatMap((char) => {
    if (/[\uFB50-\uFDFF\uFE70-\uFEFC]/.test(char)) return ['أشكال قديمة'];
    return /[\p{Cf}\u0653-\u0655]/u.test(char) ? [names[char] ?? `حرف خفي ${char.codePointAt(0)!.toString(16).toUpperCase().padStart(4, '0')}`] : [];
  });
  return [...new Set(found)].join('، ');
};

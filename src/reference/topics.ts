import search from './search/rules.json';
import copy from './copy/rules.json';
import searchCases from './search/cases.jsonl?raw';
import copyCases from './copy/cases.jsonl?raw';

export const repo = 'https://github.com/bilarabiya/arabic-reference';

export type Lang = 'ar' | 'en';
export type Both = Record<Lang, string>;
export type Id = 'search' | 'copy';
export const langOf = (path: string): Lang => (path.startsWith('/en/') ? 'en' : 'ar');
export const home = (id: Id, lang: Lang) => `${lang === 'en' ? '/en' : ''}/reference/${id}/`;

export const levels = [
  { id: 'basic', name: { ar: 'أساسي', en: 'Basic' }, line: { ar: 'مخالفته خلل في البرنامج.', en: 'Breaking one is a bug in the program.' } },
  { id: 'forgiving', name: { ar: 'متسامح', en: 'Forgiving' }, line: { ar: 'حروف يكتبها الناس بعضها مكان بعض، وتساوي بينها بيانات يونيكود.', en: "Letters people write in place of each other, and Unicode's search data treats as equal." } },
  { id: 'choice', name: { ar: 'اختيار', en: 'Choice' }, line: { ar: 'توصيتنا حيث لا يحسم مصدر رسمي. من خالفها لم يخطئ.', en: 'Our recommendation where no official source decides. Doing otherwise is not a mistake.' } },
] as const;

export const later = [
  { name: 'وصل الحروف والتشكيل', line: 'أي شكل يأخذ الحرف، وأين تقع العلامة.' },
  { name: 'الاتجاه والنص المختلط', line: 'الأسماء والأرقام والشفرة وسط الكلام العربي.' },
  { name: 'الترتيب', line: 'أي كلمة تأتي قبل الأخرى في القائمة.' },
  { name: 'الأرقام والتواريخ', line: 'شكل الرقم والشهر والعملة في كل بلد.' },
  { name: 'الكتابة والتحرير', line: 'حركة المؤشر والحذف والتحديد ولوحة المفاتيح.' },
];

export interface Example { query?: string; text?: string; match?: boolean; shown?: string; copied?: string; right?: boolean }
export interface Case { id: string; rule: string; modes: string[]; query?: string; text: string; matches?: [number, number][]; file?: string }
export interface Law {
  name: string;
  level: (typeof levels)[number]['id'];
  group: string;
  title: Both;
  short?: string;
  rule: Both;
  why: Both;
  examples: Example[];
  sources: string[];
  check: string;
}

const make = (id: Id, data: unknown, cases: string, groups: { id: string; title: Both }[], more: { english: boolean; line: Both; forgiving?: Both }) => {
  const { version, title, sources, rules } = data as { version: string; title: Both; sources: Record<string, { title: Both; url: string }>; rules: Law[] };
  return {
    id,
    version,
    title,
    sources,
    laws: rules,
    cases: cases.trim().split('\n').map((line) => JSON.parse(line) as Case),
    groups: groups.map((g) => ({ ...g, laws: rules.filter((r) => r.group === g.id) })),
    levels: levels.map((l) => (l.id === 'forgiving' && more.forgiving ? { ...l, line: more.forgiving } : l)),
    ...more,
  };
};

export const topics = {
  search: make('search', search, searchCases, [
    { id: 'letters', title: { ar: 'قواعد الحروف', en: 'Letters' } },
    { id: 'behaviour', title: { ar: 'قواعد السلوك', en: 'Behaviour' } },
  ], { english: true, line: { ar: 'متى تكون الكلمتان كلمة واحدة، ومتى لا تكونان.', en: 'When two words are the same word, and when they are not.' } }),
  copy: make('copy', copy, copyCases, [
    { id: 'read', title: { ar: 'على من يقرأ الملف', en: 'For programs that read files' } },
    { id: 'make', title: { ar: 'على من يصنع الملف', en: 'For programs that make files' } },
  ], {
    english: true,
    line: { ar: 'أن يخرج النص من ملف PDF كما كتب، بحروفه وترتيبه ومسافاته.', en: 'Text should come out of a PDF as it was written, with its letters, order and spaces.' },
    forgiving: { ar: 'للحرف رمزان في يونيكود، وهو نفسه يعرف أنهما حرف واحد.', en: 'A letter with two codes in Unicode, which Unicode itself knows to be one letter.' },
  }),
};

export const levelOf = (law: Law) => levels.find((l) => l.id === law.level)!;

export const parts = [
  { to: '', text: { ar: 'القواعد', en: 'Rules' } },
  { to: 'use/', text: { ar: 'طبقها في برنامجك', en: 'Use them' } },
  { to: 'results/', text: { ar: 'نتائج البرامج', en: 'Results' } },
];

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

export const unseen = (text: string, lang: Lang) => {
  const old = { ar: 'أشكال قديمة', en: 'old shapes' };
  const other = { ar: 'حرف خفي', en: 'invisible character' };
  const found = [...text].flatMap((char) => {
    if (/[\uFB50-\uFDFF\uFE70-\uFEFC]/.test(char)) return [old[lang]];
    if (!/[\p{Cf}\u0653-\u0655]/u.test(char)) return [];
    return [names[char]?.[lang] ?? `${other[lang]} ${char.codePointAt(0)!.toString(16).toUpperCase().padStart(4, '0')}`];
  });
  return [...new Set(found)].join({ ar: '، ', en: ', ' }[lang]);
};

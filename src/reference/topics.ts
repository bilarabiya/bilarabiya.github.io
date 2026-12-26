import { names } from './names';
import search from './search/rules.json';
import copy from './copy/rules.json';
import join from './join/rules.json';
import direction from './direction/rules.json';
import sort from './sort/rules.json';
import number from './number/rules.json';
import type from './type/rules.json';
import spell from './spell/rules.json';
import searchCases from './search/cases.jsonl?raw';
import copyCases from './copy/cases.jsonl?raw';
import joinCases from './join/cases.jsonl?raw';
import directionCases from './direction/cases.jsonl?raw';
import sortCases from './sort/cases.jsonl?raw';
import numberCases from './number/cases.jsonl?raw';
import typeCases from './type/cases.jsonl?raw';
import spellCases from './spell/cases.jsonl?raw';

export { names };
export const repo = 'https://github.com/bilarabiya/arabic-reference';

export type Lang = 'ar' | 'en';
export type Both = Record<Lang, string>;
export type Id = 'search' | 'copy' | 'join' | 'direction' | 'sort' | 'number' | 'type' | 'spell';
export type Form = 'alone' | 'initial' | 'medial' | 'final' | 'tatweel' | 'any';
export interface Shape { letters: string; form: Form; marks: string[] }
export const langOf = (path: string): Lang => (path.startsWith('/en/') ? 'en' : 'ar');
export const home = (id: Id, lang: Lang) => `${lang === 'en' ? '/en' : ''}/reference/${id}/`;

export const levels = [
  { id: 'basic', name: { ar: 'أساسي', en: 'Basic' }, line: { ar: 'مخالفته خلل في البرنامج.', en: 'Breaking one is a bug in the program.' } },
  { id: 'forgiving', name: { ar: 'متسامح', en: 'Forgiving' }, line: { ar: 'حروف يكتبها الناس بعضها مكان بعض، وتساوي بينها بيانات يونيكود.', en: "Letters people write in place of each other, and Unicode's search data treats as equal." } },
  { id: 'choice', name: { ar: 'اختيار', en: 'Choice' }, line: { ar: 'توصيتنا حيث لا يحسم مصدر رسمي. مَن خالفها لم يخطئ.', en: 'Our recommendation where no official source decides. Doing otherwise is not a mistake.' } },
] as const;

export interface Example { query?: string; text?: string; match?: boolean; shown?: string; copied?: string; right?: boolean }
export interface Case { id: string; rule: string; modes: string[]; query?: string; text: string; matches?: [number, number][]; file?: string; shapes?: Shape[]; style?: string; part?: [number, number]; direction?: 'rtl' | 'ltr' | 'auto'; lines?: string[]; after?: number; order?: string[][]; list?: string[]; language?: string; given?: string; country?: string; match?: string; before?: string; keys?: string[]; after?: string; word?: string; add?: string; answer?: string[]; expected?: (string | null)[] }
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
    { id: 'read', title: { ar: 'على مَن يقرأ الملف', en: 'For programs that read files' } },
    { id: 'make', title: { ar: 'على مَن يصنع الملف', en: 'For programs that make files' } },
  ], {
    english: true,
    line: { ar: 'أن يخرج النص من ملف PDF كما كُتب، بحروفه وترتيبه ومسافاته.', en: 'Text should come out of a PDF as it was written, with its letters, order and spaces.' },
    forgiving: { ar: 'للحرف رمزان في يونيكود، وهو نفسه يعرف أنهما حرف واحد.', en: 'A letter with two codes in Unicode, which Unicode itself knows to be one letter.' },
  }),
  join: make('join', join, joinCases, [
    { id: 'join', title: { ar: 'وصل الحروف', en: 'Joining letters' } },
    { id: 'mark', title: { ar: 'التشكيل', en: 'Vowel marks' } },
  ], {
    english: true,
    line: { ar: 'أي شكل يأخذ كل حرف، وأين تقع كل علامة.', en: 'Which shape each letter takes, and where each mark goes.' },
    forgiving: { ar: 'يوصي به المعيار ولا يوجبه، ويلاحظه القارئ.', en: 'The standard recommends it without requiring it, and readers notice it.' },
  }),
  direction: make('direction', direction, directionCases, [
    { id: 'order', title: { ar: 'الترتيب', en: 'Ordering' } },
    { id: 'unknown', title: { ar: 'نص لا يُعرف اتجاهه', en: 'Text of unknown direction' } },
    { id: 'inside', title: { ar: 'ما يُدرَج في الجملة', en: 'Things placed inside a sentence' } },
    { id: 'reading', title: { ar: 'القراءة والكتابة', en: 'Reading and writing' } },
  ], {
    english: true,
    line: { ar: 'كيف تترتب العربية والإنجليزية والأرقام في سطر واحد.', en: 'How Arabic, English and numbers are ordered in one line.' },
    forgiving: { ar: 'يوصي به معيار ولا يوجبه، ويقع الناس في غيابه كل يوم.', en: 'A standard recommends it without requiring it.' },
  }),
  sort: make('sort', sort, sortCases, [
    { id: 'letters', title: { ar: 'الحروف', en: 'Letters' } },
    { id: 'still', title: { ar: 'ما لا ينقل الكلمة', en: 'What does not move a word' } },
    { id: 'mixed', title: { ar: 'الأرقام واللغات الأخرى', en: 'Numbers and other languages' } },
    { id: 'people', title: { ar: 'قوائم يقرؤها الناس', en: 'Lists people read' } },
  ], {
    english: true,
    line: { ar: 'أي كلمة تأتي قبل الأخرى في القائمة.', en: 'Which word comes first in a list.' },
    forgiving: { ar: 'في بيانات يونيكود للعربية، ولا تأخذ به البرامج إلا إن طلبته.', en: "In Unicode's Arabic data, but programs only follow it when asked." },
  }),
  number: make('number', number, numberCases, [
    { id: 'read', title: { ar: 'قراءة ما يكتبه الناس', en: 'Reading what people type' } },
    { id: 'show', title: { ar: 'عرض الأعداد', en: 'Showing numbers' } },
    { id: 'dates', title: { ar: 'التواريخ', en: 'Dates' } },
    { id: 'words', title: { ar: 'الكلمة مع العدد', en: 'Words with numbers' } },
  ], {
    english: true,
    line: { ar: 'أن يقرأ البرنامج ١٢٣، وأن يكتب لكل بلد كما يكتب أهله.', en: 'Reading ١٢٣, and writing the way each country writes.' },
    forgiving: { ar: 'في بيانات يونيكود لكل بلد، أو يوصي به معيار ولا يوجبه.', en: "In Unicode's data for each country, or recommended by a standard." },
  }),
  type: make('type', type, typeCases, [
    { id: 'delete', title: { ar: 'الحذف', en: 'Deleting' } },
    { id: 'move', title: { ar: 'الحركة والتحديد', en: 'Moving and selecting' } },
    { id: 'words', title: { ar: 'الكلمات', en: 'Words' } },
    { id: 'keys', title: { ar: 'لوحة المفاتيح', en: 'The keyboard' } },
    { id: 'fields', title: { ar: 'الحقول', en: 'Fields' } },
  ], {
    english: true,
    line: { ar: 'مفتاح «لا»، والحذف والتحديد، والاختصارات بلوحة عربية.', en: 'The لا key, deleting, selecting, and shortcuts in the Arabic layout.' },
    forgiving: { ar: 'توصي به معايير يونيكود، أو يعمل به أكثر البرامج.', en: "Recommended by Unicode's standards, or what most programs do." },
  }),
  spell: make('spell', spell, spellCases, [
    { id: 'accept', title: { ar: 'ما لا يُعَدّ خطأ', en: 'What is not a mistake' } },
    { id: 'correct', title: { ar: 'الخطأ وتصحيحه', en: 'Mistakes and corrections' } },
    { id: 'program', title: { ar: 'ما على البرنامج', en: 'What the program does' } },
  ], {
    english: true,
    line: { ar: 'متى يوضع الخط الأحمر، وأي تصحيح يُعرض أولا.', en: 'When to draw the red line, and which correction to offer first.' },
    forgiving: { ar: 'تؤيده الأخطاء التي عدَدناها، أو يعمل به أكثر المدققات.', en: 'Supported by the mistakes we counted, or by what most checkers do.' },
  }),
};

export const forms: Record<Form, Both> = {
  alone: { ar: 'مفرد', en: 'alone' },
  initial: { ar: 'في الأول', en: 'initial' },
  medial: { ar: 'في الوسط', en: 'medial' },
  final: { ar: 'في الآخر', en: 'final' },
  tatweel: { ar: 'تطويل', en: 'tatweel' },
  any: { ar: 'من خط آخر', en: 'other font' },
};

export const levelOf = (law: Law) => levels.find((l) => l.id === law.level)!;

export const parts = [
  { to: '', text: { ar: 'القواعد', en: 'Rules' } },
  { to: 'use/', text: { ar: 'طبّقها في برنامجك', en: 'Use them' } },
  { to: 'results/', text: { ar: 'نتائج البرامج', en: 'Results' } },
];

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

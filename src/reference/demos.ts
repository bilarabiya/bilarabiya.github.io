type Side = 'rtl' | 'ltr';
type Line = [string, Side];
export interface Demo { right: Line[]; wrong: Line[] }

const phone = '+966 50 123 4567';
const left = (text: string) => `\u2066${text}\u2069`;

const list = (...words: string[]): Line[] => words.map((word) => [word, 'rtl']);

export const demos: Record<string, Demo> = {
  'dir-order': { right: [['قال John Smith مرحبا', 'rtl']], wrong: [['قال John Smith مرحبا', 'ltr']] },
  'dir-base': { right: [['Windows نظام مشهور.', 'rtl']], wrong: [['Windows نظام مشهور.', 'ltr']] },
  'dir-numbers': { right: [['عندي 1234 كتابا', 'rtl']], wrong: [['عندي \u202e1234\u202c كتابا', 'rtl']] },
  'dir-brackets': { right: [['كتاب (جديد) هنا', 'rtl']], wrong: [['كتاب )جديد( هنا', 'rtl']] },
  'dir-lines': { right: [['قرأت the quick', 'rtl'], ['brown fox اليوم', 'rtl']], wrong: [['قرأت brown fox', 'rtl'], ['the quick اليوم', 'rtl']] },
  'dir-paragraphs': { right: [['مرحبا!', 'rtl'], ['Hello!', 'ltr']], wrong: [['مرحبا!', 'rtl'], ['Hello!', 'rtl']] },
  'dir-marks': { right: [[`أحب ${left('C++')} كثيرا`, 'rtl']], wrong: [['أحب □C++□ كثيرا', 'rtl']] },
  'dir-auto': { right: [['مرحبا hello!', 'rtl']], wrong: [['مرحبا hello!', 'ltr']] },
  'dir-isolate': { right: [['\u2067مطعم البيت\u2069 - 5 reviews', 'ltr']], wrong: [['مطعم البيت - 5 reviews', 'ltr']] },
  'dir-phone': { right: [[`اتصل على ${left(phone)}`, 'rtl']], wrong: [[`اتصل على ${phone}`, 'rtl']] },
  'dir-link': { right: [[`افتح ${left('site.com/كتب/new')}`, 'rtl']], wrong: [['افتح site.com/كتب/new', 'rtl']] },
  'dir-code': { right: [[`${left('"كتاب"')} == ${left('"قلم"')}`, 'ltr']], wrong: [['"كتاب" == "قلم"', 'ltr']] },
  'dir-minus': { right: [[`الحرارة ${left('-5')} اليوم`, 'rtl']], wrong: [['الحرارة -5 اليوم', 'rtl']] },
  'sort-language': { right: list('أحمد', 'احمد', 'إيمان', 'باب'), wrong: list('أحمد', 'إيمان', 'احمد', 'باب') },
  'sort-added': { right: list('باب', 'پدر', 'يد'), wrong: list('باب', 'يد', 'پدر') },
  'sort-hamza': { right: list('أحمد حسن', 'احمد حسن', 'أحمد علي'), wrong: list('أحمد حسن', 'أحمد علي', 'احمد حسن') },
  'sort-madda': { right: list('قرأ', 'قراءة', 'قرآن'), wrong: list('قرآن', 'قرأ', 'قراءة') },
  'sort-teh': { right: list('نعمت أحمد', 'نعمة بدر', 'نعمت ياسر'), wrong: list('نعمة بدر', 'نعمت أحمد', 'نعمت ياسر') },
  'sort-yeh': { right: list('مصطفى أحمد', 'مصطفي أحمد', 'مصطفى ياسر'), wrong: list('مصطفى أحمد', 'مصطفى ياسر', 'مصطفي أحمد') },
  'sort-marks': { right: list('كتب', 'كَتَبَ', 'كتبت'), wrong: list('كتب', 'كتبت', 'كَتَبَ') },
  'sort-hidden': { right: list('محمد', 'مـــحمد', 'مريم'), wrong: list('محمد', 'مريم', 'مـــحمد') },
  'sort-space': { right: list('علي أحمد', 'علي حسن', 'عليان'), wrong: list('علي أحمد', 'عليان', 'علي حسن') },
  'sort-digits': { right: list('ملف 1', 'ملف ١', 'ملف 2', 'ملف ٢'), wrong: list('ملف 1', 'ملف 2', 'ملف ١', 'ملف ٢') },
  'sort-value': { right: list('الفصل ١', 'الفصل ٢', 'الفصل ١٠'), wrong: list('الفصل ١', 'الفصل ١٠', 'الفصل ٢') },
  'sort-arabic': { right: list('أحمد', 'سعيد', 'Adam'), wrong: list('Adam', 'أحمد', 'سعيد') },
  'num-silent': { right: list('١٢٣: 123'), wrong: list('١٢٣: 0') },
  'num-family': { right: list('٤٥٦'), wrong: list('۴۵۶') },
  'num-group': { right: list('١٬٢٣٤٫٥', '1,234.5'), wrong: list('1٬234٫5', '١,٢٣٤.٥') },
  'num-percent': { right: list('٢٥٪', '25%'), wrong: list('٢٥%', '25٪') },
  'num-money': { right: list('١٢٫٥٠٠ د.ك.'), wrong: list('د.ك. ١٢٫٥٠') },
  'num-one': { right: list('من ٣ إلى ٥ أيام'), wrong: list('من ٣ إلى 5 أيام') },
  'num-order': { right: list('٥\u200f/١\u200f/٢٠٢٦'), wrong: list('١\u200f/٥\u200f/٢٠٢٦') },
  'num-era': { right: list('١٤٤٧ هـ، ٢٠٢٦ م'), wrong: list('١٤٤٧، ٢٠٢٦') },
  'num-plural': { right: list('٣ كتب', '١١ كتابا'), wrong: list('٣ كتاب', '١١ كتب') },
  'num-two': { right: list('كتاب واحد', 'كتابان'), wrong: list('1 كتاب', '2 كتابان') },
  'type-back': { right: list('كتبَّ ← كتبَ'), wrong: list('كتبَّ ← كت') },
  'type-lam': { right: list('سلا ← سل'), wrong: list('سلا ← س') },
  'type-number': { right: list('[١٢٫٥]'), wrong: list('[١٢]٫٥') },
  'type-comma': { right: list('[قلم]، كتاب'), wrong: list('[قلم،] كتاب') },
  'type-word': { right: list('[كِتَابٌ] جديد'), wrong: list('[كِتَ]ابٌ جديد') },
  'type-select': { right: list('ك[تا]ب'), wrong: list('[ك]تاب') },
  'type-key': { right: list('ل + ا (حرفان)'), wrong: list('\ufefb (حرف واحد)') },
  'type-letters': { right: list('مُحَمَّد: مقبول'), wrong: list('مُحَمَّد: مرفوض') },
  'type-length': { right: list('كِتَابٌ: 4'), wrong: list('كِتَابٌ: 7') },
};

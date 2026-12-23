type Side = 'rtl' | 'ltr';
type Line = [string, Side];
export interface Demo { right: Line[]; wrong: Line[] }

const phone = '+966 50 123 4567';
const left = (text: string) => `\u2066${text}\u2069`;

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
};

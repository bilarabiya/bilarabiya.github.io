export const categories = [
  { id: 'search', title: 'البحث', en: 'Searching', line: 'أن تجد الكلمة كيفما كُتبت.' },
  { id: 'reading', title: 'القراءة', en: 'Reading', line: 'أن يكون النص الذي تراه هو النص الذي تبحث فيه وتنسخه.' },
  { id: 'writing', title: 'الكتابة', en: 'Writing', line: 'أن ينبهك البرنامج إلى الخطأ، ويدلك على الصواب.' },
  { id: 'desktop', title: 'الطرفية وسطح المكتب', en: 'Terminal and desktop', line: 'أن تظهر العربية صحيحة حيث تعمل كل يوم.' },
  { id: 'setup', title: 'إعداد الجهاز', en: 'Setting up', line: 'أن يكون النظام من حولك مهيأ للعربية.' },
  { id: 'developers', title: 'للمطورين', en: 'For developers', line: 'أن يعرف مَن يبني برنامجا ما الصواب.' },
] as const;

export type Category = (typeof categories)[number]['id'];

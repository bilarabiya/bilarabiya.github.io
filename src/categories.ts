export const categories = [
  { id: 'search', title: 'البحث', line: 'أن تجد الكلمة كيفما كتبت.' },
  { id: 'reading', title: 'القراءة', line: 'أن يكون النص الذي تراه هو النص الذي تبحث فيه وتنسخه.' },
  { id: 'desktop', title: 'الطرفية وسطح المكتب', line: 'أن تظهر العربية صحيحة حيث تعمل كل يوم.' },
  { id: 'setup', title: 'إعداد الجهاز', line: 'أن يكون النظام من حولك مهيأ للعربية.' },
  { id: 'developers', title: 'للمطورين', line: 'أن يعرف من يبني برنامجا ما الصواب.' },
] as const;

export type Category = (typeof categories)[number]['id'];

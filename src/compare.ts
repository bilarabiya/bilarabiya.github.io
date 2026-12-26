type Both = { ar: string; en: string };
interface Row { name: Both; value: number; ours?: boolean; note?: Both }
export interface Comparison { id: string; title: Both; measure: Both; of?: number; rows: Row[]; how: Both; to: string; source: string }

const same = (name: string): Both => ({ ar: name, en: name });

export const comparisons: Comparison[] = [
  {
    id: 'search',
    title: { ar: 'البحث عن كلمة', en: 'Searching for a word' },
    measure: { ar: 'ما وجده من 62 بحثا عربيا', en: 'Arabic searches answered, out of 62' },
    of: 62,
    rows: [
      { name: { ar: 'يُسر', en: 'Yusr' }, value: 62, ours: true, note: { ar: 'للبحث في الملفات', en: 'searches files' } },
      { name: { ar: 'قطف', en: 'Qatf' }, value: 62, ours: true, note: { ar: 'نسختنا من fzf', en: 'our version of fzf' } },
      { name: same('fzf 0.76'), value: 30 },
      { name: same('ripgrep 16'), value: 6 },
      { name: same('grep'), value: 6 },
    ],
    how: {
      ar: 'أعطينا كل برنامج الكلمة نفسها والسطر نفسه، مثل «احمد» و«أَحْمَد». السطور من حالات المرجع المنشورة. ومعها 15 بحثا يجب ألا تجد شيئا: لم يخطئ فيها يُسر و ripgrep و grep، وأخطأ كل من قطف و fzf في واحد.',
      en: 'Every program got the same word and the same line, such as «احمد» and «أَحْمَد». The lines come from the published cases of our reference. Another 15 searches should find nothing: Yusr, ripgrep and grep got them all right, and Qatf and fzf each got one wrong.',
    },
    to: 'yusr',
    source: 'https://github.com/bilarabiya/bilarabiya.github.io/blob/main/scripts/compare-search.py',
  },
  {
    id: 'text',
    title: { ar: 'استخراج النص من PDF', en: 'Getting text out of a PDF' },
    measure: { ar: 'الكلمات التي خرجت صحيحة', en: 'Words that came out right' },
    rows: [
      { name: { ar: 'نسخ', en: 'Naskh' }, value: 99.5, ours: true },
      { name: same('qalam'), value: 87.6 },
      { name: same('PDFium'), value: 44.3, note: { ar: 'محرك كروم', en: 'the engine in Chrome' } },
      { name: same('arafix'), value: 44.3 },
      { name: same('pdftotext'), value: 42.8 },
    ],
    how: {
      ar: 'تسعة ملفات للأمم المتحدة فيها 118 ألف كلمة، لم يرها نسخٌ من قبل. تنشرها الأمم المتحدة بصيغة وورد أيضا، فالنص الصحيح معروف. هذه نتيجة الإصدار الأول من نسخ، والإصدار الحالي مثله على ثمانية ملفات أخرى.',
      en: 'Nine United Nations files with 118 thousand words that Naskh had not seen before. The UN also publishes them as Word files, so the right text is known. This is the result of the first Naskh release, and the current one does equally well on eight other files.',
    },
    to: 'naskh',
    source: 'https://github.com/bilarabiya/naskh/blob/main/docs/design.md',
  },
  {
    id: 'scan',
    title: { ar: 'قراءة الكتب المصورة', en: 'Reading scanned books' },
    measure: { ar: 'الكلمات التي قرأها صحيحة', en: 'Words read correctly' },
    rows: [
      { name: { ar: 'كشف', en: 'Kashf' }, value: 93.5, ours: true },
      { name: same('Tesseract 5.5'), value: 61.6 },
    ],
    how: {
      ar: 'خمسة عشر كتابا مطبوعا من ويكي مصدر، لم يرها كشفٌ من قبل، وراجع القرّاء نصها. لم نحسب اختلاف الهمزة. وإن حسبناه فالنتيجة 87.2% مقابل 56.4%. جربنا Tesseract بطريقتين وأخذنا أفضلهما.',
      en: 'Fifteen printed books from Wikisource that Kashf had not seen before, with text checked by readers. Differences in hamza were not counted. When they are, the result is 87.2% against 56.4%. We ran Tesseract in two ways and kept the better one.',
    },
    to: 'kashf',
    source: 'https://github.com/bilarabiya/kashf/blob/main/docs/design.md',
  },
  {
    id: 'copy',
    title: { ar: 'النسخ من قارئ PDF', en: 'Copying from a PDF reader' },
    measure: { ar: 'السطور التي خرجت كما كُتبت، من 72', en: 'Lines that came out as written, out of 72' },
    of: 72,
    rows: [
      { name: same('poppler-arabic'), value: 38, ours: true },
      { name: same('MuPDF'), value: 28 },
      { name: same('Poppler'), value: 15, note: { ar: 'في قارئات لينكس', en: 'in Linux readers' } },
      { name: same('PDFium'), value: 12, note: { ar: 'في كروم', en: 'in Chrome' } },
      { name: same('PDF.js'), value: 12, note: { ar: 'في فيرفكس', en: 'in Firefox' } },
    ],
    how: {
      ar: 'سطور صعبة عمدا، صنعتها ستة برامج، ولا نقبل السطر إلا إن خرج كما كُتب تماما. نحن الأفضل هنا، لكننا ما زلنا نخطئ في نحو نصفها.',
      en: 'Deliberately hard lines, made by six programs, and a line only counts if it comes out exactly as written. Ours is the best here, but it still gets about half of them wrong.',
    },
    to: 'poppler-arabic',
    source: 'https://github.com/bilarabiya/bilarabiya.github.io/tree/main/src/reference/copy',
  },
  {
    id: 'spell',
    title: { ar: 'تصحيح الإملاء', en: 'Correcting spelling' },
    measure: { ar: 'الكلمة الصحيحة أول اقتراح', en: 'The right word is the first suggestion' },
    rows: [
      { name: { ar: 'إملاء', en: 'Imla' }, value: 72, ours: true },
      { name: same('Ayaspell 3.5'), value: 60, note: { ar: 'القاموس الذي بنينا عليه', en: 'the dictionary we built on' } },
    ],
    how: {
      ar: 'أخطاء حقيقية كتبها ناس لم نَبنِ على أخطائهم. النسبة مما اكتشفه كل قاموس. وفي أربعين مقالة من ويكيبيديا وضع إملاءٌ الخط الأحمر تحت 2.0% من الكلمات، ووضعه Ayaspell تحت 3.2%.',
      en: 'Real mistakes by people whose mistakes we did not build on. The share is of the mistakes each dictionary noticed. In forty Wikipedia articles Imla underlined 2.0% of the words, and Ayaspell 3.2%.',
    },
    to: 'imla',
    source: 'https://github.com/bilarabiya/imla/blob/main/docs/design.md',
  },
];

export const front = ['search', 'text', 'scan'].map((id) => comparisons.find((c) => c.id === id)!);

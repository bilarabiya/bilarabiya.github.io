import type { ImageMetadata } from 'astro';
import ripgrep from './assets/compare/ripgrep.png';
import yusr from './assets/compare/yusr.png';
import fzf from './assets/compare/fzf.png';
import qatf from './assets/compare/qatf.png';
import pdftotext from './assets/compare/pdftotext.png';
import naskh from './assets/naskh-after.png';
import tesseract from './assets/compare/tesseract.png';
import kashf from './assets/compare/kashf.png';
import pdfBefore from './assets/pdf-before.png';
import pdfAfter from './assets/pdf-after.png';
import spellBefore from './assets/imla-before.png';
import spellAfter from './assets/imla-after.png';
import gnomeBefore from './assets/compare/gnome-before.png';
import gnomeAfter from './assets/compare/gnome-after.png';
import kdeBefore from './assets/compare/kde-before.png';
import kdeAfter from './assets/compare/kde-after.png';
import okularBefore from './assets/compare/okular-before.png';
import okularAfter from './assets/compare/okular-after.png';
import xBefore from './assets/compare/x11-before.png';
import xAfter from './assets/compare/x11-after.png';

type Two = [string, string];
export interface Picture { before: ImageMetadata; after: ImageMetadata; names: { ar: Two; en: Two }; alts: { ar: Two; en: Two }; look: { ar: string; en: string } }
export interface Desktop extends Picture { id: string; title: string; to: string }

export const pictures: Record<string, Picture[]> = {
  search: [
    {
      before: ripgrep, after: yusr,
      names: { ar: ['ripgrep', 'يُسر'], en: ['ripgrep', 'Yusr'] },
      alts: { ar: ['ripgrep لا يجد احمد', 'يُسر يجد ثلاثة أسطر فيها أحمد وأَحْمَد وإحمد'], en: ['ripgrep finds nothing for احمد', 'Yusr finds three lines with أحمد, أَحْمَد and إحمد'] },
      look: { ar: 'الأمر نفسه في الملفات نفسها. الاسم فيها ثلاث مرات، بثلاث صور.', en: 'The same search in the same files. The name is there three times, written in three ways.' },
    },
    {
      before: fzf, after: qatf,
      names: { ar: ['fzf', 'قطف'], en: ['fzf', 'Qatf'] },
      alts: { ar: ['fzf لا يجد شيئا من ستة', 'قطفٌ يجد تقرير أحمد ٢٠٠٤'], en: ['fzf finds none of six', 'Qatf finds the report تقرير أحمد ٢٠٠٤'] },
      look: { ar: 'كتبنا «احمد 2004»، واسم الملف «تقرير أَحْمَد ٢٠٠٤».', en: 'We typed «احمد 2004». The file is called «تقرير أَحْمَد ٢٠٠٤».' },
    },
  ],
  text: [
    {
      before: pdftotext, after: naskh,
      names: { ar: ['pdftotext', 'نسخ'], en: ['pdftotext', 'Naskh'] },
      alts: { ar: ['النص كما أخرجه pdftotext، مقطع ومعكوس', 'النص كما أخرجه نسخٌ، سليما'], en: ['The text from pdftotext, in pieces and reversed', 'The text from Naskh, whole'] },
      look: { ar: 'صفحة واحدة خرائط حروفها معطوبة، كما في كثير من الملفات. صنعناها لهذا المثال.', en: 'One page with damaged letter maps, as in many real files. We made it for this example.' },
    },
  ],
  scan: [
    {
      before: tesseract, after: kashf,
      names: { ar: ['Tesseract', 'كشف'], en: ['Tesseract', 'Kashf'] },
      alts: { ar: ['قراءة Tesseract وفيها كلمات خاطئة مثل «قادة المكر»', 'قراءة كشف للأسطر نفسها'], en: ['Tesseract reading, with wrong words such as «قادة المكر»', 'Kashf reading of the same lines'] },
      look: { ar: 'هذه الأسطر كما قرأها كل منهما. انظر إلى «قادة الفكر» في السطر السابع. وفي كشف أخطاء أيضا، مثل «والرفي» في الثاني. في الصفحة كلها أصاب كشفٌ 95% من الكلمات، و Tesseract 73%، وهي أعلى من متوسطه.', en: 'The same lines as each program read them. Look at «قادة الفكر» on the seventh line. Kashf makes mistakes too, such as «والرفي» on the second. On the whole page Kashf got 95% of the words and Tesseract 73%, which is above its average.' },
    },
  ],
  copy: [
    {
      before: pdfBefore, after: pdfAfter,
      names: { ar: ['poppler الأصلية', 'poppler-arabic'], en: ['The original Poppler', 'poppler-arabic'] },
      alts: { ar: ['البحث عن العربية لا يجد شيئا', 'البحث نفسه يجد أربعة مواضع'], en: ['Searching for العربية finds nothing', 'The same search finds four places'] },
      look: { ar: 'والبحث من القراءة نفسها: كتبنا «العربية» في القارئ نفسه والصفحة نفسها.', en: 'Searching depends on the same reading. We typed «العربية» in the same reader on the same page.' },
    },
  ],
  spell: [
    {
      before: spellBefore, after: spellAfter,
      names: { ar: ['Ayaspell', 'إملاء'], en: ['Ayaspell', 'Imla'] },
      alts: { ar: ['خط أحمر تحت تشرشل وعصائر، ولا خط تحت شيئ واكثر', 'خط أحمر تحت شيئ واكثر، ولا خط تحت تشرشل وعصائر'], en: ['Red lines under تشرشل and عصائر, none under شيئ and اكثر', 'Red lines under شيئ and اكثر, none under تشرشل and عصائر'] },
      look: { ar: '«شيئ» و«اكثر» خطأ، و«عصائر» و«تشرشل» صواب. فانظر أين يقع الخط الأحمر.', en: '«شيئ» and «اكثر» are mistakes, while «عصائر» and «تشرشل» are correct. See where the red line falls.' },
    },
  ],
};

export const desktops: Desktop[] = [
  {
    id: 'gnome', title: 'GNOME', to: 'poppler-arabic', before: gnomeBefore, after: gnomeAfter,
    names: { ar: ['Papers كما يأتي', 'بعد ضبط'], en: ['Papers as it comes', 'After Dabt'] },
    alts: { ar: ['قارئ غنوم يقول إن المكتبة غير موجودة وهي في الصفحة', 'القارئ نفسه يجد المكتبة ويلونها'], en: ['The GNOME reader says المكتبة is not found, though it is on the page', 'The same reader finds المكتبة and highlights it'] },
    look: { ar: 'فيدورا 45. نبحث عن «المكتبة» في ملف PDF، وهي في السطر الأول.', en: 'Fedora 45. We search a PDF for «المكتبة», which is on the first line.' },
  },
  {
    id: 'kde', title: 'KDE', to: 'st-arabic', before: kdeBefore, after: kdeAfter,
    names: { ar: ['Konsole', 'st-arabic'], en: ['Konsole', 'st-arabic'] },
    alts: { ar: ['طرفية كدي تقدم أمس إلى أول السطر وتقلب القوسين', 'الأسطر نفسها مرتّبة في st-arabic'], en: ['The KDE terminal moves أمس to the start of the line and flips the brackets', 'The same lines in the right order in st-arabic'] },
    look: { ar: 'دبيان 13. تصل Konsole الحروف جيدا، لكن السطر الذي فيه Linux اختلط ترتيبه، وانقلب القوسان حول السنة، وانفصلت «لا».', en: 'Debian 13. Konsole joins letters well, but the line with Linux in it is out of order, the brackets around the year are flipped, and «لا» comes apart.' },
  },
  {
    id: 'okular', title: 'Okular', to: 'poppler-arabic', before: okularBefore, after: okularAfter,
    names: { ar: ['Okular كما يأتي', 'بعد ضبط'], en: ['Okular as it comes', 'After Dabt'] },
    alts: { ar: ['قارئ كدي لا يجد المكتبة وهي في السطر الأول، وخانة البحث حمراء', 'القارئ نفسه يجد المكتبة ويلونها'], en: ['The KDE reader does not find المكتبة on the first line, and the search box turns red', 'The same reader finds المكتبة and highlights it'] },
    look: { ar: 'قارئ كدي على دبيان 13. نبحث عن «المكتبة»، وهي في السطر الأول. Okular يقرأ السطر العربي من آخره.', en: 'The KDE reader on Debian 13. We search for «المكتبة», which is on the first line. Okular reads an Arabic line from its end.' },
  },
  {
    id: 'x11', title: 'dwm', to: 'dmenu-arabic', before: xBefore, after: xAfter,
    names: { ar: ['dmenu و st الأصليتان', 'dmenu-arabic و st-arabic'], en: ['The original dmenu and st', 'dmenu-arabic and st-arabic'] },
    alts: { ar: ['حروف مقطّعة في الطرفية وقائمة فارغة', 'كلام متصل في الطرفية وثلاثة ملفات في القائمة'], en: ['Broken letters in the terminal and an empty menu', 'Joined text in the terminal and three files in the menu'] },
    look: { ar: 'سطح مكتب صغير على X11. كتبنا «احمد» في القائمة فوق طرفيتين.', en: 'A small X11 desktop. We typed «احمد» in the menu, above two terminals.' },
  },
];

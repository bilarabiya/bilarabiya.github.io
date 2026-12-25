export interface Word { w: string; g?: 1; i?: string; s?: string; x?: string; k?: string; t?: 'n' | 'v' | 'p'; r?: string; n?: string; d?: string; q?: 1 }
export interface Sentence { n: number; b: number; w: Word[] }
export interface Check { i: string; of: string; x: string; a: 'yes' | 'no' }
export interface Batch { n: number; date: string; sentences: number; fresh: number; words: number; right: number; clean: number }
export interface Data { sentences: Sentence[]; checks: Check[]; batches: Batch[]; left: number }
export interface Tally { yes: number; no: number; unsure: number; roles?: Record<string, number> }
export interface Results { at: string; people: number; trusted: number; answers: number; words: Record<string, Tally>; parts: Record<string, number> }
export interface Answer { word: string; rev: string; say: 'yes' | 'no' | 'unsure'; parts?: string[]; role?: string; why?: string }

export const API: string = import.meta.env.PUBLIC_IRAB_API ?? 'https://irab.saeed.cool';
export const ENOUGH = 5;
export const AGREE = 0.8;
export const PARTS: Record<string, string> = { role: 'الموقع', state: 'الحالة', sign: 'العلامة', kind: 'النوع', subject: 'الفاعل', clause: 'موقع الجملة' };
export const PARTS_OF = { n: ['role', 'state', 'sign'], v: ['kind', 'sign', 'subject', 'clause'], p: ['kind'] };
export const ROLES = ['مبتدأ', 'خبر', 'فاعل', 'نائب فاعل', 'مفعول به', 'مفعول به ثان', 'مفعول مطلق', 'نائب عن المفعول المطلق', 'مفعول لأجله', 'مفعول معه', 'ظرف زمان', 'ظرف مكان', 'حال', 'تمييز', 'مستثنى', 'اسم كان', 'خبر كان', 'اسم إن', 'خبر إن', 'اسم لا', 'اسم مجرور', 'مضاف إليه', 'نعت', 'معطوف', 'بدل', 'توكيد', 'منادى', 'ضمير فصل', 'غير ذلك'];

export const state = (t?: Tally) => {
  const judged = t ? t.yes + t.no : 0;
  if (judged < ENOUGH) return 'open';
  return t!.yes / judged >= AGREE ? 'agreed' : 'disputed';
};
export const count = (n: number, one: string, two: string, few: string, many: string) => {
  if (n === 1) return one;
  if (n === 2) return two;
  const r = n % 100;
  return `${n.toLocaleString('en')} ${r >= 3 && r <= 10 ? few : r >= 11 ? many : one.split(' ')[0]}`;
};
export const load = () => fetch('/irab/irab.json').then((r) => (r.ok ? (r.json() as Promise<Data>) : Promise.reject()));
export const results = () => (API ? fetch(`${API}/results`).then((r) => (r.ok ? (r.json() as Promise<Results>) : Promise.reject())) : Promise.reject());

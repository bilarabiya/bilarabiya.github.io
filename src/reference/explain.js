import { fold } from './search/search.js';

const families = [
  ['search-wasla', 'ٱ'],
  ['search-neighbours', 'کیہ'],
  ['search-alef', 'اأإآ'],
  ['search-teh', 'ةه'],
  ['search-yeh', 'يىئ'],
  ['search-waw', 'وؤ'],
];

const only = (text, pattern) => (text.match(pattern) ?? []).join('');

const differ = (a, b, pattern) => only(a, pattern) !== only(b, pattern);

const places = (text) =>
  (text.replace(/[ـ\p{Cf}]/gu, '').match(/\P{Mn}\p{Mn}*/gu) ?? []).map((piece) => only(piece, /(?![\u0653-\u0655])\p{Mn}/gu)).join('|');

export function explain(a, b) {
  const [one, two] = [fold(a).letters, fold(b).letters];
  if (!one.length || !two.length) return { equal: false, empty: true, rules: [] };
  if (one.join('') !== two.join('')) return { equal: false, part: two.join('').includes(one.join('')), rules: [] };

  const rules = new Set();
  const [x, y] = [a, b].map((text) => text.normalize('NFKC'));
  const marks = (text) => [...text].map((char) => char.normalize('NFC')).join('');
  if (differ(a, b, /[\ufb50-\ufdff\ufe70-\ufefc]/g)) rules.add('search-shapes');
  if (differ(marks(a), marks(b), /[\u0653-\u0655]/g)) rules.add('search-composed');
  if (places(x) !== places(y)) rules.add('search-marks');
  if (differ(a, b, /ـ/g)) rules.add('search-tatweel');
  if (differ(a, b, /\p{Cf}/gu)) rules.add('search-hidden');
  if (differ(x, y, /\p{Nd}/gu)) rules.add('search-digits');

  const [strictOne, strictTwo] = [fold(a, true).letters, fold(b, true).letters];
  strictOne.forEach((letter, i) => {
    const pair = [letter, strictTwo[i]];
    if (pair[0] === pair[1]) return;
    rules.add(families.find(([, letters]) => pair.some((char) => letters.includes(char)))[0]);
  });
  return { equal: true, rules: [...rules] };
}

const MARKS = /[\u0610-\u061a\u0640\u064b-\u065f\u0670\u06d6-\u06ed\u200b-\u200f\u061c]/g;
const TOKEN = /[\u0620-\u065f\u066e-\u06d3\u06d5-\u06ef\u06fa-\u06ff\u200c-\u200f\u061c]+|[0-9\u0660-\u0669\u06f0-\u06f9]+|[A-Za-z]+|[.\u060c\u061b:\u061f!?\n()\u00ab\u00bb"|*=]/g;
const SAME = { '\u0671': '\u0627', '\u06cc': '\u064a', '\u06a9': '\u0643' };
const LAST = { ى: 'ي', ة: 'ه' };
const [STOP, NUMBER, LATIN] = ['<s>', '<n>', '<l>'];
const PLACES = [[-1], [1], [-1, 1], [-2, -1], [1, 2]];
const SMOOTH = [4, 4, 2, 2, 2];
const SHARE = [1, 1, 0.6, 0.4, 0.4];
const SWAPS = ['اأ', 'اإ', 'اآ', 'هة', 'ةه', 'يى', 'ىي', 'إا', 'أا', 'أإ', 'إأ'];
const STEP = 12;

const CODES = Uint32Array.from({ length: 256 }, (_, code) => {
  for (let i = 0; i < 8; i++) code = code & 1 ? (code >>> 1) ^ 0xedb88320 : code >>> 1;
  return code;
});
const bytes = new TextEncoder();

export function key(table, word, around) {
  let sum = 0xffffffff;
  for (const byte of bytes.encode(`${table} ${word} ${around.join(' ')}`)) sum = CODES[(sum ^ byte) & 255] ^ (sum >>> 8);
  return (sum ^ 0xffffffff) >>> 0;
}

export const bare = (word) => word.replace(MARKS, '').replace(/[\u0671\u06cc\u06a9]/g, (letter) => SAME[letter]);

export function fold(word) {
  word = word.replace(/[أإآ]/g, 'ا');
  const last = word.at(-1);
  return word.length > 1 ? word.slice(0, -1) + (LAST[last] ?? last) : word;
}

export function tokens(text) {
  const found = [[STOP, 0, 0]];
  for (const { 0: piece, index } of text.matchAll(TOKEN)) {
    const word = /^[A-Za-z]/.test(piece) ? LATIN : /^[0-9\u0660-\u0669\u06f0-\u06f9]/.test(piece) ? NUMBER : /^[.\u060c\u061b:\u061f!?\n()\u00ab\u00bb"|*=]/.test(piece) ? STOP : bare(piece);
    if (word && !(word === STOP && found.at(-1)[0] === STOP)) found.push([word, index, index + piece.length]);
  }
  const end = [STOP, text.length, text.length];
  return [...found, end, end];
}

function clues(typed, offered, [nt, no], counts, cost, left, right) {
  let odds = Math.log((no + 0.5) / (nt + 0.5));
  const sides = counts.map(([ct, co], table) => {
    const both = ct + co;
    if (!both) return 0;
    const usual = (both + 1) / (nt + no + 2);
    const smooth = SMOOTH[table];
    const gain = Math.log((co + smooth * usual) / (no + 0.5 + smooth)) - Math.log((ct + smooth * usual) / (nt + 0.5 + smooth));
    odds += SHARE[table] * gain;
    return gain;
  });
  odds -= cost;
  const against = [0, 1].some((side) => counts[side][0] + counts[side][1] >= 3 && sides[side] < -1);
  const support = [0, 1].some((side) => counts[side][1] >= 2 && sides[side] > 0);
  if (odds <= -1 || against || !support) return null;
  const plain = counts.slice(0, 2).map(([ct, co]) => Math.log((co + 0.5) / (no + 1)) - Math.log((ct + 0.5) / (nt + 1)));
  const changed = new Set([...typed].map((letter, i) => letter + offered[i]).filter((pair) => pair[0] !== pair[1]));
  return [
    odds / 5,
    Math.log(no) / 5,
    Math.log(nt + 1) / 5,
    ...counts.flat().map((number) => Math.log1p(number) / 3),
    Math.max(...plain) / 5,
    Math.min(...plain) / 5,
    counts.slice(2).filter(([, co]) => co > 0).length / 3,
    counts.slice(2).filter(([ct]) => ct > 0).length / 3,
    ...SWAPS.map((swap) => Number(changed.has(swap))),
    Number(typed.length <= 3),
    Number(/عل[يى]$/.test(typed)),
    Number(left[0] === '<'),
    Number(right[0] === '<'),
  ];
}

export class Siyaq {
  constructor(data) {
    const size = new DataView(data.buffer, data.byteOffset).getUint32(0, true);
    const head = JSON.parse(new TextDecoder().decode(data.subarray(4, 4 + size)));
    this.times = new Map(Object.entries(head.times));
    this.pairs = new Map(Object.entries(head.pairs));
    this.weights = head.weights;
    this.line = head.line;
    this.keys = new Uint32Array(head.entries);
    this.levels = data.subarray(data.length - head.entries);
    let at = 4 + size;
    let before = 0;
    for (let i = 0; i < head.entries; i++) {
      let gap = 0;
      let scale = 1;
      let byte;
      do {
        byte = data[at++];
        gap += (byte & 127) * scale;
        scale *= 128;
      } while (byte > 127);
      before += gap;
      this.keys[i] = before;
    }
  }

  count(table, word, around) {
    const wanted = key(table, word, around);
    let [low, high] = [0, this.keys.length];
    while (low < high) {
      const middle = (low + high) >>> 1;
      if (this.keys[middle] < wanted) low = middle + 1;
      else high = middle;
    }
    return this.keys[low] === wanted ? 2 ** (this.levels[low] / STEP) : 0;
  }

  best(words, at) {
    const typed = words[at];
    const near = (step) => fold(words[at + step] ?? STOP);
    let top = null;
    for (const [offered, cost] of this.pairs.get(typed) ?? []) {
      const counts = PLACES.map((places, table) => [typed, offered].map((word) => this.count(table, word, places.map(near))));
      const found = clues(typed, offered, [this.times.get(typed), this.times.get(offered)], counts, cost, near(-1), near(1));
      if (!found) continue;
      const [middle, spread, weights] = this.weights;
      const total = found.reduce((sum, value, i) => sum + (weights[i] * (value - middle[i])) / spread[i], weights.at(-1));
      const sure = 1 / (1 + Math.exp(-total));
      if (!top || sure > top[1]) top = [offered, sure];
    }
    return top;
  }

  check(text, line = this.line) {
    const found = tokens(text);
    const words = found.map(([word]) => word);
    return found.flatMap(([, start, end], at) => {
      const top = this.best(words, at);
      return top && top[1] > line ? [{ start, end, typed: text.slice(start, end), offered: top[0], sure: Math.round(top[1] * 1000) / 1000 }] : [];
    });
  }
}

export async function open(source) {
  const stream = (await fetch(source)).body.pipeThrough(new DecompressionStream('gzip'));
  return new Siyaq(new Uint8Array(await new Response(stream).arrayBuffer()));
}

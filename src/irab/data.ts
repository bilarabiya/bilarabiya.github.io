import { readFileSync } from 'node:fs';
import type { Data } from './shared';

export const data = JSON.parse(readFileSync('public/irab/irab.json', 'utf8')) as Data;
export const words = data.sentences.flatMap((s) => s.w.filter((w) => w.i));

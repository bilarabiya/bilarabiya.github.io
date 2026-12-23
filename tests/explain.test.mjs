import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { explain } from '../src/reference/explain.js';

const read = (name) => readFileSync(new URL(`../src/reference/search/${name}`, import.meta.url), 'utf8');
const cases = read('cases.jsonl').trim().split('\n').map((line) => JSON.parse(line));
const { rules } = JSON.parse(read('rules.json'));

test('every match is explained by its rule', () => {
  const letters = rules.filter((r) => r.group === 'letters' && !['search-article', 'search-distinct'].includes(r.name)).map((r) => r.name);
  for (const { id, rule, query, text, matches } of cases) {
    if (!letters.includes(rule) || !matches.length) continue;
    const found = [...text].slice(...matches[0]).join('');
    const { equal, rules: why } = explain(query, found);
    assert.ok(equal, id);
    assert.ok(why.includes(rule), `${id}: ${why}`);
  }
});

test('different letters are never equal', () => {
  for (const { query, text } of cases.filter((c) => c.rule === 'search-distinct')) {
    for (const word of text.split(' ')) assert.equal(explain(query, word).equal, false, `${query} ${word}`);
  }
});

test('the same word needs no rule, and nothing equals nothing', () => {
  assert.deepEqual(explain('أَحمد', 'أَحمد'), { equal: true, rules: [] });
  assert.deepEqual(explain('أحمد', 'احمد').rules, ['search-alef']);
  assert.equal(explain('', '').equal, false);
  assert.equal(explain('مكتبه', 'المكتبة').part, true);
  assert.equal(explain('حبر', 'خبر').part, false);
});

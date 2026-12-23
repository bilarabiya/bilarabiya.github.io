import type { Shape } from './topics';

const joiner = '\u200d';

export const drawn = ({ letters, form, marks }: Shape) => {
  const word = [...letters].map((letter, i) => letter + (marks[i] ?? '')).join('');
  return (form === 'medial' || form === 'final' ? joiner : '') + word + (form === 'medial' || form === 'initial' ? joiner : '');
};

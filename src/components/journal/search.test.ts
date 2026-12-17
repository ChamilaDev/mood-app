import { expect, it } from 'vitest';
import { ENTRIES } from '@/data/demo';
import { matches } from './search';

const found = (query: string) => ENTRIES.filter((e) => matches(e, query)).map((e) => e.id);

it('searches notes, moods, feelings and activities, ignoring case and spaces', () => {
  expect(found(' AMMA ')).toEqual(['e4']);
  expect(found('tired')).toEqual(['e3', 'e1']);
  expect(found('outdoors')).toEqual(['e5']);
  expect(found('okay')).toEqual(['e3']);
  expect(found('zebra')).toEqual([]);
});

it('treats straight and curly apostrophes the same', () => {
  expect(found("didn't")).toEqual(['e1']);
  expect(found('didn’t')).toEqual(['e1']);
});

it('finds everything for an empty search', () => {
  expect(found('  ')).toHaveLength(ENTRIES.length);
});

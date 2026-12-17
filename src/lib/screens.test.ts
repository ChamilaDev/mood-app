import { expect, it } from 'vitest';
import { screenFor } from './screens';

it.each([
  ['/app', 'plain'],
  ['/app/today', 'tab'],
  ['/app/habits/', 'tab'],
  ['/app/habits/new', 'flow'],
  ['/app/check-in', 'flow'],
  ['/app/habits/walk', 'push'],
  ['/app/nope', 'plain']
])('%s is a %s screen', (path, kind) => {
  expect(screenFor(path).kind).toBe(kind);
});

it('keeps all tabs in one layout', () => {
  expect(screenFor('/app/today').key).toBe(screenFor('/app/journal').key);
});

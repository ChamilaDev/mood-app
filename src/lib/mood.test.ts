import { describe, expect, it } from 'vitest';
import { MOODS } from '@/data/demo';
import { blushOpacity, browPaths, eyeRy, labelFor, moodColor, moodIndex, moodValue, mouthPath } from './mood';

const everyValue = Array.from({ length: 101 }, (_, i) => i);
const numbers = (path: string) => path.match(/[\d.]+/g)!.map(Number);

describe('moodIndex', () => {
  it.each([[0, 0], [12, 0], [13, 1], [37, 1], [38, 2], [62, 2], [63, 3], [72, 3], [87, 3], [88, 4], [100, 4]])('%i → %i', (value, index) => {
    expect(moodIndex(value)).toBe(index);
  });

  it('stays in range and matches the words', () => {
    expect(moodIndex(-20)).toBe(0);
    expect(moodIndex(140)).toBe(4);
    expect([72, 12, 13].map(labelFor)).toEqual(['Good', 'Rough', 'Low']);
    expect(MOODS.map((_, i) => moodIndex(moodValue(i)))).toEqual([0, 1, 2, 3, 4]);
  });
});

describe('moodColor', () => {
  it('is the exact mood colour at each stop', () => {
    expect([0, 25, 50, 75, 100].map((v) => moodColor(v, 'fill'))).toEqual(['rgb(139,124,246)', 'rgb(90,169,230)', 'rgb(246,196,69)', 'rgb(92,201,138)', 'rgb(255,143,107)']);
    expect(moodColor(75, 'soft')).toBe('rgb(230,247,238)');
    expect(moodColor(75, 'ink')).toBe('rgb(31,122,74)');
  });

  it('blends between neighbours and clamps', () => {
    expect(moodColor(72, 'fill')).toBe('rgb(110,200,130)');
    expect(moodColor(-5, 'fill')).toBe(moodColor(0, 'fill'));
    expect(moodColor(105, 'fill')).toBe(moodColor(100, 'fill'));
  });
});

describe('face', () => {
  it('bends the mouth from a frown to a smile', () => {
    expect(mouthPath(0)).toBe('M34 63 Q50 49.0 66 63');
    expect(mouthPath(100)).toBe('M34 63 Q50 79.0 66 63');
  });

  it('lifts the inner brows when sad and arches them when happy', () => {
    expect(browPaths(0)).toEqual({ left: 'M30 35.0 Q37 30.2 44 27.0', right: 'M56 27.0 Q63 30.2 70 35.0' });
    const [, outer, , middle, , inner] = numbers(browPaths(100).left);
    expect(inner).toBe(outer);
    expect(middle).toBeLessThan(inner - 2);
  });

  it('never angles the brows down towards the middle, and keeps them symmetrical', () => {
    for (const value of everyValue) {
      const { left, right } = browPaths(value);
      const [x1, outer, x2, middle, x3, inner] = numbers(left);
      expect(inner).toBeLessThanOrEqual(outer);
      expect(numbers(right)).toEqual([100 - x3, inner, 100 - x2, middle, 100 - x1, outer]);
    }
  });

  it('grows the eyes and blush with mood', () => {
    expect([0, 100].map(eyeRy)).toEqual([5, 6.5]);
    expect(blushOpacity(0)).toBe(0);
    expect(blushOpacity(100)).toBeCloseTo(0.45);
  });
});

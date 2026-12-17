import { describe, expect, it } from 'vitest';
import { HABITS } from '@/data/demo';
import type { TrackedHabit } from '@/store/habits';
import { blankDraft, clockText, createdText, daysText, detailOf, draftOf, draftSummary, habitFrom, heroText, stepAmount } from './habits';

const week = (...on: number[]) => Array.from({ length: 7 }, (_, i) => on.includes(i));
const walk: TrackedHabit = { ...HABITS[0], done: [] };
const read: TrackedHabit = { ...HABITS[1], done: [] };

describe('wording', () => {
  it('sums up the days', () => {
    expect([week(0, 1, 2, 3, 4, 5, 6), week(0, 1, 2, 3, 4), week(5, 6), week(0, 5), week(1, 2, 3, 4, 5), week(3), week()].map(daysText)).toEqual([
      'every day',
      'weekdays',
      'weekends',
      '2 days a week',
      '5 days a week',
      '1 day a week',
      'no days yet'
    ]);
  });

  it('matches the approved screens', () => {
    expect(draftSummary(blankDraft())).toBe('10 min · weekdays · morning');
    expect(heroText(walk)).toBe('20 minutes · every day · before 9 am');
    expect(heroText(read)).toBe('10 pages · every day');
    expect(createdText(blankDraft())).toBe('It starts today, weekdays. We’ll give you a gentle nudge in the morning.');
  });

  it('handles off, one time and a later first day', () => {
    expect(draftSummary({ ...blankDraft(), amount: 1, unit: 'times', reminder: 3 })).toBe('1 time · weekdays');
    expect(createdText({ ...blankDraft(), days: week(5, 6), reminder: 3 })).toBe('It starts on Saturday, weekends. No reminders, you’ve got this.');
    expect(createdText({ ...blankDraft(), days: week(4), reminder: 1 })).toBe('It starts tomorrow, 1 day a week. We’ll give you a gentle nudge around noon.');
  });

  it('writes the time in 12 hours', () => {
    expect(['7:30', '12:00', '21:45', '0:05'].map(clockText)).toEqual(['7:30 am', '12:00 pm', '9:45 pm', '12:05 am']);
  });
});

describe('the form', () => {
  it('steps minutes in fives and the rest in ones', () => {
    expect([stepAmount(10, 'min', 1), stepAmount(5, 'min', -1), stepAmount(1, 'min', 1), stepAmount(120, 'min', 1)]).toEqual([15, 1, 5, 120]);
    expect([stepAmount(10, 'times', -1), stepAmount(1, 'pages', -1)]).toEqual([9, 1]);
  });

  it('changes nothing when a demo habit is saved as it was', () => {
    for (const { doneToday: _doneToday, streak: _streak, ...habit } of HABITS) {
      const { id: _id, startedOn: _startedOn, ...rest } = habit;
      expect(habitFrom(draftOf({ ...habit, done: [] }), { ...habit, done: [] })).toEqual(rest);
    }
  });

  it('keeps the text in step with the goal, and drops it for a new name', () => {
    expect(habitFrom({ ...draftOf(walk), amount: 25 }, walk).detail).toBe('25 min · before 9 am');
    const renamed = habitFrom({ ...draftOf(walk), name: 'Evening walk', reminder: 2 }, walk);
    expect(renamed).toMatchObject({ detail: '', reminder: '21:00' });
    expect(detailOf(renamed)).toBe('20 min · every day');
  });
});

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HABITS, WALK } from '@/data/demo';

const saved = new Map<string, string>();
// Tests run in Node, where zustand finds no window.localStorage
vi.stubGlobal('window', {
  localStorage: {
    getItem: (key: string) => saved.get(key) ?? null,
    setItem: (key: string, value: string) => saved.set(key, value),
    removeItem: (key: string) => saved.delete(key)
  }
});

// Loaded fresh each time, like a page reload
const load = async () => {
  vi.resetModules();
  return { ...(await import('./app')), ...(await import('./checkins')), ...(await import('./habits')) };
};
const checkin = { value: 72, note: ' Nice walk ', feelings: ['Calm'], activities: ['Outdoors'] };

beforeEach(() => saved.clear());

describe('habits', () => {
  it('seeds histories that match the streaks in demo.ts', async () => {
    const { useHabits, streakOf, isDone } = await load();
    const { habits } = useHabits.getState();
    expect(habits.map(streakOf)).toEqual(HABITS.map((h) => h.streak));
    expect(habits.map((h) => isDone(h))).toEqual(HABITS.map((h) => h.doneToday));
    expect(habits[0].done).toHaveLength(27);
    expect(habits[0].done.filter((d) => d.startsWith('2026-12'))).toHaveLength(15);
    for (const h of habits) expect(h.done.every((d) => d >= h.startedOn)).toBe(true);
  });

  it('keeps the streak alive until the day is over, and recalculates past days', async () => {
    const { useHabits, streakOf } = await load();
    const { toggle } = useHabits.getState();
    const walk = () => useHabits.getState().habits[0];
    toggle('walk');
    expect(streakOf(walk())).toBe(2);
    toggle('walk');
    expect(streakOf(walk())).toBe(3);
    toggle('walk', '2026-12-14');
    expect(streakOf(walk())).toBe(14);
  });

  it('skips days off in a streak', async () => {
    const { useHabits, streakOf } = await load();
    const weekdays = [true, true, true, true, true, false, false];
    const done = ['2026-12-10', '2026-12-11', '2026-12-14', '2026-12-15', '2026-12-16'];
    useHabits.getState().updateHabit('walk', { days: weekdays, done });
    expect(streakOf(useHabits.getState().habits[0])).toBe(5);
  });

  it('works out the numbers on Habit detail', async () => {
    const { useHabits, bestStreakOf, thisMonth, sinceStart, dayState } = await load();
    const walk = () => useHabits.getState().habits[0];
    expect(thisMonth(walk())).toMatchObject({ done: 15, total: 17 });
    expect(sinceStart(walk())).toMatchObject({ done: 27, total: 31 });
    expect(bestStreakOf(walk())).toBe(10);
    expect(['2026-11-16', '2026-12-03', '2026-12-17', '2026-12-18'].map((d) => dayState(walk(), d))).toEqual(['before', 'missed', 'done', 'future']);
    useHabits.getState().toggle('walk', '2026-12-14');
    expect(thisMonth(walk())).toMatchObject({ done: 16, total: 17 });
    expect(bestStreakOf(walk())).toBe(14);
  });

  it('only counts scheduled days, plus extra ones that were done', async () => {
    const { useHabits, thisMonth, dayState } = await load();
    const weekdays = [true, true, true, true, true, false, false];
    const id = useHabits.getState().addHabit({ ...useHabits.getState().habits[0], days: weekdays });
    const habit = () => useHabits.getState().habits.find((h) => h.id === id)!;
    expect(habit()).toMatchObject({ startedOn: '2026-12-17', done: [] });
    expect(thisMonth(habit())).toEqual({ done: 0, total: 1, ratio: 0 });
    expect(dayState(habit(), '2026-12-17')).toBe('open');
    // Friday 11 to Thursday 17, with a Saturday done
    useHabits.getState().updateHabit(id, { startedOn: '2026-12-11', done: ['2026-12-12'] });
    expect(thisMonth(habit())).toMatchObject({ done: 1, total: 6 });
    expect(dayState(habit(), '2026-12-13')).toBe('off');
  });

  it('finds the mood averages in demo.ts', async () => {
    const { useHabits, useCheckins, dayMood, moodLink } = await load();
    const link = (i: number) => moodLink(useHabits.getState().habits[i], (d) => dayMood(useCheckins.getState().entries, d));
    expect(link(0)?.with.toFixed(1)).toBe(WALK.moodWith.toFixed(1));
    expect(link(0)?.without.toFixed(1)).toBe(WALK.moodWithout.toFixed(1));
    // Read was only missed once
    expect(link(1)).toBeNull();
  });

  it('keeps water between 0 and 8', async () => {
    const { useHabits } = await load();
    useHabits.getState().setWater(12);
    expect(useHabits.getState().water).toBe(8);
    useHabits.getState().setWater(-1);
    expect(useHabits.getState().water).toBe(0);
  });
});

describe('check-ins', () => {
  it('adds to the top and moves the streak from 23 to 24 once', async () => {
    const { useCheckins, checkinStreak, hasCheckedIn } = await load();
    expect(hasCheckedIn(useCheckins.getState())).toBe(false);
    expect(checkinStreak(useCheckins.getState())).toBe(23);
    useCheckins.getState().add(checkin);
    useCheckins.getState().add(checkin);
    expect(checkinStreak(useCheckins.getState())).toBe(24);
    expect(useCheckins.getState().entries).toHaveLength(7);
    expect(useCheckins.getState().entries[0]).toMatchObject({ note: 'Nice walk', date: '2026-12-17', time: '2:41 pm' });
  });
});

describe('dayMood', () => {
  it('uses the demo moods, then the average of the day once the visitor checks in', async () => {
    const { useCheckins, dayMood } = await load();
    const week = () => ['14', '15', '16', '17', '18'].map((d) => dayMood(useCheckins.getState().entries, `2026-12-${d}`));
    expect(week()).toEqual([25, 75, 100, 75, null]);
    useCheckins.getState().add({ ...checkin, value: 25 });
    expect(week()).toEqual([25, 75, 100, 50, null]);
  });
});

describe('persistence', () => {
  it('survives a reload, and reset() goes back to the demo for good', async () => {
    let app = await load();
    app.useApp.getState().setName('Nethmi');
    app.useCheckins.getState().add(checkin);
    app.useHabits.getState().setWater(8);

    app = await load();
    expect(app.useApp.getState().name).toBe('Nethmi');
    expect(app.hasCheckedIn(app.useCheckins.getState())).toBe(true);
    expect(app.useHabits.getState().water).toBe(8);

    app.reset();
    for (const state of [app, await load()]) {
      expect(state.useApp.getState().name).toBe('Sanduni');
      expect(state.useCheckins.getState().entries).toHaveLength(5);
      expect(state.useHabits.getState().water).toBe(6);
    }
  });
});

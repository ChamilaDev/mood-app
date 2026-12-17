import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { HABITS, WALK, WATER, type Habit } from '@/data/demo';
import { addDays, daysBetween, TODAY_ISO, toIso, weekdayIndex } from '@/lib/dates';

/** A habit with its full history. Streaks and "done today" are worked out from `done`, never stored. */
export interface TrackedHabit extends Omit<Habit, 'doneToday' | 'streak'> {
  /** ISO dates it was completed on */
  done: string[];
}

interface HabitsState {
  habits: TrackedHabit[];
  /** Glasses of water today */
  water: number;
  toggle: (id: string, date?: string) => void;
  setWater: (glasses: number) => void;
  /** Returns the new habit's id */
  addHabit: (habit: Omit<TrackedHabit, 'id' | 'startedOn' | 'done'>) => string;
  updateHabit: (id: string, changes: Partial<Omit<TrackedHabit, 'id'>>) => void;
}

/** Rebuilds a history that gives the demo's streak: every day since the start, except the day before the streak began */
const historyOf = ({ id, startedOn, streak, doneToday }: Habit): string[] => {
  if (id === 'walk') return [...WALK.novemberDone.map((day) => toIso(2026, 11, day)), ...WALK.decemberDone.map((day) => toIso(2026, 12, day))];
  const missed = addDays(TODAY_ISO, doneToday ? -streak : -streak - 1);
  return Array.from({ length: daysBetween(startedOn, TODAY_ISO) + 1 }, (_, i) => addDays(startedOn, i)).filter(
    (date) => date !== missed && (doneToday || date !== TODAY_ISO)
  );
};

const seedHabits = (): TrackedHabit[] =>
  HABITS.map((habit) => {
    const { doneToday: _doneToday, streak: _streak, ...rest } = habit;
    return { ...rest, done: historyOf(habit) };
  });

const newId = () => `h-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const useHabits = create<HabitsState>()(
  persist(
    (set) => ({
      habits: seedHabits(),
      water: WATER.today,
      toggle: (id, date = TODAY_ISO) =>
        set(({ habits }) => ({
          habits: habits.map((h) => (h.id === id ? { ...h, done: h.done.includes(date) ? h.done.filter((d) => d !== date) : [...h.done, date].sort() } : h))
        })),
      setWater: (glasses) => set({ water: Math.max(0, Math.min(WATER.goal, glasses)) }),
      addHabit: (habit) => {
        const id = newId();
        set(({ habits }) => ({ habits: [...habits, { ...habit, id, startedOn: TODAY_ISO, done: [] }] }));
        return id;
      },
      updateHabit: (id, changes) => set(({ habits }) => ({ habits: habits.map((h) => (h.id === id ? { ...h, ...changes } : h)) }))
    }),
    { name: 'tide-habits', version: 1 }
  )
);

export const isDone = (habit: TrackedHabit, date: string = TODAY_ISO) => habit.done.includes(date);
export const isScheduled = (habit: TrackedHabit, date: string = TODAY_ISO) => habit.days[weekdayIndex(date)];

/** Days in a row up to today. Gentle: days off don't break it, and neither does today until it's over. */
export const streakOf = (habit: TrackedHabit) => {
  let streak = 0;
  for (let date = TODAY_ISO; date >= habit.startedOn; date = addDays(date, -1)) {
    if (isDone(habit, date)) streak++;
    else if (isScheduled(habit, date) && date !== TODAY_ISO) break;
  }
  return streak;
};

/** The longest streak so far, counted just as gently */
export const bestStreakOf = (habit: TrackedHabit) => {
  let best = 0;
  let run = 0;
  for (let date = habit.startedOn; date <= TODAY_ISO; date = addDays(date, 1)) {
    if (isDone(habit, date)) best = Math.max(best, ++run);
    else if (isScheduled(habit, date) && date !== TODAY_ISO) run = 0;
  }
  return best;
};

/** Days done out of the days that count: the scheduled ones, and any extra day it was done anyway */
const doneBetween = (habit: TrackedHabit, from: string) => {
  let done = 0;
  let total = 0;
  for (let date = from > habit.startedOn ? from : habit.startedOn; date <= TODAY_ISO; date = addDays(date, 1)) {
    if (isDone(habit, date)) done++;
    if (isDone(habit, date) || isScheduled(habit, date)) total++;
  }
  return { done, total, ratio: total ? done / total : 0 };
};
export const thisMonth = (habit: TrackedHabit) => doneBetween(habit, `${TODAY_ISO.slice(0, 7)}-01`);
export const sinceStart = (habit: TrackedHabit) => doneBetween(habit, habit.startedOn);

/** before: not started yet · off: not one of its days · open: today, still to do */
export type DayState = 'before' | 'future' | 'done' | 'missed' | 'off' | 'open';
export const dayState = (habit: TrackedHabit, date: string): DayState => {
  if (date > TODAY_ISO) return 'future';
  if (date < habit.startedOn) return 'before';
  if (isDone(habit, date)) return 'done';
  if (!isScheduled(habit, date)) return 'off';
  return date === TODAY_ISO ? 'open' : 'missed';
};

/** A single day proves nothing */
const ENOUGH_DAYS = 2;
/** This month's average mood (0–4) on days with the habit and days without, or null with too few days to compare */
export const moodLink = (habit: TrackedHabit, moodOn: (date: string) => number | null) => {
  const moods = { with: [] as number[], without: [] as number[] };
  const month = `${TODAY_ISO.slice(0, 7)}-01`;
  for (let date = month > habit.startedOn ? month : habit.startedOn; date <= TODAY_ISO; date = addDays(date, 1)) {
    const mood = moodOn(date);
    // Today isn't a day without it until it's over
    if (mood === null || dayState(habit, date) === 'open') continue;
    moods[isDone(habit, date) ? 'with' : 'without'].push(mood / 25);
  }
  if (Math.min(moods.with.length, moods.without.length) < ENOUGH_DAYS) return null;
  const average = (list: number[]) => list.reduce((a, b) => a + b, 0) / list.length;
  return { with: average(moods.with), without: average(moods.without) };
};

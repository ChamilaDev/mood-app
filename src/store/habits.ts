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

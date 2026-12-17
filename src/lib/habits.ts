// Wording, colours and the new-habit form's rules. What a habit has achieved is in store/habits.ts.
import { NEW_HABIT, WALK, type Habit } from '@/data/demo';
import type { TrackedHabit } from '@/store/habits';
import { addDays, TODAY_ISO, weekdayIndex, WEEKDAYS } from './dates';

type Unit = Habit['goal']['unit'];
type Goal = Habit['goal'];

const TEAL = '#13857f';
/** White only reads well on teal. The lighter habit colours get navy, like the faces. */
export const onFill = (fill: string) => (fill === TEAL ? 'var(--bg)' : 'var(--ink)');
/** Small numbers on a habit's colour. Green and lilac need something darker than navy to stay readable. */
export const numberOnFill = (fill: string) => ({ '#5cc98a': '#0f4428', '#8b7cf6': '#221a58' })[fill] ?? onFill(fill);

// ---- Wording ----

const plural = (amount: number, unit: string) => (amount === 1 ? unit.replace(/s$/, '') : unit);
/** "10 min", "1 time", "3 pages" */
export const goalText = ({ amount, unit }: Goal) => `${amount} ${unit === 'min' ? unit : plural(amount, unit)}`;
/** The same with "minutes" in full */
const longGoalText = ({ amount, unit }: Goal) => `${amount} ${plural(amount, unit === 'min' ? 'minutes' : unit)}`;

/** Monday first: "every day", "weekdays", "weekends" or "3 days a week" */
export const daysText = (days: boolean[]) => {
  const count = days.filter(Boolean).length;
  if (count === 0) return 'no days yet';
  if (count === 7) return 'every day';
  if (count === 5 && !days[5] && !days[6]) return 'weekdays';
  if (count === 2 && days[5] && days[6]) return 'weekends';
  return `${count} ${plural(count, 'days')} a week`;
};

export const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** '21:30' → '9:30 pm' */
export const clockText = (time: string) => {
  const [hour, minutes] = time.split(':');
  return `${Number(hour) % 12 || 12}:${minutes} ${Number(hour) < 12 ? 'am' : 'pm'}`;
};

/** The line under a habit's name. Habits made in the app have no text of their own. */
export const detailOf = (habit: Pick<TrackedHabit, 'detail' | 'goal' | 'days'>) => habit.detail || `${goalText(habit.goal)} · ${daysText(habit.days)}`;

/** "20 minutes · every day · before 9 am" */
export const heroText = ({ detail, goal, days }: Pick<TrackedHabit, 'detail' | 'goal' | 'days'>) => {
  const prefix = `${goalText(goal)} · `;
  return [longGoalText(goal), daysText(days), detail.startsWith(prefix) && detail.slice(prefix.length)].filter(Boolean).join(' · ');
};

// ---- Reminders ----

/** Morning, Noon, Evening: the times offered, and the one each starts on */
const SLOTS = [
  { times: WALK.reminderTimes, start: '7:30' },
  { times: ['12:00', '12:30', '13:00', '13:30'], start: '12:00' },
  { times: ['21:00', '21:30', '21:45', '22:00'], start: '21:00' }
];
export const OFF = SLOTS.length;
export const DEFAULT_REMINDER = SLOTS[0].start;

/** Index into NEW_HABIT.reminders */
export const reminderSlot = (time: string | null) => {
  if (time === null) return OFF;
  const hour = parseInt(time, 10);
  if (hour < 12) return 0;
  return hour < 17 ? 1 : 2;
};
export const slotTimes = (time: string) => SLOTS[reminderSlot(time)].times;

// ---- The form ----

export interface HabitDraft {
  name: string;
  icon: Habit['icon'];
  /** Index into NEW_HABIT.colors */
  color: number;
  amount: number;
  unit: Unit;
  days: boolean[];
  /** Index into NEW_HABIT.reminders */
  reminder: number;
}

export const blankDraft = (): HabitDraft => ({ ...NEW_HABIT.defaults, unit: NEW_HABIT.defaults.unit as Unit });

export const draftOf = ({ name, icon, color, goal, days, reminder }: TrackedHabit): HabitDraft => ({
  name,
  icon,
  color: Math.max(
    0,
    NEW_HABIT.colors.findIndex((c) => c.color === color)
  ),
  amount: goal.amount,
  unit: goal.unit,
  days,
  reminder: reminderSlot(reminder)
});

/** The draft as a habit. Pass the one being edited to keep what the form doesn't show: its exact time and its own text. */
export const habitFrom = (draft: HabitDraft, editing?: TrackedHabit): Omit<TrackedHabit, 'id' | 'startedOn' | 'done'> => {
  const { color, soft, ink } = NEW_HABIT.colors[draft.color];
  const name = draft.name.trim();
  const goal = { amount: draft.amount, unit: draft.unit };
  const sameSlot = editing && reminderSlot(editing.reminder) === draft.reminder;
  const oldGoal = editing && `${goalText(editing.goal)} · `;

  let detail = '';
  // "20 min · before 9 am" follows the goal. A new name makes it a different habit, so old text goes.
  if (editing && oldGoal && editing.name === name) {
    detail = editing.detail.startsWith(oldGoal) ? `${goalText(goal)} · ${editing.detail.slice(oldGoal.length)}` : editing.detail;
  }
  return { name, detail, icon: draft.icon, color, soft, ink, goal, days: draft.days, reminder: sameSlot ? editing.reminder : (SLOTS[draft.reminder]?.start ?? null) };
};

/** "10 min · weekdays · morning" */
export const draftSummary = ({ amount, unit, days, reminder }: HabitDraft) =>
  [goalText({ amount, unit }), daysText(days), reminder < OFF && NEW_HABIT.reminders[reminder].toLowerCase()].filter(Boolean).join(' · ');

export const MAX_AMOUNT = 120;
/** Minutes move in fives (1, 5, 10 …), everything else one at a time */
export const stepAmount = (amount: number, unit: Unit, direction: 1 | -1) => {
  const size = unit === 'min' ? 5 : 1;
  const next = direction > 0 ? (Math.floor(amount / size) + 1) * size : (Math.ceil(amount / size) - 1) * size;
  return Math.max(1, Math.min(MAX_AMOUNT, next));
};

/** The first day on the habit's schedule, from today on: "today", "tomorrow" or "on Saturday" */
export const firstDayText = (days: boolean[]) => {
  const ahead = days.map((_, i) => i).find((i) => days[weekdayIndex(addDays(TODAY_ISO, i))]) ?? 0;
  if (ahead === 0) return 'today';
  return ahead === 1 ? 'tomorrow' : `on ${WEEKDAYS[weekdayIndex(addDays(TODAY_ISO, ahead))]}`;
};

/** The line on the success view */
export const createdText = ({ days, reminder }: HabitDraft) => {
  const nudge = ['in the morning', 'around noon', 'in the evening'][reminder];
  return `It starts ${firstDayText(days)}, ${daysText(days)}. ${nudge ? `We’ll give you a gentle nudge ${nudge}.` : 'No reminders, you’ve got this.'}`;
};

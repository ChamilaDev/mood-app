import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DAILY_MOOD, ENTRIES, TODAY, USER, type Entry } from '@/data/demo';
import { dayOf, isFuture } from '@/lib/dates';
import { moodValue } from '@/lib/mood';

export interface Checkin extends Entry {
  /** Saved by the visitor, not part of the demo content */
  own?: boolean;
}
export type NewCheckin = Pick<Entry, 'value' | 'note' | 'feelings' | 'activities'>;

interface CheckinsState {
  /** Newest first */
  entries: Checkin[];
  add: (checkin: NewCheckin) => void;
}

// crypto.randomUUID is missing on plain http, which is how the app is tested on a phone over Wi-Fi
const newId = () => `c-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const useCheckins = create<CheckinsState>()(
  persist(
    (set) => ({
      entries: ENTRIES,
      add: (checkin) =>
        set(({ entries }) => ({
          entries: [{ ...checkin, note: checkin.note.trim(), id: newId(), date: TODAY.iso, dayLabel: 'Today', time: TODAY.time, own: true }, ...entries]
        }))
    }),
    { name: 'tide-checkins', version: 1 }
  )
);

/** Has anyone checked in on this device? Welcome is skipped once they have. */
export const hasCheckedIn = ({ entries }: Pick<CheckinsState, 'entries'>) => entries.some((e) => e.own);
/** 23 days, then 24 from the visitor's first check-in on */
export const checkinStreak = (state: Pick<CheckinsState, 'entries'>) => USER.checkinStreak + (hasCheckedIn(state) ? 1 : 0);

/**
 * A day's mood, 0–100, or null without a check-in. Demo days use DAILY_MOOD;
 * once the visitor checks in, that day becomes the average of its entries.
 */
export const dayMood = (entries: Checkin[], date: string): number | null => {
  const onDay = entries.filter((e) => e.date === date);
  if (onDay.some((e) => e.own)) return onDay.reduce((sum, e) => sum + e.value, 0) / onDay.length;
  const inDemo = date.startsWith(TODAY.iso.slice(0, 7)) && !isFuture(date);
  return inDemo ? moodValue(DAILY_MOOD[dayOf(date) - 1]) : null;
};

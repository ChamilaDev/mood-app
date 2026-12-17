import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ENTRIES, TODAY, USER, type Entry } from '@/data/demo';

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

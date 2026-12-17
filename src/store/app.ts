import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { USER } from '@/data/demo';
import { useCheckins } from './checkins';
import { useHabits } from './habits';

interface Settings {
  /** 24-hour "HH:MM" */
  checkinReminder: string;
  weekStartsOn: 'mon' | 'sun';
}

interface AppState {
  name: string;
  onboardingSeen: boolean;
  settings: Settings;
  setName: (name: string) => void;
  setOnboardingSeen: () => void;
  updateSettings: (changes: Partial<Settings>) => void;
}

export const useApp = create<AppState>()(
  persist(
    (set) => ({
      name: USER.name,
      onboardingSeen: false,
      settings: { checkinReminder: '20:00', weekStartsOn: 'mon' },
      setName: (name) => set({ name }),
      setOnboardingSeen: () => set({ onboardingSeen: true }),
      updateSettings: (changes) => set(({ settings }) => ({ settings: { ...settings, ...changes } }))
    }),
    { name: 'tide-app', version: 1 }
  )
);

/** Throws away everything saved on this device and goes back to the demo content */
export const reset = () => {
  for (const store of [useApp, useCheckins, useHabits]) store.persist.clearStorage();
  useApp.setState(useApp.getInitialState(), true);
  useCheckins.setState(useCheckins.getInitialState(), true);
  useHabits.setState(useHabits.getInitialState(), true);
};

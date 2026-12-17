/** Short vibrations. Safe no-ops where the Vibration API is missing (iOS, desktop). */
const vibrate = (pattern: number | number[]) => {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    // Blocked by the browser: the app works the same without it.
  }
};

/** Ticks, chips and steps */
export const tap = () => vibrate(8);
/** Saving a check-in, finishing all habits */
export const success = () => vibrate([12, 40, 18]);

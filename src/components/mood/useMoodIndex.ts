import { useState } from 'react';
import { useMotionValueEvent, type MotionValue } from 'motion/react';
import { moodIndex } from '@/lib/mood';

/** The named mood (0–4) of a moving value. Only renders when the mood changes, not on every step. */
export const useMoodIndex = (mood: MotionValue<number>) => {
  const [index, setIndex] = useState(() => moodIndex(mood.get()));
  useMotionValueEvent(mood, 'change', (value) => setIndex(moodIndex(value)));
  return index;
};

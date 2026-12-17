import { useCallback, type RefCallback } from 'react';
import { animate, type MotionValue } from 'motion/react';
import { ease } from './motion';

/** Bigger than one frame of a fast drag, smaller than the 25 between two moods */
const JUMP = 20;

/**
 * Moves `shown` to a new mood. It follows a drag exactly, and glides through the moods in between on a jump
 * (a tap on a mood name). Easing every step of a drag would lag behind the finger and stutter on slow phones.
 */
export const follow = (shown: MotionValue<number>, target: number, ms: number) => {
  if (ms === 0 || Math.abs(target - shown.get()) < JUMP) shown.jump(target);
  else animate(shown, target, { duration: ms / 1000, ease });
};

/**
 * A ref that repaints its element whenever the value changes, without rendering.
 * `paint` has to be a constant function, defined outside the component.
 */
export const usePaint = <T extends Element>(value: MotionValue<number>, paint: (element: T, value: number) => void): RefCallback<T> =>
  useCallback(
    (element: T | null) => {
      if (!element) return;
      paint(element, value.get());
      return value.on('change', (v) => paint(element, v));
    },
    [value, paint]
  );

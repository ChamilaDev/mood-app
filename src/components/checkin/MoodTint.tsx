import { useEffect, useState } from 'react';
import { motionValue, useIsPresent, useReducedMotionConfig, type MotionValue } from 'motion/react';
import { follow, usePaint } from '@/lib/follow';
import { moodColor } from '@/lib/mood';
import { SCREEN_TINT_MS } from '@/lib/motion';
import { setThemeColor } from '@/lib/themeColor';

const paintTint = (element: HTMLElement, value: number) => {
  element.style.backgroundColor = moodColor(value, 'soft');
};

/** Tints the whole screen and the browser bar with the mood */
export function MoodTint({ mood }: { mood: MotionValue<number> }) {
  const present = useIsPresent();
  const reduced = useReducedMotionConfig();
  const [shown] = useState(() => motionValue(mood.get()));
  const tint = usePaint(shown, paintTint);

  useEffect(() => mood.on('change', (value) => follow(shown, value, reduced ? 0 : SCREEN_TINT_MS)), [mood, shown, reduced]);

  useEffect(() => {
    if (!present) return;
    const paintBar = (value: number) => setThemeColor(moodColor(value, 'soft'));
    paintBar(shown.get());
    const stop = shown.on('change', paintBar);
    return () => {
      stop();
      setThemeColor();
    };
  }, [shown, present]);

  // On its own layer, so changing the tint doesn't repaint what's on top
  return <div ref={tint} aria-hidden className="absolute inset-0 will-change-transform" />;
}

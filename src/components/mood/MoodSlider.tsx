import { useEffect, useRef } from 'react';
import type { MotionValue } from 'motion/react';
import { MOODS } from '@/data/demo';
import { tap } from '@/lib/haptics';
import { moodValue } from '@/lib/mood';
import { cn } from '@/lib/utils';
import { useMoodIndex } from './useMoodIndex';

interface MoodSliderProps {
  /** 0 (Rough) to 100 (Great). The slider writes to it. */
  mood: MotionValue<number>;
  className?: string;
}

/** The rainbow slider, with the five mood names under it as shortcuts */
export function MoodSlider({ mood, className }: MoodSliderProps) {
  const input = useRef<HTMLInputElement>(null);
  const selected = useMoodIndex(mood);

  // Uncontrolled, with a plain listener: the browser moves the thumb, so dragging never waits for React
  useEffect(() => {
    const el = input.current;
    if (!el) return;
    const onInput = () => mood.set(el.valueAsNumber);
    el.addEventListener('input', onInput);
    return () => el.removeEventListener('input', onInput);
  }, [mood]);

  return (
    <div className={cn('w-full', className)}>
      <input
        ref={input}
        type="range"
        min={0}
        max={100}
        defaultValue={mood.get()}
        aria-label="Mood"
        aria-valuetext={MOODS[selected].name}
        className="mood-range block"
      />
      <div role="group" aria-label="Pick a mood" className="flex justify-between">
        {MOODS.map(({ name, ink }, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === selected}
            onClick={() => {
              tap();
              if (input.current) input.current.valueAsNumber = moodValue(i);
              mood.set(moodValue(i));
            }}
            className="press min-h-11 min-w-11 cursor-pointer text-xs font-extrabold text-ink/70"
            style={i === selected ? { color: ink } : undefined}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

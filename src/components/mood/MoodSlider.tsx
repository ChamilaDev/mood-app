import { MOODS } from '@/data/demo';
import { tap } from '@/lib/haptics';
import { labelFor, moodIndex, moodValue } from '@/lib/mood';
import { cn } from '@/lib/utils';

interface MoodSliderProps {
  /** 0 (Rough) to 100 (Great) */
  value: number;
  onChange: (value: number) => void;
  className?: string;
}

/** The rainbow slider, with the five mood names under it as shortcuts */
export function MoodSlider({ value, onChange, className }: MoodSliderProps) {
  const selected = moodIndex(value);
  return (
    <div className={cn('w-full', className)}>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(e.target.valueAsNumber)}
        aria-label="Mood"
        aria-valuetext={labelFor(value)}
        className="mood-range block"
      />
      <div role="group" aria-label="Pick a mood" className="flex justify-between">
        {MOODS.map((mood, i) => (
          <button
            key={mood.name}
            type="button"
            aria-pressed={i === selected}
            onClick={() => {
              tap();
              onChange(moodValue(i));
            }}
            className="press min-h-11 min-w-11 cursor-pointer text-xs font-extrabold text-ink/70"
            style={i === selected ? { color: mood.ink } : undefined}
          >
            {mood.name}
          </button>
        ))}
      </div>
    </div>
  );
}

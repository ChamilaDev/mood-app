import { MOODS, TODAY } from '@/data/demo';
import { dayOf, daysInMonth } from '@/lib/dates';
import { tap } from '@/lib/haptics';
import { labelFor, moodIndex } from '@/lib/mood';
import { cn } from '@/lib/utils';

const GOOD = 3;
const DAYS_LEFT = daysInMonth(2026, 12) - TODAY.day;

export interface RibbonDay {
  date: string;
  /** 0–100 */
  mood: number;
}

interface MoodRibbonProps {
  /** Every day of December so far */
  days: RibbonDay[];
  selected: string | null;
  onSelect: (date: string | null) => void;
}

/** December so far: a bar a day, taller for better moods and in the named mood's colour. Tap one to focus that day. */
export function MoodRibbon({ days, selected, onSelect }: MoodRibbonProps) {
  const good = days.filter((d) => moodIndex(d.mood) >= GOOD).length;
  const focused = days.find((d) => d.date === selected);

  return (
    <section aria-labelledby="ribbon-title" className="flex flex-col gap-1">
      <div className="flex items-center justify-between gap-2">
        <h2 id="ribbon-title" className="lbl shrink-0">
          December so far
        </h2>
        <span aria-live="polite" className="text-right text-xs font-bold text-tx-3">
          {focused
            ? `${dayOf(focused.date)} December · ${labelFor(focused.mood)} · tap again to clear`
            : `${good > days.length / 2 ? 'Mostly good' : 'Good days'} · ${good} of ${days.length} days`}
        </span>
      </div>
      <div className="flex h-11 items-end">
        {days.map(({ date, mood }, i) => (
          <button
            key={date}
            type="button"
            aria-label={`${dayOf(date)} December: ${labelFor(mood)}`}
            aria-pressed={date === selected}
            onClick={() => {
              tap();
              onSelect(date === selected ? null : date);
            }}
            // The whole column is tappable, not just the bar
            className={cn('flex h-full flex-1 cursor-pointer items-end px-[1.5px] transition-opacity duration-250 active:opacity-60', selected && date !== selected && 'opacity-30')}
          >
            <span
              className="w-full origin-bottom animate-grow-y rounded-[6px]"
              style={{ height: 14 + (mood / 100) * 24, background: MOODS[moodIndex(mood)].fill, animationDelay: `${i * 0.025}s` }}
            />
          </button>
        ))}
        {Array.from({ length: DAYS_LEFT }, (_, i) => (
          <span key={i} aria-hidden className="flex-1 px-[1.5px]">
            <span className="block h-1.5 rounded-[3px] bg-card-2" />
          </span>
        ))}
      </div>
    </section>
  );
}

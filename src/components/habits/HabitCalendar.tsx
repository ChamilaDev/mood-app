import { useState, type CSSProperties } from 'react';
import { Card } from '@/components/ui/Card';
import { dayOf, isToday, monthGrid, WEEKDAYS } from '@/lib/dates';
import { numberOnFill } from '@/lib/habits';
import { tap } from '@/lib/haptics';
import { cn } from '@/lib/utils';
import { dayState, useHabits, type DayState, type TrackedHabit } from '@/store/habits';

const GRID = monthGrid(2026, 12);
const SAID: Record<DayState, string> = { before: 'not started yet', future: 'upcoming', done: 'done', missed: 'missed', off: 'day off', open: 'not done yet' };
const LOOK: Record<DayState, string> = {
  before: 'bg-soft text-tx-3',
  future: 'bg-soft text-tx-3',
  done: '',
  missed: 'bg-bg text-tx-3 shadow-[inset_0_0_0_2px_var(--line-2)]',
  open: 'bg-bg text-tx-3 shadow-[inset_0_0_0_2px_var(--line-2)]',
  off: 'border-2 border-dashed border-line-2 bg-bg text-tx-3'
};
const TODAY_RING = 'shadow-[0_0_0_2.5px_var(--bg),0_0_0_4.5px_var(--teal)]';

/** December, Monday first. Tap a day up to today to change it. */
export function HabitCalendar({ habit }: { habit: TrackedHabit }) {
  const toggle = useHabits((s) => s.toggle);
  const [last, setLast] = useState<{ date: string; count: number }>({ date: '', count: 0 });

  const legend: { label: string; className?: string; style?: CSSProperties }[] = [
    { label: 'Done', style: { background: habit.color } },
    { label: 'Missed', className: LOOK.missed },
    ...(habit.days.every(Boolean) ? [] : [{ label: 'Day off', className: LOOK.off }]),
    { label: 'Today', className: 'shadow-[inset_0_0_0_2px_var(--teal)]' }
  ];

  return (
    <Card className="flex flex-col gap-3 px-4 pt-4 pb-[18px]">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-base font-extrabold">December</h3>
        <span className="text-xs font-bold text-tx-3">Tap a day to change it</span>
      </div>
      <div className="grid grid-cols-7 gap-[7px]">
        {WEEKDAYS.map((day) => (
          <span key={day} aria-hidden className="text-center text-xs font-extrabold text-tx-3">
            {day.charAt(0)}
          </span>
        ))}
        {GRID.map((date, i) => {
          if (!date) return <span key={`blank-${i}`} />;
          const state = dayState(habit, date);
          const today = isToday(date);
          return (
            <button
              key={date}
              type="button"
              aria-label={`${dayOf(date)} December${today ? ', today' : ''}: ${SAID[state]}`}
              aria-pressed={state === 'done'}
              disabled={state === 'future' || state === 'before'}
              onClick={() => {
                tap();
                setLast({ date, count: last.count + 1 });
                toggle(habit.id, date);
              }}
              // The touch area reaches into the gaps
              className="relative aspect-square cursor-pointer rounded-[12px] before:absolute before:-inset-[3.5px] disabled:cursor-default"
            >
              <span
                // A new key plays the pop again
                key={last.date === date ? last.count : 0}
                className={cn(
                  'grid size-full place-items-center rounded-[12px] text-[12.5px] font-extrabold transition-colors duration-300',
                  LOOK[state],
                  today && TODAY_RING,
                  last.date === date && 'animate-check'
                )}
                style={state === 'done' ? { background: habit.color, color: numberOnFill(habit.color) } : undefined}
              >
                {dayOf(date)}
              </span>
            </button>
          );
        })}
      </div>
      <div aria-hidden className="flex flex-wrap gap-x-3.5 gap-y-1 text-xs font-bold text-tx-3">
        {legend.map(({ label, className, ...rest }) => (
          <span key={label} className="flex items-center gap-1.5">
            <span className={cn('size-3 rounded-[4px]', className)} {...rest} />
            {label}
          </span>
        ))}
      </div>
    </Card>
  );
}

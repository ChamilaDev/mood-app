import { Card } from '@/components/ui/Card';
import { addDays, dayOf, daysBetween, isToday, weekOf } from '@/lib/dates';
import { firstDayText } from '@/lib/habits';
import { cn } from '@/lib/utils';
import { dayState, sinceStart, type DayState, type TrackedHabit } from '@/store/habits';

const LOOK: Record<DayState, string> = {
  before: 'bg-soft',
  future: 'bg-soft',
  done: '',
  missed: 'shadow-[inset_0_0_0_2px_var(--line-2)]',
  open: 'shadow-[inset_0_0_0_2px_var(--line-2)]',
  off: 'border-2 border-dashed border-line-2'
};
const TODAY_RING = 'shadow-[inset_0_0_0_2.5px_var(--teal),inset_0_0_0_4px_var(--bg)]';
const short = (iso: string) => `${dayOf(iso)} ${iso.slice(5, 7) === '11' ? 'Nov' : 'Dec'}`;

/** Every day since the habit began, in whole weeks. Shows the pattern; the calendar above is for changing it. */
export function SinceStartedGrid({ habit }: { habit: TrackedHabit }) {
  const first = weekOf(habit.startedOn)[0];
  const last = weekOf()[6];
  const days = Array.from({ length: daysBetween(first, last) + 1 }, (_, i) => addDays(first, i));
  const { done, total } = sinceStart(habit);

  return (
    <Card className="flex flex-col gap-2.5 p-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-base font-extrabold">Since you started</h3>
        <span className="text-xs font-bold text-tx-3">
          {total > 0 ? `${done} of ${total} ${total === 1 ? 'day' : 'days'}` : `Starts ${firstDayText(habit.days)}`}
        </span>
      </div>
      <div aria-hidden className="grid grid-cols-7 gap-[5px]">
        {days.map((date, i) => {
          const state = dayState(habit, date);
          return (
            <span
              key={date}
              className={cn('h-[22px] animate-pop rounded-[7px] transition-colors duration-300', LOOK[state], isToday(date) && ['border-0', TODAY_RING])}
              style={{ background: state === 'done' ? habit.color : undefined, animationDuration: '.4s', animationDelay: `${i * 0.012}s` }}
            />
          );
        })}
      </div>
      <div aria-hidden className="flex justify-between text-xs font-bold text-tx-3">
        <span>{short(first)}</span>
        <span>{short(last)}</span>
      </div>
    </Card>
  );
}

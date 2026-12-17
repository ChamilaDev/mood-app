import type { ReactNode } from 'react';
import { TickNumber } from '@/components/fx/TickNumber';
import { Card } from '@/components/ui/Card';
import { bestStreakOf, streakOf, thisMonth, type TrackedHabit } from '@/store/habits';

/** Three numbers that follow the calendar */
export function HabitStats({ habit }: { habit: TrackedHabit }) {
  const month = thisMonth(habit);
  const stats: { value: ReactNode; label: string; color: string }[] = [
    {
      value: (
        <>
          <TickNumber value={month.done} />
          {month.total > 0 && `/${month.total}`}
        </>
      ),
      label: 'days this month',
      color: 'text-good-ink'
    },
    { value: <TickNumber value={bestStreakOf(habit)} />, label: 'best streak', color: 'text-great-ink' },
    { value: <TickNumber value={habit.done.length} />, label: `${habit.icon === 'walk' ? 'walks' : 'times'} in total`, color: 'text-teal-h' }
  ];
  return (
    <>
      <dl className="flex gap-2.5">
        {stats.map(({ value, label, color }) => (
          <Card key={label} className="flex flex-1 flex-col-reverse items-center justify-end gap-0.5 px-2 py-3.5 text-center">
            <dt className="text-xs font-bold text-tx-3">{label}</dt>
            <dd className={`text-2xl leading-[1.3] font-black ${color}`}>{value}</dd>
          </Card>
        ))}
      </dl>
      {/* One sentence when a day changes, instead of every number that moved */}
      <p role="status" className="sr-only">
        {month.done} of {month.total} days this month, {streakOf(habit)}-day streak
      </p>
    </>
  );
}

import { useState } from 'react';
import { Check, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Burst } from '@/components/fx/Burst';
import { Card } from '@/components/ui/Card';
import { tap } from '@/lib/haptics';
import { cn } from '@/lib/utils';
import { isDone, streakOf, useHabits, type TrackedHabit } from '@/store/habits';
import { HabitIcon } from './HabitIcon';

/** White only reads well on teal; the lighter habit colours get a navy check, like the faces */
const checkColor = (fill: string) => (fill === '#13857f' ? 'var(--bg)' : 'var(--ink)');

/** A habit on Today: the text opens it, the circle ticks it */
export function HabitRow({ habit }: { habit: TrackedHabit }) {
  const toggle = useHabits((s) => s.toggle);
  // Counts ticks made here, so habits that were already done don't celebrate when the screen opens
  const [ticks, setTicks] = useState(0);
  const done = isDone(habit);
  const streak = streakOf(habit);

  return (
    <Card className="flex items-center gap-3 py-3 pr-3.5 pl-4">
      <HabitIcon icon={habit.icon} soft={habit.soft} ink={habit.ink} />
      <Link to={`/app/habits/${habit.id}`} className="flex min-h-11 min-w-0 flex-1 flex-col justify-center rounded-xl active:opacity-60">
        <b className={cn('truncate decoration-2', done && 'line-through')} style={{ textDecorationColor: habit.color }}>
          {habit.name}
        </b>
        <span className="flex items-start gap-1 text-xs text-tx-3">
          {streak > 0 && <Flame aria-hidden size={14} className="mt-0.5 shrink-0 text-flame" />}
          <span>{streak > 0 ? `${streak}-day streak · ${habit.detail}` : habit.detail}</span>
        </span>
      </Link>
      <button
        type="button"
        role="checkbox"
        aria-checked={done}
        aria-label={habit.name}
        onClick={() => {
          tap();
          if (!done) setTicks(ticks + 1);
          toggle(habit.id);
        }}
        className="relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-full transition-[background-color,box-shadow,scale] duration-300 active:scale-90"
        style={{ background: done ? habit.color : 'var(--bg)', boxShadow: `inset 0 0 0 2.5px ${done ? habit.color : 'var(--line-2)'}`, color: checkColor(habit.color) }}
      >
        {done && <Check key={ticks} aria-hidden size={22} strokeWidth={2.5} className={cn(ticks > 0 && 'animate-check')} />}
        {done && ticks > 0 && <Burst key={`burst-${ticks}`} colors={['var(--m2)', habit.color]} />}
      </button>
    </Card>
  );
}

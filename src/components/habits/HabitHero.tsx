import { Flame } from 'lucide-react';
import { TickNumber } from '@/components/fx/TickNumber';
import { heroText, onFill } from '@/lib/habits';
import { streakOf, type TrackedHabit } from '@/store/habits';
import { HabitGlyph } from './HabitIcon';

/** The top of Habit detail: bobbing icon, name and streak on the habit's soft colour */
export function HabitHero({ habit }: { habit: TrackedHabit }) {
  const { name, icon, color, soft, ink } = habit;
  const streak = streakOf(habit);
  return (
    <div className="relative flex flex-col items-center gap-2 overflow-hidden rounded-[30px] px-[18px] pt-[22px] pb-5 text-center" style={{ background: soft }}>
      <svg aria-hidden viewBox="0 0 390 60" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-1.5 h-[60px] w-full">
        <path d="M0 40 C60 20 120 20 180 40 S300 60 390 30 V60 H0z" style={{ fill: `color-mix(in srgb, ${color} 14%, ${soft})` }} />
      </svg>
      <span
        aria-hidden
        className="relative grid size-[84px] animate-bob place-items-center rounded-[28px]"
        style={{ background: color, color: onFill(color), boxShadow: `0 14px 26px -14px ${ink}`, animationDuration: '3s' }}
      >
        <HabitGlyph icon={icon} size={40} />
      </span>
      <h2 className="relative max-w-full text-[26px] leading-[1.15] font-black tracking-[-0.025em] break-words">{name}</h2>
      <p className="relative text-[13.5px] font-bold" style={{ color: ink }}>
        {heroText(habit)}
      </p>
      <p className="relative mt-1 flex items-center gap-1.5 rounded-full bg-bg px-4 py-2 leading-[22px] font-black text-great-ink">
        {streak > 0 ? (
          <>
            <Flame aria-hidden size={20} className="animate-flame" />
            <span>
              <TickNumber value={streak} />
              -day streak
            </span>
          </>
        ) : (
          'Ready for a new streak'
        )}
      </p>
    </div>
  );
}

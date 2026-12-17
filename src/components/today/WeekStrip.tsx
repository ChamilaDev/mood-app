import { motion, type Variants } from 'motion/react';
import { MoodDot } from '@/components/mood/MoodDot';
import { dayOf, isToday, WEEKDAYS, weekdayIndex, weekOf } from '@/lib/dates';
import { labelFor, moodIndex, moodValue } from '@/lib/mood';
import { popIn } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { dayMood, type Checkin } from '@/store/checkins';

const popOneByOne: Variants = { hidden: {}, show: { transition: { delayChildren: 0.15, staggerChildren: 0.05 } } };

/** This week, with a small face for every day that has a check-in */
export function WeekStrip({ entries }: { entries: Checkin[] }) {
  return (
    <motion.ul variants={popOneByOne} aria-label="This week" className="flex justify-between">
      {weekOf().map((date) => {
        const mood = dayMood(entries, date);
        const weekday = WEEKDAYS[weekdayIndex(date)];
        const today = isToday(date);
        return (
          <li
            key={date}
            aria-current={today ? 'date' : undefined}
            className={cn('flex w-[42px] flex-col items-center gap-1.5 rounded-[18px] py-2', today && 'bg-teal-soft shadow-[inset_0_0_0_2px_var(--teal)]')}
          >
            <span className="sr-only">
              {weekday} {dayOf(date)}: {mood === null ? 'no check-in' : labelFor(mood)}
            </span>
            <span aria-hidden className={cn('text-xs font-extrabold', today ? 'text-teal-h' : 'text-tx-3')}>
              {weekday[0]}
            </span>
            <motion.span variants={popIn} className="grid">
              {/* A day's average can fall between two moods: show the one it's named after */}
              <MoodDot value={mood === null ? null : moodValue(moodIndex(mood))} />
            </motion.span>
            <span aria-hidden className="text-xs font-bold text-tx-3">
              {dayOf(date)}
            </span>
          </li>
        );
      })}
    </motion.ul>
  );
}

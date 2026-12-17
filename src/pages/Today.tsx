import { useEffect, useRef, useState } from 'react';
import { Plus, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { SettingsSheet } from '@/components/app/SettingsSheet';
import { HabitRow } from '@/components/habits/HabitRow';
import { WaterTracker } from '@/components/habits/WaterTracker';
import { LatestCheckin } from '@/components/today/LatestCheckin';
import { WeekStrip } from '@/components/today/WeekStrip';
import { Avatar } from '@/components/ui/Avatar';
import { IconButton } from '@/components/ui/IconButton';
import { Ring } from '@/components/ui/Ring';
import { TODAY, WATER } from '@/data/demo';
import { partOfDay } from '@/lib/dates';
import { success } from '@/lib/haptics';
import { rise, springPop, stagger } from '@/lib/motion';
import { initialsOf, useApp } from '@/store/app';
import { useCheckins } from '@/store/checkins';
import { isDone, isScheduled, useHabits } from '@/store/habits';

export default function Today() {
  const name = useApp((s) => s.name);
  const entries = useCheckins((s) => s.entries);
  const water = useHabits((s) => s.water);
  const allHabits = useHabits((s) => s.habits);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const habits = allHabits.filter((h) => isScheduled(h));
  // Water counts as one habit
  const total = habits.length + 1;
  const done = habits.filter((h) => isDone(h)).length + (water >= WATER.goal ? 1 : 0);
  const perfect = done === total;

  const wasPerfect = useRef(perfect);
  useEffect(() => {
    if (perfect && !wasPerfect.current) success();
    wasPerfect.current = perfect;
  }, [perfect]);

  return (
    <main className="app-scroll safe-top">
      <motion.div variants={stagger} initial="hidden" animate="show" className="flex flex-col gap-[18px] px-5 pt-1 pb-6">
        <motion.header variants={rise} className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[13.5px] font-bold text-tx-3">{TODAY.label}</p>
            <h1 className="text-[26px] leading-[1.1] font-black tracking-[-0.025em] break-words">
              Good {partOfDay(TODAY.time)}, {name}
            </h1>
          </div>
          <button type="button" aria-label="Settings" onClick={() => setSettingsOpen(true)} className="press shrink-0 cursor-pointer rounded-full">
            <Avatar initials={initialsOf(name)} />
          </button>
        </motion.header>

        <motion.div variants={rise}>
          <LatestCheckin checkin={entries[0]} />
        </motion.div>

        <motion.div variants={rise}>
          <WeekStrip entries={entries} />
        </motion.div>

        <motion.section variants={rise} aria-labelledby="habits-title" className="flex flex-col gap-3">
          <div className="flex items-center gap-3.5">
            <Ring value={done / total} />
            <div className="flex flex-1 flex-col">
              <h2 id="habits-title" className="text-xl leading-tight font-extrabold tracking-[-0.015em]">
                Today’s habits
              </h2>
              <span aria-live="polite" className="text-[13.5px] text-tx-3">
                {done} of {total} done · {perfect ? 'perfect day' : 'keep going'}
              </span>
            </div>
            <IconButton to="/app/habits/new" aria-label="New habit">
              <Plus aria-hidden size={20} />
            </IconButton>
          </div>

          {perfect && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={springPop}
              className="flex items-center gap-3 rounded-[22px] bg-okay-soft px-4 py-3.5 text-[13.5px] font-bold text-okay-ink"
            >
              <Star aria-hidden size={24} className="shrink-0 animate-flame fill-current text-star" />
              Every habit done today. That’s a perfect day!
            </motion.div>
          )}

          <WaterTracker />
          {habits.map((habit) => (
            <HabitRow key={habit.id} habit={habit} />
          ))}
        </motion.section>
      </motion.div>
      <SettingsSheet open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </main>
  );
}

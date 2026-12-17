import { useState } from 'react';
import { motion } from 'motion/react';
import { AverageMood, type Range } from '@/components/insights/AverageMood';
import { LiftBars } from '@/components/insights/LiftBars';
import { TimeOfDay } from '@/components/insights/TimeOfDay';
import { Segmented } from '@/components/ui/Segmented';
import { rise, stagger } from '@/lib/motion';

const RANGES = [
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' }
] as const;

export default function Insights() {
  const [range, setRange] = useState<Range>('week');

  return (
    <main className="flex h-full flex-col">
      <div className="safe-top flex shrink-0 items-center justify-between gap-3 px-5 pb-2">
        <h1 className="text-[30px] leading-[1.1] font-black tracking-[-0.025em]">Insights</h1>
        <Segmented options={RANGES} value={range} onChange={setRange} aria-label="Range" />
      </div>
      <div className="app-scroll">
        <motion.div variants={stagger} initial="hidden" animate="show" className="flex flex-col gap-4 px-5 pt-2 pb-6">
          <motion.div variants={rise}>
            <AverageMood range={range} />
          </motion.div>
          <motion.div variants={rise}>
            <LiftBars />
          </motion.div>
          <motion.div variants={rise}>
            <TimeOfDay />
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}

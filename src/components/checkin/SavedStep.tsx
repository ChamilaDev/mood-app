import { useEffect, useState } from 'react';
import { Flame } from 'lucide-react';
import { motion, useReducedMotionConfig, type Variants } from 'motion/react';
import { Ripple } from '@/components/fx/Ripple';
import { TickNumber } from '@/components/fx/TickNumber';
import { MoodFace } from '@/components/mood/MoodFace';
import { Button } from '@/components/ui/Button';
import { INSIGHTS } from '@/data/demo';
import { success } from '@/lib/haptics';
import { moodColor, moodIndex } from '@/lib/mood';
import { popIn, rise } from '@/lib/motion';
import { StepFrame } from './StepFrame';

const GOOD = 3;
const oneByOne: Variants = { hidden: {}, show: { transition: { delayChildren: 0.3, staggerChildren: 0.15 } } };

interface SavedStepProps {
  dir: number;
  value: number;
  /** The check-in streak before and after saving */
  streak: { from: number; to: number };
}

/** The celebration after saving */
export function SavedStep({ dir, value, streak }: SavedStepProps) {
  const reduced = useReducedMotionConfig();
  const [shownStreak, setShownStreak] = useState(reduced ? streak.to : streak.from);

  useEffect(() => {
    // With the jump, and late enough not to cut off the button's own tap()
    const buzz = window.setTimeout(success, 150);
    const tick = window.setTimeout(() => setShownStreak(streak.to), 1100);
    return () => {
      window.clearTimeout(buzz);
      window.clearTimeout(tick);
    };
  }, [streak.to]);

  return (
    <StepFrame dir={dir} label="Check-in saved" className="items-center justify-center overflow-hidden pb-[max(28px,env(safe-area-inset-bottom))] text-center">
      <div className="relative grid size-[200px] shrink-0 place-items-center">
        <Ripple color={moodColor(value, 'fill')} />
        <MoodFace value={value} size={150} className="animate-jump" />
      </div>
      <motion.div variants={oneByOne} initial="hidden" animate="show" className="relative flex w-full flex-col items-center gap-3.5 pt-3.5">
        <motion.h1 variants={rise} className="text-[30px] leading-[1.1] font-black tracking-[-0.025em]">
          Logged. Nice one.
        </motion.h1>
        <motion.p variants={popIn} className="flex items-center gap-2 rounded-full bg-bg px-[18px] py-2.5 text-lg leading-[26px] font-black text-great-ink">
          <Flame aria-hidden size={22} className="animate-flame" />
          <span>
            <TickNumber value={shownStreak} />
            -day streak
          </span>
        </motion.p>
        <motion.p variants={rise} className="max-w-[280px] text-tx-2">
          {moodIndex(value) >= GOOD ? INSIGHTS.walkTip : 'Thanks for checking in. Hard days count too, and they help you spot patterns.'}
        </motion.p>
        <motion.div variants={rise} className="mt-2.5 flex w-full flex-col gap-2.5">
          {/* Replaces this screen, so Back doesn't return to a finished check-in */}
          <Button to="/app/today" replace>
            Back to today
          </Button>
          <Button to="/app/journal" replace variant="outline">
            See my journal
          </Button>
        </motion.div>
      </motion.div>
    </StepFrame>
  );
}

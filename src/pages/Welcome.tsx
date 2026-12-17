import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, type Variants } from 'motion/react';
import { Navigate } from 'react-router-dom';
import { Logo } from '@/components/app/Logo';
import { Waves } from '@/components/fx/Waves';
import { MoodFace } from '@/components/mood/MoodFace';
import { Button } from '@/components/ui/Button';
import { MOODS } from '@/data/demo';
import { tap } from '@/lib/haptics';
import { moodValue } from '@/lib/mood';
import { popIn, rise, stagger } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { hasCheckedIn, useCheckins } from '@/store/checkins';

const GOOD = 3;
const facesOneByOne: Variants = { hidden: {}, show: { transition: { delayChildren: 0.35, staggerChildren: 0.07 } } };

export default function Welcome() {
  const returning = useCheckins(hasCheckedIn);
  const [mood, setMood] = useState(GOOD);
  if (returning) return <Navigate to="/app/today" replace />;

  return (
    <motion.main variants={stagger} initial="hidden" animate="show" className="flex h-full flex-col">
      <div className="app-scroll">
        {/* Short screens (a phone browser with its bars showing) get a smaller hero and face */}
        <div className="relative h-[clamp(410px,55.7dvh,520px)] overflow-hidden bg-teal-soft [@media(max-height:740px)]:h-[356px]">
          <div aria-hidden className="absolute top-[90px] right-10 size-16 animate-float rounded-full bg-okay shadow-[0_0_0_14px_rgb(246_196_69/.25),0_0_0_30px_rgb(246_196_69/.12)]" style={{ animationDuration: '6s' }} />
          <div className="relative flex items-center justify-between px-6 pt-[max(22px,env(safe-area-inset-top))]">
            <Logo />
            <Button to="/app/today" variant="outline" size="sm">
              Log in
            </Button>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-[158px] flex origin-bottom justify-center [@media(max-height:740px)]:scale-75">
            <motion.div variants={popIn}>
              <div className="animate-float">
                <MoodFace value={moodValue(mood)} size={184} blush blink className="block" />
              </div>
            </motion.div>
          </div>

          <Waves />
          {/* Rounds the hero by painting white outside the curve: clipping it leaves a teal hairline along the white wave */}
          <div aria-hidden className="pointer-events-none absolute inset-0 rounded-b-[44px] shadow-[0_0_0_44px_var(--bg)]" />

          <motion.div variants={facesOneByOne} role="group" aria-label="Try a mood" className="absolute inset-x-0 bottom-[78px] flex justify-center gap-2.5">
            {MOODS.map(({ name }, i) => (
              <motion.span key={name} variants={popIn}>
                <button
                  type="button"
                  aria-label={name}
                  aria-pressed={i === mood}
                  onClick={() => {
                    tap();
                    setMood(i);
                  }}
                  className={cn(
                    'relative grid cursor-pointer rounded-full transition-transform duration-350 ease-spring before:absolute before:-inset-px before:rounded-full before:bg-bg before:transition-opacity',
                    i === mood ? '-translate-y-1 scale-120 before:opacity-100' : 'before:opacity-0 active:scale-90'
                  )}
                >
                  <MoodFace value={moodValue(i)} size={48} className="relative" />
                </button>
              </motion.span>
            ))}
          </motion.div>
        </div>

        <div className="flex flex-col gap-3 px-[26px] pt-[22px]">
          <motion.h1 variants={rise} className="text-[34px] leading-[1.1] font-black tracking-[-0.025em]">
            Small check-ins.
            <br />
            <span className="text-teal">The big picture.</span>
          </motion.h1>
          <motion.p variants={rise} className="text-base text-tx-2">
            Log how you feel in ten seconds, keep the habits that matter, and find out what actually lifts your mood.
          </motion.p>
        </div>
      </div>

      <motion.div variants={rise} className="flex shrink-0 flex-col gap-2.5 px-6 pt-4 pb-[max(30px,env(safe-area-inset-bottom))]">
        <Button to="/app/check-in" className="w-full">
          How are you feeling?
          <ArrowRight aria-hidden size={18} />
        </Button>
        <p className="text-center text-xs text-tx-3">Private by default. Your entries stay on your phone.</p>
      </motion.div>
    </motion.main>
  );
}

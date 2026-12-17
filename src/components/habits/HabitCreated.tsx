import { useEffect } from 'react';
import { motion, type Variants } from 'motion/react';
import { StepFrame } from '@/components/checkin/StepFrame';
import { Burst } from '@/components/fx/Burst';
import { Ripple } from '@/components/fx/Ripple';
import { Button } from '@/components/ui/Button';
import { NEW_HABIT } from '@/data/demo';
import { createdText, firstDayText, onFill, type HabitDraft } from '@/lib/habits';
import { success } from '@/lib/haptics';
import { CELEBRATE_BURST, popIn, rise } from '@/lib/motion';
import { HabitGlyph } from './HabitIcon';

const oneByOne: Variants = { hidden: {}, show: { transition: { delayChildren: 0.3, staggerChildren: 0.15 } } };

/** The celebration after adding a habit */
export function HabitCreated({ draft, onAgain }: { draft: HabitDraft; onAgain: () => void }) {
  const { color, soft } = NEW_HABIT.colors[draft.color];
  const today = firstDayText(draft.days) === 'today';

  useEffect(() => {
    // With the jump, and late enough not to cut off the button's own tap()
    const buzz = window.setTimeout(success, 150);
    return () => window.clearTimeout(buzz);
  }, []);

  return (
    <StepFrame dir={1} label="Habit added" className="items-center justify-center gap-4 overflow-hidden pb-[max(28px,env(safe-area-inset-bottom))] text-center">
      <div aria-hidden className="relative grid size-[150px] shrink-0 place-items-center">
        <Ripple color={color} />
        <motion.span variants={popIn} initial="hidden" animate="show" className="absolute inset-0 rounded-full" style={{ background: soft }} />
        {/* Further than usual: the dots have to clear the icon tile before they fade */}
        <Burst colors={[color, 'var(--m2)', 'var(--m4)']} {...CELEBRATE_BURST} distance={130} delayMs={250} />
        <span
          className="relative grid size-24 animate-jump place-items-center rounded-[32px]"
          style={{ background: color, color: onFill(color), animationDuration: '1s', animationDelay: '.2s' }}
        >
          <HabitGlyph icon={draft.icon} size={44} />
        </span>
      </div>
      <motion.div variants={oneByOne} initial="hidden" animate="show" className="relative flex w-full flex-col items-center gap-4">
        <motion.h2 variants={rise} className="max-w-full text-[30px] leading-[1.1] font-black tracking-[-0.025em] break-words">
          “{draft.name.trim()}” is ready
        </motion.h2>
        <motion.p variants={rise} className="max-w-[290px] text-tx-2">
          {createdText(draft)}
        </motion.p>
        <motion.div variants={rise} className="flex w-full flex-col gap-2.5">
          {/* Replaces this screen, so Back doesn't return to a finished form. Today only lists today's habits. */}
          <Button to={today ? '/app/today' : '/app/habits'} replace>
            {today ? 'See it on today' : 'See my habits'}
          </Button>
          <Button variant="outline" onClick={onAgain}>
            Add another
          </Button>
        </motion.div>
      </motion.div>
    </StepFrame>
  );
}

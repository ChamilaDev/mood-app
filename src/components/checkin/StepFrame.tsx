import { useEffect, useRef, type ReactNode } from 'react';
import { motion, useIsPresent } from 'motion/react';
import { step } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface StepFrameProps {
  /** 1 forwards, -1 back, 0 for the step the screen opens on */
  dir: number;
  /** Names the step for screen readers when it takes focus */
  label: string;
  children: ReactNode;
  /** Stays at the bottom while the rest scrolls */
  footer?: ReactNode;
  className?: string;
}

/** One step of the check-in, sliding in and out */
export function StepFrame({ dir, label, children, footer, className }: StepFrameProps) {
  const present = useIsPresent();
  const element = useRef<HTMLElement>(null);

  // The button that was just pressed leaves with the old step, so move focus to the new one
  const opening = useRef(dir === 0);
  useEffect(() => {
    if (!opening.current) element.current?.focus({ preventScroll: true });
    opening.current = false;
  }, []);

  return (
    <motion.section
      ref={element}
      tabIndex={-1}
      aria-label={label}
      inert={!present}
      custom={dir}
      variants={step}
      initial={dir === 0 ? false : 'enter'}
      animate="center"
      exit="exit"
      className="absolute inset-0 flex flex-col outline-none!"
    >
      <div className="app-scroll overflow-x-hidden">
        <div className={cn('flex min-h-full flex-col px-6 pt-2.5', className)}>{children}</div>
      </div>
      {footer && <div className="flex shrink-0 gap-2.5 px-6 pt-3 pb-[max(28px,env(safe-area-inset-bottom))]">{footer}</div>}
    </motion.section>
  );
}

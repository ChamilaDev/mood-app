import { AnimatePresence, motion, useReducedMotionConfig } from 'motion/react';
import { springSoft } from '@/lib/motion';
import { cn } from '@/lib/utils';

/** When the number changes, the old one slides up and out while the new one follows it in */
export function TickNumber({ value, className }: { value: number; className?: string }) {
  if (useReducedMotionConfig()) return <span className={className}>{value}</span>;
  return (
    <span className={cn('inline-grid overflow-hidden align-bottom', className)}>
      <AnimatePresence initial={false}>
        <motion.span
          key={value}
          className="[grid-area:1/1]"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={springSoft}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

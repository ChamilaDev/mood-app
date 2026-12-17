import { motion } from 'motion/react';
import { ease } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface ProgressBarProps {
  /** 0–1 */
  value: number;
  color?: string;
  'aria-label': string;
  className?: string;
}

/** Grows from the left when it appears and whenever the value changes */
export function ProgressBar({ value, color = 'var(--teal)', className, ...props }: ProgressBarProps) {
  const filled = Math.max(0, Math.min(1, value));
  return (
    <div
      role="progressbar"
      aria-label={props['aria-label']}
      aria-valuenow={Math.round(filled * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn('h-2 overflow-hidden rounded-full bg-card-2', className)}
    >
      {/* Slides in rather than stretches, so the rounded end keeps its shape */}
      <motion.div
        className="h-full rounded-full"
        style={{ background: color }}
        initial={{ x: '-100%' }}
        animate={{ x: `${(filled - 1) * 100}%` }}
        transition={{ duration: 1.1, ease }}
      />
    </div>
  );
}

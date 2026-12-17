import type { ReactNode } from 'react';
import { motion, useReducedMotionConfig } from 'motion/react';
import { springSoft } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface RingProps {
  /** 0–1 */
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  className?: string;
  /** Shown in the middle */
  children?: ReactNode;
}

/** Progress ring that springs to each new value. Decorative: say the numbers in text next to it. */
export function Ring({ value, size = 54, stroke = 7, color = 'var(--teal)', className, children }: RingProps) {
  const reduced = useReducedMotionConfig();
  const filled = Math.max(0, Math.min(1, value));
  const circle = { cx: size / 2, cy: size / 2, r: (size - stroke - 3) / 2, fill: 'none', strokeWidth: stroke };
  return (
    <span className={cn('relative inline-grid shrink-0 place-items-center', className)} style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} aria-hidden className="absolute inset-0 -rotate-90">
        <circle {...circle} stroke="var(--card-2)" />
        <motion.circle
          {...circle}
          stroke={color}
          strokeLinecap="round"
          initial={false}
          // A round cap would still draw a dot at 0
          animate={{ pathLength: filled, opacity: filled ? 1 : 0 }}
          transition={reduced ? { duration: 0 } : springSoft}
        />
      </svg>
      <span className="relative">{children}</span>
    </span>
  );
}

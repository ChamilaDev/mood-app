import type { CSSProperties } from 'react';
import { useReducedMotionConfig } from 'motion/react';
import { BURST } from '@/lib/motion';

interface BurstProps {
  /** Dots take turns through these */
  colors: string[];
  dots?: number;
  distance?: number;
  ms?: number;
  delayMs?: number;
}

/** The distance the burst keyframe travels */
const KEYFRAME_DISTANCE = 30;

/** Dots that fly out from the middle of the nearest positioned parent. Give it a new key to play it again. */
export function Burst({ colors, dots = BURST.dots, distance = BURST.distance, ms = BURST.ms, delayMs = 0 }: BurstProps) {
  if (useReducedMotionConfig()) return null;
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0" style={{ transform: `scale(${distance / KEYFRAME_DISTANCE})` }}>
      {Array.from({ length: dots }, (_, i) => (
        <i
          key={i}
          className="absolute top-1/2 left-1/2 -m-[3.5px] size-[7px] animate-burst rounded-full"
          style={{ '--r': `${(i * 360) / dots}deg`, background: colors[i % colors.length], animationDuration: `${ms}ms`, animationDelay: `${delayMs}ms` } as CSSProperties}
        />
      ))}
    </span>
  );
}

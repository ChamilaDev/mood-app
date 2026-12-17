import { useReducedMotionConfig } from 'motion/react';

interface RippleProps {
  color: string;
  count?: number;
}

/** Rings that keep expanding from the nearest positioned parent */
export function Ripple({ color, count = 2 }: RippleProps) {
  if (useReducedMotionConfig()) return null;
  return Array.from({ length: count }, (_, i) => (
    <span
      key={i}
      aria-hidden
      className="pointer-events-none absolute inset-0 animate-ripple rounded-full border-3"
      // Waiting rings hold the first frame instead of sitting there at full size
      style={{ borderColor: color, animationDelay: `${i * 0.5}s`, animationFillMode: 'backwards' }}
    />
  ));
}

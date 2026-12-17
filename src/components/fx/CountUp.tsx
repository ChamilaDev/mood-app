import { useEffect } from 'react';
import { animate, motion, useMotionValue, useReducedMotionConfig, useTransform } from 'motion/react';
import { ease } from '@/lib/motion';

interface CountUpProps {
  value: number;
  decimals?: number;
  className?: string;
}

/** Counts from 0 when it appears, then from the old number to the new one */
export function CountUp({ value, decimals = 0, className }: CountUpProps) {
  const reduced = useReducedMotionConfig();
  const number = useMotionValue(reduced ? value : 0);
  const text = useTransform(number, (n) => n.toFixed(decimals));

  useEffect(() => {
    if (reduced) {
      number.set(value);
      return;
    }
    const controls = animate(number, value, { duration: 0.9, ease });
    return () => controls.stop();
  }, [value, reduced, number]);

  return <motion.span className={className}>{text}</motion.span>;
}

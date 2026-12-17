import { WAVES } from '@/lib/motion';
import { cn } from '@/lib/utils';

// Each path is two identical halves, so sliding by one half loops without a seam.
const LAYERS = [
  { d: 'M0 50 C65 20 130 20 195 50 S325 80 390 50 S520 20 585 50 S715 80 780 50 V120 H0z', fill: 'var(--wave-1)' },
  { d: 'M0 70 C65 50 130 50 195 70 S325 90 390 70 S520 50 585 70 S715 90 780 70 V120 H0z', fill: 'var(--wave-2)' },
  { d: 'M0 92 C65 80 130 80 195 92 S325 104 390 92 S520 80 585 92 S715 104 780 92 V120 H0z', fill: 'var(--bg)' }
];

/** Three wave layers looping sideways at different speeds, along the bottom of the nearest positioned parent */
export function Waves({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-x-0 bottom-0 h-[120px] overflow-hidden', className)}>
      {LAYERS.map(({ d, fill }, i) => (
        <svg
          key={d}
          viewBox="0 0 780 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-full w-[200%] max-w-none animate-wave"
          style={{ animationDuration: `${WAVES[i]}s`, animationDirection: i === 1 ? 'reverse' : 'normal' }}
        >
          <path d={d} fill={fill} />
        </svg>
      ))}
    </div>
  );
}

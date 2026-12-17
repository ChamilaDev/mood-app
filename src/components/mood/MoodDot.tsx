import { cn } from '@/lib/utils';
import { MoodFace } from './MoodFace';

interface MoodDotProps {
  /** 0–100, or null for a day without a check-in */
  value: number | null;
  size?: number;
  /** Names the mood for screen readers when its word isn't shown next to the dot */
  label?: string;
  className?: string;
}

/** Tiny face for week strips and lists */
export function MoodDot({ value, size = 26, label, className }: MoodDotProps) {
  if (value !== null) return <MoodFace value={value} size={size} label={label} className={className} />;
  return (
    <span
      className={cn('inline-block shrink-0 rounded-full bg-card-2', className)}
      style={{ width: size, height: size }}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    />
  );
}

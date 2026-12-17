import { cn } from '@/lib/utils';

interface AvatarProps {
  initials: string;
  size?: number;
  className?: string;
}

export function Avatar({ initials, size = 46, className }: AvatarProps) {
  return (
    <span
      aria-hidden
      className={cn('grid shrink-0 place-items-center rounded-full bg-great-soft font-extrabold text-great-ink', className)}
      style={{ width: size, height: size }}
    >
      {initials}
    </span>
  );
}

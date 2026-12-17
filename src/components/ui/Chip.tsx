import type { ComponentProps } from 'react';
import { tap } from '@/lib/haptics';
import { cn } from '@/lib/utils';

interface ChipProps extends ComponentProps<'button'> {
  /** Leave out for chips that do something rather than switch on and off */
  selected?: boolean;
}

/** 40px pill with a 44px touch area */
export function Chip({ selected, className, onClick, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={(e) => {
        tap();
        onClick?.(e);
      }}
      className={cn(
        'press relative inline-flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-[14.5px] font-bold whitespace-nowrap before:absolute before:inset-x-0 before:-inset-y-0.5',
        selected
          ? 'bg-teal-soft text-teal-h shadow-[inset_0_0_0_2px_var(--teal)]'
          : 'bg-bg text-ink shadow-[inset_0_0_0_1.5px_var(--line)] hover:shadow-[inset_0_0_0_1.5px_var(--line-2)] active:shadow-[inset_0_0_0_1.5px_var(--line-2)]',
        className
      )}
      {...props}
    />
  );
}

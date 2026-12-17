import { useId } from 'react';
import { motion } from 'motion/react';
import { tap } from '@/lib/haptics';
import { springSoft } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface SegmentedProps<T extends string> {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  'aria-label': string;
  className?: string;
}

/** A row of choices with a white pill that slides to the selected one */
export function Segmented<T extends string>({ options, value, onChange, className, ...props }: SegmentedProps<T>) {
  const id = useId();
  return (
    <div role="group" aria-label={props['aria-label']} className={cn('inline-flex gap-0.5 rounded-full bg-card-2 p-1', className)}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => {
              if (selected) return;
              tap();
              onChange(option.value);
            }}
            className={cn(
              'relative h-9 flex-1 cursor-pointer rounded-full px-4 text-[13.5px] font-extrabold transition-colors before:absolute before:inset-x-0 before:-inset-y-1',
              selected ? 'text-teal' : 'text-tx-3 hover:text-tx-2 active:text-ink'
            )}
          >
            {selected && (
              <motion.span layoutId={id} transition={springSoft} className="absolute inset-0 bg-bg shadow-[0_2px_6px_rgb(38_52_69/.15)]" style={{ borderRadius: 18 }} />
            )}
            <span className="relative">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}

import { motion } from 'motion/react';
import { tap } from '@/lib/haptics';
import { springPop } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  'aria-label': string;
  className?: string;
}

/** 52×32 switch with a 52×44 touch area */
export function Switch({ checked, onChange, className, ...props }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={props['aria-label']}
      onClick={() => {
        tap();
        onChange(!checked);
      }}
      className={cn(
        'relative h-8 w-13 shrink-0 cursor-pointer rounded-full transition-colors duration-300 before:absolute before:inset-x-0 before:-inset-y-1.5',
        checked ? 'bg-teal active:bg-teal-h' : 'bg-line-2 active:bg-tx-4',
        className
      )}
    >
      <motion.span
        initial={false}
        animate={{ x: checked ? 20 : 0 }}
        transition={springPop}
        className="absolute top-1 left-1 size-6 rounded-full bg-white shadow-[0_2px_6px_rgb(38_52_69/.3)]"
      />
    </button>
  );
}

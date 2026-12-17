import type { ComponentProps } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface Look {
  variant?: 'primary' | 'outline' | 'white';
  size?: 'md' | 'sm';
}
type ButtonProps = Look & ((ComponentProps<'button'> & { to?: undefined }) | LinkProps);

const VARIANTS = {
  primary: 'bg-teal text-white shadow-[0_12px_24px_-12px_rgb(19_133_127/.7)] hover:bg-teal-h active:bg-teal-h',
  outline:
    'bg-bg text-ink shadow-[inset_0_0_0_1.5px_var(--line-2)] hover:text-teal hover:shadow-[inset_0_0_0_1.5px_var(--teal)] active:text-teal active:shadow-[inset_0_0_0_1.5px_var(--teal)]',
  // For tinted screens: set the text colour with `style`
  white: 'bg-bg shadow-[0_12px_24px_-14px_rgb(38_52_69/.4)]'
};
const SIZES = { md: 'h-[54px] px-6 text-base', sm: 'h-[42px] px-[18px] text-sm' };

/** Pill button. Pass `to` to make it a link. */
export function Button({ variant = 'primary', size = 'md', className, ...props }: ButtonProps) {
  const classes = cn(
    'press relative inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-extrabold whitespace-nowrap before:absolute before:inset-x-0 before:-inset-y-px disabled:pointer-events-none disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    className
  );
  if (props.to !== undefined) return <Link {...props} className={classes} />;
  return <button type="button" {...props} className={classes} />;
}

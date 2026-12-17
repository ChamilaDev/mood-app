import type { ComponentProps } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { cn } from '@/lib/utils';

/** Icons say nothing to a screen reader, so the label is required */
type IconButtonProps = { 'aria-label': string } & ((ComponentProps<'button'> & { to?: undefined }) | LinkProps);

/** 44px round icon button. Pass `to` to make it a link. */
export function IconButton({ className, ...props }: IconButtonProps) {
  const classes = cn(
    'press grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-bg text-ink shadow-[inset_0_0_0_1.5px_var(--line)] hover:bg-soft active:bg-soft',
    className
  );
  if (props.to !== undefined) return <Link {...props} className={classes} />;
  return <button type="button" {...props} className={classes} />;
}

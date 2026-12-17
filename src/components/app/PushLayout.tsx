import { pushScreen } from '@/lib/motion';
import { Layer, type LayoutProps } from './Layer';

/** Habit detail: no tab bar, slides in from the right */
export function PushLayout({ nav, children }: LayoutProps) {
  return (
    <Layer kind="push" nav={nav} variants={pushScreen}>
      {children}
    </Layer>
  );
}

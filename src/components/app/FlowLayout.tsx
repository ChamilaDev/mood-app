import { flowScreen } from '@/lib/motion';
import { Layer, type LayoutProps } from './Layer';

/** Check-in and New habit: full screen, no tab bar, rises like a sheet */
export function FlowLayout({ nav, children }: LayoutProps) {
  return (
    <Layer kind="flow" nav={nav} variants={flowScreen}>
      {children}
    </Layer>
  );
}

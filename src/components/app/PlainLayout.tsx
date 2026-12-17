import { fadeScreen } from '@/lib/screens';
import { Layer, type LayoutProps } from './Layer';

/** Welcome and the 404: just the screen, with a cross-fade */
export function PlainLayout({ nav, children }: LayoutProps) {
  return (
    <Layer kind="plain" nav={nav} variants={fadeScreen}>
      {children}
    </Layer>
  );
}

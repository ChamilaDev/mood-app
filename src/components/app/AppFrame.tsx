import { useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Toast } from '@/components/ui/Toast';
import { isEmbed } from '@/lib/device';
import { screenFor } from '@/lib/screens';
import { cn } from '@/lib/utils';
import { FrameContext } from './frame';

/** The app's outer box: full screen on phones and in the Showcase iframe, a centred 430px column on wide screens */
export function AppFrame({ children }: { children: ReactNode }) {
  const [frame, setFrame] = useState<HTMLElement | null>(null);
  const { pathname } = useLocation();
  const embed = isEmbed();
  return (
    <div className={cn(!embed && 'bg-soft')}>
      {/* 432 = 430 plus the two borders */}
      <div ref={setFrame} className={cn('app-frame', !embed && 'mx-auto max-w-[432px] border-line min-[433px]:border-x')}>
        <FrameContext value={frame}>{children}</FrameContext>
        <Toast aboveTabBar={screenFor(pathname).kind === 'tab'} />
      </div>
    </div>
  );
}

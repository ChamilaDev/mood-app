import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { tabScreen } from '@/lib/motion';
import { fadeScreen, normalise, TAB_PATHS } from '@/lib/screens';
import { Layer, type LayoutProps } from './Layer';
import { TabBar } from './TabBar';

/** Today, Journal, Insights and Habits: the tab bar stays put while the screens slide towards the chosen tab */
export function TabLayout({ nav, pathname, children }: LayoutProps) {
  const path = normalise(pathname);
  const [tab, setTab] = useState({ path, dir: 0 });
  if (tab.path !== path) setTab({ path, dir: Math.sign(TAB_PATHS.indexOf(path) - TAB_PATHS.indexOf(tab.path)) });

  return (
    <Layer kind="tab" nav={nav} variants={fadeScreen}>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <AnimatePresence custom={tab.dir}>
          <motion.div
            key={path}
            custom={tab.dir}
            variants={tabScreen}
            initial={tab.dir === 0 ? false : 'enter'}
            animate="center"
            exit="exit"
            className="absolute inset-0 flex flex-col"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>
      <TabBar path={path} />
    </Layer>
  );
}

import { useEffect, useRef, type ReactNode } from 'react';
import { motion, useIsPresent, type TargetAndTransition, type Variants } from 'motion/react';
import { ease, springPush } from '@/lib/motion';
import { LEVEL, type ScreenKind } from '@/lib/screens';

/** The move being made: where from (null on first load) and where to */
export interface Navigation {
  from: ScreenKind | null;
  to: ScreenKind;
}

export interface LayoutProps {
  nav: Navigation;
  /** The path this layer shows. It stays the same while the layer animates out. */
  pathname: string;
  children: ReactNode;
}

interface LayerProps extends Omit<LayoutProps, 'pathname'> {
  kind: ScreenKind;
  variants: Variants;
}

// A screen that gets covered sinks back a little, and comes forward again when uncovered.
const SUNK = { scale: 0.96 };

/** One full-size screen in the stack. `variants` (enter, exit) play when it's on top; otherwise it sinks or rises. */
export function Layer({ nav, kind, variants, children }: LayerProps) {
  const present = useIsPresent();
  const element = useRef<HTMLDivElement>(null);
  const level = LEVEL[kind];

  // Move focus to a new screen, so keyboard and screen reader users aren't left on the old one
  const focused = useRef(nav.from === null);
  useEffect(() => {
    if (focused.current) return;
    focused.current = true;
    element.current?.focus({ preventScroll: true });
  }, []);

  const states: Variants = {
    enter: ({ from }: Navigation) => (from && LEVEL[from] > level ? SUNK : (variants.enter as TargetAndTransition)),
    center: { x: 0, y: 0, scale: 1, opacity: 1, transition: springPush },
    exit: ({ to }: Navigation) => (LEVEL[to] > level ? { ...SUNK, transition: { duration: 0.45, ease } } : (variants.exit as TargetAndTransition))
  };

  return (
    <motion.div
      ref={element}
      tabIndex={-1}
      inert={!present}
      custom={nav}
      variants={states}
      initial={nav.from === null ? false : 'enter'}
      animate="center"
      exit="exit"
      className="absolute inset-0 flex flex-col bg-bg outline-none!"
      style={{ zIndex: level }}
    >
      {children}
    </motion.div>
  );
}

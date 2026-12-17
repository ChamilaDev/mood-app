// Motion presets for motion/react. Copy to src/lib/motion.ts. Wrap the app in <MotionConfig reducedMotion="user">.
// Tide is about small celebrations: smooth for movement, springy for anything that pops.
import type { Transition, Variants } from 'motion/react';

export const ease = [0.2, 0.8, 0.2, 1] as const;
export const springPop: Transition = { type: 'spring', stiffness: 520, damping: 18 };   // checks, faces, chips
export const springSoft: Transition = { type: 'spring', stiffness: 260, damping: 26 };  // rings, cards, layout
export const springPush: Transition = { type: 'spring', stiffness: 380, damping: 34 };  // screens

export const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } } };
export const rise: Variants = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } } };
export const popIn: Variants = { hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1, transition: springPop } };

/** Tab screens: soft cross-fade with a small slide in the tab direction */
export const tabScreen: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: 14 * dir }),
  center: { opacity: 1, x: 0, transition: { duration: 0.3, ease } },
  exit: (dir: number) => ({ opacity: 0, x: -14 * dir, transition: { duration: 0.18 } })
};
/** Full-screen flows (Check-in, New habit): rise up like a sheet */
export const flowScreen: Variants = {
  enter: { y: '100%' }, center: { y: 0, transition: springPush }, exit: { y: '100%', transition: { duration: 0.3, ease } }
};
/** Pushed screens (Habit detail): slide from the right */
export const pushScreen: Variants = {
  enter: { x: '100%' }, center: { x: 0, transition: springPush }, exit: { x: '100%', transition: { duration: 0.25, ease } }
};
/** Check-in steps */
export const step: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: 40 * dir }), center: { opacity: 1, x: 0, transition: { duration: 0.35, ease } },
  exit: (dir: number) => ({ opacity: 0, x: -40 * dir, transition: { duration: 0.18 } })
};

export const sheet: Variants = { hidden: { y: '100%' }, show: { y: 0, transition: { duration: 0.5, ease } }, exit: { y: '100%', transition: { duration: 0.28, ease } } };
export const backdrop: Variants = { hidden: { opacity: 0 }, show: { opacity: 1 }, exit: { opacity: 0 } };
export const SHEET_CLOSE_DRAG = 80;
export const toast: Variants = { hidden: { opacity: 0, y: 20, scale: 0.95 }, show: { opacity: 1, y: 0, scale: 1, transition: springPop }, exit: { opacity: 0, y: 10, transition: { duration: 0.2 } } };
export const TOAST_MS = 2000;

/** The mood face "boing" when the mood word changes */
export const faceBoing = { scale: [1, 0.9, 1.08, 1], transition: { duration: 0.45, times: [0, 0.3, 0.7, 1] } };
/** Mood colour changes */
export const MOOD_COLOR_MS = 350;
export const SCREEN_TINT_MS = 600;

/** Habit tick */
export const BURST = { dots: 8, distance: 30, ms: 600 };
export const CELEBRATE_BURST = { dots: 12, distance: 72, ms: 700 };

/** Waves on Welcome (seconds per loop) */
export const WAVES = [9, 6, 12];

/** Insights */
export const LINE_DRAW_MS = 1400;
export const POINT_STAGGER_WEEK = 0.07;
export const POINT_STAGGER_MONTH = 0.03;

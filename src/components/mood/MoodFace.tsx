import { useEffect, useRef } from 'react';
import { motion, useAnimationControls, useReducedMotionConfig } from 'motion/react';
import { blushOpacity, browPaths, eyeRy, moodColor, moodIndex, mouthPath } from '@/lib/mood';
import { faceBoing, MOOD_COLOR_MS } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface MoodFaceProps {
  /** 0 (Rough) to 100 (Great) */
  value: number;
  size?: number;
  /** Adds brows and blush: only for the big Check-in face */
  detailed?: boolean;
  /** Blush without brows, for the Welcome face */
  blush?: boolean;
  blink?: boolean;
  /** Names the face for screen readers. Leave out when the mood's word is already next to it. */
  label?: string;
  className?: string;
}

const BLINK = { scaleY: [1, 0.1, 1], transition: { duration: 0.32 } };
const blinkDelay = () => 3400 + Math.random() * 1200;

/** Smaller faces need bolder features to stay readable */
const featuresFor = (size: number) => {
  if (size >= 100) return { eye: 4.5, eyeGrow: 0, mouth: 4.5 };
  if (size >= 50) return { eye: 6, eyeGrow: 0.25, mouth: 6 };
  if (size >= 36) return { eye: 6.5, eyeGrow: 0.75, mouth: 7 };
  return { eye: 7, eyeGrow: 1.25, mouth: 8 };
};

/** The face behind every mood in the app, drawn from a single number */
export function MoodFace({ value, size = 64, detailed = false, blush = detailed, blink = false, label, className }: MoodFaceProps) {
  const reduced = useReducedMotionConfig();
  const face = useAnimationControls();
  const eyes = useAnimationControls();

  const mood = moodIndex(value);
  const lastMood = useRef(mood);
  useEffect(() => {
    if (lastMood.current === mood) return;
    lastMood.current = mood;
    if (!reduced) void face.start(faceBoing);
  }, [mood, reduced, face]);

  useEffect(() => {
    if (!blink || reduced) return;
    let timer = 0;
    const schedule = () => {
      timer = window.setTimeout(() => {
        void eyes.start(BLINK);
        schedule();
      }, blinkDelay());
    };
    schedule();
    return () => window.clearTimeout(timer);
  }, [blink, reduced, eyes]);

  const { eye, eyeGrow, mouth } = featuresFor(size);
  const brows = browPaths(value);
  const ry = eyeRy(value) + eyeGrow;
  const morph = { transition: `all ${MOOD_COLOR_MS}ms var(--ease)` };

  return (
    <motion.span animate={face} className={cn('inline-block shrink-0', className)} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="block size-full" {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}>
        <circle cx="50" cy="50" r="46" fill={moodColor(value, 'fill')} style={{ transition: `fill ${MOOD_COLOR_MS}ms` }} />
        {detailed && (
          <g fill="none" stroke="var(--ink)" strokeWidth="2.8" strokeLinecap="round">
            <path d={brows.left} style={morph} />
            <path d={brows.right} style={morph} />
          </g>
        )}
        {blush && (
          <g fill="#ff6b6b" opacity={blushOpacity(value)} style={morph}>
            <circle cx="27" cy="58" r="5.5" />
            <circle cx="73" cy="58" r="5.5" />
          </g>
        )}
        <motion.g animate={eyes} fill="var(--ink)">
          <ellipse cx="37" cy="45" rx={eye} ry={ry} style={morph} />
          <ellipse cx="63" cy="45" rx={eye} ry={ry} style={morph} />
        </motion.g>
        <path d={mouthPath(value)} fill="none" stroke="var(--ink)" strokeWidth={mouth} strokeLinecap="round" style={morph} />
      </svg>
    </motion.span>
  );
}

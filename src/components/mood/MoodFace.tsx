import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, motionValue, useAnimationControls, useReducedMotionConfig, type MotionValue } from 'motion/react';
import { follow } from '@/lib/follow';
import { blushOpacity, browPaths, eyeRy, moodColor, moodIndex, mouthPath } from '@/lib/mood';
import { faceBoing, MOOD_COLOR_MS } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface MoodFaceProps {
  /** 0 (Rough) to 100 (Great). Pass a motion value to follow a slider without rendering on every step. */
  value: number | MotionValue<number>;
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

/** The attributes that change with the mood, by the `data-part` they belong to */
const draw = (value: number, eyeGrow: number): Record<string, Record<string, string>> => {
  const brows = browPaths(value);
  const eye = { ry: (eyeRy(value) + eyeGrow).toFixed(1) };
  return {
    head: { fill: moodColor(value, 'fill') },
    browLeft: { d: brows.left },
    browRight: { d: brows.right },
    blush: { opacity: blushOpacity(value).toFixed(2) },
    eyeLeft: eye,
    eyeRight: eye,
    mouth: { d: mouthPath(value) }
  };
};

/** The face behind every mood in the app, drawn from a single number */
export function MoodFace({ value, size = 64, detailed = false, blush = detailed, blink = false, label, className }: MoodFaceProps) {
  const reduced = useReducedMotionConfig();
  const face = useAnimationControls();
  const eyes = useAnimationControls();
  const svg = useRef<SVGSVGElement>(null);
  const { eye, eyeGrow, mouth } = featuresFor(size);

  // React draws the first frame. After that the attributes are set directly, which keeps dragging smooth on slow phones.
  const [shown] = useState(() => motionValue(typeof value === 'number' ? value : value.get()));
  const [first] = useState(() => draw(shown.get(), eyeGrow));
  const mood = useRef(moodIndex(shown.get()));

  const moveTo = useCallback(
    (target: number) => {
      follow(shown, target, reduced ? 0 : MOOD_COLOR_MS);
      if (mood.current === moodIndex(target)) return;
      mood.current = moodIndex(target);
      if (!reduced) void face.start(faceBoing);
    },
    [shown, reduced, face]
  );

  useEffect(() => {
    const elements = [...(svg.current?.querySelectorAll<SVGElement>('[data-part]') ?? [])];
    const paint = (v: number) => {
      const parts = draw(v, eyeGrow);
      for (const element of elements) {
        for (const [name, attribute] of Object.entries(parts[element.dataset.part!])) {
          // Writing an unchanged attribute still costs a repaint
          if (element.getAttribute(name) !== attribute) element.setAttribute(name, attribute);
        }
      }
    };
    paint(shown.get());
    return shown.on('change', paint);
  }, [shown, eyeGrow]);

  useEffect(() => {
    if (typeof value === 'number') {
      moveTo(value);
      return;
    }
    moveTo(value.get());
    return value.on('change', moveTo);
  }, [value, moveTo]);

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

  return (
    <motion.span animate={face} className={cn('inline-block shrink-0', className)} style={{ width: size, height: size }}>
      <svg ref={svg} viewBox="0 0 100 100" className="block size-full" {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}>
        <circle data-part="head" cx="50" cy="50" r="46" {...first.head} />
        {detailed && (
          <g fill="none" stroke="var(--ink)" strokeWidth="2.8" strokeLinecap="round">
            <path data-part="browLeft" {...first.browLeft} />
            <path data-part="browRight" {...first.browRight} />
          </g>
        )}
        {blush && (
          <g data-part="blush" fill="#ff6b6b" {...first.blush}>
            <circle cx="27" cy="58" r="5.5" />
            <circle cx="73" cy="58" r="5.5" />
          </g>
        )}
        <motion.g animate={eyes} fill="var(--ink)">
          <ellipse data-part="eyeLeft" cx="37" cy="45" rx={eye} {...first.eyeLeft} />
          <ellipse data-part="eyeRight" cx="63" cy="45" rx={eye} {...first.eyeRight} />
        </motion.g>
        <path data-part="mouth" fill="none" stroke="var(--ink)" strokeWidth={mouth} strokeLinecap="round" {...first.mouth} />
      </svg>
    </motion.span>
  );
}

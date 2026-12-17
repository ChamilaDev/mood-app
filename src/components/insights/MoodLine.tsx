import { useState, type CSSProperties } from 'react';
import { motion } from 'motion/react';
import { MOODS } from '@/data/demo';
import { tap } from '@/lib/haptics';
import { labelFor, moodIndex } from '@/lib/mood';
import { LINE_DRAW_MS, popIn, springPop } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { areaPath, CHART, linePath, pointsFor } from './curve';

export interface MoodLineDay {
  date: string;
  /** 0–100 */
  mood: number;
  /** "Mon 14", for the tooltip */
  name: string;
  /** Under the chart; empty to leave a day out */
  tick: string;
}

interface MoodLineProps {
  days: MoodLineDay[];
  /** Point diameter at rest, in px */
  pointSize: number;
  /** Seconds between two points popping in */
  pointStagger: number;
  'aria-label': string;
}

/** A selected point is this much bigger, in px */
const GROW = 8;
/** Above this y a tooltip would cover the card's header, so it goes under the point */
const TOOLTIP_FLIP_Y = 40;
/** The outer columns reach into the card's padding, but not past it */
const OVERHANG = 18;
const percent = (n: number, of: number) => `${(n / of) * 100}%`;

/** Mood per day as a line that draws itself. Give it a new `key` to draw it again. */
export function MoodLine({ days, pointSize, pointStagger, ...props }: MoodLineProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const points = pointsFor(days.map((d) => d.mood));
  const column = days.length > 1 ? CHART.width / (days.length - 1) : CHART.width;
  const picked = days.findIndex((d) => d.date === selected);
  const below = picked >= 0 && points[picked].y < TOOLTIP_FLIP_Y;

  return (
    <div role="group" aria-label={props['aria-label']}>
      <div className="relative" style={{ aspectRatio: `${CHART.width} / ${CHART.height}` }}>
        <svg viewBox={`0 0 ${CHART.width} ${CHART.height}`} aria-hidden className="absolute inset-0 size-full overflow-visible">
          {CHART.gridLines.map((y) => (
            <line key={y} x1="0" x2={CHART.width} y1={y} y2={y} stroke="var(--line)" strokeWidth="1.5" />
          ))}
          <path d={areaPath(points)} className="animate-fade fill-teal-soft" style={{ animationDuration: '.8s', animationDelay: '.4s' }} />
          {/* pathLength 1 makes one dash exactly as long as the line, whatever its shape */}
          <path
            d={linePath(points)}
            pathLength={1}
            strokeDasharray={1}
            className="animate-draw fill-none stroke-teal"
            strokeWidth="3.5"
            strokeLinecap="round"
            style={{ '--c': 1, animationDuration: `${LINE_DRAW_MS}ms` } as CSSProperties}
          />
        </svg>

        {days.map(({ date, mood, name }, i) => {
          const { x, y } = points[i];
          const left = Math.max(-OVERHANG, x - column / 2);
          const right = Math.min(CHART.width + OVERHANG, x + column / 2);
          return (
            // The whole column is tappable, not just the point
            <button
              key={date}
              type="button"
              aria-label={`${name}: ${labelFor(mood)}`}
              aria-pressed={date === selected}
              onClick={() => {
                tap();
                setSelected(date === selected ? null : date);
              }}
              className="group absolute inset-y-0 cursor-pointer outline-none!"
              style={{ left: percent(left, CHART.width), width: percent(right - left, CHART.width) }}
            >
              <span
                className="absolute animate-pop"
                style={{
                  left: percent(x - left, right - left),
                  top: percent(y, CHART.height),
                  width: pointSize,
                  height: pointSize,
                  margin: -pointSize / 2,
                  animationDuration: '.4s',
                  animationDelay: `${0.5 + i * pointStagger}s`
                }}
              >
                <motion.span
                  initial={false}
                  animate={{ scale: date === selected ? (pointSize + GROW) / pointSize : 1 }}
                  transition={springPop}
                  className="block size-full rounded-full border-3 border-bg shadow-[0_4px_10px_-4px_rgb(38_52_69/.5)] outline-teal group-focus-visible:outline-[2.5px]"
                  style={{ background: MOODS[moodIndex(mood)].fill }}
                />
              </span>
            </button>
          );
        })}

        {picked >= 0 && (
          // The button's own label already says this to screen readers
          <div
            key={selected}
            aria-hidden
            className={cn('pointer-events-none absolute z-10 -translate-x-1/2', !below && '-translate-y-full')}
            style={{
              left: `clamp(40px, ${percent(points[picked].x, CHART.width)}, 100% - 40px)`,
              top: `calc(${percent(points[picked].y, CHART.height)} ${below ? '+' : '-'} 16px)`
            }}
          >
            <motion.div
              variants={popIn}
              initial="hidden"
              animate="show"
              className="rounded-[12px] bg-ink px-2.5 py-1.5 text-xs leading-[1.45] font-extrabold whitespace-nowrap text-white"
            >
              {days[picked].name} · {labelFor(days[picked].mood)}
            </motion.div>
          </div>
        )}
      </div>

      {/* Each tick is centred under its point */}
      <div aria-hidden className="relative h-[18px] text-xs font-bold text-tx-3">
        {days.map(({ date, tick }, i) => (
          <span key={date} className="absolute -translate-x-1/2" style={{ left: percent(points[i].x, CHART.width) }}>
            {tick}
          </span>
        ))}
      </div>
    </div>
  );
}

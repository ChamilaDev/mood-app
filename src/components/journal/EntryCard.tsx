import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotionConfig } from 'motion/react';
import { MoodDot } from '@/components/mood/MoodDot';
import { Card } from '@/components/ui/Card';
import { labelFor, moodColor } from '@/lib/mood';
import { ease } from '@/lib/motion';
import { cn } from '@/lib/utils';
import type { Checkin } from '@/store/checkins';

/** Two lines of 15.5px text at 1.5 */
const TWO_LINES = 46.5;

/** One check-in. Tap to read the rest of a long note. */
export function EntryCard({ entry, startOpen }: { entry: Checkin; startOpen: boolean }) {
  const { value, time, note, feelings, activities } = entry;
  const reduced = useReducedMotionConfig();
  const text = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(startOpen);
  const [long, setLong] = useState(false);
  // The … comes back only once the card has finished closing
  const [clamped, setClamped] = useState(!startOpen);

  // Only notes over two lines can open. Checked again when the width or the font changes.
  useEffect(() => {
    const element = text.current;
    if (!element) return;
    const check = () => setLong(element.scrollHeight > TWO_LINES + 2);
    const observer = new ResizeObserver(check);
    observer.observe(element);
    void document.fonts.ready.then(check);
    return () => observer.disconnect();
  }, [note]);

  const toggle = () => {
    setOpen(!open);
    if (!open) setClamped(false);
  };

  return (
    <Card className="relative flex flex-col gap-2.5 overflow-hidden p-4 transition-transform duration-200 ease-spring has-[button:active]:scale-[.985]">
      <span aria-hidden className="absolute inset-x-0 top-0 h-[5px]" style={{ background: moodColor(value, 'fill') }} />
      <span className="flex items-center gap-3">
        <MoodDot value={value} size={42} />
        <span className="flex shrink-0 flex-col">
          <b>{labelFor(value)}</b>
          <span className="text-xs font-bold text-tx-3">{time}</span>
        </span>
        <span className="flex min-w-0 flex-1 flex-wrap justify-end gap-1">
          {activities.map((activity) => (
            <span key={activity} className="rounded-full bg-soft px-[9px] py-1 text-xs font-bold text-tx-2">
              {activity}
            </span>
          ))}
        </span>
      </span>
      {note && (
        <motion.span
          className="block overflow-hidden"
          initial={false}
          animate={{ height: open || !long ? 'auto' : TWO_LINES }}
          transition={{ duration: reduced ? 0 : 0.35, ease }}
          onAnimationComplete={() => {
            if (!open) setClamped(true);
          }}
        >
          <span ref={text} className={cn('block text-[15.5px] leading-[1.5] break-words whitespace-pre-line', clamped && 'line-clamp-2')}>
            {note}
          </span>
        </motion.span>
      )}
      {feelings.length > 0 && (
        <span className="flex flex-wrap gap-1.5">
          {feelings.map((feeling) => (
            <span key={feeling} className="rounded-full px-2.5 py-1 text-xs font-extrabold" style={{ background: moodColor(value, 'soft'), color: moodColor(value, 'ink') }}>
              {feeling}
            </span>
          ))}
        </span>
      )}
      {/* Covers the card, so a tap anywhere opens it while the note stays plain text for screen readers */}
      {long && (
        <button
          type="button"
          aria-expanded={open}
          aria-label={`${open ? 'Show less of' : 'Read all of'} this ${time} entry`}
          onClick={toggle}
          className="absolute inset-0 cursor-pointer rounded-2xl -outline-offset-4!"
        />
      )}
    </Card>
  );
}

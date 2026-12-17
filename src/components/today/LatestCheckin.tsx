import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MoodFace } from '@/components/mood/MoodFace';
import { isToday, partOfDay } from '@/lib/dates';
import { labelFor, moodColor } from '@/lib/mood';
import type { Checkin } from '@/store/checkins';

/** ['Rested', 'Calm'] → "Rested, calm" */
const sentence = (words: string[]) => words.map((word, i) => (i === 0 ? word : word.toLowerCase())).join(', ');
/** The note's first sentence, without its full stop */
const firstSentence = (note: string) => note.split(/(?<=[.!?])\s|\n/)[0].replace(/\.$/, '');

/** The newest check-in, tinted with its mood. Tap to add another. */
export function LatestCheckin({ checkin }: { checkin: Checkin }) {
  const { value, feelings, note, time, date, dayLabel } = checkin;
  const ink = moodColor(value, 'ink');
  const summary = [sentence(feelings), note && `“${firstSentence(note)}”`].filter(Boolean).join(' · ');
  return (
    <Link to="/app/check-in" className="press flex items-center gap-3.5 rounded-[28px] px-[18px] py-4" style={{ background: moodColor(value, 'soft') }}>
      <MoodFace value={value} size={64} className="animate-bob" />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="lbl" style={{ color: ink }}>
          {isToday(date) ? `This ${partOfDay(time)}` : dayLabel} · {time}
        </span>
        <b className="text-xl leading-tight font-extrabold tracking-[-0.015em]">You felt {labelFor(value).toLowerCase()}</b>
        {summary && <span className="line-clamp-2 text-[13.5px] text-tx-2">{summary}</span>}
      </span>
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-bg" style={{ color: ink }}>
        <Plus aria-hidden size={20} />
        <span className="sr-only">New check-in</span>
      </span>
    </Link>
  );
}

import { MoodFace } from '@/components/mood/MoodFace';
import { moodValue } from '@/lib/mood';
import { dayMood, useCheckins } from '@/store/checkins';
import { moodLink, type TrackedHabit } from '@/store/habits';

/** Smaller gaps than this are noise */
const SAME = 0.15;

/** How this month's mood compares on days with and without the habit */
export function HabitMoodNote({ habit }: { habit: TrackedHabit }) {
  const entries = useCheckins((s) => s.entries);
  const link = moodLink(habit, (date) => dayMood(entries, date));
  const walk = habit.icon === 'walk';
  const [days, when, not] = walk ? ['walk days', 'when you walk', 'when you don’t'] : ['these days', 'on days you do it', 'on days you don’t'];

  const title = () => {
    if (!link) return 'Not enough days to compare yet.';
    const gap = link.with - link.without;
    if (Math.abs(gap) < SAME) return 'Your mood is about the same either way.';
    return gap > 0 ? `You feel better on ${days}.` : `You feel a little lower on ${days}.`;
  };

  return (
    <div className="flex items-center gap-3 rounded-[22px] bg-soft px-4 py-3.5 text-[13.5px] text-tx-2">
      <MoodFace value={link ? moodValue(Math.round(link.with)) : 50} size={40} />
      <p>
        <b className="text-ink">{title()}</b>{' '}
        {link
          ? `Mood averages ${link.with.toFixed(1)} ${when} and ${link.without.toFixed(1)} ${not}.`
          : 'Keep checking in, and you’ll see how this habit and your mood go together.'}
      </p>
    </div>
  );
}

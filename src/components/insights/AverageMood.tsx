import { MoodFace } from '@/components/mood/MoodFace';
import { Card } from '@/components/ui/Card';
import { INSIGHTS, MOODS, TODAY } from '@/data/demo';
import { dayOf, toIso } from '@/lib/dates';
import { moodIndex } from '@/lib/mood';
import { POINT_STAGGER_MONTH, POINT_STAGGER_WEEK } from '@/lib/motion';
import { dayMood, useCheckins } from '@/store/checkins';
import { MoodLine } from './MoodLine';

export type Range = 'week' | 'month';

const MONTH = Array.from({ length: TODAY.day }, (_, i) => toIso(2026, 12, i + 1));

const RANGES = {
  week: {
    days: MONTH.slice(-7).map((date, i) => ({ date, name: INSIGHTS.week.days[i], tick: INSIGHTS.week.labels[i] })),
    trend: INSIGHTS.week.trend,
    label: 'Mood per day, 11 to 17 December',
    pointSize: 14,
    pointStagger: POINT_STAGGER_WEEK
  },
  month: {
    // Every fourth day, and today
    days: MONTH.map((date, i) => ({ date, name: `${dayOf(date)} Dec`, tick: i % 4 === 0 || i === MONTH.length - 1 ? `${i + 1}` : '' })),
    trend: INSIGHTS.month.trend,
    label: 'Mood per day, 1 to 17 December',
    pointSize: 12,
    pointStagger: POINT_STAGGER_MONTH
  }
};

export function AverageMood({ range }: { range: Range }) {
  const entries = useCheckins((s) => s.entries);
  const { trend, label, pointSize, pointStagger, ...rest } = RANGES[range];
  const days = rest.days.map((day) => ({ ...day, mood: dayMood(entries, day.date) ?? 0 }));
  const average = days.reduce((sum, d) => sum + d.mood, 0) / days.length;
  const { name, ink } = MOODS[moodIndex(average)];

  return (
    <Card className="flex flex-col px-[18px] pt-[18px] pb-3.5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="lbl">Average mood</h2>
          <div aria-live="polite" className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="text-[28px] leading-[1.2] font-black tracking-[-0.025em]" style={{ color: ink }}>
              {name}
            </span>
            <span className="rounded-full bg-good-soft px-2.5 py-[3px] text-[13.5px] font-extrabold text-good-ink">{trend}</span>
          </div>
        </div>
        <MoodFace value={average} size={48} />
      </div>
      <div className="mt-1.5">
        <MoodLine key={range} days={days} pointSize={pointSize} pointStagger={pointStagger} aria-label={label} />
      </div>
    </Card>
  );
}

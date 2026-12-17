import { Moon, Sun, Sunrise } from 'lucide-react';
import { MoodFace } from '@/components/mood/MoodFace';
import { Card } from '@/components/ui/Card';
import { INSIGHTS, MOODS } from '@/data/demo';
import { moodValue } from '@/lib/mood';

const ICONS = [Sunrise, Sun, Moon];

/** The usual mood of the morning, afternoon and evening */
export function TimeOfDay() {
  return (
    <Card className="flex flex-col gap-3 p-[18px]">
      <h2 className="text-xl leading-tight font-extrabold tracking-[-0.015em]">Through the day</h2>
      <ul className="flex gap-2.5">
        {INSIGHTS.timeOfDay.map(({ part, mood }, i) => {
          const { name, soft, ink } = MOODS[mood];
          const Icon = ICONS[i];
          return (
            <li key={part} className="flex flex-1 flex-col items-center gap-1.5 rounded-[20px] px-1.5 py-3.5" style={{ background: soft }}>
              <Icon aria-hidden size={22} style={{ color: ink }} />
              <span className="grid animate-bob" style={{ animationDuration: '3s', animationDelay: `${i * 0.4}s` }}>
                <MoodFace value={moodValue(mood)} size={40} />
              </span>
              <b className="text-[13.5px]">{part}</b>
              <span className="text-xs font-extrabold" style={{ color: ink }}>
                {name}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="text-[13.5px] text-tx-2">{INSIGHTS.timeTip}</p>
    </Card>
  );
}

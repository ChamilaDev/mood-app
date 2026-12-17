import { useState } from 'react';
import { Droplet, Plus } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { WATER } from '@/data/demo';
import { tap } from '@/lib/haptics';
import { cn } from '@/lib/utils';
import { useHabits } from '@/store/habits';
import { HabitIcon } from './HabitIcon';

export function WaterTracker() {
  const water = useHabits((s) => s.water);
  const setWater = useHabits((s) => s.setWater);
  // Counts glasses added here, so only a new drop bounces
  const [drops, setDrops] = useState(0);

  const change = (glasses: number) => {
    tap();
    if (glasses > water) setDrops(drops + 1);
    setWater(glasses);
  };

  return (
    <Card className="flex flex-col gap-2.5 px-4 py-3.5">
      <div className="flex items-center gap-3">
        <HabitIcon icon="water" soft="var(--m1-soft)" ink="var(--m1-ink)" />
        <div className="flex min-w-0 flex-1 flex-col">
          <b>Drink water</b>
          <span aria-live="polite" className="text-xs text-tx-3">
            {water} of {WATER.goal} glasses
          </span>
        </div>
        <button
          type="button"
          aria-label="Add a glass"
          onClick={() => change(Math.min(WATER.goal, water + 1))}
          className="press relative inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-low-soft px-[18px] text-sm font-extrabold text-low-ink before:absolute before:inset-x-0 before:-inset-y-0.5"
        >
          <Plus aria-hidden size={16} />
          Glass
        </button>
      </div>
      <div role="group" aria-label="Glasses of water" className="flex gap-1.5">
        {Array.from({ length: WATER.goal }, (_, i) => {
          const full = i < water;
          const newest = i === water - 1 && drops > 0;
          return (
            <button
              key={i}
              type="button"
              aria-label={`Set water to ${i + 1} ${i === 0 ? 'glass' : 'glasses'}`}
              aria-pressed={full}
              // Tapping the last full one empties it
              onClick={() => change(i + 1 === water ? i : i + 1)}
              className={cn(
                'relative grid h-[34px] flex-1 cursor-pointer place-items-center rounded-[10px] transition-colors duration-300 before:absolute before:-inset-x-[3px] before:-inset-y-[5px] active:opacity-70',
                full ? 'bg-low text-white' : 'bg-card-2 text-tx-4'
              )}
            >
              <Droplet key={newest ? drops : 'still'} aria-hidden size={18} className={cn(newest && 'animate-drop')} />
            </button>
          );
        })}
      </div>
    </Card>
  );
}

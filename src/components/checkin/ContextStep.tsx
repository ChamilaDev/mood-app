import type { CSSProperties } from 'react';
import { ArrowRight, Apple, Briefcase, ChevronLeft, Dumbbell, Heart, Leaf, Moon, Smartphone, Users, type LucideIcon } from 'lucide-react';
import { MoodFace } from '@/components/mood/MoodFace';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { IconButton } from '@/components/ui/IconButton';
import { ACTIVITIES, FEELINGS } from '@/data/demo';
import { tap } from '@/lib/haptics';
import { labelFor, moodColor, moodIndex } from '@/lib/mood';
import { StepFrame } from './StepFrame';

const ICONS: Record<(typeof ACTIVITIES)[number], LucideIcon> = {
  Work: Briefcase,
  Family: Users,
  Partner: Heart,
  Exercise: Dumbbell,
  Sleep: Moon,
  Food: Apple,
  Outdoors: Leaf,
  Screens: Smartphone
};

const feelingStyle = (on: boolean, ink: string): CSSProperties => ({
  background: on ? ink : 'rgb(255 255 255 / .75)',
  color: on ? '#ffffff' : 'var(--ink)',
  boxShadow: on ? 'none' : 'inset 0 0 0 1.5px rgb(38 52 69 / .08)',
  scale: on ? 1.04 : 1,
  transition: 'all .25s var(--spring)'
});
const activityStyle = (on: boolean, ink: string): CSSProperties => ({
  background: on ? 'var(--bg)' : 'rgb(255 255 255 / .5)',
  color: on ? ink : 'var(--tx-2)',
  boxShadow: on ? `0 0 0 2.5px ${ink}, 0 10px 20px -14px rgb(38 52 69 / .5)` : 'none',
  translate: on ? '0 -2px' : '0 0',
  transition: 'all .3s var(--spring)'
});

interface ContextStepProps {
  dir: number;
  value: number;
  feelings: string[];
  activities: string[];
  onToggleFeeling: (feeling: string) => void;
  onToggleActivity: (activity: string) => void;
  onBack: () => void;
  onNext: () => void;
}

/** Step 2: what's behind it? */
export function ContextStep({ dir, value, feelings, activities, onToggleFeeling, onToggleActivity, onBack, onNext }: ContextStepProps) {
  const ink = moodColor(value, 'ink');
  return (
    <StepFrame
      dir={dir}
      label="Step 2 of 3"
      className="gap-5 pb-2"
      footer={
        <>
          <IconButton aria-label="Back" onClick={onBack} className="size-[54px]">
            <ChevronLeft aria-hidden size={20} />
          </IconButton>
          <Button variant="white" className="flex-1" style={{ color: ink }} onClick={onNext}>
            Next
            <ArrowRight aria-hidden size={18} />
          </Button>
        </>
      }
    >
      <div className="flex items-center gap-3">
        <MoodFace value={value} size={52} />
        <h1 className="text-[26px] leading-[1.1] font-black tracking-[-0.025em]">What’s behind feeling {labelFor(value).toLowerCase()}?</h1>
      </div>

      <section aria-labelledby="feelings-label" className="flex flex-col gap-2.5">
        <h2 id="feelings-label" className="lbl" style={{ color: ink }}>
          Feelings
        </h2>
        <div className="flex flex-wrap gap-2">
          {FEELINGS[moodIndex(value)].map((feeling) => {
            const on = feelings.includes(feeling);
            return (
              <Chip key={feeling} selected={on} onClick={() => onToggleFeeling(feeling)} style={feelingStyle(on, ink)}>
                {feeling}
              </Chip>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="activities-label" className="flex flex-col gap-2.5">
        <h2 id="activities-label" className="lbl" style={{ color: ink }}>
          What were you doing?
        </h2>
        <div className="grid grid-cols-4 gap-2">
          {ACTIVITIES.map((activity) => {
            const on = activities.includes(activity);
            const Icon = ICONS[activity];
            return (
              <button
                key={activity}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  tap();
                  onToggleActivity(activity);
                }}
                className="flex cursor-pointer flex-col items-center gap-1.5 rounded-[20px] px-1 py-3 text-xs font-extrabold active:scale-94"
                style={activityStyle(on, ink)}
              >
                <Icon aria-hidden size={22} />
                {activity}
              </button>
            );
          })}
        </div>
      </section>
    </StepFrame>
  );
}

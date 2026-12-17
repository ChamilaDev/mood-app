// Temporary: a place to check the shared components. Remove once every screen is built.
import { useState, type ReactNode } from 'react';
import { Bell, Plus } from 'lucide-react';
import { useMotionValue, useMotionValueEvent } from 'motion/react';
import { Burst } from '@/components/fx/Burst';
import { CountUp } from '@/components/fx/CountUp';
import { Ripple } from '@/components/fx/Ripple';
import { TickNumber } from '@/components/fx/TickNumber';
import { Waves } from '@/components/fx/Waves';
import { MoodDot } from '@/components/mood/MoodDot';
import { MoodFace } from '@/components/mood/MoodFace';
import { MoodSlider } from '@/components/mood/MoodSlider';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { IconButton } from '@/components/ui/IconButton';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Ring } from '@/components/ui/Ring';
import { Segmented } from '@/components/ui/Segmented';
import { Sheet } from '@/components/ui/Sheet';
import { Switch } from '@/components/ui/Switch';
import { CHECKIN_DEFAULT, MOODS, USER } from '@/data/demo';
import { labelFor, moodColor, moodIndex, moodValue } from '@/lib/mood';
import { CELEBRATE_BURST, SCREEN_TINT_MS } from '@/lib/motion';
import { showToast } from '@/store/toast';

const RANGES = [
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' }
] as const;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card className="mt-4 w-full p-5">
      <h2 className="lbl mb-3">{title}</h2>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </Card>
  );
}

export default function Dev() {
  const [value, setValue] = useState<number>(CHECKIN_DEFAULT.value);
  const mood = useMotionValue(value);
  useMotionValueEvent(mood, 'change', setValue);
  const [range, setRange] = useState<'week' | 'month'>('week');
  const [on, setOn] = useState(true);
  const [done, setDone] = useState(4);
  const [burst, setBurst] = useState(0);
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <main className="app-scroll safe-top safe-bottom" style={{ background: moodColor(value, 'soft'), transition: `background ${SCREEN_TINT_MS}ms var(--ease)` }}>
      <div className="flex flex-col items-center px-6 py-6">
        <h1 className="text-xl font-extrabold">Components</h1>
        <MoodFace value={mood} size={232} detailed blink className="my-8 drop-shadow-[0_18px_24px_rgb(38_52_69/.18)]" />
        <div className="flex flex-col items-center" style={{ color: moodColor(value, 'ink') }}>
          <b aria-live="polite" className="text-[40px] leading-tight font-black tracking-[-0.03em]">
            {labelFor(value)}
          </b>
          <span className="text-[13.5px] font-bold">{MOODS[moodIndex(value)].line}</span>
          <span className="text-xs tabular-nums">Value {value}</span>
        </div>
        <MoodSlider mood={mood} className="mt-5" />
        <Card className="mt-8 flex w-full justify-between p-5">
          {MOODS.map((mood, i) => (
            <span key={mood.name} className="flex flex-col items-center gap-1.5 text-xs font-bold text-tx-2">
              <MoodDot value={moodValue(i)} size={42} />
              {mood.name}
            </span>
          ))}
        </Card>

        <Section title="Buttons">
          <Button>Primary</Button>
          <Button variant="outline">Outline</Button>
          <Button size="sm">Small</Button>
          <Button size="sm" variant="outline" to="/app/today">
            Link
          </Button>
          <IconButton aria-label="Add">
            <Plus size={20} />
          </IconButton>
          <Avatar initials={USER.initials} />
        </Section>
        <Section title="Choices">
          <Segmented aria-label="Range" options={RANGES} value={range} onChange={setRange} />
          <Switch aria-label="Reminder" checked={on} onChange={setOn} />
          <Chip selected={on} onClick={() => setOn(!on)}>
            <Bell size={16} aria-hidden />
            7:30
          </Chip>
          <Chip>Plain chip</Chip>
        </Section>
        <Section title="Progress">
          <Ring value={done / 6}>
            <b className="text-sm">{done}</b>
          </Ring>
          <TickNumber value={done} className="text-3xl font-black" />
          <span className="text-3xl font-black">
            <CountUp value={done * 10} />%
          </span>
          <Button size="sm" variant="outline" onClick={() => setDone((done + 1) % 7)}>
            Next value
          </Button>
          <ProgressBar aria-label="Habits done" value={done / 6} className="w-full" />
        </Section>
        <Section title="Celebrations">
          <span className="relative grid size-11 place-items-center rounded-full bg-good">
            {burst > 0 && <Burst key={burst} colors={['var(--m3)', 'var(--m2)']} />}
          </span>
          <span className="relative mx-6 grid size-11 place-items-center rounded-full bg-great">
            {burst > 0 && <Burst key={burst} colors={['var(--m4)', 'var(--m2)']} {...CELEBRATE_BURST} />}
          </span>
          <Button size="sm" variant="outline" onClick={() => setBurst(burst + 1)}>
            Burst
          </Button>
          <span className="relative m-6 size-11">
            <Ripple color="var(--m1)" />
          </span>
        </Section>
        <Section title="Overlays">
          <Button size="sm" onClick={() => showToast('Reminder set for 7:30 am')}>
            Show toast
          </Button>
          <Button size="sm" variant="outline" onClick={() => setSheetOpen(true)}>
            Open sheet
          </Button>
        </Section>
        <div className="relative mt-4 h-36 w-full shrink-0 overflow-hidden rounded-2xl bg-teal-soft">
          <Waves />
        </div>
      </div>
      <Sheet open={sheetOpen} onClose={() => setSheetOpen(false)} title="A sheet">
        <p className="mb-4 text-tx-2">Drag the top down, tap outside or press Escape to close.</p>
        <div className="flex gap-3">
          <Button size="sm" variant="outline">
            First
          </Button>
          <Button size="sm" onClick={() => setSheetOpen(false)}>
            Close
          </Button>
        </div>
      </Sheet>
    </main>
  );
}

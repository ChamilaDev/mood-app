// Temporary: a place to check the mood components. Remove once Check-in is built.
import { useState } from 'react';
import { MoodDot } from '@/components/mood/MoodDot';
import { MoodFace } from '@/components/mood/MoodFace';
import { MoodSlider } from '@/components/mood/MoodSlider';
import { CHECKIN_DEFAULT, MOODS } from '@/data/demo';
import { labelFor, moodColor, moodIndex, moodValue } from '@/lib/mood';
import { SCREEN_TINT_MS } from '@/lib/motion';

export default function Dev() {
  const [value, setValue] = useState<number>(CHECKIN_DEFAULT.value);
  return (
    <div className="app-frame" style={{ background: moodColor(value, 'soft'), transition: `background ${SCREEN_TINT_MS}ms var(--ease)` }}>
      <main className="app-scroll safe-top safe-bottom">
        <div className="mx-auto flex w-full max-w-[430px] flex-col items-center px-6 py-6">
          <h1 className="text-xl font-extrabold">Mood components</h1>
          <MoodFace value={value} size={232} detailed blink className="my-8 drop-shadow-[0_18px_24px_rgb(38_52_69/.18)]" />
          <div className="flex flex-col items-center" style={{ color: moodColor(value, 'ink') }}>
            <b aria-live="polite" className="text-[40px] leading-tight font-black tracking-[-0.03em]">
              {labelFor(value)}
            </b>
            <span className="text-[13.5px] font-bold">{MOODS[moodIndex(value)].line}</span>
            <span className="text-xs tabular-nums">Value {value}</span>
          </div>
          <MoodSlider value={value} onChange={setValue} className="mt-5" />
          <ul className="card mt-8 flex w-full justify-between p-5">
            {MOODS.map((mood, i) => (
              <li key={mood.name} className="flex flex-col items-center gap-1.5 text-xs font-bold text-tx-2">
                <MoodDot value={moodValue(i)} size={42} />
                {mood.name}
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}

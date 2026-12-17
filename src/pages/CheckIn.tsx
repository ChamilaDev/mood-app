import { useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, useMotionValue } from 'motion/react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ContextStep } from '@/components/checkin/ContextStep';
import { paintInk } from '@/components/checkin/ink';
import { MoodStep } from '@/components/checkin/MoodStep';
import { MoodTint } from '@/components/checkin/MoodTint';
import { NoteStep } from '@/components/checkin/NoteStep';
import { SavedStep } from '@/components/checkin/SavedStep';
import { IconButton } from '@/components/ui/IconButton';
import { ACTIVITIES, CHECKIN_DEFAULT, FEELINGS, TODAY } from '@/data/demo';
import { usePaint } from '@/lib/follow';
import { tap } from '@/lib/haptics';
import { labelFor, moodIndex } from '@/lib/mood';
import { checkinStreak, useCheckins } from '@/store/checkins';

const STEPS = [1, 2, 3];
const SAVED = 4;

const toggled = (list: string[], item: string) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);

export default function CheckIn() {
  const navigate = useNavigate();
  const location = useLocation();

  // A motion value, so dragging the slider moves the face and colours without rendering the page
  const mood = useMotionValue<number>(CHECKIN_DEFAULT.value);
  const inkDots = usePaint<HTMLSpanElement>(mood, paintInk);
  const inkTime = usePaint<HTMLSpanElement>(mood, paintInk);
  const [{ step, dir }, setStep] = useState({ step: 1, dir: 0 });
  const [pickedFeelings, setPickedFeelings] = useState(CHECKIN_DEFAULT.feelings);
  const [pickedActivities, setPickedActivities] = useState(CHECKIN_DEFAULT.activities);
  const [note, setNote] = useState(CHECKIN_DEFAULT.note);
  const [streak, setStreak] = useState({ from: 0, to: 0 });

  // The mood only changes on step 1, and every later step renders again, so reading it here is safe
  const value = mood.get();
  // In list order. Each mood has its own feelings, so ones picked for another mood don't count.
  const feelings = FEELINGS[moodIndex(value)].filter((f) => pickedFeelings.includes(f));
  const activities = ACTIVITIES.filter((a) => pickedActivities.includes(a));

  const go = (to: number) => {
    tap();
    setStep({ step: to, dir: to > step ? 1 : -1 });
  };
  const save = () => {
    const from = checkinStreak(useCheckins.getState());
    useCheckins.getState().add({ value, feelings, activities, note });
    setStreak({ from, to: checkinStreak(useCheckins.getState()) });
    go(SAVED);
  };
  const close = () => {
    // Back to the screen underneath, unless this is the first page opened
    if (step === SAVED || location.key === 'default') void navigate('/app/today', { replace: true });
    else void navigate(-1);
  };

  return (
    <main className="relative flex h-full flex-col">
      <MoodTint mood={mood} />
      <header className="relative flex shrink-0 items-center justify-between px-5 pt-[max(18px,env(safe-area-inset-top))] pb-1.5">
        <span className="w-[70px]">
          <IconButton aria-label="Close" onClick={close} className="bg-bg/80 shadow-none">
            <X aria-hidden size={20} />
          </IconButton>
        </span>
        <span ref={inkDots} aria-hidden className="flex gap-1.5">
          {STEPS.map((s) => (
            <span
              key={s}
              className="h-2 rounded-full transition-[width] duration-400 ease-spring"
              style={{ width: s === step ? 26 : 8, background: s <= step ? 'currentColor' : 'rgb(38 52 69 / .18)' }}
            />
          ))}
        </span>
        <span ref={inkTime} className="w-[70px] text-right text-[13.5px] font-extrabold whitespace-nowrap">
          {TODAY.time}
        </span>
      </header>

      <div className="relative min-h-0 flex-1 overflow-hidden">
        <AnimatePresence custom={dir}>
          {step === 1 && <MoodStep key={1} dir={dir} mood={mood} onNext={() => go(2)} />}
          {step === 2 && (
            <ContextStep
              key={2}
              dir={dir}
              value={value}
              feelings={feelings}
              activities={activities}
              onToggleFeeling={(f) => setPickedFeelings(toggled(pickedFeelings, f))}
              onToggleActivity={(a) => setPickedActivities(toggled(pickedActivities, a))}
              onBack={() => go(1)}
              onNext={() => go(3)}
            />
          )}
          {step === 3 && (
            <NoteStep
              key={3}
              dir={dir}
              value={value}
              note={note}
              summary={[labelFor(value), ...feelings.slice(0, 2), ...activities.slice(0, 2)]}
              onNote={setNote}
              onBack={() => go(2)}
              onSave={save}
            />
          )}
          {step === SAVED && <SavedStep key={SAVED} dir={dir} value={value} streak={streak} />}
        </AnimatePresence>
      </div>
    </main>
  );
}

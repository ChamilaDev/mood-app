import { ArrowRight } from 'lucide-react';
import type { MotionValue } from 'motion/react';
import { MoodFace } from '@/components/mood/MoodFace';
import { MoodSlider } from '@/components/mood/MoodSlider';
import { useMoodIndex } from '@/components/mood/useMoodIndex';
import { Button } from '@/components/ui/Button';
import { MOODS } from '@/data/demo';
import { usePaint } from '@/lib/follow';
import { paintInk } from './ink';
import { StepFrame } from './StepFrame';

interface MoodStepProps {
  dir: number;
  mood: MotionValue<number>;
  onNext: () => void;
}

/** The mood word and its line. On its own, because it renders again whenever the word changes mid-drag. */
function MoodWord({ mood }: { mood: MotionValue<number> }) {
  const { name, line } = MOODS[useMoodIndex(mood)];
  const ink = usePaint<HTMLDivElement>(mood, paintInk);
  return (
    <div ref={ink} className="flex flex-col items-center text-center">
      <b aria-live="polite" className="text-[40px] leading-[1.3] font-black tracking-[-0.03em]">
        {name}
      </b>
      <span className="text-[13.5px] font-bold">{line}</span>
    </div>
  );
}

/** Step 1: how are you feeling right now? */
export function MoodStep({ dir, mood, onNext }: MoodStepProps) {
  const ink = usePaint<HTMLButtonElement>(mood, paintInk);
  return (
    <StepFrame
      dir={dir}
      label="Step 1 of 3"
      className="items-center"
      footer={
        <Button variant="white" ref={ink} className="flex-1" onClick={onNext}>
          Next
          <ArrowRight aria-hidden size={18} />
        </Button>
      }
    >
      <h1 className="text-center text-[30px] leading-[1.1] font-black tracking-[-0.025em]">How are you feeling right now?</h1>
      {/* Short screens get a smaller face */}
      <div className="grid min-h-[190px] flex-1 place-items-center [@media(max-height:720px)]:scale-80 [@media(max-height:640px)]:-my-8 [@media(max-height:640px)]:scale-70">
        {/* A box-shadow looks the same as a drop-shadow filter here, and isn't redrawn while the face moves */}
        <MoodFace
          value={mood}
          size={232}
          detailed
          blink
          className="relative before:absolute before:inset-[4%] before:rounded-full before:shadow-[0_18px_48px_rgb(38_52_69/.18)]"
        />
      </div>
      <MoodWord mood={mood} />
      <MoodSlider mood={mood} className="mt-4" />
    </StepFrame>
  );
}

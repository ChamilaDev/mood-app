import { useRef } from 'react';
import { flushSync } from 'react-dom';
import { Check, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { IconButton } from '@/components/ui/IconButton';
import { NOTE_PROMPTS } from '@/data/demo';
import { moodColor } from '@/lib/mood';
import { StepFrame } from './StepFrame';

interface NoteStepProps {
  dir: number;
  value: number;
  note: string;
  /** The choices so far, shown as pills */
  summary: string[];
  onNote: (note: string) => void;
  onBack: () => void;
  onSave: () => void;
}

/** Step 3: anything on your mind? */
export function NoteStep({ dir, value, note, summary, onNote, onBack, onSave }: NoteStepProps) {
  const textarea = useRef<HTMLTextAreaElement>(null);

  const append = (prompt: string) => {
    // Update first, then focus during the tap itself: iOS only opens the keyboard for that
    flushSync(() => onNote(`${note.trimEnd()} ${prompt} `.trimStart()));
    const el = textarea.current;
    el?.focus();
    el?.setSelectionRange(el.value.length, el.value.length);
  };

  return (
    <StepFrame
      dir={dir}
      label="Step 3 of 3"
      className="gap-4 pb-1"
      footer={
        <>
          <IconButton aria-label="Back" onClick={onBack} className="size-[54px]">
            <ChevronLeft aria-hidden size={20} />
          </IconButton>
          <Button className="flex-1" onClick={onSave}>
            <Check aria-hidden size={18} />
            Save check-in
          </Button>
        </>
      }
    >
      <h1 className="text-[26px] leading-[1.1] font-black tracking-[-0.025em]">Anything on your mind?</h1>
      <div className="flex flex-wrap gap-2">
        {NOTE_PROMPTS.map((prompt) => (
          <Chip key={prompt} onClick={() => append(prompt)} className="min-h-9 bg-bg/75 text-[13px] before:-inset-y-1">
            {prompt}
          </Chip>
        ))}
      </div>
      <textarea
        ref={textarea}
        value={note}
        onChange={(e) => onNote(e.target.value)}
        aria-label="Note"
        placeholder="Write a line or two. Only you can see this."
        className="min-h-[140px] flex-1 resize-none rounded-2xl bg-bg p-[18px] text-[17px]! leading-[1.55] shadow-[0_12px_30px_-20px_rgb(38_52_69/.35)] placeholder:text-tx-3"
      />
      <ul aria-label="Your check-in" className="flex flex-wrap gap-2">
        {summary.map((item) => (
          <li key={item} className="rounded-full bg-bg/70 px-3 py-1.5 text-xs font-extrabold" style={{ color: moodColor(value, 'ink') }}>
            {item}
          </li>
        ))}
      </ul>
    </StepFrame>
  );
}

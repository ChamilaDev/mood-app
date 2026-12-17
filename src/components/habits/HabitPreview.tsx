import { NEW_HABIT } from '@/data/demo';
import { draftSummary, type HabitDraft } from '@/lib/habits';
import { HabitGlyph } from './HabitIcon';

/** The habit as it will look, updating with every choice */
export function HabitPreview({ draft }: { draft: HabitDraft }) {
  const { color, soft, ink } = NEW_HABIT.colors[draft.color];
  return (
    <div
      className="flex items-center gap-3 rounded-2xl bg-bg px-4 py-3.5 transition-shadow duration-400"
      style={{ boxShadow: `0 0 0 2px ${color}, 0 16px 30px -18px ${color}` }}
    >
      <span
        aria-hidden
        className="grid size-[50px] shrink-0 place-items-center rounded-[17px] transition-colors duration-400"
        style={{ background: soft, color: ink }}
      >
        {/* A new key plays the pop again */}
        <span key={`${draft.icon}-${draft.color}`} className="grid animate-check">
          <HabitGlyph icon={draft.icon} size={24} />
        </span>
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <b className="truncate text-[17px]">{draft.name.trim() || 'Your new habit'}</b>
        <span aria-live="polite" className="text-xs font-bold text-tx-3">
          {draftSummary(draft)}
        </span>
      </span>
      <span aria-hidden className="size-10 shrink-0 rounded-full transition-shadow duration-400" style={{ boxShadow: `inset 0 0 0 2.5px ${color}` }} />
    </div>
  );
}

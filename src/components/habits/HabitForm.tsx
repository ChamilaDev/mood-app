import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Check, Minus, Plus } from 'lucide-react';
import { motion, useIsPresent } from 'motion/react';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { IconButton } from '@/components/ui/IconButton';
import { NEW_HABIT, type IconName } from '@/data/demo';
import { WEEKDAYS } from '@/lib/dates';
import { MAX_AMOUNT, onFill, stepAmount, type HabitDraft } from '@/lib/habits';
import { tap } from '@/lib/haptics';
import { step } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { HabitGlyph } from './HabitIcon';
import { HabitPreview } from './HabitPreview';

const ICON_NAMES: Record<IconName, string> = {
  water: 'Water',
  lotus: 'Breathe',
  walk: 'Walk',
  book: 'Read',
  pencil: 'Write',
  moon: 'Sleep',
  apple: 'Eat well',
  phone: 'Call'
};
const UNITS = ['min', 'times', 'pages'] as const;

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={label} className="flex flex-col gap-2.5">
      <span aria-hidden className="lbl">
        {label}
      </span>
      {children}
    </div>
  );
}

interface HabitFormProps {
  draft: HabitDraft;
  onChange: (draft: HabitDraft) => void;
  onSave: () => void;
  editing: boolean;
  /** Slide in, when coming back from the success view */
  slide: boolean;
}

export function HabitForm({ draft, onChange, onSave, editing, slide }: HabitFormProps) {
  const present = useIsPresent();
  const input = useRef<HTMLInputElement>(null);
  const [problem, setProblem] = useState('');
  const { color, ink } = NEW_HABIT.colors[draft.color];

  const set = (changes: Partial<HabitDraft>) => {
    setProblem('');
    onChange({ ...draft, ...changes });
  };
  const save = () => {
    tap();
    if (!draft.name.trim()) {
      setProblem('Give your habit a name first.');
      input.current?.focus();
    } else if (!draft.days.some(Boolean)) setProblem('Pick at least one day.');
    else onSave();
  };

  return (
    <motion.div
      inert={!present}
      custom={-1}
      variants={step}
      initial={slide ? 'enter' : false}
      animate="center"
      exit="exit"
      className="absolute inset-0 flex flex-col"
    >
      <div className="shrink-0 px-5 pt-2 pb-3">
        <HabitPreview draft={draft} />
      </div>

      <div className="app-scroll">
        <div className="flex flex-col gap-5 px-5 pt-1.5 pb-[18px]">
          <label className="flex flex-col gap-2">
            <span className="lbl">Name</span>
            <input
              ref={input}
              value={draft.name}
              maxLength={32}
              placeholder="Your new habit"
              autoComplete="off"
              enterKeyHint="done"
              aria-invalid={problem !== '' && !draft.name.trim()}
              onChange={(e) => set({ name: e.target.value })}
              // "Done" on a phone keyboard just puts it away
              onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
              className="h-[54px] w-full rounded-lg bg-soft px-[18px] text-[17px]! font-bold shadow-[inset_0_0_0_2px_var(--ring)] outline-none! transition-shadow placeholder:text-tx-3 focus:shadow-[inset_0_0_0_3px_var(--focus)]"
              style={{ '--ring': draft.name.trim() ? color : 'var(--line-2)', '--focus': ink } as CSSProperties}
            />
          </label>

          {!editing && (
            <div role="group" aria-label="Ideas" className="-mx-5 -my-2.5 flex [scrollbar-width:none] gap-2 overflow-x-auto px-5 py-1">
              {NEW_HABIT.ideas.map(({ name, icon, color: ideaColor, amount, unit }) => (
                <Chip
                  key={name}
                  onClick={() => set({ name, icon: icon as IconName, color: ideaColor, amount, unit: unit as HabitDraft['unit'] })}
                  className="min-h-9 shrink-0 text-[13px] before:-inset-y-1"
                >
                  {name}
                </Chip>
              ))}
            </div>
          )}

          <Field label="Icon">
            <div className="grid grid-cols-8 gap-1.5">
              {NEW_HABIT.icons.map((icon) => {
                const selected = icon === draft.icon;
                return (
                  <button
                    key={icon}
                    type="button"
                    aria-label={ICON_NAMES[icon]}
                    aria-pressed={selected}
                    onClick={() => {
                      tap();
                      set({ icon });
                    }}
                    className={cn(
                      'relative grid aspect-square cursor-pointer place-items-center rounded-[14px] transition-[scale,background-color,color] duration-300 ease-spring before:absolute before:-inset-[3px] active:scale-90',
                      selected ? 'scale-110' : 'bg-soft text-tx-2 hover:bg-card-2 active:bg-card-2'
                    )}
                    style={selected ? { background: color, color: onFill(color) } : undefined}
                  >
                    <HabitGlyph icon={icon} size={20} />
                  </button>
                );
              })}
            </div>
          </Field>

          <Field label="Colour">
            <div className="flex flex-wrap gap-2 min-[360px]:gap-3">
              {NEW_HABIT.colors.map((option, i) => {
                const selected = i === draft.color;
                return (
                  <button
                    key={option.name}
                    type="button"
                    aria-label={option.name}
                    aria-pressed={selected}
                    onClick={() => {
                      tap();
                      set({ color: i });
                    }}
                    className={cn(
                      'relative size-10 cursor-pointer rounded-full transition-[scale,box-shadow] duration-300 ease-spring before:absolute before:-inset-1 active:scale-90',
                      selected && 'scale-110'
                    )}
                    style={{ background: option.color, boxShadow: selected ? `0 0 0 3px var(--bg), 0 0 0 5.5px ${option.color}` : undefined }}
                  />
                );
              })}
            </div>
          </Field>

          <Field label="Goal each time">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-3">
              <div className="flex items-center gap-2">
                <IconButton
                  aria-label="Less"
                  disabled={draft.amount <= 1}
                  onClick={() => {
                    tap();
                    set({ amount: stepAmount(draft.amount, draft.unit, -1) });
                  }}
                  className="disabled:opacity-40"
                >
                  <Minus aria-hidden size={18} />
                </IconButton>
                <b className="min-w-[54px] text-center text-[30px] leading-none font-black" style={{ color: ink }}>
                  <span key={draft.amount} className="inline-block animate-tick" style={{ animationDuration: '.3s' }}>
                    {draft.amount}
                  </span>
                </b>
                <IconButton
                  aria-label="More"
                  disabled={draft.amount >= MAX_AMOUNT}
                  onClick={() => {
                    tap();
                    set({ amount: stepAmount(draft.amount, draft.unit, 1) });
                  }}
                  className="disabled:opacity-40"
                >
                  <Plus aria-hidden size={18} />
                </IconButton>
              </div>
              <div className="flex gap-1.5">
                {UNITS.map((unit) => (
                  <Chip key={unit} selected={unit === draft.unit} onClick={() => set({ unit })} className="min-h-9 px-3 text-[13px] before:-inset-y-1">
                    {unit}
                  </Chip>
                ))}
              </div>
            </div>
          </Field>

          <Field label="Which days">
            <div className="flex gap-1.5">
              {WEEKDAYS.map((day, i) => {
                const selected = draft.days[i];
                return (
                  <button
                    key={day}
                    type="button"
                    aria-label={day}
                    aria-pressed={selected}
                    onClick={() => {
                      tap();
                      set({ days: draft.days.map((on, j) => (j === i ? !on : on)) });
                    }}
                    className={cn(
                      'h-11 flex-1 cursor-pointer rounded-[14px] text-sm font-black transition-[translate,scale,background-color,color] duration-300 ease-spring active:scale-90',
                      selected ? '-translate-y-0.5 text-white' : 'bg-soft text-tx-3 hover:bg-card-2 active:bg-card-2'
                    )}
                    style={selected ? { background: ink } : undefined}
                  >
                    {day.charAt(0)}
                  </button>
                );
              })}
            </div>
          </Field>

          <Field label="Remind me">
            <div className="flex gap-1.5">
              {NEW_HABIT.reminders.map((time, i) => (
                <Chip key={time} selected={i === draft.reminder} onClick={() => set({ reminder: i })} className="flex-1 px-1.5 text-[13.5px]">
                  {time}
                </Chip>
              ))}
            </div>
          </Field>
        </div>
      </div>

      <div className="shrink-0 px-5 pt-3 pb-[max(28px,env(safe-area-inset-bottom))]">
        <p role="alert" className="text-center text-[13.5px] font-bold text-great-ink">
          {problem && <span className="block pb-2.5">{problem}</span>}
        </p>
        <Button onClick={save} className="w-full transition-[transform,background-color]" style={{ background: ink, boxShadow: `0 12px 24px -12px ${ink}` }}>
          {editing ? <Check aria-hidden size={18} /> : <Plus aria-hidden size={18} />}
          {editing ? 'Save changes' : 'Add habit'}
        </Button>
      </div>
    </motion.div>
  );
}

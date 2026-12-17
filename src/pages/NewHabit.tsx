import { useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { HabitCreated } from '@/components/habits/HabitCreated';
import { HabitForm } from '@/components/habits/HabitForm';
import { IconButton } from '@/components/ui/IconButton';
import { blankDraft, draftOf, habitFrom } from '@/lib/habits';
import { useHabits } from '@/store/habits';
import { showToast } from '@/store/toast';

/** Adds a habit, or edits one with ?edit=<id> */
export default function NewHabit() {
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const [editing] = useState(() => useHabits.getState().habits.find((h) => h.id === params.get('edit')));
  const [draft, setDraft] = useState(() => (editing ? draftOf(editing) : blankDraft()));
  const [created, setCreated] = useState(false);
  const [again, setAgain] = useState(false);

  const close = () => {
    // Back to the screen underneath, unless this is the first page opened
    if (created) void navigate('/app/today', { replace: true });
    else if (location.key === 'default') void navigate(editing ? `/app/habits/${editing.id}` : '/app/habits', { replace: true });
    else void navigate(-1);
  };
  const save = () => {
    const { updateHabit, addHabit } = useHabits.getState();
    if (editing) {
      updateHabit(editing.id, habitFrom(draft, editing));
      showToast('Habit updated');
      close();
      return;
    }
    addHabit(habitFrom(draft));
    setCreated(true);
  };

  return (
    <main className="flex h-full flex-col">
      <header className="flex shrink-0 items-center justify-between px-5 pt-[max(18px,env(safe-area-inset-top))] pb-1.5">
        <IconButton aria-label="Close" onClick={close}>
          <X aria-hidden size={20} />
        </IconButton>
        <h1 className="text-base font-extrabold">{editing ? 'Edit habit' : 'New habit'}</h1>
        <span className="w-11" />
      </header>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <AnimatePresence>
          {created ? (
            <HabitCreated
              key="created"
              draft={draft}
              onAgain={() => {
                setDraft({ ...draft, name: '' });
                setAgain(true);
                setCreated(false);
              }}
            />
          ) : (
            <HabitForm key="form" draft={draft} onChange={setDraft} onSave={save} editing={editing !== undefined} slide={again} />
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

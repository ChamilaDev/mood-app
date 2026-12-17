import { ChevronLeft, Pencil } from 'lucide-react';
import { motion } from 'motion/react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { HabitCalendar } from '@/components/habits/HabitCalendar';
import { HabitHero } from '@/components/habits/HabitHero';
import { HabitMoodNote } from '@/components/habits/HabitMoodNote';
import { HabitReminder } from '@/components/habits/HabitReminder';
import { HabitStats } from '@/components/habits/HabitStats';
import { SinceStartedGrid } from '@/components/habits/SinceStartedGrid';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { rise, stagger } from '@/lib/motion';
import { useHabits } from '@/store/habits';

const SECTIONS = [HabitHero, HabitStats, HabitCalendar, SinceStartedGrid, HabitReminder, HabitMoodNote];

export default function HabitDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const habit = useHabits((s) => s.habits.find((h) => h.id === id));

  const back = () => {
    // Back to the screen underneath, unless this is the first page opened
    if (location.key === 'default') void navigate('/app/habits', { replace: true });
    else void navigate(-1);
  };

  return (
    <main className="flex h-full flex-col">
      <header className="flex shrink-0 items-center justify-between px-5 pt-[max(18px,env(safe-area-inset-top))] pb-1.5">
        <IconButton aria-label="Back" onClick={back}>
          <ChevronLeft aria-hidden size={20} />
        </IconButton>
        <h1 className="text-base font-extrabold">Habit</h1>
        {habit ? (
          <IconButton to={`/app/habits/new?edit=${habit.id}`} aria-label="Edit habit">
            <Pencil aria-hidden size={18} />
          </IconButton>
        ) : (
          <span className="w-11" />
        )}
      </header>
      <div className="app-scroll">
        {habit ? (
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-4 px-5 pt-2 pb-[max(24px,env(safe-area-inset-bottom))]"
          >
            {SECTIONS.map((Section, i) => (
              <motion.div key={i} variants={rise}>
                <Section habit={habit} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 px-6 text-center">
            <h2 className="text-xl font-extrabold">Habit not found</h2>
            <p className="text-tx-2">It may have been removed.</p>
            <Button to="/app/habits" replace size="sm" className="mt-3">
              See my habits
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}

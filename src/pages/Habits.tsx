import { Flame, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { HabitIcon } from '@/components/habits/HabitIcon';
import { IconButton } from '@/components/ui/IconButton';
import { Ring } from '@/components/ui/Ring';
import { rise, stagger } from '@/lib/motion';
import { streakOf, thisMonth, useHabits } from '@/store/habits';

export default function Habits() {
  const habits = useHabits((s) => s.habits);
  return (
    <main className="flex h-full flex-col">
      <div className="safe-top flex shrink-0 items-center justify-between gap-3 px-5 pb-2">
        <h1 className="text-[30px] leading-[1.1] font-black tracking-[-0.025em]">Habits</h1>
        <IconButton to="/app/habits/new" aria-label="New habit">
          <Plus aria-hidden size={20} />
        </IconButton>
      </div>
      <div className="app-scroll">
        <motion.ul variants={stagger} initial="hidden" animate="show" className="flex flex-col gap-3 px-5 pt-2 pb-6">
          {habits.map((habit) => {
            const { id, name, icon, color, soft, ink } = habit;
            const streak = streakOf(habit);
            return (
              <motion.li key={id} variants={rise}>
                <Link to={`/app/habits/${id}`} className="card press flex items-center gap-3 px-4 py-3">
                  <HabitIcon icon={icon} soft={soft} ink={ink} />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <b className="leading-tight break-words">{name}</b>
                    <span className="flex items-center gap-1 text-xs text-tx-3">
                      {streak > 0 && <Flame aria-hidden size={14} className="shrink-0 text-flame" />}
                      {streak > 0 ? `${streak}-day streak` : 'No streak yet'}
                    </span>
                  </span>
                  <span className="flex shrink-0 flex-col items-center">
                    <Ring value={thisMonth(habit).ratio} size={50} stroke={5} color={color}>
                      <b className="text-xs font-black" style={{ color: ink }}>
                        {Math.round(thisMonth(habit).ratio * 100)}%
                      </b>
                    </Ring>
                    <span className="text-xs text-tx-3">this month</span>
                  </span>
                </Link>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </main>
  );
}

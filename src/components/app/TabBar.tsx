import { Book, ChartLine, House, Plus, Target, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

function Tab({ to, label, icon: Icon, active }: { to: string; label: string; icon: LucideIcon; active: boolean }) {
  return (
    <Link
      to={to}
      aria-current={active ? 'page' : undefined}
      className={cn('press flex w-[62px] flex-col items-center gap-[3px] pt-1.5 text-[11.5px] font-extrabold', active ? 'text-teal' : 'text-tx-3 hover:text-tx-2 active:text-tx-2')}
    >
      <Icon aria-hidden size={22} strokeWidth={active ? 2.5 : 2} />
      {label}
    </Link>
  );
}

export function TabBar({ path }: { path: string }) {
  return (
    <nav
      aria-label="Main"
      className="relative z-10 flex h-[max(84px,calc(62px+env(safe-area-inset-bottom)))] shrink-0 items-start justify-around border-t border-line bg-bg px-2 pt-2"
    >
      <Tab to="/app/today" label="Today" icon={House} active={path === '/app/today'} />
      <Tab to="/app/journal" label="Journal" icon={Book} active={path === '/app/journal'} />
      <Link
        to="/app/check-in"
        aria-label="New check-in"
        className="-mt-2.5 grid size-[58px] place-items-center rounded-[20px] bg-teal text-white shadow-[0_12px_24px_-10px_rgb(19_133_127/.7),0_0_0_5px_var(--bg)] transition-transform duration-250 ease-spring hover:rotate-90 active:scale-92"
      >
        <Plus aria-hidden size={28} />
      </Link>
      <Tab to="/app/insights" label="Insights" icon={ChartLine} active={path === '/app/insights'} />
      <Tab to="/app/habits" label="Habits" icon={Target} active={path === '/app/habits'} />
    </nav>
  );
}

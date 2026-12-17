import { Link } from 'react-router-dom';

const LINKS = [
  ['/app', 'Welcome'],
  ['/app/today', 'Today'],
  ['/app/check-in', 'Check-in'],
  ['/app/journal', 'Journal'],
  ['/app/insights', 'Insights'],
  ['/app/habits', 'Habits'],
  ['/app/habits/new', 'New habit'],
  ['/app/habits/walk', 'Morning walk']
] as const;

/** Temporary page body until each screen is built */
export function Placeholder({ title, text = 'This screen is coming soon.' }: { title: string; text?: string }) {
  return (
    <div className="flex h-full flex-col">
      <main className="app-scroll safe-top safe-bottom px-6">
        <h1 className="animate-up text-[30px] leading-tight font-black tracking-[-0.025em]">{title}</h1>
        <p className="mt-2 text-tx-2">{text}</p>
        <nav aria-label="Screens" className="mt-6 flex flex-wrap gap-2">
          {LINKS.map(([to, label]) => (
            <Link key={to} to={to} className="press inline-flex h-11 items-center rounded-full bg-teal-soft px-4 font-bold text-teal-h">
              {label}
            </Link>
          ))}
        </nav>
      </main>
    </div>
  );
}

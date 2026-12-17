import { useState } from 'react';
import { Book } from 'lucide-react';
import { motion } from 'motion/react';
import { EntryCard } from '@/components/journal/EntryCard';
import { JournalHeader } from '@/components/journal/JournalHeader';
import { matches } from '@/components/journal/search';
import { MoodRibbon, type RibbonDay } from '@/components/mood/MoodRibbon';
import { Chip } from '@/components/ui/Chip';
import { MOODS, ON_THIS_DAY, TODAY } from '@/data/demo';
import { dayOf, toIso } from '@/lib/dates';
import { labelFor, moodIndex } from '@/lib/mood';
import { rise } from '@/lib/motion';
import { dayMood, useCheckins, type Checkin } from '@/store/checkins';

const DECEMBER = Array.from({ length: TODAY.day }, (_, i) => toIso(2026, 12, i + 1));
/** Great first, as on the chips */
const FILTERS = MOODS.map((mood, index) => ({ ...mood, index })).reverse();

const groupByDay = (entries: Checkin[]) => {
  const days = new Map<string, Checkin[]>();
  for (const entry of entries) days.set(entry.date, [...(days.get(entry.date) ?? []), entry]);
  return [...days];
};
const count = (n: number) => `${n} ${n === 1 ? 'entry' : 'entries'}`;

export default function Journal() {
  const entries = useCheckins((s) => s.entries);
  const [query, setQuery] = useState('');
  // One or the other: choosing a mood clears the day, and the other way round
  const [filter, setFilter] = useState<{ mood: number | null; day: string | null }>({ mood: null, day: null });
  const [newest] = useState(entries[0]?.id);

  const ribbon: RibbonDay[] = DECEMBER.map((date) => ({ date, mood: dayMood(entries, date) ?? 0 }));
  const shown = entries.filter(
    (e) => (filter.mood === null || moodIndex(e.value) === filter.mood) && (filter.day === null || e.date === filter.day) && matches(e, query)
  );

  const empty = () => {
    if (query.trim()) return { title: `Nothing found for “${query.trim()}”`, text: 'Try another word, or close the search.' };
    const day = ribbon.find((d) => d.date === filter.day);
    if (day) return { title: `No notes from ${dayOf(day.date)} December`, text: `You felt ${labelFor(day.mood).toLowerCase()} that day. Tap its bar again to see every entry.` };
    return { title: `No ${MOODS[filter.mood ?? 0].name.toLowerCase()} entries this month`, text: 'Tap All to see every entry.' };
  };

  return (
    <main className="flex h-full flex-col">
      <div className="safe-top flex shrink-0 flex-col gap-3.5 px-5 pb-2">
        <JournalHeader query={query} onQuery={setQuery} />
        <MoodRibbon days={ribbon} selected={filter.day} onSelect={(day) => setFilter({ mood: null, day })} />
        <div role="group" aria-label="Filter by mood" className="-mx-5 flex shrink-0 [scrollbar-width:none] gap-2 overflow-x-auto px-5 py-0.5">
          <Chip selected={filter.mood === null && filter.day === null} onClick={() => setFilter({ mood: null, day: null })}>
            All
          </Chip>
          {FILTERS.map(({ name, fill, index }) => (
            <Chip key={name} selected={filter.mood === index} onClick={() => setFilter({ mood: index, day: null })}>
              <span aria-hidden className="size-3 rounded-full" style={{ background: fill }} />
              {name}
            </Chip>
          ))}
        </div>
      </div>

      <p role="status" className="sr-only">
        {shown.length ? count(shown.length) : empty().title}
      </p>

      <div className="app-scroll">
        <div className="flex flex-col gap-[18px] px-5 pt-1.5 pb-6">
          {groupByDay(shown).map(([date, items], i) => (
            <motion.section
              key={date}
              aria-labelledby={`day-${date}`}
              variants={rise}
              initial="hidden"
              animate="show"
              transition={{ delay: i * 0.07 }}
              className="flex flex-col gap-2.5"
            >
              <div className="flex items-center justify-between">
                <h2 id={`day-${date}`} className="text-base font-extrabold">
                  {items[0].dayLabel}
                </h2>
                <span className="text-xs font-bold text-tx-3">{count(items.length)}</span>
              </div>
              {items.map((entry) => (
                <EntryCard key={entry.id} entry={entry} startOpen={entry.id === newest} />
              ))}
            </motion.section>
          ))}

          {shown.length === 0 && (
            <motion.div variants={rise} initial="hidden" animate="show" className="flex flex-col items-center gap-2 px-5 py-10 text-center">
              <span aria-hidden className="grid size-16 place-items-center rounded-full bg-soft text-tx-4">
                <Book size={28} />
              </span>
              <b className="max-w-full break-words">{empty().title}</b>
              <span className="text-[13.5px] text-tx-3">{empty().text}</span>
            </motion.div>
          )}

          <aside aria-labelledby="month-ago" className="flex flex-col gap-2 rounded-2xl bg-okay-soft px-[18px] py-4">
            <h2 id="month-ago" className="lbl text-okay-ink">
              One month ago today
            </h2>
            <p>“{ON_THIS_DAY.note}”</p>
            <p className="text-xs font-bold text-okay-ink">
              {ON_THIS_DAY.date} · {ON_THIS_DAY.mood}
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}

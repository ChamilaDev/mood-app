import { useState } from 'react';
import { Bell } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { Switch } from '@/components/ui/Switch';
import { capitalise, clockText, daysText, DEFAULT_REMINDER, slotTimes } from '@/lib/habits';
import { useHabits, type TrackedHabit } from '@/store/habits';
import { showToast } from '@/store/toast';

export function HabitReminder({ habit }: { habit: TrackedHabit }) {
  const updateHabit = useHabits((s) => s.updateHabit);
  const { id, days, reminder } = habit;
  // Switching back on brings back the last time
  const [last, setLast] = useState(reminder ?? DEFAULT_REMINDER);

  const set = (time: string | null) => {
    if (time) setLast(time);
    updateHabit(id, { reminder: time });
    showToast(time ? `Reminder set for ${clockText(time)}` : 'Reminder off');
  };

  return (
    <Card className="flex flex-col gap-3.5 p-4">
      <div className="flex items-center gap-3">
        <span aria-hidden className="grid size-[42px] shrink-0 place-items-center rounded-[14px] bg-teal-soft text-teal-h">
          <Bell size={20} />
        </span>
        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="font-bold">Reminder</h3>
          <span className="text-[13.5px] text-tx-3">{reminder ? `${capitalise(daysText(days))} at ${clockText(reminder)}` : 'Off'}</span>
        </div>
        <Switch checked={reminder !== null} onChange={(on) => set(on ? last : null)} aria-label="Reminder" />
      </div>
      <div role="group" aria-label="Reminder time" className="flex gap-1.5">
        {slotTimes(last).map((time) => (
          <Chip key={time} selected={time === reminder} aria-label={clockText(time)} onClick={() => set(time)} className="flex-1 px-1.5 text-[13.5px]">
            {clockText(time).split(' ')[0]}
          </Chip>
        ))}
      </div>
    </Card>
  );
}

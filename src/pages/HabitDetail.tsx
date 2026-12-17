import { useParams } from 'react-router-dom';
import { Placeholder } from '@/components/app/Placeholder';
import { HABITS } from '@/data/demo';

export default function HabitDetail() {
  const { id } = useParams();
  const habit = HABITS.find((h) => h.id === id);
  return habit ? <Placeholder title={habit.name} /> : <Placeholder title="Habit not found" text="It may have been removed." />;
}

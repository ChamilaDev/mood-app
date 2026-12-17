import { Apple, Book, Droplet, Flower2, Footprints, Moon, Pencil, Phone, type LucideIcon } from 'lucide-react';
import type { IconName } from '@/data/demo';
import { cn } from '@/lib/utils';

const ICONS: Record<IconName, LucideIcon> = { water: Droplet, lotus: Flower2, walk: Footprints, book: Book, pencil: Pencil, moon: Moon, apple: Apple, phone: Phone };

interface HabitIconProps {
  icon: IconName;
  soft: string;
  ink: string;
  className?: string;
}

/** The 46px rounded tile at the start of a habit card */
export function HabitIcon({ icon, soft, ink, className }: HabitIconProps) {
  const Icon = ICONS[icon];
  return (
    <span aria-hidden className={cn('grid size-[46px] shrink-0 place-items-center rounded-[16px]', className)} style={{ background: soft, color: ink }}>
      <Icon size={22} />
    </span>
  );
}

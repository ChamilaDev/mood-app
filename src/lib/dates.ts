// Date helpers. Dates are ISO strings ('2026-12-17') and all maths is in UTC, so no time zone can shift a day.
// "Today" is always the demo's today, never the real date.
import { TODAY } from '@/data/demo';

const DAY_MS = 86_400_000;

export const TODAY_ISO: string = TODAY.iso;
export const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;

const parse = (iso: string) => new Date(`${iso}T00:00:00Z`);
const format = (date: Date) => date.toISOString().slice(0, 10);

/** month is 1–12 */
export const toIso = (year: number, month: number, day: number) => format(new Date(Date.UTC(year, month - 1, day)));
export const dayOf = (iso: string) => parse(iso).getUTCDate();
/** 0 = Monday … 6 = Sunday */
export const weekdayIndex = (iso: string) => (parse(iso).getUTCDay() + 6) % 7;
export const addDays = (iso: string, days: number) => format(new Date(parse(iso).getTime() + days * DAY_MS));
/** Whole days from a to b (negative when b is earlier) */
export const daysBetween = (a: string, b: string) => (parse(b).getTime() - parse(a).getTime()) / DAY_MS;

export const isToday = (iso: string) => iso === TODAY_ISO;
export const isFuture = (iso: string) => iso > TODAY_ISO;

/** The seven days, Monday to Sunday, of the week containing iso */
export const weekOf = (iso: string = TODAY_ISO) => {
  const monday = addDays(iso, -weekdayIndex(iso));
  return Array.from({ length: 7 }, (_, i) => addDays(monday, i));
};

export const daysInMonth = (year: number, month: number) => new Date(Date.UTC(year, month, 0)).getUTCDate();

/** Monday-first month grid, month 1–12: full rows of 7, null for cells outside the month */
export const monthGrid = (year: number, month: number): (string | null)[] => {
  const lead = weekdayIndex(toIso(year, month, 1));
  const days = daysInMonth(year, month);
  return Array.from({ length: Math.ceil((lead + days) / 7) * 7 }, (_, i) => {
    const day = i - lead + 1;
    return day >= 1 && day <= days ? toIso(year, month, day) : null;
  });
};

/** '2:41 pm' → 'afternoon' */
export const partOfDay = (time: string) => {
  const hour = (parseInt(time, 10) % 12) + (time.endsWith('pm') ? 12 : 0);
  if (hour < 12) return 'morning';
  return hour < 17 ? 'afternoon' : 'evening';
};

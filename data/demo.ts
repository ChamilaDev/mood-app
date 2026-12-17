// Tide demo content. Copy to src/data/demo.ts. Everything is made up and consistent across screens.
// Today = Thursday 17 December 2026, 2:41 pm. Dec 1 2026 is a Tuesday (Mon-first grid column 2).
// Check-in streak 23 days (25 Nov – 17 Dec); saving today's second check-in shows 24 for the demo moment.
// Morning walk: started 17 Nov, missed 19 Nov, 26 Nov, 3 Dec, 14 Dec → 15/17 days in Dec, best streak 10 (4–13 Dec), current streak 3, 27 walks total.
// Daily moods Dec 1–17 (0 Rough … 4 Great): 11 of 17 days are Good or Great; walk days average 2.7, non-walk days 2.0.

export const TODAY = { iso: '2026-12-17', label: 'Thursday, 17 December', day: 17, time: '2:41 pm', firstCol: 1 } as const;
export const USER = { name: 'Sanduni', initials: 'SD', checkinStreak: 23 } as const;

export const MOODS = [
  { name: 'Rough', fill: '#8b7cf6', soft: '#f1eefe', ink: '#5b4bc4', line: 'It’s OK to have days like this' },
  { name: 'Low', fill: '#5aa9e6', soft: '#e8f3fc', ink: '#2a6fa8', line: 'Thanks for being honest' },
  { name: 'Okay', fill: '#f6c445', soft: '#fef6e0', ink: '#8a6200', line: 'Steady is good' },
  { name: 'Good', fill: '#5cc98a', soft: '#e6f7ee', ink: '#1f7a4a', line: 'Nice, what helped?' },
  { name: 'Great', fill: '#ff8f6b', soft: '#fff0ea', ink: '#b4441f', line: 'Love that for you' }
] as const;
/** value 0–100 → index 0–4 (nearest named mood) */
export const moodIndex = (value: number) => Math.min(4, Math.round((value / 100) * 4));

export const FEELINGS: Record<number, string[]> = {
  0: ['Tired', 'Anxious', 'Lonely', 'Sad', 'Stressed', 'Overwhelmed', 'Frustrated', 'Calm'],
  1: ['Tired', 'Bored', 'Stressed', 'Distracted', 'Calm', 'Lonely', 'Meh', 'Okay'],
  2: ['Calm', 'Tired', 'Focused', 'Bored', 'Content', 'Busy', 'Fine', 'Curious'],
  3: ['Calm', 'Grateful', 'Rested', 'Focused', 'Happy', 'Hopeful', 'Proud', 'Relaxed'],
  4: ['Joyful', 'Excited', 'Grateful', 'Loved', 'Proud', 'Energised', 'Inspired', 'Happy']
};
export const ACTIVITIES = ['Work', 'Family', 'Partner', 'Exercise', 'Sleep', 'Food', 'Outdoors', 'Screens'] as const;
export const NOTE_PROMPTS = ['What made you smile?', 'One thing I’m grateful for', 'What drained me?'];
export const CHECKIN_DEFAULT = { value: 72, feelings: ['Calm', 'Rested'], activities: ['Work', 'Outdoors'], note: 'Walked to the lake before work. The quiet really helped.' };

/** Daily mood index for 1–17 December (one per day; the journal shows individual entries) */
export const DAILY_MOOD = [3, 2, 3, 4, 1, 2, 3, 3, 4, 3, 0, 2, 3, 1, 3, 4, 3];

export interface Entry { id: string; date: string; dayLabel: string; time: string; value: number; note: string; feelings: string[]; activities: string[] }
export const ENTRIES: Entry[] = [
  { id: 'e5', date: '2026-12-17', dayLabel: 'Today', time: '9:10 am', value: 75, note: 'Slept 8 hours for once. Walked to the lake before work and the quiet really helped. Want to keep this going.', feelings: ['Rested', 'Calm'], activities: ['Sleep', 'Outdoors'] },
  { id: 'e4', date: '2026-12-16', dayLabel: 'Wednesday 16', time: '8:40 pm', value: 100, note: 'Dinner with Amma and Nethmi. Laughed so much my face hurt. Need to do this more often, not just on birthdays.', feelings: ['Grateful', 'Loved'], activities: ['Family', 'Food'] },
  { id: 'e3', date: '2026-12-16', dayLabel: 'Wednesday 16', time: '1:15 pm', value: 50, note: 'Long meeting, but I finished the report. Brain feels like porridge.', feelings: ['Busy', 'Tired'], activities: ['Work'] },
  { id: 'e2', date: '2026-12-15', dayLabel: 'Tuesday 15', time: '10:05 pm', value: 75, note: 'Read before bed instead of scrolling. 30 pages! Felt calmer falling asleep.', feelings: ['Calm', 'Proud'], activities: ['Sleep'] },
  { id: 'e1', date: '2026-12-14', dayLabel: 'Monday 14', time: '7:30 pm', value: 25, note: 'Didn’t sleep well and skipped the walk. Felt it all day. Early night tonight.', feelings: ['Tired', 'Stressed'], activities: ['Work', 'Sleep'] }
];
export const ON_THIS_DAY = { date: 'Monday 17 November', mood: 'Okay', note: 'Started the morning walk habit. Only made it round the block, but it’s a start.' };

export type IconName = 'water' | 'lotus' | 'walk' | 'book' | 'pencil' | 'moon' | 'apple' | 'phone';
export interface Habit { id: string; name: string; detail: string; icon: IconName; color: string; soft: string; ink: string; goal: { amount: number; unit: 'min' | 'times' | 'pages' | 'glasses' }; days: boolean[]; reminder: string | null; startedOn: string; doneToday: boolean; streak: number }
const every = [true, true, true, true, true, true, true];
export const HABITS: Habit[] = [
  { id: 'walk', name: 'Morning walk', detail: '20 min · before 9 am', icon: 'walk', color: '#5cc98a', soft: '#e6f7ee', ink: '#1f7a4a', goal: { amount: 20, unit: 'min' }, days: every, reminder: '7:30', startedOn: '2026-11-17', doneToday: true, streak: 3 },
  { id: 'read', name: 'Read 10 pages', detail: 'Atomic Habits · page 142', icon: 'book', color: '#f6c445', soft: '#fef6e0', ink: '#8a6200', goal: { amount: 10, unit: 'pages' }, days: every, reminder: '21:30', startedOn: '2026-12-01', doneToday: true, streak: 5 },
  { id: 'meditate', name: 'Meditate', detail: '5 min · breathing', icon: 'lotus', color: '#13857f', soft: '#e1f4f2', ink: '#0e6e69', goal: { amount: 5, unit: 'min' }, days: every, reminder: '7:00', startedOn: '2026-11-25', doneToday: true, streak: 8 },
  { id: 'gratitude', name: '3 good things', detail: 'Write them in your journal', icon: 'pencil', color: '#ff8f6b', soft: '#fff0ea', ink: '#b4441f', goal: { amount: 3, unit: 'times' }, days: every, reminder: '21:00', startedOn: '2026-11-25', doneToday: true, streak: 23 },
  { id: 'nophone', name: 'No phone after 10 pm', detail: 'Tonight', icon: 'moon', color: '#8b7cf6', soft: '#f1eefe', ink: '#5b4bc4', goal: { amount: 1, unit: 'times' }, days: every, reminder: '21:45', startedOn: '2026-12-10', doneToday: false, streak: 0 }
];
export const WATER = { today: 6, goal: 8 };
/** Morning walk history */
export const WALK = {
  decemberDone: [1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17],
  novemberDone: [17, 18, 20, 21, 22, 23, 24, 25, 27, 28, 29, 30],
  reminderTimes: ['7:00', '7:30', '8:00', '8:30'],
  moodWith: 2.7, moodWithout: 2.0
};

export const INSIGHTS = {
  week: { from: 'Fri 11', labels: ['F', 'S', 'S', 'M', 'T', 'W', 'T'], days: ['Fri 11', 'Sat 12', 'Sun 13', 'Mon 14', 'Tue 15', 'Wed 16', 'Thu 17'], trend: '+0.4 vs last week' },
  month: { trend: '+0.3 vs November' },
  lifts: [
    { name: 'Time with family', initials: 'FA', delta: 1.1, color: '#ff8f6b', soft: '#fff0ea', ink: '#b4441f' },
    { name: 'Reading before bed', initials: 'RB', delta: 0.8, color: '#f6c445', soft: '#fef6e0', ink: '#8a6200' },
    { name: 'Morning walk', initials: 'MW', delta: 0.7, color: '#5cc98a', soft: '#e6f7ee', ink: '#1f7a4a' },
    { name: 'Screens after 10 pm', initials: 'SC', delta: -0.9, color: '#8b7cf6', soft: '#f1eefe', ink: '#5b4bc4' }
  ],
  liftsMax: 1.6,
  walkTip: 'You felt good or great on 10 of the 15 days you walked.',
  timeOfDay: [{ part: 'Morning', mood: 3 }, { part: 'Afternoon', mood: 2 }, { part: 'Evening', mood: 3 }],
  timeTip: 'Afternoons dip a little, usually on work days. A short walk after lunch might help.'
};

export const NEW_HABIT = {
  icons: ['water', 'lotus', 'walk', 'book', 'pencil', 'moon', 'apple', 'phone'] as IconName[],
  colors: [
    { name: 'Teal', color: '#13857f', soft: '#e1f4f2', ink: '#0e6e69' }, { name: 'Lilac', color: '#8b7cf6', soft: '#f1eefe', ink: '#5b4bc4' },
    { name: 'Sky', color: '#5aa9e6', soft: '#e8f3fc', ink: '#2a6fa8' }, { name: 'Sun', color: '#f6c445', soft: '#fef6e0', ink: '#8a6200' },
    { name: 'Green', color: '#5cc98a', soft: '#e6f7ee', ink: '#1f7a4a' }, { name: 'Peach', color: '#ff8f6b', soft: '#fff0ea', ink: '#b4441f' }
  ],
  ideas: [
    { name: 'Stretch', icon: 'lotus', color: 4, amount: 10, unit: 'min' }, { name: 'Drink water', icon: 'water', color: 2, amount: 8, unit: 'times' },
    { name: 'Call a friend', icon: 'phone', color: 5, amount: 1, unit: 'times' }, { name: 'Journal', icon: 'pencil', color: 3, amount: 1, unit: 'pages' },
    { name: 'Lights out by 11', icon: 'moon', color: 1, amount: 1, unit: 'times' }
  ],
  reminders: ['Morning', 'Noon', 'Evening', 'Off'],
  defaults: { name: 'Stretch', icon: 'lotus' as IconName, color: 4, amount: 10, unit: 'min', days: [true, true, true, true, true, false, false], reminder: 0 }
};

// Mood maths. Every mood is one number, 0 (Rough) to 100 (Great); colour, word and face all come from it.
import { MOODS, moodIndex as nearestMood } from '@/data/demo';

export type MoodShade = 'fill' | 'soft' | 'ink';

const clamp = (value: number) => Math.max(0, Math.min(100, value));
const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** value → nearest named mood, 0–4 */
export const moodIndex = (value: number) => nearestMood(clamp(value));
/** Named mood 0–4 → its value on the slider */
export const moodValue = (index: number) => index * 25;
/** value → "Rough" … "Great" */
export const labelFor = (value: number) => MOODS[moodIndex(value)].name;

/** value → rgb(), mixed linearly between the two neighbouring moods */
export const moodColor = (value: number, shade: MoodShade) => {
  const position = clamp(value) / 25;
  const from = Math.min(3, Math.floor(position));
  const a = channels(MOODS[from][shade]);
  const b = channels(MOODS[from + 1][shade]);
  return `rgb(${a.map((c, i) => Math.round(c + (b[i] - c) * (position - from))).join(',')})`;
};

// ---- The face, in a 100×100 viewBox (y grows downwards) ----

/** Frown → smile */
export const mouthPath = (value: number) => `M34 63 Q50 ${(49 + 0.3 * clamp(value)).toFixed(1)} 66 63`;

/**
 * Sad: the inner ends lift. Happy: the whole brow lifts into a soft arch.
 * The inner end is never lower than the outer one, because that looks angry.
 */
export const browPaths = (value: number) => {
  const t = clamp(value) / 100;
  const sad = Math.max(0, 0.5 - t);
  const happy = Math.max(0, t - 0.5);
  const inner = 33 - sad * 12 - happy * 2;
  const outer = 33 + sad * 4 - happy * 2;
  const middle = (inner + outer) / 2 - 0.8 - happy * 5;
  const [i, o, m] = [inner, outer, middle].map((y) => y.toFixed(1));
  return { left: `M30 ${o} Q37 ${m} 44 ${i}`, right: `M56 ${i} Q63 ${m} 70 ${o}` };
};

/** Eye height: 5 → 6.5 */
export const eyeRy = (value: number) => 5 + 0.015 * clamp(value);
/** Blush: 0 → 0.45 */
export const blushOpacity = (value: number) => 0.0045 * clamp(value);

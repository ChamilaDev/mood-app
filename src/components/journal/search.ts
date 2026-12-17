import { labelFor } from '@/lib/mood';
import type { Checkin } from '@/store/checkins';

/** Phone keyboards type ’ or ' depending on settings, so treat them the same */
const plain = (text: string) => text.toLowerCase().replaceAll('’', "'").trim();

/** Does the note, mood, a feeling or an activity contain the text? */
export const matches = (entry: Checkin, query: string) =>
  [entry.note, labelFor(entry.value), ...entry.feelings, ...entry.activities].some((text) => plain(text).includes(plain(query)));

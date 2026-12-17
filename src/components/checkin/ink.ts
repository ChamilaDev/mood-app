import { moodColor } from '@/lib/mood';

/**
 * Colours an element with the mood's ink, for usePaint. Set on each element rather than through a CSS variable
 * on the screen: changing an inherited variable restyles everything inside, which is too slow while dragging.
 */
export const paintInk = (element: HTMLElement, value: number) => {
  element.style.color = moodColor(value, 'ink');
};

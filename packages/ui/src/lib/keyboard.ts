export type Orientation = 'horizontal' | 'vertical';

const HOME = 'Home';
const END = 'End';
const ARROW_NEXT_H = 'ArrowRight';
const ARROW_PREV_H = 'ArrowLeft';
const ARROW_NEXT_V = 'ArrowDown';
const ARROW_PREV_V = 'ArrowUp';

/**
 * WAI-ARIA tabs keyboard model, extracted as a pure function so it can be
 * unit tested without a DOM.
 *
 * @returns the index to focus, or `-1` when the key is not handled.
 */
export function nextTabIndex(
  key: string,
  count: number,
  index: number,
  orientation: Orientation = 'horizontal',
): number {
  if (count <= 0) return -1;

  const next = orientation === 'horizontal' ? ARROW_NEXT_H : ARROW_NEXT_V;
  const prev = orientation === 'horizontal' ? ARROW_PREV_H : ARROW_PREV_V;

  switch (key) {
    case next:
      return (index + 1) % count;
    case prev:
      return (index - 1 + count) % count;
    case HOME:
      return 0;
    case END:
      return count - 1;
    default:
      return -1;
  }
}

/** The sections of the page, in order. */
export const STOPS = ['intro', 'work', 'projects', 'writing', 'life'] as const;
export type Stop = (typeof STOPS)[number];

/* Which section the reader is in. The menu shows it right away. */
let scene: Stop = 'intro';
const listeners = new Set<() => void>();

export const trail = {
  scene: () => scene,
  subscribe(fn: () => void) {
    listeners.add(fn);
    return () => void listeners.delete(fn);
  },
  setScene(next: Stop) {
    if (next === scene) return;
    scene = next;
    listeners.forEach(f => f());
  },
};

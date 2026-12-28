import type { SceneId } from '@/art/scenes';

/* Which section the reader is in, and where Sheero should go. */
let scene: SceneId = 'intro';
/** Where on screen Sheero is being called to, in CSS pixels. */
let lure: number | null = null;
const listeners = new Set<() => void>();

export const trail = {
  scene: () => scene,
  subscribe(fn: () => void) {
    listeners.add(fn);
    return () => void listeners.delete(fn);
  },
  setScene(next: SceneId) {
    if (next === scene) return;
    scene = next;
    listeners.forEach(f => f());
  },
  lure: () => lure,
  call(el: Element | null) {
    if (!el) return void (lure = null);
    const r = el.getBoundingClientRect();
    lure = r.left + Math.min(r.width, 260) / 2;
  },
};

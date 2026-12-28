import type { SceneId } from '@/art/scenes';

/* Which section the reader is in, and where Sheero should go. */
let scene: SceneId = 'intro';
/** Where on screen Sheero is being called to, in CSS pixels. */
let lure: number | null = null;
let waiting: ReturnType<typeof setTimeout> | undefined;
let moved = 0;
let scrolled = 0;
/** Rest the mouse this long before he comes, and this long away before he goes back. */
const NOTICE = 500;
const LINGER = 900;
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
    clearTimeout(waiting);
    waiting = setTimeout(
      () => {
        if (!el) return void (lure = null);
        // The page slid under a still mouse, so nobody is pointing at this.
        if (scrolled > moved) return;
        const r = el.getBoundingClientRect();
        lure = r.left + Math.min(r.width, 260) / 2;
      },
      el ? NOTICE : LINGER,
    );
  },
  /** Tells real pointing apart from scrolling. */
  watch() {
    const move = () => void (moved = performance.now());
    const scroll = () => {
      scrolled = performance.now();
      lure = null;
    };
    addEventListener('pointermove', move, { passive: true });
    addEventListener('scroll', scroll, { passive: true });
    return () => {
      clearTimeout(waiting);
      lure = null;
      removeEventListener('pointermove', move);
      removeEventListener('scroll', scroll);
    };
  },
};

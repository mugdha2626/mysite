'use client';

import { useEffect, useRef } from 'react';
import { bn, Px, RGBA } from '@/art/engine';
import { paintScene, ROWS, type Scene } from '@/art/scenes';
import styles from './Banner.module.css';

const DISSOLVE = 750;
const RIPPLE = 900;

/**
 * The Bell Tower at dawn, in a frame that fits its parent's width. It gathers
 * pixel by pixel on load and ripples when clicked.
 */
export default function Banner() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !ctx) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const now = () => performance.now();

    let w = 0;
    let cell = 2;
    let scene: Scene;
    let img: ImageData;
    let out: Uint32Array;
    let to: Px;
    let began = now();
    let ripple: { x: number; y: number; at: number } | null = null;
    let raf = 0;
    let previous = 0;
    let visible = true;

    const size = () => {
      const box = cv.parentElement!;
      cell = cv.clientHeight / ROWS;
      const next = Math.ceil(box.clientWidth / cell);
      cv.style.width = `${next * cell}px`;
      if (!next || next === w) return;
      const first = w === 0;
      w = next;
      scene = paintScene('intro', w);
      cv.width = w;
      cv.height = ROWS;
      img = ctx.createImageData(w, ROWS);
      out = new Uint32Array(img.data.buffer);
      to = new Px(w, ROWS);
      began = first ? now() : -1e9;
      frame(now());
    };

    const frame = (t: number) => {
      if (!w) return;
      to.d.set(scene.base.d);
      to.sky.set(scene.base.sky);
      to.skyMode = 0;
      scene.tick(to, reduce ? 2.3 : t / 1000, {});

      const p = reduce ? 1 : (t - began) / DISSOLVE;
      const age = ripple ? (t - ripple.at) / RIPPLE : 1;
      if (age >= 1) ripple = null;
      const radius = age * 90;
      for (let y = 0, i = 0; y < ROWS; y++)
        for (let x = 0; x < w; x++, i++) {
          let j = i;
          if (ripple) {
            const dx = x - ripple.x;
            const dy = y - ripple.y;
            const d = Math.hypot(dx, dy) || 1;
            const push = Math.max(0, 1 - Math.abs(d - radius) / 9) * (1 - age) * 7;
            if (push > 0.4) {
              const sx = Math.round(x - (dx / d) * push);
              const sy = Math.round(y - (dy / d) * push);
              if (sx >= 0 && sx < w && sy >= 0 && sy < ROWS) j = sy * w + sx;
            }
          }
          out[i] = p >= 1 || bn(x, y, 20) * 0.72 + (x / w) * 0.28 < p ? RGBA[to.d[j]] : 0;
        }
      ctx.putImageData(img, 0, 0);
    };

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      const busy = t - began < DISSOLVE + 50 || ripple;
      if (t - previous < (busy ? 30 : 110)) return;
      previous = t;
      frame(t);
    };
    const play = () => {
      cancelAnimationFrame(raf);
      if (!reduce && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    const poke = (e: PointerEvent) => {
      if (reduce) return;
      const r = cv.getBoundingClientRect();
      ripple = { x: (e.clientX - r.left) / cell, y: (e.clientY - r.top) / cell, at: now() };
    };

    size();
    play();
    // Finish the fade-in even if the browser holds back animation frames.
    const finish = setTimeout(() => frame(now()), DISSOLVE + 60);
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      play();
    });
    seen.observe(cv);
    const fit = new ResizeObserver(size);
    fit.observe(cv.parentElement!);
    document.addEventListener('visibilitychange', play);
    cv.addEventListener('pointerdown', poke);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(finish);
      seen.disconnect();
      fit.disconnect();
      document.removeEventListener('visibilitychange', play);
      cv.removeEventListener('pointerdown', poke);
    };
  }, []);

  return (
    <div className={styles.banner}>
      <canvas
        ref={ref}
        className={`px ${styles.canvas}`}
        height={ROWS}
        role="img"
        aria-label="Pixel drawing of a walk at dawn past the Purdue Bell Tower, with a Shih Tzu."
      />
    </div>
  );
}

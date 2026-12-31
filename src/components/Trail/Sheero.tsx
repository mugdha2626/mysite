'use client';

import { useEffect, useRef, useState } from 'react';
import { DOG_H, DOG_W, drawDog, type Pose } from '@/art/dog';
import { C, RGBA } from '@/art/engine';
import { trail } from '@/lib/trail';
import styles from './Trail.module.css';

const HEADROOM = 9;
const W = DOG_W;
const H = DOG_H + HEADROOM;
const SPEED = 90; // CSS pixels a second
/** He waits until the page has been still this long before he gets up, in ms. */
const SETTLE = 700;

const HEART = ['.#.#.', '#####', '#####', '.###.', '..#..'];
const ZED = ['###', '..#', '.#.', '#..', '###'];

/**
 * Sheero. He sits on the name of the section you are reading. When you stop in
 * another one, he walks over. The mouse and the keys don't bother him.
 */
export default function Sheero() {
  const dog = useRef<HTMLButtonElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const petted = useRef(-1e9);
  const [pets, setPets] = useState(0);

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    const el = dog.current;
    const walk = el?.closest<HTMLElement>('[data-walk]');
    if (!ctx || !el || !walk) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const img = ctx.createImageData(W, H);
    const out = new Uint32Array(img.data.buffer);
    let spot = trail.scene();
    let still = 0;
    const scrolled = () => void (still = performance.now());
    addEventListener('scroll', scrolled, { passive: true });
    const goal = () => {
      const name = walk.querySelector<HTMLElement>(`[data-stop=${spot}]`);
      const box = name?.getBoundingClientRect();
      const edge = walk.getBoundingClientRect().left;
      const half = el.offsetWidth / 2;
      // Over the middle of the name, but never out past the start of it.
      return box ? Math.max(box.left - edge, box.left - edge + box.width / 2 - half) : 0;
    };
    let x = goal();
    let left = false;
    let rest = performance.now();
    let before = rest;
    let raf = 0;
    let key = '';
    let drawn = 0;

    const draw = (pose: Pose, f: number, blink: boolean, extra: 'heart' | 'zed' | '', drift: number) => {
      const d = drawDog(pose, f, blink).d;
      out.fill(0);
      for (let y = 0; y < DOG_H; y++)
        for (let i = 0; i < W; i++) out[(y + HEADROOM) * W + i] = RGBA[d[y * W + (left ? W - 1 - i : i)]];
      const mark = extra === 'heart' ? HEART : extra === 'zed' ? ZED : [];
      const top = extra === 'heart' ? 5 - drift : 16 - drift;
      const mx = left ? 5 : W - 7;
      mark.forEach((r, j) =>
        [...r].forEach((c, i) => {
          const at = (top + j) * W + mx + i;
          if (c === '#' && at >= 0) out[at] = RGBA[extra === 'heart' ? C.rose : C.dusk];
        }),
      );
      ctx.putImageData(img, 0, 0);
    };

    const step = (t: number) => {
      raf = requestAnimationFrame(step);
      const dt = Math.min(0.2, (t - before) / 1000);
      before = t;
      if (t - still > SETTLE) spot = trail.scene();
      const to = goal();
      const gap = to - x;
      let pose: Pose;
      let f = 0;
      let extra: 'heart' | 'zed' | '' = '';
      let drift = 0;
      const happy = t - petted.current < 1300;
      if (happy) {
        pose = 'happy';
        f = Math.floor((t - petted.current) / 95);
        extra = 'heart';
        drift = Math.min(5, Math.floor((t - petted.current) / 200));
        rest = t;
      } else if (Math.abs(gap) > 1 && !reduce) {
        left = gap < 0;
        // Trots faster when it has further to go.
        x += Math.sign(gap) * Math.min(Math.abs(gap), dt * (SPEED + Math.abs(gap) * 0.7));
        pose = 'walk';
        f = Math.floor(t / 105);
        rest = t;
      } else {
        x = to;
        const idle = t - rest;
        if (idle < 9000) {
          pose = idle < 350 ? 'stand' : 'sit';
          f = Math.floor(t / 380);
        } else if (idle < 16000) pose = 'lie';
        else {
          pose = 'sleep';
          f = Math.floor(t / 1100);
          extra = 'zed';
          drift = Math.floor(t / 550) % 6;
        }
      }
      const blink = pose !== 'sleep' && t % 3700 < 140;
      if (reduce) {
        pose = happy ? 'happy' : 'sit';
        f = 0;
      }
      el.style.transform = `translateX(${Math.round(x)}px)`;
      const next = `${pose}${f % 4}${blink}${extra}${drift}${left}`;
      if (next !== key && t - drawn > 30) {
        key = next;
        drawn = t;
        draw(pose, f, blink, extra, drift);
      }
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', scrolled);
    };
  }, []);

  return (
    <>
      <button
        ref={dog}
        type="button"
        className={styles.dog}
        aria-label="Pet Sheero"
        onClick={() => {
          petted.current = performance.now();
          setPets(n => n + 1);
        }}>
        <canvas ref={canvas} width={W} height={H} className="px" />
      </button>
      <span className="sr" aria-live="polite">
        {pets ? 'Sheero is happy.' : ''}
      </span>
    </>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import { RGBA } from '@/art/engine';
import { CARD_H, CARD_W, drawCard, type Art } from '@/art/postcards';

/** A postcard picture. Moves only while `live`. */
export default function Card({ art, live = true }: { art: Art; live?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx || !live) return;
    const img = ctx.createImageData(CARD_W, CARD_H);
    const out = new Uint32Array(img.data.buffer);
    let t = 0;
    const draw = () => {
      const d = drawCard(art, t).d;
      for (let i = 0; i < d.length; i++) out[i] = RGBA[d[i]];
      ctx.putImageData(img, 0, 0);
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      t = 2;
      draw();
      return;
    }
    draw();
    const h = setInterval(() => {
      t += 0.11;
      draw();
    }, 110);
    return () => clearInterval(h);
  }, [art, live]);

  return <canvas ref={ref} width={CARD_W} height={CARD_H} className="px" style={{ width: CARD_W * 2, height: CARD_H * 2 }} aria-hidden />;
}

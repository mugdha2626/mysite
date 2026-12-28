'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { Art } from '@/art/postcards';
import Card from '@/components/Pixel/Card';
import { trail } from '@/lib/trail';
import styles from './Peek.module.css';

export type Postcard = { art?: Art; image?: string; title: string; line: string };

/** The postcards are off for now. Set this to true to bring them back. */
const POSTCARDS: boolean = false;
const WIDTH = 224;
const HEIGHT = 188;

/** A link that calls Sheero over, and can show a small postcard of where it goes. */
export default function Peek({
  href,
  card,
  label,
  children,
}: {
  href: string;
  card: Postcard;
  label?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [at, setAt] = useState<{ left: number; top: number; tilt: number } | null>(null);

  const show = () => {
    trail.call(ref.current);
    if (!POSTCARDS) return;
    const r = ref.current!.getClientRects()[0];
    const left = Math.min(Math.max(10, r.left + r.width / 2 - WIDTH / 2), innerWidth - WIDTH - 10);
    const above = r.top - HEIGHT - 10;
    setAt({ left, top: above > 10 ? above : r.bottom + 12, tilt: r.left > innerWidth / 2 ? 1.5 : -1.5 });
  };
  const hide = () => {
    setAt(null);
    trail.call(null);
  };

  useEffect(() => {
    if (!at) return;
    addEventListener('scroll', hide, { passive: true, once: true });
    return () => removeEventListener('scroll', hide);
  }, [at]);

  const outside = !href.startsWith('mailto:');
  return (
    <>
      <a
        ref={ref}
        href={href}
        target={outside ? '_blank' : undefined}
        rel={outside ? 'noreferrer' : undefined}
        aria-label={label}
        onPointerEnter={e => e.pointerType === 'mouse' && show()}
        onPointerLeave={hide}
        onFocus={e => e.currentTarget.matches(':focus-visible') && show()}
        onBlur={hide}>
        {children}
      </a>
      {at &&
        createPortal(
          <div className={styles.card} style={{ left: at.left, top: at.top, rotate: `${at.tilt}deg` }} aria-hidden>
            <div className={styles.picture}>
              {card.art && <Card art={card.art} />}
              {card.image && <Image src={card.image} alt="" width={416} height={216} />}
            </div>
            <b>{card.title}</b>
            <span>{card.line}</span>
          </div>,
          document.body,
        )}
    </>
  );
}

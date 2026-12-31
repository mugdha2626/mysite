'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import { LIFE } from '@/lib/life';
import styles from './Site.module.css';

/** A collage of photos. Point at one to see what it is. */
export default function Life() {
  return (
    <div className={styles.collage}>
      <ul>
        {LIFE.map(m => (
          <li key={m.photo} style={{ '--wide': m.wide, '--phone': m.phone } as CSSProperties}>
            <button type="button" className={styles.piece}>
              <Image
                className={styles.shot}
                src={m.photo}
                alt={m.alt}
                fill
                sizes="(max-width: 599px) 66vw, 320px"
                style={{ objectPosition: m.focus }}
              />
              <span className={styles.caption}>
                <b>{m.title}</b>
                {m.line}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

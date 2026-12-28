'use client';

import Link from 'next/link';
import { trail } from '@/lib/trail';
import { POSTS } from '@/lib/writing';
import styles from './Site.module.css';

export default function Writing() {
  return (
    <ul className={styles.posts}>
      {POSTS.map(p => (
        <li key={p.slug}>
          <Link
            href={`/writing/${p.slug}`}
            onPointerEnter={e => e.pointerType === 'mouse' && trail.call(e.currentTarget)}
            onPointerLeave={() => trail.call(null)}>
            <strong>{p.title}</strong>
            <span>{p.summary}</span>
            <time className={styles.when}>{p.date}</time>
          </Link>
        </li>
      ))}
    </ul>
  );
}

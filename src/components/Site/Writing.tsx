'use client';

import Link from 'next/link';
import Mark from '@/components/Pixel/Mark';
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
            <Mark name="key" />
            <strong>{p.title}</strong>
            <Mark name="back" flip className={styles.go} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

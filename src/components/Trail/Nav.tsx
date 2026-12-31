'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { STOPS, trail, type Stop } from '@/lib/trail';
import Sheero from './Sheero';
import styles from './Trail.module.css';

const LABEL: Record<Stop, string> = { intro: 'Intro', work: 'Work', projects: 'Projects', writing: 'Writing', life: 'Life' };

/** The section names along the top, with Sheero sitting on the one you are in. */
export default function Nav() {
  const scene = useSyncExternalStore(trail.subscribe, trail.scene, () => 'intro' as Stop);
  useEffect(() => {
    let raf = 0;
    const look = () => {
      raf = 0;
      let now: Stop = 'intro';
      for (const id of STOPS) {
        const el = document.getElementById(id);
        // Close to the top, since a section can be as short as one title.
        if (scrollY > 40 && el && el.getBoundingClientRect().top <= 160) now = id;
      }
      // The last section may be too short to get that far up.
      if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) now = 'life';
      trail.setScene(now);
    };
    const queue = () => void (raf ||= requestAnimationFrame(look));
    look();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    // Opening a project or a job makes the page longer without a scroll.
    const grown = new ResizeObserver(queue);
    grown.observe(document.body);
    return () => {
      cancelAnimationFrame(raf);
      grown.disconnect();
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
    };
  }, []);
  return (
    <div className={styles.bar}>
      <div className={styles.inner} data-walk>
        <Sheero />
        <nav aria-label="Sections" className={styles.nav}>
          {STOPS.map(id => (
            <a key={id} href={`#${id}`} data-stop={id} aria-current={scene === id ? 'true' : undefined}>
              {LABEL[id]}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { SCENES, type SceneId } from '@/art/scenes';
import { trail } from '@/lib/trail';
import Sheero from './Sheero';
import styles from './Trail.module.css';

const LABEL: Record<SceneId, string> = { intro: 'Intro', work: 'Work', projects: 'Projects', writing: 'Writing' };

/** The section names along the bottom, with Sheero sitting on the one you are in. */
export default function Nav() {
  const scene = useSyncExternalStore(trail.subscribe, trail.scene, () => 'intro' as SceneId);
  useEffect(() => {
    let raf = 0;
    const look = () => {
      raf = 0;
      let now: SceneId = 'intro';
      for (const id of SCENES) {
        const el = document.getElementById(id);
        if (scrollY > 40 && el && el.getBoundingClientRect().top <= innerHeight * 0.5) now = id;
      }
      // The last section may be too short to get that far up.
      if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) now = 'writing';
      trail.setScene(now);
    };
    const queue = () => void (raf ||= requestAnimationFrame(look));
    look();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
    };
  }, []);
  return (
    <div className={styles.bar}>
      <div className={styles.inner} data-walk>
        <Sheero />
        <nav aria-label="Sections" className={styles.nav}>
          {SCENES.map(id => (
            <a key={id} href={`#${id}`} data-stop={id} aria-current={scene === id ? 'true' : undefined}>
              {LABEL[id]}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}

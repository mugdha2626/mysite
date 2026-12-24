import Image from 'next/image';
import type { ReactNode } from 'react';
import Laurel from '@/components/Botanical/Laurel';
import type { Project } from '@/lib/projects';
import styles from './Projects.module.css';

const OPEN = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M8 16 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const LINKS: { key: keyof Project['links']; label: string; icon: ReactNode }[] = [
  {
    key: 'github',
    label: 'GitHub',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .4.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5Z" />
      </svg>
    ),
  },
  {
    key: 'demo',
    label: 'Watch demo',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5Z" />
      </svg>
    ),
  },
  { key: 'live', label: 'Live site', icon: OPEN },
  { key: 'store', label: 'Chrome Web Store', icon: OPEN },
];

export default function ProjectCard({
  project: p,
  feature = false,
  eager = false,
}: {
  project: Project;
  feature?: boolean;
  eager?: boolean;
}) {
  const phones = p.images.length > 1;
  const main = p.links.demo ?? p.links.live ?? p.links.store ?? p.links.github;
  return (
    <article className={`${styles.card} ${feature ? styles.feature : ''}`}>
      <a
        className={`${styles.media} ${styles[p.mat]} ${phones ? styles.phones : ''}`}
        href={main}
        target="_blank"
        rel="noreferrer"
        tabIndex={-1}
        aria-hidden>
        {p.images.map(src => (
          <Image
            key={src}
            src={src}
            alt=""
            width={phones ? 720 : 1600}
            height={phones ? 1400 : 1000}
            style={{ height: 'auto' }}
            sizes={
              phones ? '(max-width: 760px) 28vw, 110px' : `(max-width: 760px) 90vw, ${feature ? '420px' : '370px'}`
            }
            loading={eager ? 'eager' : 'lazy'}
          />
        ))}
      </a>
      <div className={styles.body}>
        <div className={styles.head}>
          <h2 className={styles.name}>{p.title}</h2>
          <span className={styles.year}>{p.year}</span>
        </div>
        {p.win && (
          <div className={styles.win}>
            <Laurel />
            <span>
              <span className={styles.prize}>{p.win.prize}</span>
              <span className={styles.event}>
                {p.win.event}
                {p.win.amount && `, ${p.win.amount}`}
              </span>
            </span>
          </div>
        )}
        {p.note && <p className={styles.note}>{p.note}</p>}
        <p className={styles.blurb}>{p.blurb}</p>
        <p className={styles.tech}>{p.tech.join(', ')}</p>
        <div className={styles.links}>
          {LINKS.map(
            l =>
              p.links[l.key] && (
                <a
                  key={l.key}
                  className={styles.link}
                  href={p.links[l.key]}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${p.title}: ${l.label}`}>
                  {l.icon}
                  {l.label}
                </a>
              ),
          )}
        </div>
      </div>
    </article>
  );
}

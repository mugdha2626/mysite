'use client';

import Image from 'next/image';
import { useState } from 'react';
import Mark from '@/components/Pixel/Mark';
import { MAIN, PROJECTS, type Project } from '@/lib/projects';
import { trail } from '@/lib/trail';
import Fold from './Fold';
import styles from './Site.module.css';

const LINKS: { key: keyof Project['links']; label: string; icon: 'github' | 'play' | 'out' }[] = [
  { key: 'github', label: 'GitHub', icon: 'github' },
  { key: 'demo', label: 'Watch demo', icon: 'play' },
  { key: 'live', label: 'Live site', icon: 'out' },
  { key: 'store', label: 'Chrome Web Store', icon: 'out' },
];
const main = MAIN.map(id => PROJECTS.find(p => p.id === id)!);
const others = PROJECTS.filter(p => !MAIN.includes(p.id));

/** The best thing a project earned, with a medal for it. */
function Prize({ project: p }: { project: Project }) {
  const text = p.win ? p.win.prize.split(' + ')[0] : p.note;
  if (!text) return null;
  const [title, where] = text.split(', ');
  const medal = title.startsWith('1st')
    ? 'first'
    : title.startsWith('2nd')
      ? 'second'
      : title.startsWith('3rd')
        ? 'third'
        : title.includes('clubs')
          ? 'pennant'
          : title.includes('grant')
            ? 'coin'
            : 'star';
  return (
    <span className={styles.prize}>
      <Mark name={medal} />
      <span>
        <b>{title}</b>
        {where && <span className="sr">, </span>}
        {where && <span className={styles.track}>{where}</span>}
      </span>
    </span>
  );
}

/** One project to a line. Click it for the story, the prize and the links. */
function Entry({ project: p }: { project: Project }) {
  const [open, setOpen] = useState(false);
  return (
    <article>
      <button
        type="button"
        className={styles.project}
        aria-expanded={open}
        aria-controls={`project-${p.id}`}
        onClick={() => setOpen(!open)}
        onPointerEnter={e => e.pointerType === 'mouse' && trail.call(e.currentTarget)}
        onPointerLeave={() => trail.call(null)}>
        <span className={`${styles.thumb} ${styles[p.mat]}`}>
          <Image src={p.images[0]} alt="" fill sizes="230px" />
        </span>
        <span className={styles.what}>
          <strong className={styles.name}>{p.title}</strong>
          <span>{p.short}</span>
          <Prize project={p} />
        </span>
        <Mark name={open ? 'minus' : 'plus'} className={styles.sign} />
      </button>
      <Fold open={open} id={`project-${p.id}`} label={p.title}>
        <div className={styles.about}>
          <p>{p.blurb}</p>
          {p.win && (
            <div className={styles.win}>
              <Mark name="sprig" />
              <p>
                {p.win.prize.split(' + ').map(x => (
                  <b key={x}>{x}</b>
                ))}
                {p.win.event}
                {p.win.amount && `, ${p.win.amount}`}
              </p>
              <Mark name="sprig" flip />
            </div>
          )}
          <ul className={styles.tags} aria-label="Technologies">
            {p.tech.map(t => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className={styles.links}>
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
                    <Mark name={l.icon} scale={1} /> {l.label}
                  </a>
                ),
            )}
          </p>
        </div>
      </Fold>
    </article>
  );
}

export default function Projects() {
  const [more, setMore] = useState(false);
  return (
    <>
      {main.map(p => (
        <Entry key={p.id} project={p} />
      ))}
      <button
        type="button"
        className={styles.more}
        aria-expanded={more}
        aria-controls="other-projects"
        onClick={() => setMore(!more)}>
        Other projects <Mark name={more ? 'minus' : 'plus'} />
      </button>
      <Fold open={more} id="other-projects" label="Other projects">
        <div className={styles.others}>
          {others.map(p => (
            <Entry key={p.id} project={p} />
          ))}
        </div>
      </Fold>
    </>
  );
}

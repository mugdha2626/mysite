'use client';

import { useState } from 'react';
import Mark from '@/components/Pixel/Mark';
import { ROLES, type Role } from '@/lib/experience';
import { trail } from '@/lib/trail';
import Fold from './Fold';
import styles from './Site.module.css';

const GROUPS: { id: Role['group']; title?: string }[] = [
  { id: 'work' },
  { id: 'community', title: 'Leadership and teaching' },
];

/** "Jan - May 2026" reads "Jan to May 2026"; a job still going reads "Since May 2025". */
const when = (range: string) =>
  range.includes('Present') ? `Since ${range.split(' - ')[0]}` : range.replace(' - ', ' to ');

export default function Work() {
  const [open, setOpen] = useState<string[]>([]);

  const toggle = (r: Role) => setOpen(open.includes(r.id) ? open.filter(x => x !== r.id) : [...open, r.id]);

  return (
    <>
      {GROUPS.map(g => (
        <div key={g.id}>
          {g.title && <h3 className={styles.sub}>{g.title}</h3>}
          <ul className={styles.trail}>
            {ROLES.filter(r => r.group === g.id).map(r => {
              const on = open.includes(r.id);
              return (
                <li key={r.id} data-open={on || undefined}>
                  <div className={styles.facts}>
                    <p>{r.title}</p>
                    <p>{when(r.range)}</p>
                  </div>
                  <span className={styles.paw}>
                    <Mark name="paw" />
                  </span>
                  <button
                    type="button"
                    className={styles.row}
                    aria-expanded={on}
                    aria-controls={`role-${r.id}`}
                    onClick={() => toggle(r)}
                    onPointerEnter={e => e.pointerType === 'mouse' && trail.call(e.currentTarget)}
                    onPointerLeave={() => trail.call(null)}>
                    <Mark name={r.id as 'ellipsis'} />
                    <span>
                      <strong>{r.company}</strong> {r.short}
                      <Mark name="down" className={styles.chevron} />
                    </span>
                  </button>
                  <Fold open={on} id={`role-${r.id}`} label={r.company}>
                    <div className={styles.detail}>
                      <p className={styles.fine}>
                        {r.role}, {r.location}
                      </p>
                      <ul className={styles.bullets}>
                        {r.bullets.map(b => (
                          <li key={b}>
                            {b.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
                          </li>
                        ))}
                      </ul>
                      {r.tech && (
                        <ul className={styles.tags} aria-label="Technologies">
                          {r.tech.map(t => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      )}
                      <a className={styles.link} href={r.url} target="_blank" rel="noreferrer">
                        Visit {r.company} <Mark name="out" scale={1} />
                      </a>
                    </div>
                  </Fold>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </>
  );
}

import { ROLES, type Role } from '@/lib/experience';
import styles from './ExperienceList.module.css';

const GROUPS: { id: Role['group']; title: string }[] = [
  { id: 'work', title: 'Work' },
  { id: 'community', title: 'Leadership and teaching' },
];

export default function ExperienceList() {
  return (
    <main className={styles.wrap}>
      <h1 className={styles.title}>Experience</h1>

      {GROUPS.map(g => (
        <section key={g.id} className={styles.group} aria-labelledby={g.id}>
          <h2 id={g.id} className={styles.groupTitle}>
            {g.title}
          </h2>
          <div>
            {ROLES.filter(r => r.group === g.id).map(r => (
              <article key={r.id} className={styles.item}>
                <header className={styles.head}>
                  <div>
                    <h3 className={styles.company}>
                      <a href={r.url} target="_blank" rel="noreferrer">
                        {r.company}
                      </a>
                    </h3>
                    <p className={styles.role}>{r.role}</p>
                    <p className={styles.when}>
                      {r.range}, {r.location}
                    </p>
                  </div>
                  {r.highlight && (
                    <p className={styles.highlight}>
                      <span className={styles.value}>{r.highlight[0]}</span>
                      <span className={styles.label}>{r.highlight[1]}</span>
                    </p>
                  )}
                </header>
                <p className={styles.summary}>{r.summary}</p>
                <ul className={styles.bullets}>
                  {r.bullets.map(b => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {r.tech && <p className={styles.tech}>{r.tech.join(', ')}</p>}
              </article>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}

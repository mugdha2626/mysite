import { PROJECTS } from '@/lib/projects';
import ProjectCard from './ProjectCard';
import styles from './Projects.module.css';

const FEATURED = 4;

export default function ProjectList() {
  return (
    <main className={styles.wrap}>
      <h1 className={styles.title}>Projects</h1>
      <p className={styles.lede}>
        Some I built with real users in mind, some at hackathons, and some for pure joy. I learned
        something every time.
      </p>
      <div className={styles.features}>
        {PROJECTS.slice(0, FEATURED).map((p, i) => (
          <ProjectCard key={p.id} project={p} feature eager={i === 0} />
        ))}
      </div>
      <div className={styles.grid}>
        {PROJECTS.slice(FEATURED).map(p => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </main>
  );
}

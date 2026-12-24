import Branch from './Branch';
import styles from './Botanical.module.css';

const HALF = {
  viewBox: '0 0 60 100',
  leaves: 13,
  size: 0.82,
  spread: 38,
  stem: 1.8,
  tones: ['var(--green-light)', 'var(--green)', 'var(--green-light)'],
};

/** Two laurel branches around whatever was won. */
export default function Laurel({ children }: { children?: React.ReactNode }) {
  return (
    <span className={styles.laurel}>
      <Branch {...HALF} curve={[[54, 94], [22, 84], [6, 48], [32, 12]]} />
      {children && <span className={styles.laurelText}>{children}</span>}
      <Branch {...HALF} className={styles.flip} curve={[[54, 94], [22, 84], [6, 48], [32, 12]]} />
    </span>
  );
}

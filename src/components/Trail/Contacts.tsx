import Peek from '@/components/Peek/Peek';
import Mark from '@/components/Pixel/Mark';
import { CONTACTS } from '@/lib/postcards';
import styles from './Trail.module.css';

export default function Contacts() {
  return (
    <ul className={styles.contacts} aria-label="Contact">
      {CONTACTS.map(c => (
        <li key={c.icon}>
          <Peek href={c.href} card={c.card} label={c.name}>
            <Mark name={c.icon} scale={1.5} />
          </Peek>
        </li>
      ))}
    </ul>
  );
}

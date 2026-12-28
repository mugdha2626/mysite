import type { Mail } from '@/art/postcards';
import type { Postcard } from '@/components/Peek/Peek';
import { PROFILE } from './profile';

/* What each link shows when you point at it. */
export const CONTACTS: { name: string; icon: Mail; href: string; card: Postcard }[] = [
  { name: 'GitHub', icon: 'github', href: PROFILE.socials.github, card: { art: 'github', title: 'GitHub', line: 'mugdha2626' } },
  { name: 'LinkedIn', icon: 'linkedin', href: PROFILE.socials.linkedin, card: { art: 'linkedin', title: 'LinkedIn', line: 'Mugdha Patil' } },
  { name: 'X', icon: 'x', href: PROFILE.socials.twitter, card: { art: 'x', title: 'X', line: '@MugdhaPatil17' } },
  { name: 'Email', icon: 'mail', href: `mailto:${PROFILE.email}`, card: { art: 'mail', title: 'Email', line: PROFILE.email } },
];

export const CARDS = {
  purdue: { art: 'tower', title: 'Purdue University', line: 'Computer Science' },
  stax: { image: '/tiles/stax.png', title: 'Stax Trading', line: '14+ university clubs use it' },
  boiler: { art: 'farm', title: 'Boiler Blockchain', line: '120+ student developers' },
  cacheapp: { image: '/tiles/cacheapp.png', title: 'CacheApp', line: 'Finalist, Ramp Hackathon 2026' },
  agentica: { image: '/tiles/agentica-1.webp', title: 'Agentica', line: 'ETHGlobal Buenos Aires 2025' },
  ellipsis: { art: 'nyc', title: 'Ellipsis Labs', line: 'New York, Jun to Aug 2026' },
  aptos: { art: 'bay', title: 'Aptos Labs', line: 'Palo Alto, Jan to May 2026' },
} satisfies Record<string, Postcard>;

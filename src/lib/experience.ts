/*
 * Mugdha's experience, newest first within each group.
 * `summary` says what the job was in one line; bullets carry the detail.
 */
export type Role = {
  id: string;
  group: 'work' | 'community';
  company: string;
  role: string;
  range: string;
  location: string;
  url: string;
  /** The one number to remember. */
  highlight?: [value: string, label: string];
  summary: string;
  bullets: string[];
  tech?: string[];
};

export const ROLES: Role[] = [
  {
    id: 'ellipsis',
    group: 'work',
    company: 'Ellipsis Labs',
    role: 'Software Engineering Intern',
    range: 'Jun - Aug 2026',
    location: 'New York, NY',
    url: 'https://www.ellipsislabs.xyz/',
    summary: 'Built the app people use to trade on a live prediction market.',
    bullets: [
      'Owned the TypeScript and React client from design to launch.',
    ],
    tech: ['TypeScript', 'React'],
  },
  {
    id: 'aptos',
    group: 'work',
    company: 'Aptos Labs',
    role: 'Software Engineering Intern',
    range: 'Jan - May 2026',
    location: 'Palo Alto, CA',
    url: 'https://aptoslabs.com',
    highlight: ['10,000+', 'traders using it'],
    summary: 'Sole engineer on the points rewards system for Decibel, Aptos’s perpetual futures exchange.',
    bullets: [
      'Designed how points are earned, built the backend and shipped it. It’s live with 10,000+ traders.',
      'Built a Rust pipeline that processes 2.4M events a day and credits each trader for what they did.',
      'Cut the leaderboard’s slowest load times (p99) from 840ms to 11ms.',
    ],
    tech: ['Rust', 'PostgreSQL', 'SQL'],
  },
  {
    id: 'stax',
    group: 'work',
    company: 'Stax Trading',
    role: 'Co-Founder & Developer',
    range: 'May 2025 - Present',
    location: 'West Lafayette, IN',
    url: 'https://www.stax.so',
    highlight: ['14+', 'paying clubs'],
    summary: 'A crypto trading simulator where student clubs compete with live prices and no real money.',
    bullets: [
      'Signed 14+ university blockchain clubs as paying customers.',
      'Combined live order books from 4 exchanges into one feed that revalues every open position on each price change.',
      'Shipped leverage, portfolios and tournaments in an app you can install on your phone.',
    ],
    tech: ['Next.js', 'TypeScript', 'MongoDB', 'Redis'],
  },
  {
    id: 'vrai',
    group: 'work',
    company: 'VRAI Lab',
    role: 'ML Research Assistant',
    range: 'Jan - Sept 2025',
    location: 'Purdue University',
    url: 'https://www.vrai-lab.com',
    highlight: ['3,000+', 'papers analyzed'],
    summary: 'Built a tool that shows how research topics shift over time.',
    bullets: [
      'Ran topic modeling over 3,000+ academic papers to find common themes and track how they change.',
      'Won the Wilke Award, a $500 research scholarship, for building the app end to end.',
    ],
    tech: ['Python', 'LDA', 'HDP'],
  },
  {
    id: 'boiler',
    group: 'community',
    company: 'Boiler Blockchain',
    role: 'Head of Development',
    range: 'Jun 2025 - Present',
    location: 'Purdue University',
    url: 'https://boilerblockchain.org',
    highlight: ['120+', 'developers led'],
    summary: 'Lead 120+ student developers at Purdue’s blockchain club.',
    bullets: [
      'Guided teams to 8+ hackathon wins.',
      'Secured $15,000+ in grants and bounties from three companies.',
    ],
    tech: ['Solidity', 'Solana', 'EigenLayer'],
  },
  {
    id: 'innovateher',
    group: 'community',
    company: 'InnovateHer',
    role: 'Head of Outreach & Programs',
    range: 'May 2025 - Present',
    location: 'Purdue University',
    url: 'https://innovateherhacks.org',
    highlight: ['$40,000', 'raised in sponsorships'],
    summary: 'Help run a 250+ person hackathon for women in tech.',
    bullets: [
      'Secured $40,000 in sponsorships from Lockheed Martin, L3Harris, Chamberlain Group and Caterpillar.',
    ],
  },
  {
    id: 'ta',
    group: 'community',
    company: 'Purdue ECE',
    role: 'Blockchain Course Undergraduate TA',
    range: 'Jan 2025 - Present',
    location: 'Purdue University',
    url: 'https://www.boilerblockchain.org/courses',
    highlight: ['40+', 'students taught'],
    summary: 'Teach Principles of Blockchain to 40+ students.',
    bullets: [
      'Cover cryptography, consensus and smart contracts, and wrote the hands-on labs.',
    ],
    tech: ['Solidity', 'Foundry', 'ethers.js'],
  },
];

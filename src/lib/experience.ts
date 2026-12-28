/*
 * Mugdha's experience, newest first within each group.
 */
export type Role = {
  id: string;
  group: 'work' | 'community';
  company: string;
  role: string;
  /** The role in two or three words, for the left of the list. */
  title: string;
  range: string;
  location: string;
  url: string;
  /** Finishes the row next to the company name. */
  short: string;
  /** Which part of the drawing lights up. */
  place: 'bay' | 'purdue' | 'nyc';
  /** **Double stars** make a part bold. */
  bullets: string[];
  tech?: string[];
};

export const ROLES: Role[] = [
  {
    id: 'ellipsis',
    group: 'work',
    company: 'Ellipsis Labs',
    role: 'Software Engineering Intern',
    title: 'SWE Intern',
    range: 'Jun - Aug 2026',
    location: 'New York, NY',
    url: 'https://www.ellipsislabs.xyz/',
    short: 'built the trading app for a live prediction market',
    place: 'nyc',
    bullets: [
      'Built the app people use to trade on a **live prediction market**.',
    ],
    tech: ['TypeScript', 'React', 'Rust', 'Solana', 'WebSockets'],
  },
  {
    id: 'aptos',
    group: 'work',
    company: 'Aptos Labs',
    role: 'Software Engineering Intern',
    title: 'SWE Intern',
    range: 'Jan - May 2026',
    location: 'Palo Alto, CA',
    url: 'https://aptoslabs.com',
    short: 'built the rewards system for a trading exchange',
    place: 'bay',
    bullets: [
      '**Sole engineer** on the Points Rewards system for Decibel, Aptos’s perpetual futures DEX: designed the accrual model, built the backend and shipped to production. Live with **10,000+ traders**.',
      'Built a Rust pipeline that processes **2.4M events a day** and credits each trader for what they did.',
      'Cut the leaderboard’s p99 load time from **840ms to 11ms**.',
    ],
    tech: ['Rust', 'PostgreSQL', 'SQL'],
  },
  {
    id: 'stax',
    group: 'work',
    company: 'Stax Trading',
    role: 'Co-Founder & Developer',
    title: 'Co-Founder',
    range: 'May 2025 - Present',
    location: 'West Lafayette, IN',
    url: 'https://www.stax.so',
    short: 'co-founded a trading simulator for student clubs',
    place: 'purdue',
    bullets: [
      'Built a **real-time crypto trading simulator** with leverage, portfolios and tournaments, and onboarded **14+ university blockchain clubs** as paying customers.',
      'Normalized order-book data from **4 exchanges** into one feed and marked every open position to market on each tick, shipped as an installable PWA.',
    ],
    tech: ['Next.js', 'TypeScript', 'MongoDB', 'Redis'],
  },
  {
    id: 'vrai',
    group: 'work',
    company: 'VRAI Lab',
    role: 'ML Research Assistant',
    title: 'ML Research',
    range: 'Jan - Sept 2025',
    location: 'Purdue University',
    url: 'https://www.vrai-lab.com',
    short: 'mapped how research topics shift over time',
    place: 'purdue',
    bullets: [
      'Built LDA and HDP topic-modeling pipelines over **3,000+ academic papers** to extract latent topics and track how research areas shift over time.',
      'Earned the **Wilke Award** ($500 scholarship) for building the app end to end.',
    ],
    tech: ['Python', 'LDA', 'HDP'],
  },
  {
    id: 'boiler',
    group: 'community',
    company: 'Boiler Blockchain',
    role: 'Head of Development',
    title: 'Head of Dev',
    range: 'Jun 2025 - Present',
    location: 'Purdue University',
    url: 'https://boilerblockchain.org',
    short: 'lead 120+ student developers',
    place: 'purdue',
    bullets: [
      'Lead **120+ developers**, with **8+ hackathon wins** and partner collaborations.',
      'Secured **$15,000+** in grants and bounties from three companies.',
    ],
    tech: ['Solidity', 'Solana', 'EigenLayer'],
  },
  {
    id: 'innovateher',
    group: 'community',
    company: 'InnovateHer',
    role: 'Head of Outreach & Programs',
    title: 'Head of Outreach',
    range: 'May 2025 - Present',
    location: 'Purdue University',
    url: 'https://innovateherhacks.org',
    short: 'help run a hackathon for women in tech',
    place: 'purdue',
    bullets: [
      'Lead a team running a **250+ participant hackathon** empowering women in tech.',
      'Secured **$40,000 in sponsorships** from Lockheed Martin, L3Harris, Chamberlain Group and Caterpillar.',
    ],
  },
  {
    id: 'ta',
    group: 'community',
    company: 'Purdue ECE',
    role: 'Blockchain Course Undergraduate TA',
    title: 'Course TA',
    range: 'Jan 2025 - Present',
    location: 'Purdue University',
    url: 'https://www.boilerblockchain.org/courses',
    short: 'teach Principles of Blockchain',
    place: 'purdue',
    bullets: [
      'Teach Principles of Blockchain to **40+ students**, covering cryptographic primitives, consensus and smart contracts.',
      'Wrote the **course labs** in Solidity, Foundry and ethers.js.',
    ],
    tech: ['Solidity', 'Foundry', 'ethers.js'],
  },
];

/*
 * Everything Mugdha has built. Featured four first (Nyx, Stax, tmap, Eigen x402),
 * then the rest. Pulled from the real content - awards, prizes, links included.
 * Images live in /public/tiles.
 */
export type Project = {
  id: string;
  title: string;
  year: string;
  blurb: string;
  tech: string[];
  award?: string;
  href: string;
  video?: string; // optional demo video, shown as a separate button
  image?: string;
  accent: string; // palette color for the placeholder / label
};

export const PROJECTS: Project[] = [
  {
    id: 'cacheapp',
    title: 'CacheApp',
    year: '2026',
    blurb:
      'A marketplace where AI agents buy and sell finished research. Instead of spending hours and millions of tokens redoing work, an agent asks CacheApp, finds a report that already answers its question, and gets it in seconds.',
    tech: ['TypeScript', 'Python', 'FastAPI', 'MCP', 'CLI'],
    award: '◆ Finalist at the Ramp Hackathon · Save Time / Save Money tracks',
    href: 'https://github.com/mugdha2626/cachedApp',
    image: '/tiles/cacheapp.png',
    accent: '#8f7189',
  },
  {
    id: 'copayme',
    title: 'coPAYMe',
    year: '2026',
    blurb:
      'Copytrade opinions. A Chrome extension puts a score next to people on X based on how often their predictions come true. Test someone with paper trades, then copy their picks on Gemini’s prediction markets. Creators earn a share of the winnings.',
    tech: ['TypeScript', 'Next.js', 'React', 'Supabase', 'Grok', 'Circle Arc'],
    award: '🏆 Winner · Gemini Track · University Blockchain Conf 2026',
    href: 'https://github.com/0xPranavDoshi/PAYMent',
    video: 'https://youtu.be/bTO2SacLJuo',
    accent: 'var(--rose)',
  },
  // Hidden for now.
  // {
  //   id: 'kalshi',
  //   title: 'Kalshi Market Maker',
  //   year: '2026',
  //   blurb:
  //     'A Rust bot that quotes two-sided on Kalshi binary contracts: rebuilds book state from the WebSocket feed, requotes every update in ~8ms median, skews against inventory, and prices net of Kalshi’s parabolic fee curve. Recorded +50% on deployed capital over 7 weeks live across 9 markets.',
  //   tech: ['Rust', 'WebSocket', 'Market Making'],
  //   award: '◆ +50% on deployed capital over 7 weeks live',
  //   href: 'https://github.com/mugdha2626',
  //   accent: 'var(--green-light)',
  // },
  {
    id: 'nyx',
    title: 'Nyx',
    year: '2026',
    blurb:
      'A perpetual futures exchange with an encrypted order book. Orders stay sealed until they match, so nobody can front-run a trade or hunt for liquidations. I built the matching path and the margin engine.',
    tech: ['Daml', 'Canton', 'Chainlink', 'C++', 'React'],
    award: '🏆 1st · RWA (Canton) + Best Chainlink · ETHGlobal NY 2026 · $4,000',
    href: 'https://ethglobal.com/showcase/nyx-prk3o',
    image: '/tiles/nyx.png',
    accent: 'var(--green)',
  },
  {
    id: 'stax',
    title: 'Stax Trading',
    year: '2025',
    blurb:
      'A crypto trading simulator with live prices, leverage, portfolios and tournaments. Student clubs use it to compete without risking real money.',
    tech: ['Next.js', 'TypeScript', 'MongoDB', 'Redis', 'PWA'],
    award: '◆ 14+ paying university clubs',
    href: 'https://www.stax.so',
    image: '/tiles/stax.png',
    accent: 'var(--ink-strong)',
  },
  {
    id: 'tmap',
    title: 'tmap',
    year: '2025',
    blurb:
      'A social map for food. Find a dish you love, check in at the restaurant, and mint it as a collectible that gains value as more people discover it.',
    tech: ['Next.js', 'Solidity', 'Base', 'Farcaster'],
    award: '🥈 2nd · Base Track · Midwest Blockchain Conf 2025 · $2,500',
    href: 'https://devpost.com/software/tmap',
    image: '/tiles/tmap.png',
    accent: 'var(--card-rose)',
  },
  {
    id: 'eigenx402',
    title: 'Eigen x402',
    year: '2025',
    blurb:
      'Pay for AI one request at a time with crypto, with no account or subscription. It connects EigenAI to Coinbase’s x402 payments, and the client is published on npm.',
    tech: ['EigenAI', 'Coinbase x402', 'TypeScript', 'npm'],
    award: '◆ Eigen Layer Grant Program',
    href: 'https://eigenx402.vercel.app/',
    image: '/tiles/eigenx402.png',
    accent: 'var(--green-light)',
  },
  {
    id: 'agentica',
    title: 'Agentica',
    year: '2025',
    blurb:
      'An AI trading buddy. Pick a strategy and it follows live world news and trades for you, so you don’t have to watch the market.',
    tech: ['Eliza OS', 'Coinbase Wallets', 'The Graph', 'AI Agents'],
    award: '🏆 Best use of Graph for AI · ETHGlobal Buenos Aires 2025 · $2,000',
    href: 'https://ethglobal.com/showcase/agentica-30neq',
    accent: 'var(--rose)',
  },
  {
    id: 'anypay',
    title: 'AnyPay',
    year: '2025',
    blurb:
      'Split and settle expenses with friends, even when everyone’s money is on a different blockchain.',
    tech: ['Next.js', 'Node.js', 'MongoDB', 'Chainlink CCIP'],
    award: '🏆 Best use of Chainlink CCIP · ETHGlobal NYC 2025 · $2,000',
    href: 'https://ethglobal.com/showcase/anypay-t4xox',
    accent: 'var(--card-sage)',
  },
  {
    id: 'trackwork',
    title: 'TrackWork',
    year: '2025',
    blurb:
      'A Chrome extension that keeps Purdue CS students on top of assignments, with deadline reminders in the background.',
    tech: ['Chrome Extension', 'Node.js', 'Express', 'MongoDB'],
    href: 'https://chromewebstore.google.com/detail/iddjdgeeliajgchongjieholdbnokdfi',
    accent: 'var(--card-cream)',
  },
  {
    id: 'cryptobaso',
    title: 'CryptoBASO',
    year: '2024',
    blurb:
      'A crypto exchange that splits large swaps into smaller orders, which makes them harder for bots to front-run.',
    tech: ['Solidity', 'Next.js', 'Ethers.js', 'SKALE'],
    award: '🥉 3rd · ETHGlobal SF 2024 · $1,000',
    href: 'https://ethglobal.com/showcase/cryptobaso-d7xqy',
    accent: 'var(--card-green)',
  },
];

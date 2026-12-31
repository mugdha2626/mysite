/*
 * Everything Mugdha has built, CacheApp first.
 * Images live in /public/tiles.
 */
export type Project = {
  id: string;
  title: string;
  year: string;
  /** One line for the list. */
  short: string;
  blurb: string;
  tech: string[];
  /** A hackathon prize. Gets the laurel, and waves its flags on the ridge. */
  win?: { prize: string; event: string; amount?: string; flags?: number };
  /** Anything else worth a line: a grant, a finalist spot, customers. */
  note?: string;
  links: { github?: string; demo?: string; live?: string; store?: string };
  /** One screenshot, or a few phone screens shown side by side. */
  images: string[];
  /** Mat color behind the screenshots. */
  mat: 'green' | 'rose' | 'sage';
};

/** Shown in full, in this order. The rest go under Other projects. */
export const MAIN = ['cacheapp', 'stax', 'copayme', 'tmap', 'nyx', 'agentica'];

export const PROJECTS: Project[] = [
  {
    id: 'cacheapp',
    title: 'CacheApp',
    year: '2026',
    short: 'Agents buy finished research instead of redoing it',
    blurb:
      'A marketplace where AI agents buy and sell finished research. Instead of spending hours and millions of tokens redoing work, an agent asks CacheApp, finds a report that already answers its question, and gets it in seconds.',
    tech: ['TypeScript', 'Python', 'FastAPI', 'MCP', 'CLI'],
    note: 'Finalist, Ramp Hackathon 2026',
    links: {
      github: 'https://github.com/mugdha2626/cachedApp',
    },
    images: ['/tiles/cacheapp.png'],
    mat: 'green',
  },
  {
    id: 'copayme',
    title: 'coPAYMe',
    year: '2026',
    short: 'Copytrade opinions, from people who are often right',
    blurb:
      'Copytrade opinions. A Chrome extension puts a score next to people on X based on how often their predictions come true. Test someone with paper trades, then copy their picks on Gemini’s prediction markets. Creators earn a share of the winnings.',
    tech: ['TypeScript', 'Next.js', 'React', 'Supabase', 'Grok', 'Circle Arc'],
    win: {
      prize: '2nd place, Gemini track',
      event: 'University Blockchain Conference 2026',
    },
    links: {
      github: 'https://github.com/0xPranavDoshi/PAYMent',
      demo: 'https://youtu.be/bTO2SacLJuo',
    },
    images: ['/tiles/copayme.webp'],
    mat: 'rose',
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
  // },
  {
    id: 'nyx',
    title: 'Nyx',
    year: '2026',
    short: 'A futures exchange where nobody can see your order',
    blurb:
      'A perpetual futures exchange with an encrypted order book. Orders stay sealed until they match, so nobody can front-run a trade or hunt for liquidations. I built the matching path and the margin engine.',
    tech: ['Daml', 'Canton', 'Chainlink', 'C++', 'React'],
    win: {
      prize: '1st place, RWA (Canton) + Best use of Chainlink',
      event: 'ETHGlobal New York 2026',
      amount: '$4,000',
      flags: 2,
    },
    links: {
      github: 'https://github.com/ybapat/ethny26',
      demo: 'https://ethglobal.com/showcase/nyx-prk3o',
      live: 'https://nyx-dex.vercel.app',
    },
    images: ['/tiles/nyx-app.webp'],
    mat: 'sage',
  },
  {
    id: 'stax',
    title: 'Stax Trading',
    year: '2025',
    short: 'A trading simulator for student clubs',
    blurb:
      'A crypto trading simulator with live prices, leverage, portfolios and tournaments. Student clubs use it to compete without risking real money.',
    tech: ['Next.js', 'TypeScript', 'MongoDB', 'Redis', 'PWA'],
    note: '14+ university clubs, paying customers',
    links: {
      live: 'https://www.stax.so',
    },
    images: ['/tiles/stax.png'],
    mat: 'green',
  },
  {
    id: 'tmap',
    title: 'tmap',
    year: '2025',
    short: 'A social map for food',
    blurb:
      'A social map for food. Find a dish you love, check in at the restaurant, and mint it as a collectible that gains value as more people discover it.',
    tech: ['Next.js', 'Solidity', 'Base', 'Farcaster'],
    win: {
      prize: '2nd place, Base track',
      event: 'Midwest Blockchain Conference 2025',
      amount: '$2,500',
    },
    links: {
      github: 'https://github.com/mugdha2626/mbc',
      demo: 'https://youtu.be/BM8p1VgJWpw',
      live: 'https://mbc-tau.vercel.app',
    },
    images: ['/tiles/tmap-1.webp', '/tiles/tmap-2.webp', '/tiles/tmap-3.webp'],
    mat: 'rose',
  },
  {
    id: 'eigenx402',
    title: 'Eigen x402',
    year: '2025',
    short: 'Pay for AI one request at a time',
    blurb:
      'Pay for AI one request at a time with crypto, with no account or subscription. It connects EigenAI to Coinbase’s x402 payments, and the client is published on npm.',
    tech: ['EigenAI', 'Coinbase x402', 'TypeScript', 'npm'],
    note: 'EigenLayer grant',
    links: {
      github: 'https://github.com/mugdha2626/eigenx402',
      live: 'https://eigenx402.vercel.app',
    },
    images: ['/tiles/eigenx402.png'],
    mat: 'sage',
  },
  {
    id: 'agentica',
    title: 'Agentica',
    year: '2025',
    short: 'An AI trading buddy that follows the news',
    blurb:
      'An AI trading buddy. Pick a strategy and it follows live world news and trades for you, so you don’t have to watch the market.',
    tech: ['Eliza OS', 'Coinbase Wallets', 'The Graph', 'AI Agents'],
    win: {
      prize: 'Best use of The Graph for AI',
      event: 'ETHGlobal Buenos Aires 2025',
      amount: '$2,000',
    },
    links: {
      github: 'https://github.com/hellno/agentica',
      demo: 'https://ethglobal.com/showcase/agentica-30neq',
    },
    images: ['/tiles/agentica-1.webp', '/tiles/agentica-2.webp', '/tiles/agentica-3.webp'],
    mat: 'green',
  },
  {
    id: 'anypay',
    title: 'AnyPay',
    year: '2025',
    short: 'Split expenses across different blockchains',
    blurb:
      'Split and settle expenses with friends, even when everyone’s money is on a different blockchain.',
    tech: ['Next.js', 'Node.js', 'MongoDB', 'Chainlink CCIP'],
    win: {
      prize: 'Best use of Chainlink CCIP + Flow prize',
      event: 'ETHGlobal New York 2025',
      amount: '$2,000',
      flags: 2,
    },
    links: {
      github: 'https://github.com/0xPranavDoshi/AnyPay',
      demo: 'https://ethglobal.com/showcase/anypay-t4xox',
      live: 'https://any-pay-theta.vercel.app',
    },
    images: ['/tiles/anypay.webp'],
    mat: 'rose',
  },
  {
    id: 'trackwork',
    title: 'TrackWork',
    year: '2025',
    short: 'Assignment reminders for Purdue CS students',
    blurb:
      'A Chrome extension that keeps Purdue CS students on top of assignments, with deadline reminders in the background.',
    tech: ['Chrome Extension', 'Node.js', 'Express', 'MongoDB'],
    links: {
      github: 'https://github.com/mugdha2626/tracker',
      store: 'https://chromewebstore.google.com/detail/iddjdgeeliajgchongjieholdbnokdfi',
    },
    images: ['/tiles/trackwork-1.webp', '/tiles/trackwork-2.webp', '/tiles/trackwork-3.webp'],
    mat: 'sage',
  },
  {
    id: 'cryptobaso',
    title: 'CryptoBASO',
    year: '2024',
    short: 'Splits big swaps so bots have a harder time',
    blurb:
      'A crypto exchange that splits large swaps into smaller orders, which makes them harder for bots to front-run.',
    tech: ['Solidity', 'Next.js', 'Ethers.js', 'SKALE'],
    win: {
      prize: '3rd place, best use of zero gas fees',
      event: 'ETHGlobal San Francisco 2024',
      amount: '$1,000',
    },
    links: {
      github: 'https://github.com/cryptobaso/cryptobaso_skale',
      demo: 'https://ethglobal.com/showcase/cryptobaso-d7xqy',
    },
    images: ['/tiles/cryptobaso.webp'],
    mat: 'green',
  },
];

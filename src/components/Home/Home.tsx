'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import styles from './Home.module.css';

const WORDS = ['building', 'creating', 'travelling', 'learning'];

function useTypewriter(words: string[], enabled: boolean) {
  const [i, setI] = useState(0);
  const [sub, setSub] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    const word = words[i];
    if (!del && sub === word.length) {
      const h = setTimeout(() => setDel(true), 1700);
      return () => clearTimeout(h);
    }
    if (del && sub === 0) {
      const h = setTimeout(() => {
        setDel(false);
        setI(p => (p + 1) % words.length);
      }, 0);
      return () => clearTimeout(h);
    }
    const t = setTimeout(() => setSub(s => s + (del ? -1 : 1)), del ? 45 : 85);
    return () => clearTimeout(t);
  }, [sub, del, i, words, enabled]);
  return words[i].substring(0, sub);
}

function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export default function Home() {
  const reduce = useReducedMotion();
  const typed = useTypewriter(WORDS, !reduce);

  const fade = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <main className={styles.page}>
      <motion.div className={styles.inner} {...fade}>
        <h1 className={styles.greeting}>
          Hi, I&apos;m <em>Mugdha</em>
        </h1>
        <p className={styles.tagline}>
          I love{' '}
          {reduce ? (
            <span className={styles.rotating}>building</span>
          ) : (
            <>
              <span className={styles.rotating}>{typed}</span>
              <span className={styles.caret} aria-hidden>
                |
              </span>
            </>
          )}
        </p>

        <div className={styles.portrait}>
          <Image src="/me.jpg" alt="Mugdha Patil" width={634} height={626} preload />
        </div>

        <div className={styles.about} style={{ marginTop: 28 }}>
          <p>
            I study Computer Science at <Out href="https://www.purdue.edu">Purdue</Out>, where I
            co-founded <Out href="https://www.stax.so">Stax</Out>, a trading simulator for student
            clubs, and lead the dev team at{' '}
            <Out href="https://boilerblockchain.org">Boiler Blockchain</Out>.
          </p>
          <p>
            I&apos;m deeply interested in fintech and AI agents, especially where they meet: agents
            that can research, trade and pay for things on their own. I&apos;ve built{' '}
            <Out href="https://github.com/mugdha2626/cachedApp">CacheApp</Out>, where agents buy
            finished research instead of redoing it, and{' '}
            <Out href="https://ethglobal.com/showcase/agentica-30neq">Agentica</Out>, an agent that
            follows the news and trades for you.
          </p>
          <p>
            Previously, I interned at <Out href="https://www.ellipsislabs.xyz">Ellipsis Labs</Out>,
            working on a live prediction market, and at{' '}
            <Out href="https://aptoslabs.com">Aptos Labs</Out>, where I built the rewards system for
            a trading exchange.
          </p>

          <ul className={styles.stats}>
            <li>
              <span className={styles.statNum} data-numeric>
                9+
              </span>
              <span className={styles.statLabel}>hackathon wins</span>
            </li>
            <li>
              <span className={styles.statNum} data-numeric>
                $15k+
              </span>
              <span className={styles.statLabel}>grants &amp; bounties</span>
            </li>
            <li>
              <span className={styles.statNum} data-numeric>
                60+
              </span>
              <span className={styles.statLabel}>developers led</span>
            </li>
            <li>
              <span className={styles.statNum} data-numeric>
                14+
              </span>
              <span className={styles.statLabel}>paying customers</span>
            </li>
          </ul>

          <p className={styles.listHead}>Some things I&apos;m interested in:</p>
          <ul className={styles.list}>
            <li>AI agents and the tools they rely on</li>
            <li>building with LLMs, from research tools to trading assistants</li>
            <li>market microstructure and trading infrastructure</li>
            <li>on-chain settlement and DeFi rails</li>
            <li>hiking and backpacking</li>
          </ul>
        </div>

        <div className={styles.touch} style={{ marginTop: 28 }}>
          <p className={styles.touchText}>say hi :)</p>
        </div>
      </motion.div>
    </main>
  );
}

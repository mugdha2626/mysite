import Image from 'next/image';
import Banner from '@/components/Banner/Banner';
import Peek from '@/components/Peek/Peek';
import Mark from '@/components/Pixel/Mark';
import Contacts from '@/components/Trail/Contacts';
import Nav from '@/components/Trail/Nav';
import { CARDS, CONTACTS } from '@/lib/postcards';
import Life from './Life';
import Projects from './Projects';
import styles from './Site.module.css';
import Work from './Work';
import Writing from './Writing';

export default function Site() {
  const [github, linkedin, x, email] = CONTACTS.map(c => (
    <Peek key={c.icon} href={c.href} card={c.card}>
      {c.name === 'Email' ? 'email' : c.name}
    </Peek>
  ));
  return (
    <>
      <div className={styles.page}>
        <Banner />

        <main>
          <section id="intro" className={`${styles.section} ${styles.intro}`} aria-label="Intro">
            <div className={styles.me}>
              <Image
                className={styles.photo}
                src="/me-close.jpg"
                alt="Mugdha Patil"
                width={281}
                height={281}
                sizes="180px"
                preload
              />
              <div className={styles.who}>
                <h1>Mugdha Patil</h1>
                <p className={styles.nine}>
                  <Mark name="wreath" />
                  <span>
                    <span className="sr">9x </span>Hackathon <br />
                    Winner
                  </span>
                </p>
                <Contacts />
              </div>
            </div>
            <p>
              I study Computer Science at{' '}
              <Peek href="https://www.purdue.edu" card={CARDS.purdue}>
                Purdue
              </Peek>
              , where I co-founded{' '}
              <Peek href="https://www.stax.so" card={CARDS.stax}>
                Stax
              </Peek>
              , a trading simulator for student clubs, and lead the dev team at{' '}
              <Peek href="https://boilerblockchain.org" card={CARDS.boiler}>
                Boiler Blockchain
              </Peek>
              .
            </p>
            <p>
              I&apos;m deeply interested in fintech and AI agents, especially where they meet. I&apos;ve built{' '}
              <Peek href="https://github.com/mugdha2626/cachedApp" card={CARDS.cacheapp}>
                CacheApp
              </Peek>
              , where agents buy finished research instead of redoing it, and{' '}
              <Peek href="https://ethglobal.com/showcase/agentica-30neq" card={CARDS.agentica}>
                Agentica
              </Peek>
              , an agent that follows the news and trades for you.
            </p>
            <p>
              Previously, I interned at{' '}
              <Peek href="https://www.ellipsislabs.xyz" card={CARDS.ellipsis}>
                Ellipsis Labs
              </Peek>
              , working on a live prediction market, and at{' '}
              <Peek href="https://aptoslabs.com" card={CARDS.aptos}>
                Aptos Labs
              </Peek>
              , where I built the rewards system for a trading exchange.
            </p>
            <p>
              Some other things I&apos;m interested in: market microstructure, trading infrastructure, on-chain
              settlement, DeFi rails, hiking and backpacking.
            </p>
            <p>
              Reach out on {github}, {linkedin}, {x} or {email}. Say hi :)
            </p>
          </section>

          <section id="work" className={styles.section}>
            <h2>Work</h2>
            <Work />
          </section>

          <section id="projects" className={styles.section}>
            <h2>Projects</h2>
            <Projects />
          </section>

          <section id="writing" className={styles.section}>
            <h2>Writing</h2>
            <Writing />
          </section>

          <section id="life" className={`${styles.section} ${styles.last}`}>
            <h2>Life</h2>
            <Life />
          </section>

          <footer className={styles.footer}>
            <p>
              The dog above is Sheero, and I love him and miss him.{' '}
              <Mark name="heart" scale={1.5} className={styles.heart} />
            </p>
          </footer>
        </main>
      </div>
      <Nav />
    </>
  );
}

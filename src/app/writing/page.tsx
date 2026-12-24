import type { Metadata } from 'next';
import Link from 'next/link';
import { POSTS } from '@/lib/writing';

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Writing by Mugdha Patil.',
};

export default function WritingPage() {
  return (
    <main style={{ maxWidth: 760, margin: '0 auto', padding: '56px 24px 150px' }}>
      <h1
        style={{
          fontSize: 'clamp(1.75rem, 4vw, 2.1rem)',
          fontWeight: 500,
          letterSpacing: '-0.01em',
          lineHeight: 1.15,
          color: 'var(--ink-strong)',
        }}>
        Writing
      </h1>
      <ul style={{ listStyle: 'none', marginTop: 32 }}>
        {POSTS.map((p) => (
          <li key={p.slug} style={{ borderTop: '1px solid var(--surface-raised)' }}>
            <Link
              href={`/writing/${p.slug}`}
              style={{ display: 'block', padding: '20px 0', color: 'inherit', textDecoration: 'none' }}>
              <span
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 16,
                  alignItems: 'baseline',
                }}>
                <span style={{ fontSize: 'var(--fz-lg)', fontWeight: 600, color: 'var(--ink-strong)' }}>
                  {p.title}
                </span>
                <time style={{ fontSize: 'var(--fz-sm)', color: 'var(--ink-faint)', whiteSpace: 'nowrap' }}>
                  {p.date}
                </time>
              </span>
              <span style={{ display: 'block', marginTop: 6, color: 'var(--ink-soft)', maxWidth: 620 }}>
                {p.summary}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

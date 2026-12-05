import type { Metadata } from 'next';
import Link from 'next/link';
import { POSTS } from '@/lib/writing';

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Writing by Mugdha Patil.',
};

export default function WritingPage() {
  return (
    <main style={{ maxWidth: 760, margin: '0 auto', padding: '56px 24px 22vh' }}>
      <p
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--fz-sm)',
          letterSpacing: '0.08em',
          color: 'var(--ink-faint)',
        }}>
        <b style={{ color: 'var(--green)', fontWeight: 400 }}>//</b> WRITING
      </p>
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
                <span style={{ fontSize: 'var(--fz-xl)', fontWeight: 600, color: 'var(--ink-strong)' }}>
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

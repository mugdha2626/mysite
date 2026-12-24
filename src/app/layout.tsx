import type { Metadata } from 'next';
import { sans } from './fonts';
import Dock from '@/components/Dock/Dock';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.mugdha.site'),
  title: {
    default: 'Mugdha Patil',
    template: '%s · Mugdha Patil',
  },
  description:
    'Computer Science at Purdue, deeply interested in fintech and AI agents. 9x hackathon winner.',
  openGraph: {
    title: 'Mugdha Patil',
    description: 'Computer Science at Purdue, deeply interested in fintech and AI agents.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <div className="aura" aria-hidden />
        {children}
        <Dock />
      </body>
    </html>
  );
}

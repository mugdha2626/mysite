import type { Metadata } from 'next';
import { figure, pixel, text } from './fonts';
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
    <html lang="en" className={`${pixel.variable} ${text.variable} ${figure.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

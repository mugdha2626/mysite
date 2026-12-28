import { Bitter, DM_Sans, Pixelify_Sans } from 'next/font/google';

/** Headings, on the same grid feel as the drawings. */
export const pixel = Pixelify_Sans({ subsets: ['latin'], display: 'swap', variable: '--font-pixel' });

/** Reading text: a sturdy slab whose square serifs sit well next to pixels. */
export const text = Bitter({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-text',
});

/** Labels inside the article's figures, which were measured for this face. */
export const figure = DM_Sans({ subsets: ['latin'], display: 'swap', preload: false, variable: '--font-figure' });

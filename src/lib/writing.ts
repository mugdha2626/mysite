export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string; // display date
};

export const POSTS: Post[] = [
  {
    slug: 'your-address-is-your-key',
    title: 'Your address is your key',
    summary:
      'Every Solana address is a public key in the open. What happens if someone can reverse it, how Solana plans for that day, and why Chrome is racing the same clock.',
    date: 'Dec 2026',
  },
];

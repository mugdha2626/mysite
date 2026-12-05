import type { Metadata } from 'next';
import QuantumArticle from '@/components/QuantumArticle/QuantumArticle';

export const metadata: Metadata = {
  title: 'Your address is your key',
  description:
    'Every Solana address is an Ed25519 public key in the open. What happens if someone can reverse it, how Solana plans for that day, and why Chrome is racing the same clock.',
  openGraph: {
    title: 'Your address is your key',
    description:
      'How Solana and Chrome are getting ready for the day elliptic curves break.',
    type: 'article',
  },
};

export default function Page() {
  return <QuantumArticle />;
}

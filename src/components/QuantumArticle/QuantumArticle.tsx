'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import Banner from '@/components/Banner/Banner';
import Mark from '@/components/Pixel/Mark';
import Contacts from '@/components/Trail/Contacts';
import { ARTICLE_HTML } from './content';
import { mountFigures } from './figures';
import './quantum-article.css';

export default function QuantumArticle() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current?.querySelector('article');
    if (!root) return;
    return mountFigures(root as HTMLElement);
  }, []);

  return (
    <main className="qa" ref={ref}>
      <div className="qa-top">
        <Link href="/#writing">
          <Mark name="back" /> Back
        </Link>
        <Contacts />
      </div>
      <div className="qa-art">
        <Banner />
      </div>
      <article className="art" dangerouslySetInnerHTML={{ __html: ARTICLE_HTML }} />
    </main>
  );
}

'use client';

import { useEffect, useRef } from 'react';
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
      <article className="art" dangerouslySetInnerHTML={{ __html: ARTICLE_HTML }} />
    </main>
  );
}

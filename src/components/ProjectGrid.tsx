'use client';
import Link from 'next/link';
import { useState, type PointerEvent } from 'react';

type Item = { slug: string; title: string; summary: string; tech: string[] };
const move = (e: PointerEvent<HTMLAnchorElement>) => {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget, r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  el.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 8}deg)`;
  el.style.setProperty('--x', `${x * 100}%`); el.style.setProperty('--y', `${y * 100}%`);
};

export default function ProjectGrid({ items }: { items: Item[] }) {
  const [tag, setTag] = useState('All');
  const tags = ['All', 'Next.js', 'TypeScript', 'React'];
  return (<>
    <div className="mb-6 flex flex-wrap gap-2">{tags.map(t => <button key={t} aria-pressed={t === tag} onClick={() => setTag(t)} className={`btn ${t === tag ? 'solid' : ''}`}>{t}</button>)}</div>
    <div className="grid gap-5 sm:grid-cols-2">
      {items.filter(p => tag === 'All' || p.tech.includes(tag)).map(p => (
        <Link key={p.slug} href={`/projects/${p.slug}`} className="tilt rise" onPointerMove={move} onPointerLeave={e => (e.currentTarget.style.transform = '')}>
          <div className="cover" aria-hidden>{p.title[0]}</div>
          <div className="p-6"><h3 className="text-2xl">{p.title}</h3><p className="my-2 text-muted">{p.summary}</p><p className="font-mono text-xs text-accent">{p.tech.join(' · ')}</p></div>
        </Link>
      ))}
    </div>
  </>);
}

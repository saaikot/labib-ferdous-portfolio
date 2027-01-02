'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Effects() {
  const path = usePathname();
  useEffect(() => {
    const bar = document.querySelector<HTMLElement>('.progress');
    const onScroll = () => { const max = document.body.scrollHeight - innerHeight; if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`; };
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('seen')), { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    return () => { io.disconnect(); removeEventListener('scroll', onScroll); };
  }, [path]);
  const toggle = () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
  };
  return (<><span className="progress" /><button onClick={toggle} aria-label="Toggle dark or light theme">◐</button></>);
}

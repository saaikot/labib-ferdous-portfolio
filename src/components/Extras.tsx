'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Extras() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const off: (() => void)[] = [];
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const count = { n: 0 }, num = document.querySelector('.loader b')!;
      gsap.timeline().to(count, { n: 100, duration: 1.4, onUpdate: () => { num.textContent = String(Math.round(count.n)); } })
        .to('.loader', { yPercent: -100, duration: .8, ease: 'power4.inOut' }).set('.loader', { display: 'none' });
      gsap.utils.toArray<HTMLElement>('.up').forEach(el => gsap.from(el, { y: 90, opacity: 0, rotate: 2, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach(el => gsap.from(el, { textContent: 0, snap: { textContent: 1 }, duration: 1.8, scrollTrigger: { trigger: el, start: 'top 90%' } }));
      gsap.fromTo('.rail i', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 70%', end: 'bottom 70%', scrub: true } });
      gsap.to('.spin', { rotate: 720, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 1 } });
    });
    mm.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const dot = document.querySelector<HTMLElement>('.cursor')!;
      const x = gsap.quickTo(dot, 'x', { duration: .25 }), y = gsap.quickTo(dot, 'y', { duration: .25 });
      const move = (e: PointerEvent) => {
        x(e.clientX); y(e.clientY);
        dot.classList.toggle('big', !!(e.target as HTMLElement).closest('a,button'));
      };
      addEventListener('pointermove', move); off.push(() => removeEventListener('pointermove', move));
      document.querySelectorAll<HTMLElement>('.btn').forEach(b => {
        const pull = (e: PointerEvent) => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .35, y: (e.clientY - r.top - r.height / 2) * .35, duration: .3 }); };
        const back = () => { gsap.to(b, { x: 0, y: 0, ease: 'elastic.out(1,.4)', duration: .8 }); };
        b.addEventListener('pointermove', pull); b.addEventListener('pointerleave', back);
        off.push(() => { b.removeEventListener('pointermove', pull); b.removeEventListener('pointerleave', back); });
      });
    });
    return () => { off.forEach(f => f()); mm.revert(); };
  }, []);
  return (<><div className="loader" aria-hidden><b>0</b></div><div className="cursor" aria-hidden /></>);
}

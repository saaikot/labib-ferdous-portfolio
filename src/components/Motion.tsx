'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.line > span', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: 0.12 });
      gsap.utils.toArray<HTMLElement>('.band div').forEach((el, i) =>
        gsap.fromTo(el, { xPercent: i ? -30 : 0 }, { xPercent: i ? 0 : -30, ease: 'none', scrollTrigger: { trigger: '.bands', scrub: 1 } }));
      gsap.fromTo('.say span', { opacity: 0.12 }, { opacity: 1, stagger: 0.1, scrollTrigger: { trigger: '.say', start: 'top 80%', end: 'bottom 45%', scrub: true } });
    });
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const track = document.querySelector<HTMLElement>('.track')!;
      const distance = () => Math.max(0, track.scrollWidth - track.parentElement!.clientWidth);
      gsap.to(track, { x: () => -distance(), ease: 'none', scrollTrigger: { trigger: '.work', start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 1, invalidateOnRefresh: true } });
    });
    return () => mm.revert();
  }, []);
  return null;
}

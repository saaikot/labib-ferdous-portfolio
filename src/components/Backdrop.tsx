'use client';
import { useEffect, useRef } from 'react';

// Drifting orange and cream network that reacts to the mouse
export default function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, g = c.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, raf = 0, mx = -999, my = -999;
    let dots: { x: number; y: number; vx: number; vy: number }[] = [];
    const size = () => {
      w = c.width = innerWidth; h = c.height = innerHeight;
      dots = Array.from({ length: Math.min(90, Math.floor(w / 14)) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: Math.random() - .5, vy: Math.random() - .5 }));
    };
    const draw = () => {
      const css = getComputedStyle(document.documentElement);
      const orange = css.getPropertyValue('--accent'), ink = css.getPropertyValue('--fg');
      g.clearRect(0, 0, w, h);
      dots.forEach((d, i) => {
        d.x = (d.x + d.vx + w) % w; d.y = (d.y + d.vy + h) % h;
        g.globalAlpha = .8; g.fillStyle = i % 3 ? orange : ink;
        g.beginPath(); g.arc(d.x, d.y, 2.2, 0, 7); g.fill();
        for (const o of [...dots.slice(i + 1), { x: mx, y: my }]) {
          const dist = Math.hypot(d.x - o.x, d.y - o.y);
          if (dist < 130) { g.globalAlpha = (1 - dist / 130) * .4; g.strokeStyle = orange; g.beginPath(); g.moveTo(d.x, d.y); g.lineTo(o.x, o.y); g.stroke(); }
        }
      });
      if (!still) raf = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; };
    size(); draw();
    addEventListener('resize', size); addEventListener('pointermove', move);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('pointermove', move); };
  }, []);
  return (<div className="backdrop" aria-hidden><i /><i /><canvas ref={ref} /></div>);
}

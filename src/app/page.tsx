import Link from 'next/link';
import ProjectGrid from '@/components/ProjectGrid';
import { getProjects } from '@/lib/projects';
import { site } from '@/lib/site';

export default function Home() {
  const items = getProjects().map(({ slug, title, summary, tech }) => ({ slug, title, summary, tech }));
  return (<>
    <section className="py-10">
      <p className="rise font-mono text-accent">● {site.role} · Dhaka</p>
      <h1 className="rise my-5" style={{ animationDelay: '.1s' }}>{site.name}<br /><span className="shine">builds for the web.</span></h1>
      <p className="rise max-w-xl text-lg text-muted" style={{ animationDelay: '.2s' }}>{site.intro}</p>
      <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: '.3s' }}><a href="#projects" className="btn solid">See my work</a><Link href="/contact" className="btn">Contact me</Link></div>
    </section>
    <div className="marquee font-mono text-muted" aria-hidden><div>{[...site.skills, ...site.skills].map((s, i) => <span key={i}>✦ {s}</span>)}</div></div>
    <section id="projects" className="reveal"><h2>Selected work</h2><ProjectGrid items={items} /></section>
    <section className="reveal tilt mt-20 p-10 text-center"><h3 className="mb-5 text-3xl">Have an idea? Let’s build it.</h3><Link href="/contact" className="btn solid">Say hello</Link></section>
  </>);
}

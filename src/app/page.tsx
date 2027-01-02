import Link from 'next/link';
import Extras from '@/components/Extras';
import { About, Process, Services } from '@/components/Sections';
import Motion from '@/components/Motion';
import { getProjects } from '@/lib/projects';
import { site } from '@/lib/site';

export default function Home() {
  const [first, ...rest] = site.name.split(' ');
  return (<>
    <Motion />
    <Extras />
    <section className="flex min-h-[80svh] flex-col justify-center">
      <p className="mb-4 font-mono">{site.role} — Dhaka, Bangladesh</p>
      <h1 className="giant"><span className="line"><span>{first}</span></span><span className="line"><span className="outline">{rest.join(' ')}</span></span></h1>
      <p className="mt-8 max-w-md text-xl">{site.intro}</p>
      <div className="mt-8 flex flex-wrap gap-3"><a href="#work" className="btn solid">See the work ↓</a><Link href="/contact" className="btn">Let’s talk</Link></div>
    </section>
    <div className="bands" aria-hidden>{[0, 1].map(r => <div className="band" key={r}><div>{[...site.skills, ...site.skills].map((s, i) => <span key={i}>{s} ✺ </span>)}</div></div>)}</div>
    <p className="say">{'I turn complex problems into interfaces that feel simple, fast and a little bit unforgettable.'.split(' ').map((w, i) => <span key={i}>{w} </span>)}</p>
    <About skills={site.skills} />
    <section id="work" className="work">
      <h2 className="giant small">Work</h2>
      <div className="viewport"><div className="track">
        {getProjects().map((p, i) => (
          <Link key={p.slug} href={`/projects/${p.slug}`} className={`panel c${i % 4}`}>
            <span className="font-mono">0{i + 1}</span>
            <h3>{p.title}</h3>
            <div><p className="mb-3 text-lg">{p.summary}</p><p className="font-mono text-sm">{p.tech.join(' / ')}</p></div>
          </Link>
        ))}
      </div></div>
    </section>
    <Services />
    <Process />
    <section className="py-32 text-center"><p className="giant small">Got an idea?</p><Link href="/contact" className="btn solid mt-8">Start a conversation →</Link></section>
  </>);
}

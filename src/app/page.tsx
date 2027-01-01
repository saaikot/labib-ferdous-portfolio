import ProjectCard from '@/components/ProjectCard';
import { getProjects } from '@/lib/projects';
import { site } from '@/lib/site';

export default function Home() {
  return (<>
    <p className="font-mono text-accent">{site.role}</p>
    <h1 className="my-3">Hi, I’m {site.name}.</h1>
    <p className="text-lg text-muted">{site.intro}</p>
    <h2 id="projects">Projects</h2>
    <div className="grid gap-4 sm:grid-cols-2">{getProjects().map(p => <ProjectCard key={p.slug} {...p} />)}</div>
  </>);
}

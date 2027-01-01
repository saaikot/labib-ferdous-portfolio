import { site } from '@/lib/site';
export const metadata = { title: 'About' };
export default function About() {
  return (<><h1>About</h1><p className="mt-4 text-muted">{site.about}</p><h2>Skills</h2>
    <ul className="flex flex-wrap gap-2">{site.skills.map(s => <li key={s} className="rounded-full bg-card px-4 py-2 font-mono text-sm">{s}</li>)}</ul></>);
}

import Link from 'next/link';
export default function ProjectCard({ slug, title, summary, tech }: { slug: string; title: string; summary: string; tech: string[] }) {
  return (
    <Link href={`/projects/${slug}`} className="block rounded-xl bg-card p-6 transition hover:-translate-y-1">
      <h3 className="text-xl">{title}</h3>
      <p className="my-2 text-muted">{summary}</p>
      <p className="font-mono text-xs text-accent">{tech.join(' · ')}</p>
    </Link>
  );
}

import { notFound } from 'next/navigation';
import { marked } from 'marked';
import { getProjects } from '@/lib/projects';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getProjects().map(({ slug }) => ({ slug }));
const find = async ({ params }: Props) => { const { slug } = await params; return getProjects().find(p => p.slug === slug); };
export async function generateMetadata(props: Props) { const p = await find(props); return { title: p?.title, description: p?.summary }; }

export default async function Project(props: Props) {
  const p = await find(props);
  if (!p) notFound();
  return (<article className="prose">
    <h1>{p.title}</h1><p>{p.summary}</p>
    {/* Content comes only from files in this repository */}
    <div dangerouslySetInnerHTML={{ __html: marked.parse(p.body) as string }} />
    {p.link && <a className="text-accent" href={p.link} target="_blank" rel="noopener noreferrer">Live demo</a>}
    {p.code && <a className="ml-5 text-accent" href={p.code} target="_blank" rel="noopener noreferrer">Source code</a>}
  </article>);
}

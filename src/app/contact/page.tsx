import { site } from '@/lib/site';
export const metadata = { title: 'Contact' };
export default function Contact() {
  return (<><h1>Let’s talk</h1><p className="my-4 text-muted">Have a project or a role in mind?</p>
    <p className="flex gap-5 text-accent"><a href={`mailto:${site.email}`}>Email me</a><a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></p></>);
}

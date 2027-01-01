import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { z } from 'zod';

const dir = path.join(process.cwd(), 'content/projects');
const schema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  order: z.number(),
  tech: z.array(z.string()),
  link: z.url().startsWith('https://').optional(),
  code: z.url().startsWith('https://').optional(),
});

export function getProjects() {
  return fs.readdirSync(dir).filter(f => f.endsWith('.md')).map(file => {
    const { data, content } = matter(fs.readFileSync(path.join(dir, file), 'utf8'));
    return { slug: file.replace(/\.md$/, ''), body: content, ...schema.parse(data) };
  }).sort((a, b) => a.order - b.order);
}

import type { Metadata } from 'next';
import Link from 'next/link';
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';
import '@/styles/globals.css';
import Backdrop from '@/components/Backdrop';
import Effects from '@/components/Effects';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: { default: `${site.name} | ${site.role}`, template: `%s | ${site.name}` }, description: site.intro };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'dark'}catch(e){}" }} /></head><body className="mx-auto flex min-h-screen max-w-6xl flex-col px-5">
      
      <Backdrop />
      <header className="flex flex-wrap justify-between gap-4 py-6">
        <Link href="/" className="font-head font-bold">{site.name}</Link>
        <nav className="flex gap-5 text-muted"><Link href="/#projects">Projects</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link><Effects /></nav>
      </header>
      <main className="flex-1 py-10">{children}</main>
      <footer className="py-8 text-sm text-muted">© {new Date().getFullYear()} {site.name}</footer>
    </body></html>
  );
}

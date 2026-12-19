import { ArrowUp } from 'lucide-react';
import Link from 'next/link';
import { siteConfig } from '@/lib/site';

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] py-8">
      <div className="site-container flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link href="/" className="text-sm font-semibold tracking-[-0.02em]">
            {siteConfig.name}<span className="text-[var(--accent-strong)]">©</span>
          </Link>
          <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)]">
            Design & code avec intention · {new Date().getFullYear()}
          </p>
        </div>
        <p className="text-xs text-[var(--muted)]">{siteConfig.location} · Disponible worldwide</p>
        <Link href="/#accueil" className="group flex items-center gap-2 text-xs text-[var(--muted)] transition-colors hover:text-[var(--foreground)]">
          Retour en haut
          <span className="grid h-8 w-8 place-items-center rounded-full border border-[var(--line-strong)] transition-transform group-hover:-translate-y-1">
            <ArrowUp size={13} />
          </span>
        </Link>
      </div>
    </footer>
  );
}

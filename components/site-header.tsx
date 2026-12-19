'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CommandMenu, type CommandProject } from '@/components/command-menu';
import { ThemeToggle } from '@/components/theme-toggle';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';

export function SiteHeader({ projects }: { projects: CommandProject[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'border-b border-[var(--line)] bg-[var(--background)]/80 py-3 backdrop-blur-xl'
            : 'bg-transparent py-5',
        )}
      >
        <div className="site-container flex items-center justify-between gap-4">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label="Retour à l’accueil"
            onClick={() => setMobileOpen(false)}
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--foreground)] font-mono text-xs font-bold text-[var(--background)] transition-transform duration-300 group-hover:rotate-12">
              {siteConfig.initials}
            </span>
            <span className="hidden text-xs font-semibold uppercase tracking-[0.16em] sm:block">
              {siteConfig.name}
            </span>
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-7 lg:flex">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link text-xs text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="hidden h-9 items-center gap-2 rounded-full border border-[var(--line-strong)] px-3 text-[var(--muted)] transition-colors hover:border-[var(--foreground)] hover:text-[var(--foreground)] sm:flex"
              onClick={() => setCommandOpen(true)}
              aria-label="Ouvrir la palette de commandes"
            >
              <Search size={14} />
              <span className="font-mono text-[10px]">⌘ K</span>
            </button>
            <ThemeToggle />
            <Link href="/#contact" className="button-primary ml-1 hidden !min-h-9 !px-4 !text-[11px] md:inline-flex">
              Me contacter
            </Link>
            <button
              type="button"
              className="icon-button lg:hidden"
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((current) => !current)}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            className="fixed inset-x-3 top-20 z-40 rounded-2xl border border-[var(--line-strong)] bg-[var(--surface)] p-4 shadow-2xl backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            <nav aria-label="Navigation mobile" className="flex flex-col">
              {siteConfig.navigation.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between border-b border-[var(--line)] py-4 text-lg"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                  <span className="font-mono text-[10px] text-[var(--muted)]">0{index + 1}</span>
                </Link>
              ))}
              <Link
                href="/#contact"
                className="flex items-center justify-between py-4 text-lg"
                onClick={() => setMobileOpen(false)}
              >
                Contact <span>↗</span>
              </Link>
              <button
                type="button"
                className="mt-2 flex items-center gap-2 rounded-xl bg-[var(--surface-hover)] px-4 py-3 text-left text-sm"
                onClick={() => {
                  setMobileOpen(false);
                  setCommandOpen(true);
                }}
              >
                <Search size={16} /> Recherche rapide
                <span className="ml-auto font-mono text-[10px] text-[var(--muted)]">⌘ K</span>
              </button>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <CommandMenu
        open={commandOpen}
        onOpenChange={setCommandOpen}
        projects={projects}
      />
    </>
  );
}

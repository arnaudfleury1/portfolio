'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileText, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';

export type CommandProject = {
  slug: string;
  title: string;
  category: string;
};

type CommandItem = {
  label: string;
  hint: string;
  href: string;
  type: 'Section' | 'Projet';
};

type CommandMenuProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projects: CommandProject[];
};

export function CommandMenu({ open, onOpenChange, projects }: CommandMenuProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const items = useMemo<CommandItem[]>(
    () => [
      ...[...siteConfig.navigation, { label: 'Contact', href: '/#contact' }].map(
        (item) => ({
          label: item.label,
          hint: 'Navigation',
          href: item.href,
          type: 'Section' as const,
        }),
      ),
      ...projects.map((project) => ({
        label: project.title,
        hint: project.category,
        href: `/projets/${project.slug}`,
        type: 'Projet' as const,
      })),
    ],
    [projects],
  );

  const filteredItems = items.filter((item) =>
    `${item.label} ${item.hint}`.toLowerCase().includes(query.toLowerCase().trim()),
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenChange(!open);
      }
      if (event.key === 'Escape' && open) onOpenChange(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const selectItem = (item: CommandItem) => {
    onOpenChange(false);
    router.push(item.href);
  };

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((current) =>
        filteredItems.length ? (current + 1) % filteredItems.length : 0,
      );
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((current) =>
        filteredItems.length
          ? (current - 1 + filteredItems.length) % filteredItems.length
          : 0,
      );
    }
    if (event.key === 'Enter' && filteredItems[activeIndex]) {
      event.preventDefault();
      selectItem(filteredItems[activeIndex]);
    }
    if (event.key === 'Tab' && dialogRef.current) {
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>('input, button');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[110] flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onOpenChange(false)}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Palette de commandes"
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--surface)] shadow-2xl"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[var(--line)] px-5">
              <Search size={19} className="text-[var(--muted)]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={onInputKeyDown}
                placeholder="Aller à une section ou ouvrir un projet…"
                aria-label="Rechercher une page ou un projet"
                aria-controls="command-results"
                aria-activedescendant={
                  filteredItems[activeIndex] ? `command-item-${activeIndex}` : undefined
                }
                className="h-16 flex-1 bg-transparent text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--muted)]"
              />
              <kbd className="rounded border border-[var(--line-strong)] px-2 py-1 font-mono text-[10px] text-[var(--muted)]">
                ESC
              </kbd>
            </div>
            <div id="command-results" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {filteredItems.length ? (
                filteredItems.map((item, index) => (
                  <button
                    id={`command-item-${index}`}
                    key={item.href}
                    type="button"
                    role="option"
                    aria-selected={index === activeIndex}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors',
                      index === activeIndex
                        ? 'bg-[var(--foreground)] text-[var(--background)]'
                        : 'text-[var(--foreground)] hover:bg-[var(--surface-hover)]',
                    )}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => selectItem(item)}
                  >
                    {item.type === 'Projet' ? <FileText size={17} /> : <Search size={17} />}
                    <span className="flex-1 text-sm font-medium">{item.label}</span>
                    <span
                      className={cn(
                        'font-mono text-[10px] uppercase tracking-wider',
                        index === activeIndex ? 'opacity-70' : 'text-[var(--muted)]',
                      )}
                    >
                      {item.hint}
                    </span>
                    <ArrowUpRight size={15} />
                  </button>
                ))
              ) : (
                <p className="px-4 py-10 text-center text-sm text-[var(--muted)]">
                  Aucun résultat pour « {query} ».
                </p>
              )}
            </div>
            <div className="flex items-center justify-between border-t border-[var(--line)] px-5 py-3 font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
              <span>↑↓ Naviguer · ↵ Ouvrir</span>
              <span>AF / Menu</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

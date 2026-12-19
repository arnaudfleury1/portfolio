'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { ProjectMeta } from '@/lib/projects';
import { cn, filterByCategory, formatIndex } from '@/lib/utils';

const filters = ['Tous', 'Expérience', 'Produit', 'Identité'];

export function ProjectsGrid({ projects }: { projects: ProjectMeta[] }) {
  const [filter, setFilter] = useState('Tous');
  const reduceMotion = useReducedMotion();
  const filteredProjects = filterByCategory(projects, filter);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-5">
        <div role="group" aria-label="Filtrer les projets" className="flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={cn(
                'rounded-full border px-4 py-2 text-xs transition-all',
                filter === item
                  ? 'border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]'
                  : 'border-[var(--line-strong)] text-[var(--muted)] hover:border-[var(--foreground)] hover:text-[var(--foreground)]',
              )}
            >
              {item}
            </button>
          ))}
        </div>
        <span aria-live="polite" className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
          {String(filteredProjects.length).padStart(2, '0')} projet{filteredProjects.length > 1 ? 's' : ''}
        </span>
      </div>

      <motion.div layout className="grid grid-cols-1 gap-x-5 gap-y-12 lg:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.article
              layout
              key={project.slug}
              className={cn(
                'group lg:col-span-5',
                index % 4 === 0 || index % 4 === 3 ? 'lg:col-span-7' : 'lg:col-span-5',
              )}
              initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: reduceMotion ? 0 : 0.45 }}
            >
              <Link href={`/projets/${project.slug}`} className="block" aria-label={`Découvrir le projet ${project.title}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
                  <Image
                    src={project.cover}
                    alt={`Direction visuelle du projet ${project.title}`}
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10 opacity-60 transition-opacity group-hover:opacity-30" />
                  <div className="absolute left-4 top-4 flex gap-2">
                    <span className="rounded-full border border-white/20 bg-black/35 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-white backdrop-blur-md">
                      {project.category}
                    </span>
                    <span className="rounded-full border border-white/20 bg-black/35 px-3 py-1.5 font-mono text-[9px] text-white backdrop-blur-md">
                      {project.year}
                    </span>
                  </div>
                  <span className="absolute bottom-4 right-4 grid h-12 w-12 translate-y-2 place-items-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
                <div className="mt-5 flex items-start gap-4">
                  <span className="mt-1 font-mono text-[10px] text-[var(--muted)]">{formatIndex(index)}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-2xl font-medium tracking-[-0.045em] sm:text-3xl">{project.title}</h3>
                      <ArrowUpRight size={20} className="shrink-0 text-[var(--muted)] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--foreground)]" />
                    </div>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--muted)]">{project.description}</p>
                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[9px] uppercase tracking-wider text-[var(--muted)]">
                      {project.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

import type { Metadata } from 'next';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Reveal } from '@/components/reveal';
import { getAdjacentProjects, getAllProjects, getProject } from '@/lib/projects';
import { siteConfig } from '@/lib/site';

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: 'Projet introuvable' };

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      type: 'article',
      url: `${siteConfig.url}/projets/${project.slug}`,
      title: `${project.title} — ${siteConfig.name}`,
      description: project.description,
      images: [{ url: project.cover, width: 1200, height: 900, alt: project.title }],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(slug);
  const readingTime = Math.max(1, Math.ceil(project.content.split(/\s+/).length / 220));

  return (
    <article>
      <header
        className="relative overflow-hidden border-b border-[var(--line)] pb-16 pt-32 sm:pb-20 sm:pt-40"
        style={{ background: `radial-gradient(circle at 85% 15%, ${project.accent}24, transparent 42%)` }}
      >
        <div className="site-container">
          <Reveal>
            <Link href="/#projets" className="group mb-12 inline-flex items-center gap-2 text-xs text-[var(--muted)] transition-colors hover:text-[var(--foreground)]">
              <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
              Tous les projets
            </Link>
            <div className="mb-6 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
              <span style={{ color: project.accent }}>{project.category}</span>
              <span className="h-px w-8 bg-[var(--line-strong)]" />
              <span>{project.year}</span>
              <span>·</span>
              <span>{readingTime} min de lecture</span>
            </div>
            <h1 className="text-[clamp(4.5rem,13vw,11rem)] font-medium leading-[0.82] tracking-[-0.075em]">
              {project.title}<span style={{ color: project.accent }}>.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
              {project.description}
            </p>
          </Reveal>
        </div>
      </header>

      <div className="site-container py-8 sm:py-12">
        <Reveal y={24}>
          <div className="relative aspect-[4/3] max-h-[850px] w-full overflow-hidden rounded-2xl border border-[var(--line-strong)] sm:aspect-[16/9]">
            <Image
              src={project.cover}
              alt={`Aperçu du projet ${project.title}`}
              fill
              priority
              unoptimized
              sizes="(max-width: 1536px) 100vw, 1536px"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>

      <div className="site-container grid gap-12 py-16 sm:py-24 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <div className="top-28 grid grid-cols-2 gap-8 border-t border-[var(--line-strong)] pt-6 lg:sticky lg:grid-cols-1">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">Rôle</p>
              <p className="mt-2 text-sm leading-6">{project.role}</p>
            </div>
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">Timeline</p>
              <p className="mt-2 text-sm">{project.timeline}</p>
            </div>
            <div className="col-span-2 lg:col-span-1">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">Technologies</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-[var(--line-strong)] px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </aside>
        <Reveal className="lg:col-span-8 lg:col-start-5" y={24}>
          <div className="mdx-content max-w-3xl">
            <MDXRemote source={project.content} />
          </div>
        </Reveal>
      </div>

      <nav aria-label="Navigation entre les projets" className="site-container grid gap-4 border-t border-[var(--line)] py-10 sm:grid-cols-2">
        {previous ? (
          <Link href={`/projets/${previous.slug}`} className="group rounded-2xl border border-[var(--line)] p-6 transition-colors hover:border-[var(--line-strong)]">
            <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-[var(--muted)]"><ArrowLeft size={13} className="transition-transform group-hover:-translate-x-1" /> Projet précédent</span>
            <span className="mt-4 block text-2xl font-medium tracking-[-0.04em]">{previous.title}</span>
          </Link>
        ) : <span className="hidden sm:block" />}
        {next ? (
          <Link href={`/projets/${next.slug}`} className="group rounded-2xl border border-[var(--line)] p-6 text-right transition-colors hover:border-[var(--line-strong)]">
            <span className="flex items-center justify-end gap-2 font-mono text-[9px] uppercase tracking-wider text-[var(--muted)]">Projet suivant <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" /></span>
            <span className="mt-4 block text-2xl font-medium tracking-[-0.04em]">{next.title}</span>
          </Link>
        ) : null}
      </nav>

      <section className="border-t border-[var(--line)] bg-[var(--surface-soft)] py-20 text-center sm:py-28">
        <div className="site-container flex flex-col items-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">Un projet similaire en tête ?</p>
          <h2 className="serif mt-5 text-[clamp(3rem,7vw,6rem)] italic leading-none tracking-[-0.04em]">Créons quelque chose de singulier.</h2>
          <Link href="/#contact" className="button-primary mt-8">Discutons de votre projet <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </article>
  );
}

import type { Metadata } from 'next';
import { ProjectsGrid } from '@/components/projects-grid';
import { Reveal } from '@/components/reveal';
import { getAllProjects } from '@/lib/projects';

export const metadata: Metadata = {
  title: 'Projets',
  description: 'Une sélection de produits digitaux, identités et expériences interactives.',
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <section className="site-container pb-28 pt-36 sm:pt-44">
      <Reveal className="mb-16">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-strong)]">Archives / {projects.length} projets</p>
        <h1 className="mt-6 text-[clamp(4rem,11vw,9rem)] font-medium leading-[0.85] tracking-[-0.07em]">
          Tous les <span className="serif font-normal italic text-[var(--muted)]">projets.</span>
        </h1>
      </Reveal>
      <ProjectsGrid projects={projects} />
    </section>
  );
}

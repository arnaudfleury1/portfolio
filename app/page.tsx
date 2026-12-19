import { About } from '@/components/about';
import { Contact } from '@/components/contact';
import { Expertise } from '@/components/expertise';
import { Hero } from '@/components/hero';
import { Marquee } from '@/components/marquee';
import { Process } from '@/components/process';
import { ProjectsGrid } from '@/components/projects-grid';
import { SectionHeading } from '@/components/section-heading';
import { getAllProjects } from '@/lib/projects';

export default function Home() {
  const projects = getAllProjects();

  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Expertise />
      <section id="projets" className="section-space scroll-mt-20">
        <div className="site-container">
          <SectionHeading
            index="03"
            eyebrow="Projets sélectionnés"
            title={
              <>
                Le travail parle.
                <span className="serif block font-normal italic text-[var(--accent-strong)]">Les détails aussi.</span>
              </>
            }
            description="Une sélection de produits, d’identités et d’expériences concevus comme des touts cohérents."
          />
          <ProjectsGrid projects={projects} />
        </div>
      </section>
      <Process />
      <Contact />
    </>
  );
}

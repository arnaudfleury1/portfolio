import { Boxes, Gauge, PenTool, Sparkles } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';

export function Expertise() {
  return (
    <section id="expertise" className="section-space scroll-mt-20 border-y border-[var(--line)] bg-[var(--surface-soft)]">
      <div className="site-container">
        <SectionHeading
          index="02"
          eyebrow="Expertise"
          title={
            <>
              Du pixel au prototype,
              <span className="serif block font-normal italic text-[var(--accent-strong)]">sans angle mort.</span>
            </>
          }
          description="Quatre disciplines, une même exigence : créer des choses belles qui fonctionnent réellement."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <article className="expert-card group min-h-[360px] lg:col-span-7">
              <div className="relative z-10 max-w-sm">
                <Boxes className="mb-8 text-[var(--accent-strong)]" size={28} />
                <h3 className="mb-3 text-2xl font-medium tracking-[-0.04em]">Développement créatif</h3>
                <p className="text-sm leading-6 text-[var(--muted)]">
                  Des expériences WebGL et des interfaces reactives, optimisées pour rester fluides sur de vrais appareils.
                </p>
              </div>
              <div className="code-window absolute bottom-0 right-0 w-[88%] translate-y-8 rounded-t-2xl border border-[var(--line-strong)] bg-[#111217] p-5 font-mono text-[11px] leading-6 text-[#c7c9d9] shadow-2xl transition-transform duration-500 group-hover:translate-y-4 sm:w-[70%]">
                <div className="mb-4 flex gap-1.5"><span className="h-2 w-2 rounded-full bg-[#ff7a70]" /><span className="h-2 w-2 rounded-full bg-[#ffd166]" /><span className="h-2 w-2 rounded-full bg-[#c8ff5a]" /></div>
                <p><span className="text-[#b8a7ff]">const</span> experience = <span className="text-[#b8a7ff]">await</span> create({'{'}</p>
                <p className="pl-4">idea: <span className="text-[#c8ff5a]">&apos;ambitious&apos;</span>,</p>
                <p className="pl-4">details: <span className="text-[#c8ff5a]">&apos;obsessive&apos;</span>,</p>
                <p className="pl-4">performance: <span className="text-[#67e8f9]">true</span></p>
                <p>{'}'});</p>
              </div>
            </article>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.08}>
            <article className="expert-card group min-h-[360px] overflow-hidden">
              <PenTool className="mb-8 text-[var(--accent-strong)]" size={28} />
              <h3 className="mb-3 text-2xl font-medium tracking-[-0.04em]">Interfaces produit</h3>
              <p className="relative z-10 max-w-xs text-sm leading-6 text-[var(--muted)]">
                Des parcours clairs, des composants robustes et une attention obsessionnelle aux états réels.
              </p>
              <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full border border-[var(--line-strong)] transition-transform duration-700 group-hover:scale-110">
                <div className="absolute inset-8 rounded-full border border-[var(--line-strong)]" />
                <div className="absolute inset-16 rounded-full border border-[var(--line-strong)]" />
                <div className="absolute inset-24 rounded-full bg-[var(--accent)]" />
              </div>
            </article>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.04}>
            <article className="expert-card group min-h-[340px]">
              <Sparkles className="mb-8 text-[var(--accent-strong)]" size={28} />
              <h3 className="mb-3 text-2xl font-medium tracking-[-0.04em]">Design systems</h3>
              <p className="max-w-xs text-sm leading-6 text-[var(--muted)]">
                Des fondations documentées qui permettent aux équipes d’aller vite sans uniforme.
              </p>
              <div className="absolute bottom-7 left-7 right-7 flex h-16 overflow-hidden rounded-full border border-[var(--line-strong)]">
                <span className="flex-1 bg-[#c8ff5a] transition-all duration-500 group-hover:flex-[1.4]" />
                <span className="flex-1 bg-[#b8a7ff] transition-all duration-500 group-hover:flex-[0.7]" />
                <span className="flex-1 bg-[#ff9b71] transition-all duration-500 group-hover:flex-[1.2]" />
                <span className="flex-1 bg-[#67e8f9] transition-all duration-500 group-hover:flex-[0.8]" />
              </div>
            </article>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <article className="expert-card group min-h-[340px]">
              <Gauge className="mb-8 text-[var(--accent-strong)]" size={28} />
              <h3 className="mb-3 text-2xl font-medium tracking-[-0.04em]">Motion & performance</h3>
              <p className="relative z-10 max-w-sm text-sm leading-6 text-[var(--muted)]">
                Le mouvement guide, explique et émerveille. Il respecte toujours l’utilisateur et son appareil.
              </p>
              <svg aria-hidden="true" className="absolute bottom-8 right-8 h-24 w-1/2 overflow-visible" viewBox="0 0 400 100" fill="none">
                <path d="M0 90C90 90 70 10 160 10C250 10 230 90 400 20" stroke="var(--line-strong)" strokeWidth="2" strokeDasharray="5 7" />
                <circle cx="160" cy="10" r="12" fill="var(--accent)" className="transition-transform duration-500 group-hover:translate-x-24 group-hover:translate-y-16" />
                <circle cx="160" cy="10" r="24" stroke="var(--accent-strong)" strokeOpacity="0.35" />
              </svg>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

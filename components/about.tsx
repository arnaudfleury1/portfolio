import { ArrowDownRight } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';

const stats = [
  { value: '06', label: 'années à explorer le web' },
  { value: '24', label: 'produits et expériences livrés' },
  { value: '12', label: 'collaborations internationales' },
];

export function About() {
  return (
    <section id="a-propos" className="section-space scroll-mt-20">
      <div className="site-container">
        <SectionHeading
          index="01"
          eyebrow="À propos"
          title={
            <>
              Des idées ambitieuses.
              <span className="serif block font-normal italic text-[var(--muted)]">
                Des expériences évidentes.
              </span>
            </>
          }
          description="Un profil hybride entre design et ingénierie, pour garder la vision et le détail sous le même toit."
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <div className="about-visual relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-3xl border border-[var(--line-strong)] bg-[var(--surface)]">
              <div className="absolute left-6 top-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                Profil / 2026
              </div>
              <div className="absolute right-6 top-6 h-2 w-2 rounded-full bg-[var(--accent-strong)]" />
              <div className="orbit-ring absolute h-64 w-64 rounded-full border border-[var(--line-strong)]" />
              <div className="orbit-ring absolute h-80 w-80 rounded-full border border-[var(--line)]" />
              <div className="serif relative z-10 text-[9rem] italic leading-none tracking-[-0.08em] text-[var(--foreground)]">
                AF<span className="text-[var(--accent-strong)]">*</span>
              </div>
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <p className="max-w-[180px] text-xs leading-5 text-[var(--muted)]">
                  Basé à Paris, disponible partout où les bonnes idées mènent.
                </p>
                <ArrowDownRight size={24} className="text-[var(--accent-strong)]" />
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col justify-between lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              <p className="text-[clamp(1.5rem,2.5vw,2.25rem)] leading-[1.35] tracking-[-0.035em]">
                Je m’appelle Arnaud. Je transforme des problèmes complexes en interfaces{' '}
                <span className="serif italic text-[var(--accent-strong)]">simples, sensibles et utiles.</span>
              </p>
              <div className="mt-8 grid gap-5 text-sm leading-7 text-[var(--muted)] sm:grid-cols-2">
                <p>
                  Mon terrain de jeu se situe entre la direction artistique et le code.
                  J’aime les produits qui ont une personnalité, une voix et une vraie raison d’exister.
                </p>
                <p>
                  Du prototype au design system, je construis des bases durables sans perdre
                  ce petit détail qui rend une expérience inoubliable.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-3 border-y border-[var(--line-strong)]">
              {stats.map((stat, index) => (
                <Reveal key={stat.label} delay={index * 0.08} className="border-r border-[var(--line)] px-3 py-6 last:border-r-0 sm:px-6">
                  <div className="text-3xl font-medium tracking-[-0.05em] sm:text-5xl">{stat.value}</div>
                  <p className="mt-2 text-[10px] leading-4 text-[var(--muted)] sm:text-xs">{stat.label}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

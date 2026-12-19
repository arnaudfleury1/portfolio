import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';

const steps = [
  {
    number: '01',
    title: 'Écouter',
    text: 'Comprendre le contexte, les utilisateurs et ce qui rend le projet vraiment singulier.',
    output: 'Vision & objectifs',
  },
  {
    number: '02',
    title: 'Cadrer',
    text: 'Transformer les ambitions en parcours, prototypes et décisions de design mesurables.',
    output: 'Prototype & direction',
  },
  {
    number: '03',
    title: 'Construire',
    text: 'Développer par itérations courtes, avec des points de contrôle réguliers et du vrai contenu.',
    output: 'Produit fonctionnel',
  },
  {
    number: '04',
    title: 'Polir',
    text: 'Affiner les interactions, tester les cas limites et optimiser chaque milliseconde utile.',
    output: 'Livraison & transmission',
  },
];

export function Process() {
  return (
    <section id="processus" className="section-space scroll-mt-20 border-y border-[var(--line)] bg-[var(--surface-soft)]">
      <div className="site-container">
        <SectionHeading
          index="04"
          eyebrow="Processus"
          title={
            <>
              Un cadre clair.
              <span className="serif block font-normal italic text-[var(--muted)]">Assez de place pour l’instinct.</span>
            </>
          }
          description="Une collaboration transparente, du premier atelier à la mise en ligne — sans tunnel ni grande révélation finale."
        />
        <div className="grid border-t border-[var(--line-strong)] md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal
              key={step.number}
              delay={index * 0.08}
              className="group border-b border-[var(--line)] p-6 md:border-r lg:min-h-[340px] lg:border-b-0 lg:p-7"
            >
              <div className="flex h-full flex-col">
                <span className="font-mono text-[11px] text-[var(--accent-strong)]">/{step.number}</span>
                <h3 className="mt-16 text-3xl font-medium tracking-[-0.05em] transition-transform duration-300 group-hover:translate-x-1">{step.title}</h3>
                <p className="mt-4 text-sm leading-6 text-[var(--muted)]">{step.text}</p>
                <div className="mt-auto pt-10 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  Livrable · <span className="text-[var(--foreground)]">{step.output}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

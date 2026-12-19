import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="site-container flex min-h-[80vh] flex-col items-start justify-center py-32">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">Erreur 404</p>
      <h1 className="mt-6 text-[clamp(4rem,12vw,10rem)] font-medium leading-none tracking-[-0.07em]">
        Hors <span className="serif font-normal italic text-[var(--muted)]">orbite.</span>
      </h1>
      <p className="mt-6 max-w-md text-sm leading-7 text-[var(--muted)]">
        Cette page n’existe pas ou a changé de trajectoire. Revenons à un endroit plus familier.
      </p>
      <Link href="/" className="button-primary mt-8"><ArrowLeft size={16} /> Retour à l’accueil</Link>
    </section>
  );
}

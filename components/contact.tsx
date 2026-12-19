'use client';

import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { MagneticLink } from '@/components/magnetic-link';
import { Reveal } from '@/components/reveal';
import { siteConfig } from '@/lib/site';
import { buildMailto } from '@/lib/utils';

export function Contact() {
  const [status, setStatus] = useState('');

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const values = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      message: String(data.get('message') ?? ''),
    };
    setStatus('Votre logiciel de messagerie va s’ouvrir avec le message prérempli.');
    window.location.href = buildMailto(siteConfig.email, values);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setStatus('Adresse e-mail copiée dans le presse-papiers.');
    } catch {
      setStatus(`Copie impossible. Adresse : ${siteConfig.email}`);
    }
  };

  return (
    <section id="contact" className="section-space relative scroll-mt-20 overflow-hidden">
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-[var(--accent)] opacity-[0.07] blur-[100px]" />
      <div className="site-container relative">
        <Reveal>
          <div className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
            <span className="text-[var(--accent-strong)]">05</span>
            <span className="h-px w-8 bg-[var(--line-strong)]" />
            <span>Contact</span>
          </div>
          <h2 className="max-w-6xl text-[clamp(3.6rem,9vw,8.5rem)] font-medium leading-[0.88] tracking-[-0.07em]">
            Une idée en tête ?
            <span className="serif block font-normal italic text-[var(--accent-strong)]">Faisons-la exister.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5" delay={0.08}>
            <div className="flex h-full flex-col">
              <p className="max-w-md text-base leading-8 text-[var(--muted)]">
                Un produit à repenser, une expérience à imaginer ou simplement une intuition à explorer ?
                Parlez-moi du contexte, même si tout n’est pas encore défini.
              </p>
              <div className="mt-10">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">Écrivez-moi directement</p>
                <MagneticLink
                  href={`mailto:${siteConfig.email}`}
                  className="group inline-flex items-center gap-3 break-all text-xl font-medium tracking-[-0.03em] sm:text-2xl"
                >
                  {siteConfig.email}
                  <ArrowUpRight className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" size={22} />
                </MagneticLink>
                <button type="button" onClick={copyEmail} className="mt-4 flex items-center gap-2 text-xs text-[var(--muted)] transition-colors hover:text-[var(--foreground)]">
                  <Copy size={13} /> Copier l’adresse
                </button>
              </div>
              <div className="mt-auto pt-12">
                <div className="mb-4 flex items-center gap-2 text-xs">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-strong)]" />
                  {siteConfig.availability}
                </div>
                <div className="flex gap-5">
                  {siteConfig.socials.map((social) => (
                    <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="nav-link text-xs text-[var(--muted)] hover:text-[var(--foreground)]">
                      {social.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.16}>
            <form onSubmit={onSubmit} className="rounded-3xl border border-[var(--line-strong)] bg-[var(--surface)] p-6 sm:p-8">
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="form-label">
                  <span>Votre nom</span>
                  <input className="form-input" type="text" name="name" autoComplete="name" placeholder="Camille Martin" required minLength={2} />
                </label>
                <label className="form-label">
                  <span>Votre e-mail</span>
                  <input className="form-input" type="email" name="email" autoComplete="email" placeholder="camille@studio.fr" required />
                </label>
              </div>
              <label className="form-label mt-6">
                <span>Parlez-moi du projet</span>
                <textarea className="form-input min-h-36 resize-y" name="message" placeholder="Le contexte, vos envies, le timing…" required minLength={10} />
              </label>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button type="submit" className="button-primary">
                  Préparer le message <Send size={15} />
                </button>
                <span className="text-[10px] leading-4 text-[var(--muted)]">Aucun envoi automatique.<br />Votre client e-mail prend le relais.</span>
              </div>
              <div aria-live="polite" className="min-h-5">
                {status ? <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-[var(--accent-strong)]"><Check size={14} className="mt-0.5 shrink-0" />{status}</p> : null}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

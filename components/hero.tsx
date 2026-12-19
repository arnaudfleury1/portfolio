'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useRef } from 'react';
import { MagneticLink } from '@/components/magnetic-link';
import { siteConfig } from '@/lib/site';

const HeroScene = dynamic(
  () => import('@/components/hero-scene').then((module) => module.HeroScene),
  { ssr: false },
);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 150]);
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -90]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="accueil"
      className="relative flex min-h-[100svh] scroll-mt-24 overflow-hidden border-b border-[var(--line)] pb-8 pt-28"
    >
      <div className="hero-grid absolute inset-0 opacity-60" />
      <motion.div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 w-full opacity-60 md:w-[72%] md:opacity-100"
        style={{ y: sceneY }}
      >
        <HeroScene />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,transparent_0%,var(--background)_78%)] opacity-40" />

      <motion.div
        className="site-container relative z-10 flex flex-1 flex-col justify-between"
        style={{ y: contentY, opacity }}
      >
        <div className="flex flex-1 flex-col justify-center py-10">
          <motion.div
            className="mb-7 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)] sm:text-[11px]"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-strong)] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-strong)]" />
            </span>
            {siteConfig.availability}
          </motion.div>

          <h1 className="relative text-[clamp(4.6rem,14.5vw,13rem)] font-semibold leading-[0.72] tracking-[-0.085em]">
            <span className="block overflow-hidden pb-[0.12em]">
              <motion.span
                className="block"
                initial={reduceMotion ? false : { y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                ARNAUD
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.18em] pl-[8vw]">
              <motion.span
                className="serif block font-normal italic tracking-[-0.055em] text-[var(--accent-strong)]"
                initial={reduceMotion ? false : { y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                Fleury<span className="text-[var(--foreground)]">.</span>
              </motion.span>
            </span>
          </h1>

          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:ml-auto lg:mt-4 lg:w-[72%] lg:grid-cols-[1fr_auto] lg:items-end">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.65 }}
            >
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.12em]">
                {siteConfig.role}
              </p>
              <p className="max-w-md text-sm leading-7 text-[var(--muted)] sm:text-base">
                Je conçois des expériences digitales qui marient rigueur produit,
                expression artistique et technologie — du premier croquis à la dernière interaction.
              </p>
            </motion.div>
            <motion.div
              className="flex flex-wrap gap-3"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.78 }}
            >
              <MagneticLink href="#projets" className="button-primary">
                Voir les projets <ArrowDownRight size={16} />
              </MagneticLink>
              <MagneticLink href="#contact" className="button-secondary">
                Discutons <ArrowUpRight size={16} />
              </MagneticLink>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3 border-t border-[var(--line)] pt-5 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--muted)] sm:text-[10px]"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <a href="#a-propos" className="group flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full border border-[var(--line-strong)] transition-colors group-hover:border-[var(--foreground)]">
              <ArrowDown size={13} className="transition-transform group-hover:translate-y-0.5" />
            </span>
            Scroll pour explorer
          </a>
          <span className="hidden sm:block">Design · Code · Motion</span>
          <span className="ml-auto text-right">{siteConfig.location} · 48.8566° N</span>
        </motion.div>
      </motion.div>
    </section>
  );
}

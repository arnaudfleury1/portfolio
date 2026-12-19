import type { ReactNode } from 'react';
import { Reveal } from '@/components/reveal';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  className?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn('mb-14 md:mb-20', className)}>
      <div className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
        <span className="text-[var(--accent-strong)]">{index}</span>
        <span className="h-px w-8 bg-[var(--line-strong)]" />
        <span>{eyebrow}</span>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.5fr_0.5fr] lg:items-end">
        <h2 className="max-w-4xl text-[clamp(2.6rem,6vw,5.8rem)] font-medium leading-[0.98] tracking-[-0.055em]">
          {title}
        </h2>
        {description ? (
          <p className="max-w-md text-sm leading-7 text-[var(--muted)] lg:justify-self-end">
            {description}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}

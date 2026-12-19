const items = [
  'Creative development',
  'Design engineering',
  'WebGL',
  'Design systems',
  'Motion & interaction',
];

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item, index) => (
        <div key={item} className="flex items-center">
          <span className={index % 2 ? 'serif px-6 text-2xl italic sm:text-3xl' : 'px-6 text-xl font-semibold uppercase tracking-[-0.03em] sm:text-2xl'}>
            {item}
          </span>
          <span className="text-xl">✳</span>
        </div>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div className="relative z-20 overflow-hidden py-2">
      <div className="-rotate-1 scale-[1.02] overflow-hidden border-y border-black/20 bg-[var(--accent)] py-4 text-[var(--accent-ink)] shadow-[0_12px_50px_rgba(0,0,0,0.12)]">
        <div className="marquee-track flex w-max">
          <MarqueeGroup />
          <MarqueeGroup hidden />
        </div>
      </div>
    </div>
  );
}

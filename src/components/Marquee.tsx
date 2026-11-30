type Props = {
  items: string[];
  tone?: "orange" | "forest" | "calcite";
  duration?: number;
  className?: string;
};

const tones = {
  orange: "bg-orange text-forest-deep",
  forest: "bg-forest text-calcite",
  calcite: "bg-calcite-2 text-green",
};

/** Faixa contínua com nomes e granulometrias. Decorativa para leitores de tela (o conteúdo existe nas páginas). */
export function Marquee({ items, tone = "orange", duration = 42, className = "" }: Props) {
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((it, i) => (
        <span key={i} className="flex items-center">
          <span className="t-h2 whitespace-nowrap px-[clamp(1.25rem,2.5vw,2.5rem)] !leading-none">{it}</span>
          <svg viewBox="0 0 20 20" className="size-[clamp(0.9rem,1.6vw,1.4rem)] shrink-0 opacity-70" aria-hidden>
            <path d="M10 0 20 10 10 20 0 10Z" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  );
  return (
    <div
      className={`relative overflow-hidden py-[clamp(1.4rem,2.6vw,2.4rem)] ${tones[tone]} ${className}`}
      aria-hidden
      translate="no"
    >
      <div className="marquee-track flex w-max" style={{ ["--marquee-duration" as string]: `${duration}s` }}>
        {row}
        {row}
      </div>
    </div>
  );
}

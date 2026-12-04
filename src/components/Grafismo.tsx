/**
 * Grafismos da marca usados como textura de fundo. O SVG entra como máscara,
 * então a cor vem do `color`/classe text-* e a opacidade das peças (que preserva
 * os tons do original) se soma à opacidade do elemento.
 */

const shapes = {
  chevrons: { src: "/grafismos/chevrons.svg", ratio: "729.74 / 558.31" },
  blocos: { src: "/grafismos/blocos.svg", ratio: "841.89 / 595.28" },
} as const;

export function Grafismo({ name, className = "" }: { name: keyof typeof shapes; className?: string }) {
  const { src, ratio } = shapes[name];
  const mask = `url(${src}) center / contain no-repeat`;
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute select-none bg-current ${className}`}
      style={{ aspectRatio: ratio, mask, WebkitMask: mask }}
    />
  );
}

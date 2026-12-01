import Image from "next/image";
import type { Packshot as PackshotData } from "@/content/products";

/**
 * Foto real da embalagem (PNG transparente). A sombra usa drop-shadow, então
 * acompanha o contorno do saco. No hover cresce um pouco e a sombra aprofunda.
 *
 * hover="self": reage ao próprio mouse. hover="group": reage ao elemento pai
 * com a classe `group` (ex.: o card inteiro do produto).
 */
export function Packshot({
  shot,
  sizes,
  hover = "self",
  priority,
  className = "",
}: {
  shot: PackshotData;
  sizes: string;
  hover?: "self" | "group";
  priority?: boolean;
  className?: string;
}) {
  const grow =
    hover === "group"
      ? "group-hover:scale-[1.05] group-hover:[filter:drop-shadow(0_30px_34px_rgba(13,38,30,0.26))_drop-shadow(0_6px_9px_rgba(13,38,30,0.14))]"
      : "group-hover/pack:scale-[1.05] group-hover/pack:[filter:drop-shadow(0_30px_34px_rgba(13,38,30,0.26))_drop-shadow(0_6px_9px_rgba(13,38,30,0.14))]";
  return (
    <div className={`group/pack pointer-events-auto ${className}`}>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        priority={priority}
        className={`h-full w-auto max-w-none origin-bottom object-contain transition-[transform,filter] duration-700 ease-[var(--ease-out-expo)] [filter:drop-shadow(0_16px_20px_rgba(13,38,30,0.18))_drop-shadow(0_3px_5px_rgba(13,38,30,0.12))] ${grow}`}
      />
    </div>
  );
}

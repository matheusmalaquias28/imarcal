import Image from "next/image";
import Link from "next/link";
import { productHref, products } from "@/content/products";

/**
 * Embalagens dos produtos no lado direito da hero, em leque com perspectiva 3D
 * e flutuação suave (some com prefers-reduced-motion). Só no desktop.
 */
const layout = [
  { x: "0%", y: "6%", z: -80, ry: 22, h: "62%", delay: "0s" },
  { x: "21%", y: "-2%", z: 40, ry: 10, h: "76%", delay: "-1.6s" },
  { x: "44%", y: "3%", z: 0, ry: -6, h: "68%", delay: "-3.1s" },
  { x: "64%", y: "9%", z: -60, ry: -18, h: "58%", delay: "-4.4s" },
];

export function HeroProducts() {
  const shots = products
    .filter((p) => p.packshots?.length)
    .map((p) => ({ p, shot: p.packshots![0] }))
    .slice(0, layout.length);

  return (
    <div className="hero-in relative hidden h-[min(30rem,50svh)] [perspective:1400px] lg:block" style={{ ["--d" as string]: "450ms" }}>
      {/* sombra de chão comum */}
      <div aria-hidden className="absolute inset-x-[4%] bottom-[4%] h-10 rounded-[50%] bg-black/45 blur-2xl" />
      {shots.map(({ p, shot }, i) => {
        const l = layout[i];
        return (
          <Link
            key={p.slug}
            href={productHref(p.slug)}
            aria-label={p.name}
            className="group/hp absolute bottom-[6%] [transform-style:preserve-3d]"
            style={{ left: l.x, height: l.h, transform: `translate3d(0, ${l.y}, ${l.z}px) rotateY(${l.ry}deg)`, zIndex: 10 + l.z }}
          >
            <div className="hero-float h-full" style={{ animationDelay: l.delay }}>
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                sizes="14vw"
                priority={i < 2}
                className="h-full w-auto max-w-none object-contain transition-transform duration-700 ease-[var(--ease-out-expo)] [filter:drop-shadow(0_28px_30px_rgba(0,0,0,0.45))] group-hover/hp:-translate-y-3 group-hover/hp:scale-[1.04]"
              />
            </div>
          </Link>
        );
      })}
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { Grafismo } from "@/components/Grafismo";
import { ArrowUpRight } from "@/components/Icons";
import { SectionLabel } from "@/components/SectionLabel";
import { portfolioIntro, products, type Product } from "@/content/products";

type Segment = {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  items: Product[];
};

/** Cartão de um segmento: foto, nome grande, produtos e embalagens. Leva ao bloco do segmento em /produtos. */
function SegmentCard({ s, index }: { s: Segment; index: string }) {
  const shots = s.items.flatMap((p) => p.packshots?.slice(0, 1) ?? []).slice(0, 3);
  return (
    <Link
      href={`/produtos#${s.id}`}
      className="group relative isolate flex aspect-[4/5] w-[84vw] shrink-0 snap-start flex-col justify-between overflow-hidden bg-forest p-6 text-calcite sm:w-[60vw] sm:p-8 lg:aspect-[5/4] lg:w-auto lg:p-10"
    >
      <Image
        src={s.image}
        alt={s.imageAlt}
        fill
        sizes="(min-width:1024px) 50vw, 84vw"
        className="-z-20 object-cover transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-105"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep via-forest-deep/55 to-forest-deep/10" aria-hidden />
      <Grafismo name="chevrons" className="-right-[18%] -top-[10%] -z-10 w-[75%] text-mint opacity-[0.12]" />

      <div className="flex items-start justify-between">
        <span className="t-label text-orange">{index}</span>
        <span className="grid size-12 place-items-center rounded-full border border-calcite/30 transition-colors group-hover:border-orange group-hover:bg-orange group-hover:text-forest-deep">
          <ArrowUpRight className="size-5" />
        </span>
      </div>

      {/* Embalagens dos produtos do segmento */}
      {shots.length > 0 && (
        <div className="pointer-events-none absolute bottom-[34%] right-[6%] flex h-[34%] items-end" aria-hidden>
          {shots.map((shot, i) => (
            <Image
              key={shot.src}
              src={shot.src}
              alt=""
              width={shot.width}
              height={shot.height}
              sizes="12vw"
              className="h-full w-auto object-contain transition-transform duration-700 ease-[var(--ease-out-expo)] [filter:drop-shadow(0_18px_22px_rgba(0,0,0,0.35))] group-hover:-translate-y-2"
              style={{ marginLeft: i ? "-14%" : 0, zIndex: shots.length - i, transitionDelay: `${i * 60}ms` }}
            />
          ))}
        </div>
      )}

      <div>
        <h3 className="t-display">{s.name}</h3>
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.9rem] text-mint/85" translate="no">
          {s.items.map((p) => (
            <li key={p.slug}>{p.short}</li>
          ))}
        </ul>
      </div>
    </Link>
  );
}

export function Portfolio() {
  const agro = products.filter((p) => p.segment === "agro");
  const ind = products.filter((p) => p.segment === "industria");
  const micro = ind.find((p) => p.slug === "carbonato-de-calcio-micronizado") ?? ind[0];
  const segments: Segment[] = [
    { id: "agronegocio", name: "Agronegócio", image: agro[0].image, imageAlt: agro[0].imageAlt, items: agro },
    { id: "industria", name: "Indústria", image: micro.image, imageAlt: micro.imageAlt, items: ind },
  ];

  return (
    <section className="section-y bg-calcite">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8" data-reveal>
            <SectionLabel index="03">{portfolioIntro.label}</SectionLabel>
            <h2 className="t-h2 mt-8 max-w-[28ch]">{portfolioIntro.headline}</h2>
          </div>
          <div className="flex flex-col justify-end gap-8 lg:col-span-4" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
            <p className="t-lead text-ink-soft">{portfolioIntro.text}</p>
            <ButtonLink href="/produtos" variant="ghost" className="self-start">
              {portfolioIntro.button}
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* Celular/tablet: carrossel lateral com encaixe; desktop: os dois lado a lado */}
      <div
        className="mt-[clamp(3rem,6vw,5rem)] flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-2 [scrollbar-width:none] lg:mx-auto lg:grid lg:max-w-[1920px] lg:grid-cols-2 lg:gap-6 lg:overflow-visible [&::-webkit-scrollbar]:hidden"
        data-lenis-prevent-touch
      >
        {segments.map((s, i) => (
          <SegmentCard key={s.id} s={s} index={`0${i + 1}`} />
        ))}
      </div>
    </section>
  );
}

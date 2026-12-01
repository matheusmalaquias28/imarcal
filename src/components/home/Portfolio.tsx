import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { ArrowUpRight } from "@/components/Icons";
import { Media } from "@/components/Media";
import { Packshot } from "@/components/product/Packshot";
import { SectionLabel } from "@/components/SectionLabel";
import { portfolioIntro, productHref, products, type Product } from "@/content/products";

function Tile({ p, size, delay = 0 }: { p: Product; size: "lg" | "md"; delay?: number }) {
  const shot = p.packshots?.[0];
  return (
    <Link
      href={productHref(p.slug)}
      className="group flex h-full flex-col"
      data-reveal
      style={{ ["--reveal-delay" as string]: `${delay}ms` }}
    >
      <div className="relative">
        <Media
          src={p.image}
          alt={p.imageAlt}
          slot={`Foto: ${p.name}`}
          sizes={size === "lg" ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, 100vw"}
          className={`w-full ${size === "lg" ? "aspect-[4/5] md:aspect-[16/11]" : "aspect-[4/5]"}`}
          imgClassName="transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
          reveal={false}
        />
        {shot && (
          <Packshot
            shot={shot}
            hover="group"
            sizes={size === "lg" ? "(min-width:1024px) 22vw, 50vw" : "(min-width:1024px) 14vw, 40vw"}
            className={`absolute bottom-[6%] ${size === "lg" ? "left-[8%] h-[70%] md:left-[5%] md:h-[78%]" : "left-[8%] h-[70%]"}`}
          />
        )}
      </div>
      <div className="flex flex-1 flex-col border-b border-green/15 pb-6 pt-5">
        <div className="flex items-start justify-between gap-4">
          <span className="t-label pt-1 text-orange">{p.index}</span>
          <ArrowUpRight className="size-5 text-green transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 group-hover:translate-x-1" />
        </div>
        <h3 className={`${size === "lg" ? "t-h3" : "t-h4"} mt-3 text-ink transition-colors group-hover:text-green`} translate="no">
          {p.name}
        </h3>
        <p className="t-small mt-3 max-w-[44ch] text-ink-soft">{p.summary}</p>
      </div>
    </Link>
  );
}

export function Portfolio() {
  const agro = products.filter((p) => p.segment === "agro");
  const ind = products.filter((p) => p.segment === "industria");
  const micro = ind.find((p) => p.slug === "carbonato-de-calcio-micronizado")!;
  const indRest = ind.filter((p) => p !== micro);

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

        {/* Agronegócio */}
        <div className="mt-[clamp(3.5rem,7vw,6rem)]">
          <SectionLabel>Agronegócio</SectionLabel>
          <div className="mt-6 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-12">
            <div className="md:col-span-2 lg:col-span-6">
              <Tile p={agro[0]} size="lg" />
            </div>
            <div className="lg:col-span-3">
              <Tile p={agro[1]} size="md" delay={100} />
            </div>
            <div className="lg:col-span-3">
              <Tile p={agro[2]} size="md" delay={200} />
            </div>
          </div>
        </div>

        {/* Indústria */}
        <div className="mt-[clamp(3.5rem,6vw,5rem)]">
          <SectionLabel>Indústria</SectionLabel>
          <div className="mt-6 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-12">
            {indRest.map((p, i) => (
              <div key={p.slug} className="lg:col-span-3">
                <Tile p={p} size="md" delay={i * 100} />
              </div>
            ))}
            <Link
              href={productHref(micro.slug)}
              className="group relative isolate flex aspect-[4/5] flex-col md:aspect-auto md:min-h-[28rem] justify-between overflow-hidden bg-forest p-5 text-calcite sm:p-7 md:col-span-2 lg:col-span-6 lg:p-9"
              data-reveal
              style={{ ["--reveal-delay" as string]: "200ms" }}
            >
              <Image
                src={micro.image}
                alt=""
                fill
                sizes="(min-width:1024px) 50vw, 100vw"
                className="-z-10 object-cover opacity-40 mix-blend-luminosity transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep via-forest-deep/50 to-transparent" aria-hidden />
              <div className="flex items-start justify-between">
                <span className="t-label text-orange">{micro.index}</span>
                <span className="grid size-12 place-items-center rounded-full border border-calcite/30 transition-colors group-hover:bg-calcite group-hover:text-forest-deep">
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
              <div>
                <h3 className="t-h2 max-w-[18ch] max-sm:!text-[6.6vw]" translate="no">
                  {micro.name}
                </h3>
                <p className="t-body mt-4 max-w-[46ch] text-mint/85">{micro.summary}</p>
                <p className="t-label mt-6 text-mint/60" translate="no">
                  IMARC 03 · 04 · 05 · Premium · Prime · Fine
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

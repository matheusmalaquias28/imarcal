import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { ArrowUpRight } from "@/components/Icons";
import { Marquee } from "@/components/Marquee";
import { Media } from "@/components/Media";
import { Breadcrumb } from "@/components/product/shared";
import { finalCta } from "@/content/institutional";
import { markets, marketsIntro, type Market } from "@/content/markets";
import { productHref } from "@/content/products";

export const metadata: Metadata = {
  title: "Soluções para diferentes indústrias",
  description: marketsIntro.text,
  alternates: { canonical: "/solucoes" },
};

function ProductLinks({ m, tone = "light" }: { m: Market; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div className="mt-8">
      <p className={`t-label ${dark ? "text-mint/70" : "text-ink-soft"}`}>{m.productsLabel}</p>
      <ul className={`mt-3 border-t ${dark ? "border-mint/15" : "border-green/15"}`}>
        {m.products.map((p) => (
          <li key={p.slug} className={`border-b ${dark ? "border-mint/15" : "border-green/15"}`}>
            <Link
              href={productHref(p.slug)}
              className={`group flex items-center justify-between gap-4 py-3.5 text-[1rem] font-semibold transition-colors ${
                dark ? "text-calcite hover:text-orange" : "text-green hover:text-orange-deep"
              }`}
              translate="no"
            >
              {p.name}
              <ArrowUpRight className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Head({ m, tone = "light" }: { m: Market; tone?: "light" | "dark" }) {
  return (
    <>
      <p className="t-label text-orange">
        {m.index} / {String(markets.length).padStart(2, "0")}
      </p>
      <h2 className="t-h1 mt-5">{m.name}</h2>
      <p className={`t-lead mt-7 max-w-[44ch] ${tone === "dark" ? "text-mint/85" : "text-ink-soft"}`}>{m.text}</p>
    </>
  );
}

export default function SolucoesPage() {
  const [agro, animal, construcao, tintas, plasticos, papel, cosmeticos] = markets;

  return (
    <main data-top="dark">
      {/* Abertura */}
      <section className="relative isolate flex min-h-[88svh] flex-col justify-end overflow-hidden bg-forest-deep text-calcite">
        <Image src="/images/real-plant.webp" alt="Colaborador no pátio de beneficiamento da IMARCAL, com correias transportadoras" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,oklch(0.215_0.04_173/0.7),oklch(0.215_0.04_173/0.35)_40%,oklch(0.215_0.04_173/0.95))]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(95%_75%_at_0%_100%,oklch(0.215_0.04_173/0.78),transparent_72%)]" />
        <div className="wrap pb-12 pt-[calc(var(--header-h)+2rem)]">
          <Breadcrumb items={[{ label: "Soluções" }]} tone="dark" />
          <div className="mt-[16vh] grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-12">
              <p className="t-label hero-in text-orange">{marketsIntro.label}</p>
              <h1 className="t-display hero-in mt-6 max-w-[26ch]" style={{ ["--d" as string]: "100ms" }}>
                {marketsIntro.headline}
              </h1>
            </div>
            <p className="t-lead hero-in text-calcite/85 lg:col-span-5" style={{ ["--d" as string]: "250ms" }}>
              {marketsIntro.text}
            </p>
          </div>
          <nav aria-label="Mercados" className="mt-12 border-t border-calcite/20 pt-6">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-[0.92rem]">
              {markets.map((m) => (
                <li key={m.id}>
                  <a href={`#${m.id}`} className="u-link text-calcite/80 hover:text-calcite">
                    <span className="mr-2 text-orange">{m.index}</span>
                    {m.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* 01 Agronegócio: foto em largura total com bloco de texto sobreposto */}
      <section id={agro.id} className="relative scroll-mt-20">
        <Media src={agro.image} alt={agro.imageAlt} slot="Foto: agronegócio" sizes="100vw" className="aspect-[4/3] w-full sm:aspect-[21/9]" imgClassName="object-[80%_50%]" />
        <div className="wrap relative -mt-24 sm:-mt-40">
          <div className="bg-calcite p-8 sm:p-12 lg:ml-auto lg:w-[min(46rem,60%)]" data-reveal>
            <Head m={agro} />
            <ProductLinks m={agro} />
          </div>
        </div>
      </section>

      {/* 02 Nutrição animal: texto à esquerda, foto alta à direita */}
      <section id={animal.id} className="scroll-mt-20">
        <div className="wrap grid gap-12 py-[var(--section-y)] lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5" data-reveal>
            <Head m={animal} />
            <ProductLinks m={animal} />
          </div>
          <Media src={animal.image} alt={animal.imageAlt} slot="Foto: nutrição animal" sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[4/5] w-full lg:col-span-6 lg:col-start-7" />
        </div>
      </section>

      {/* 03 Construção civil: escuro, foto à esquerda */}
      <section id={construcao.id} className="scroll-mt-20 bg-forest text-calcite">
        <div className="wrap grid gap-12 py-[var(--section-y)] lg:grid-cols-12 lg:items-center">
          <Media src={construcao.image} alt={construcao.imageAlt} slot="Foto: construção civil" sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[5/4] w-full lg:col-span-6" />
          <div className="lg:col-span-5 lg:col-start-8" data-reveal>
            <Head m={construcao} tone="dark" />
            <ProductLinks m={construcao} tone="dark" />
          </div>
        </div>
      </section>

      {/* 04 Tintas e revestimentos: título grande, foto panorâmica, texto em colunas */}
      <section id={tintas.id} className="scroll-mt-20">
        <div className="wrap py-[var(--section-y)]">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-7">
              <p className="t-label text-orange">
                {tintas.index} / {String(markets.length).padStart(2, "0")}
              </p>
              <h2 className="t-display mt-5 !text-[clamp(1.9rem,4.35vw,4.49rem)]">{tintas.name}</h2>
            </div>
            <p className="t-lead text-ink-soft lg:col-span-5">{tintas.text}</p>
          </div>
          <Media src={tintas.image} alt={tintas.imageAlt} slot="Foto: tintas e revestimentos" sizes="100vw" className="mt-12 aspect-[16/9] w-full sm:aspect-[21/8]" />
          <div className="mt-4 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:col-start-7">
              <ProductLinks m={tintas} />
            </div>
          </div>
        </div>
      </section>

      <Marquee items={["Plásticos e polímeros", "Papel e borrachas", "Cosméticos", "Carbonato de Cálcio Natural Micronizado"]} tone="forest" duration={34} />

      {/* 05 a 07: transformação industrial, três colunas com fotos de alturas diferentes */}
      <section className="scroll-mt-20">
        <div className="wrap grid gap-x-8 gap-y-16 py-[var(--section-y)] md:grid-cols-3">
          {[plasticos, papel, cosmeticos].map((m, i) => (
            <article id={m.id} key={m.id} className={`scroll-mt-28 ${i === 1 ? "md:mt-24" : ""}`} data-reveal style={{ ["--reveal-delay" as string]: `${i * 120}ms` }}>
              <Media
                src={m.image}
                alt={m.imageAlt}
                slot={`Foto: ${m.name}`}
                sizes="(min-width:768px) 33vw, 100vw"
                className={`w-full ${i === 1 ? "aspect-[3/4]" : "aspect-[4/5]"}`}
                reveal={false}
              />
              <p className="t-label mt-7 text-orange">
                {m.index} / {String(markets.length).padStart(2, "0")}
              </p>
              <h2 className="t-h2 mt-4 !text-[clamp(1.36rem,2.04vw,2.04rem)]">{m.name}</h2>
              <p className="t-body mt-5 text-ink-soft">{m.text}</p>
              <ProductLinks m={m} />
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        headline={finalCta.headline}
        text={finalCta.text}
        primary={{ label: finalCta.primary, href: "/contato#formulario" }}
        secondary={{ label: finalCta.secondary, href: "/contato" }}
        image="/images/real-loading.webp"
      />
    </main>
  );
}

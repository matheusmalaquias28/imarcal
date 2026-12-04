import type { Metadata } from "next";
import Image from "next/image";
import { Media } from "@/components/Media";
import { SectionLabel } from "@/components/SectionLabel";
import { Packshot } from "@/components/product/Packshot";
import { Breadcrumb, OtherProducts, ProductContact, productTrail } from "@/components/product/shared";
import { productBySlug } from "@/content/products";

const p = productBySlug["im-fill"];

export const metadata: Metadata = {
  title: `${p.name}: corretivo de solo de alta performance`,
  description: p.description[0],
  alternates: { canonical: "/produtos/im-fill" },
};

export default function Page() {
  return (
    <main data-top="dark">
      {/* Abertura em tela cheia: solo corrigido x solo exposto */}
      <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-forest-deep text-calcite">
        <Image src={p.image} alt={p.imageAlt} fill priority sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,oklch(0.215_0.04_173/0.6)_0%,transparent_30%,oklch(0.215_0.04_173/0.4)_55%,oklch(0.215_0.04_173/0.94)_100%)]" />
        <div className="wrap pb-12 pt-[calc(var(--header-h)+2rem)]">
          <Breadcrumb items={productTrail(p)} tone="dark" />
          <div className="mt-[18vh] grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="t-label hero-in text-orange">{p.index} · Agronegócio</p>
              <h1 className="hero-in t-num mt-5 text-[clamp(3.4rem,10.2vw,10.2rem)] !leading-[0.82]" translate="no" style={{ ["--d" as string]: "100ms" }}>
                IM-Fill
              </h1>
            </div>
            <div className="flex items-end gap-6 lg:col-span-5 lg:flex-col lg:items-start lg:justify-self-end lg:gap-10">
              {/* Saco do produto sobre a foto da lavoura */}
              {p.packshots?.[0] && (
                <Packshot
                  shot={p.packshots[0]}
                  priority
                  sizes="(min-width:1024px) 20vw, 30vw"
                  className="hero-in order-2 h-[clamp(9rem,26svh,15rem)] shrink-0 lg:order-none lg:h-[clamp(16rem,38svh,26rem)]"
                />
              )}
              <p className="t-h3 hero-in min-w-0 max-w-[22ch] flex-1 lg:flex-none" style={{ ["--d" as string]: "250ms" }}>
                {p.headline}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Descrição */}
      <section className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel>Descrição</SectionLabel>
            <p className="t-small mt-6 max-w-[30ch] text-ink-soft">{p.summary}</p>
          </div>
          <div className="space-y-7 lg:col-span-7 lg:col-start-6">
            {p.description.map((t, i) => (
              <p key={i} className="t-lead text-ink" data-reveal style={{ ["--reveal-delay" as string]: `${i * 120}ms` }}>
                {t}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais: três colunas sobre verde da marca */}
      <section className="bg-green text-calcite">
        <div className="wrap py-[var(--section-y)]">
          <SectionLabel tone="dark">Diferenciais</SectionLabel>
          <ol className="mt-12 grid gap-px overflow-hidden bg-mint/20 md:grid-cols-3">
            {p.differentials.map((d, i) => (
              <li key={d} className="flex min-h-72 flex-col justify-between bg-green p-7 lg:min-h-96 lg:p-10" data-reveal style={{ ["--reveal-delay" as string]: `${i * 120}ms` }}>
                <span className="t-num text-[clamp(3.4rem,5.95vw,5.95rem)] text-mint/30">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-h2 !text-[clamp(1.22rem,1.9vw,1.97rem)]">{d}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Aplicações */}
      <section className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>Principais aplicações</SectionLabel>
            <Media
              src="/images/agro-tractor.webp"
              alt="Trator preparando o solo antes do plantio"
              slot="Foto: área de cultivo"
              sizes="(min-width:1024px) 38vw, 100vw"
              className="mt-10 aspect-[4/3] w-full"
              imgClassName="object-[80%_50%]"
            />
          </div>
          <ul className="self-end border-t border-green/15 lg:col-span-6 lg:col-start-7">
            {p.applications.map((a, i) => (
              <li key={a} className="flex items-center justify-between gap-6 border-b border-green/15 py-6" data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                <span className="t-h3">{a}</span>
                <span className="t-label shrink-0 text-orange">{String(i + 1).padStart(2, "0")}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProductContact p={p} tone="forest" />
      <OtherProducts current={p} />
    </main>
  );
}

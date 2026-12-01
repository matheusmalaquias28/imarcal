import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";
import { Media } from "@/components/Media";
import { SectionLabel } from "@/components/SectionLabel";
import { Breadcrumb, Bullet, OtherProducts, ProductContact, productTrail } from "@/components/product/shared";
import { PowderField } from "@/components/three/PowderField";
import { industriesServed, micronizadoLines, productBySlug } from "@/content/products";

const p = productBySlug["carbonato-de-calcio-micronizado"];

export const metadata: Metadata = {
  title: p.name,
  description: p.description[0],
  alternates: { canonical: "/produtos/carbonato-de-calcio-micronizado" },
};

export default function Page() {
  return (
    <main data-top="dark">
      {/* Abertura escura com a nuvem de pó em 3D */}
      <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-forest-deep text-calcite">
        <div className="absolute inset-0 -z-10">
          <PowderField />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-1/2 bg-[linear-gradient(90deg,var(--color-forest-deep)_20%,transparent)] lg:block" />
        <div className="wrap flex flex-1 flex-col justify-between gap-16 pb-12 pt-[calc(var(--header-h)+2rem)]">
          <Breadcrumb items={productTrail(p)} tone="dark" />
          <div className="max-w-3xl">
            <p className="t-label hero-in text-orange">{p.index} · Linha de alto desempenho</p>
            <h1 className="t-h1 hero-in mt-6" translate="no" style={{ ["--d" as string]: "100ms" }}>
              {p.name}
            </h1>
            <p className="t-h3 hero-in mt-8 max-w-[28ch] text-mint" style={{ ["--d" as string]: "250ms" }}>
              {p.headline}
            </p>
          </div>
          <p className="hero-in text-[0.9rem] tracking-wide text-mint/60" translate="no" style={{ ["--d" as string]: "400ms" }}>
            {micronizadoLines.join("  ·  ")}
          </p>
        </div>
      </section>

      {/* Descrição */}
      <section className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel>Descrição</SectionLabel>
          </div>
          <div className="space-y-7 lg:col-span-8">
            <p className="t-h2 !text-[clamp(1.44rem,2.4vw,2.4rem)]" data-reveal>
              {p.description[0]}
            </p>
            <div className="grid gap-7 md:grid-cols-2">
              {p.description.slice(1).map((t, i) => (
                <p key={i} className="t-body text-ink-soft" data-reveal style={{ ["--reveal-delay" as string]: `${(i + 1) * 120}ms` }}>
                  {t}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Linhas disponíveis */}
      <section className="bg-forest text-calcite">
        <div className="wrap py-[var(--section-y)]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionLabel tone="dark">Linhas disponíveis</SectionLabel>
            <p className="t-small max-w-sm text-mint/70">{p.cta}</p>
          </div>
          <ul className="mt-10 border-t border-mint/15" translate="no">
            {micronizadoLines.map((l, i) => (
              <li key={l} className="border-b border-mint/15">
                <Link
                  href={`/contato?produto=${p.slug}&linha=${encodeURIComponent(l)}#formulario`}
                  className="group grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-6 transition-colors hover:text-orange sm:py-8"
                >
                  <span className="t-label text-mint/50">{String(i + 1).padStart(2, "0")}</span>
                  <span className="t-h1 !text-[clamp(1.76rem,4.32vw,4.32rem)] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-3">
                    {l}
                  </span>
                  <span className="grid size-12 place-items-center rounded-full border border-mint/25 transition-colors group-hover:border-orange group-hover:bg-orange group-hover:text-forest-deep">
                    <ArrowUpRight className="size-5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Aplicações: etiquetas grandes + colagem */}
      <section className="section-y">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel>Principais aplicações</SectionLabel>
            <ul className="mt-10 flex flex-wrap gap-3">
              {p.applications.map((a, i) => (
                <li
                  key={a}
                  className="rounded-full border border-green/25 px-6 py-3 text-[clamp(1.2rem,1.9vw,1.8rem)] font-semibold tracking-[-0.015em] text-green [font-variation-settings:'wdth'_110]"
                  data-reveal
                  style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}
                >
                  {a.replace(/\.$/, "")}
                </li>
              ))}
            </ul>
            <div className="mt-14 bg-mint-soft p-8">
              <p className="t-label text-green">Indústrias atendidas</p>
              <p className="t-h3 mt-5 first-letter:uppercase">{industriesServed[p.slug]}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <Media src="/images/plastics-pvc.webp" alt="Conexões plásticas de PVC" slot="Foto: polímeros" sizes="25vw" className="col-span-2 aspect-[16/9]" />
            <Media src="/images/paper.webp" alt="Pilha de papel em máquina industrial" slot="Foto: papel" sizes="25vw" className="aspect-square" />
            <Media src="/images/cosmetics-makeup.webp" alt="Maquiagens, pós compactos e bases sobre mesa clara" slot="Foto: cosméticos" sizes="25vw" className="aspect-square" />
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="pb-[var(--section-y)]">
        <div className="wrap">
          <SectionLabel>Diferenciais</SectionLabel>
          <ul className="mt-10 grid gap-px overflow-hidden border border-green/15 bg-green/15 sm:grid-cols-2 xl:grid-cols-5 [&>li:last-child]:sm:col-span-2 [&>li:last-child]:xl:col-span-1">
            {p.differentials.map((d, i) => (
              <li key={d} className="flex min-h-52 flex-col justify-between gap-6 bg-calcite p-5" data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                <Bullet />
                <span className="text-[1.02rem] font-semibold leading-snug tracking-[-0.01em] [font-variation-settings:'wdth'_104]">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProductContact p={p} />
      <OtherProducts current={p} />
    </main>
  );
}

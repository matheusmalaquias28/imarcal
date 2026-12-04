import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CountUp } from "@/components/CountUp";
import { CtaBand } from "@/components/CtaBand";
import { GranuloCurve } from "@/components/home/GranuloCurve";
import { Timeline } from "@/components/home/History";
import { IsoBadge } from "@/components/home/Quality";
import { ArrowUpRight, statIcons } from "@/components/Icons";
import { Media } from "@/components/Media";
import { SectionLabel } from "@/components/SectionLabel";
import { Breadcrumb } from "@/components/product/shared";
import {
  about,
  finalCta,
  history,
  mvv,
  numbers,
  quality,
  qualityPolicy,
  structure,
  sustainability,
  transparency,
} from "@/content/institutional";

export const metadata: Metadata = {
  title: "Sobre a IMARCAL",
  description: about.text[0],
  alternates: { canonical: "/sobre" },
};

export default function SobrePage() {
  return (
    <main data-top="dark">
      {/* Abertura */}
      <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-forest-deep text-calcite">
        <Image src="/images/real-unit-aerial.webp" alt="Vista aérea da unidade IMARCAL em Vargem Alta, cercada por montanhas e mata" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,oklch(0.215_0.04_173/0.7),oklch(0.215_0.04_173/0.3)_40%,oklch(0.215_0.04_173/0.94))]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(95%_75%_at_0%_100%,oklch(0.215_0.04_173/0.78),transparent_72%)]" />
        <div className="wrap pb-14 pt-[calc(var(--header-h)+2rem)]">
          <Breadcrumb items={[{ label: "A IMARCAL" }]} tone="dark" />
          <p className="t-label hero-in mt-[22vh] text-orange">IMARCAL – Indústria de Mármores e Calcário</p>
          <h1 className="t-display hero-in mt-6 max-w-[20ch]" style={{ ["--d" as string]: "100ms" }}>
            {about.headline}
          </h1>
        </div>
      </section>

      {/* Quem somos */}
      <section className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel>Sobre a IMARCAL</SectionLabel>
          </div>
          <div className="space-y-7 lg:col-span-8">
            <p className="t-h3 !font-medium" data-reveal>
              {about.text[0]}
            </p>
            <div className="grid gap-7 md:grid-cols-2">
              {about.text.slice(1).map((t, i) => (
                <p key={i} className="t-body text-ink-soft" data-reveal style={{ ["--reveal-delay" as string]: `${i * 100}ms` }}>
                  {t}
                </p>
              ))}
            </div>
          </div>
        </div>
        <div className="wrap mt-[clamp(4rem,8vw,7rem)]">
          <p className="t-h1 max-w-[28ch] text-green" data-reveal>
            {about.commitment}
          </p>
        </div>
      </section>

      {/* Números */}
      <section className="bg-forest text-calcite">
        <div className="wrap">
        <ul className="grid gap-px bg-mint/15 lg:grid-cols-2">
          {numbers.items.map((it, i) => {
            const Icon = statIcons[i];
            return (
            <li key={it.label} className="flex items-center justify-between gap-5 bg-forest px-2 py-12 sm:gap-6 sm:px-8">
              <div className="min-w-0">
              <p className="t-num text-[clamp(2.55rem,4.25vw,4.42rem)] text-calcite">
                {it.prefix === "+" && <span className="text-orange">+</span>}
                {it.prefix.startsWith("Desde") && <span className="mr-2 align-[0.9em] text-[0.26em] tracking-normal text-mint/70">Desde</span>}
                <CountUp value={it.value} grouping={it.value === 10000} />
                {it.suffix && <span className="text-[0.5em]">{it.suffix.trim()}</span>}
                {it.unit === "m²" && <span className="ml-1 text-[0.4em]">m²</span>}
              </p>
              {it.unit && it.unit !== "m²" && <p className="t-h4 mt-4">{it.unit}</p>}
              <p className={`text-[0.92rem] text-mint/75 ${it.unit && it.unit !== "m²" ? "mt-1" : "mt-4"}`}>{it.label}</p>
              </div>
              {Icon && <Icon className="size-12 shrink-0 text-orange sm:size-16" />}
            </li>
            );
          })}
        </ul>
        </div>
      </section>

      {/* História */}
      <section id="historia" className="section-y scroll-mt-20">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-9" data-reveal>
              <SectionLabel index="01">{history.label}</SectionLabel>
              <h2 className="t-h2 mt-8 max-w-[30ch]">{history.headline}</h2>
            </div>
          </div>
          <div className="mt-14">
            <Timeline />
          </div>
        </div>
      </section>

      {/* Estrutura */}
      <section id="estrutura" className="scroll-mt-20 bg-forest-deep text-calcite">
        <div className="wrap py-[var(--section-y)]">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6" data-reveal>
              <SectionLabel index="02" tone="dark">
                {structure.label}
              </SectionLabel>
              <h2 className="t-h2 mt-8">{structure.headline}</h2>
            </div>
            <div className="t-body space-y-5 text-mint/85 lg:col-span-5 lg:col-start-8 lg:self-end">
              {structure.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-12">
            <Media src="/images/quarry-terraces.webp" alt="Bancadas de extração em jazida de calcário" slot="Foto: jazida própria" sizes="(min-width:768px) 58vw, 100vw" className="aspect-[16/10] md:col-span-7" />
            <div className="grid gap-4 md:col-span-5">
              <Media src="/images/real-plant.webp" alt="Colaborador no pátio de beneficiamento da IMARCAL, com correias transportadoras" slot="Foto: beneficiamento" sizes="(min-width:768px) 40vw, 100vw" className="aspect-[16/9]" />
              <Media src="/images/real-truck-loading.webp" alt="Caminhão sendo carregado no galpão da unidade industrial IMARCAL" slot="Foto: unidade industrial" sizes="(min-width:768px) 40vw, 100vw" className="aspect-[16/9]" />
            </div>
          </div>
          <ul className="mt-12 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {structure.highlights.map((h, i) => (
              <li key={h} className="flex items-baseline gap-5 border-t border-mint/15 py-6">
                <span className="t-label shrink-0 text-orange">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-h4">{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Qualidade */}
      <section id="qualidade" className="section-y scroll-mt-20">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel index="03">{quality.label}</SectionLabel>
            <h2 className="t-h2 mt-8 max-w-[18ch]">{quality.headline}</h2>
            <div className="t-body mt-8 space-y-5 text-ink-soft">
              {quality.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <GranuloCurve className="mt-12" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Media src="/images/real-lab.webp" alt="Analista do laboratório da IMARCAL realizando titulação" slot="Foto: laboratório / controle" sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/5] w-full" imgClassName="object-[60%_50%]" />
            <IsoBadge className="relative z-10 -mt-16 ml-6 sm:ml-12" />
          </div>
        </div>

        {/* Política da Qualidade */}
        <div id="politica-da-qualidade" className="wrap mt-[clamp(4rem,8vw,7rem)] scroll-mt-28">
          <div className="grid gap-10 border border-green/15 bg-calcite-2/50 p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="t-label text-orange">Documento</p>
              <h2 className="t-h2 mt-5 !text-[clamp(1.36rem,2.04vw,2.04rem)]">{qualityPolicy.title}</h2>
              <p className="t-body mt-6 text-ink-soft">{qualityPolicy.intro}</p>
            </div>
            <div className="t-body space-y-5 text-ink lg:col-span-7 lg:col-start-6">
              {qualityPolicy.document.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Missão, Visão e Valores */}
      <section className="bg-green text-calcite">
        <div className="wrap py-[var(--section-y)]">
          <SectionLabel tone="dark">{mvv.title}</SectionLabel>
          <div className="mt-12 grid gap-px overflow-hidden bg-mint/20 md:grid-cols-2 xl:grid-cols-3 [&>div:last-child]:md:col-span-2 [&>div:last-child]:xl:col-span-1">
            <div className="bg-green p-8 lg:p-10">
              <p className="t-label text-orange">Missão</p>
              <p className="t-h3 mt-6 !font-medium">{mvv.mission}</p>
            </div>
            <div className="bg-green p-8 lg:p-10">
              <p className="t-label text-orange">Visão</p>
              <p className="t-h3 mt-6 !font-medium">{mvv.vision}</p>
            </div>
            <div className="bg-green p-8 lg:p-10">
              <p className="t-label text-orange">Valores</p>
              <ul className="mt-6 space-y-3">
                {mvv.values.map((v) => (
                  <li key={v} className="t-h4 flex gap-3 !font-medium">
                    <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rotate-45 bg-orange" />
                    {v}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Sustentabilidade */}
      <section id="sustentabilidade" className="section-y scroll-mt-20">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center">
          <Media src="/images/quarry-lake.webp" alt="Cava de mineração com lago de águas claras e vegetação ao redor" slot="Foto: sustentabilidade" sizes="(min-width:1024px) 55vw, 100vw" className="aspect-[16/11] w-full lg:col-span-7" />
          <div className="lg:col-span-4 lg:col-start-9" data-reveal>
            <SectionLabel index="04">{sustainability.title}</SectionLabel>
            <p className="t-h3 mt-8 !font-medium">{sustainability.text}</p>
          </div>
        </div>
      </section>

      {/* Transparência */}
      <section className="pb-[var(--section-y)]">
        <div className="wrap">
          <Link href="/sobre/transparencia" className="group grid gap-6 border-y border-green/15 py-10 transition-colors hover:bg-calcite-2/60 sm:grid-cols-12 sm:items-center">
            <p className="t-label text-orange sm:col-span-2">{transparency.title}</p>
            <p className="t-h3 sm:col-span-8">{transparency.text}</p>
            <span className="grid size-14 place-items-center justify-self-start rounded-full border border-green/25 text-green transition-colors group-hover:bg-green group-hover:text-calcite sm:col-span-2 sm:justify-self-end">
              <ArrowUpRight className="size-5" />
            </span>
          </Link>
        </div>
      </section>

      <CtaBand
        headline={finalCta.headline}
        text={finalCta.text}
        primary={{ label: finalCta.primary, href: "/contato#formulario" }}
        secondary={{ label: finalCta.secondary, href: "/contato" }}
      />
    </main>
  );
}


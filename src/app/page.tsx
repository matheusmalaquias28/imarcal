import { CtaBand } from "@/components/CtaBand";
import { History } from "@/components/home/History";
import { Hero } from "@/components/home/Hero";
import { MarketsExplorer } from "@/components/home/Markets";
import { Numbers } from "@/components/home/Numbers";
import { Portfolio } from "@/components/home/Portfolio";
import { Quality } from "@/components/home/Quality";
import { Structure } from "@/components/home/Structure";
import { Marquee } from "@/components/Marquee";
import { SectionLabel } from "@/components/SectionLabel";
import { finalCta } from "@/content/institutional";
import { markets, marketsIntro } from "@/content/markets";
import { micronizadoLines, peneiradoMeshes, processadoMeshes, products } from "@/content/products";

export default function HomePage() {
  const band = [
    ...products.slice(0, 3).map((p) => p.name),
    ...peneiradoMeshes.filter((_, i) => i % 2 === 0),
    "Carbonato de Cálcio Natural",
    ...processadoMeshes.slice(-2),
    ...micronizadoLines.slice(3),
  ];

  return (
    <main data-top="dark">
      <Hero />
      <Numbers />

      <section className="section-y border-t border-green/12 bg-calcite">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7" data-reveal>
              <SectionLabel index="02">{marketsIntro.label}</SectionLabel>
              <h2 className="t-h2 mt-8 max-w-[18ch]">{marketsIntro.headline}</h2>
            </div>
            <p className="t-lead self-end text-ink-soft lg:col-span-5" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
              {marketsIntro.text}
            </p>
          </div>
          <div className="mt-[clamp(3rem,6vw,5rem)]">
            <MarketsExplorer markets={markets} />
          </div>
        </div>
      </section>

      <Marquee items={band} />
      <Portfolio />
      <Structure />
      <Quality />
      <History />
      <CtaBand
        headline={finalCta.headline}
        text={finalCta.text}
        primary={{ label: finalCta.primary, href: "/contato#formulario" }}
        secondary={{ label: finalCta.secondary, href: "/contato" }}
      />
    </main>
  );
}

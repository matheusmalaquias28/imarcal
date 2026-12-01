import type { Metadata } from "next";
import { Media } from "@/components/Media";
import { Packshot } from "@/components/product/Packshot";
import { SectionLabel } from "@/components/SectionLabel";
import { Breadcrumb, OtherProducts, ProductContact, productTrail } from "@/components/product/shared";
import { productBySlug } from "@/content/products";

const p = productBySlug["calcario-agricola"];

export const metadata: Metadata = {
  title: p.name,
  description: p.description[0],
  alternates: { canonical: "/produtos/calcario-agricola" },
};

export default function Page() {
  return (
    <main data-top="light">
      {/* Abertura: texto à esquerda, foto alta sangrando à direita */}
      <section className="relative overflow-hidden pt-[var(--header-h)]">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-0">
          <div className="flex flex-col justify-between gap-14 py-[clamp(3rem,7vw,6rem)] lg:col-span-6 lg:pr-14">
            <Breadcrumb items={productTrail(p)} />
            <div>
              <p className="t-label hero-in text-orange">
                {p.index} · Agronegócio
              </p>
              <h1 className="t-h1 hero-in mt-6" translate="no" style={{ ["--d" as string]: "100ms" }}>
                {p.name}
              </h1>
              <p className="t-h3 hero-in mt-8 max-w-[28ch] text-green" style={{ ["--d" as string]: "220ms" }}>
                {p.headline}
              </p>
            </div>
          </div>
          <div className="relative -mr-[var(--gutter)] lg:col-span-6">
            <Media
              src={p.image}
              alt={p.imageAlt}
              slot="Foto: aplicação de calcário na lavoura"
              priority
              sizes="(min-width:1024px) 50vw, 100vw"
              className="aspect-[4/3] w-full lg:aspect-auto lg:h-[min(56rem,calc(100svh-var(--header-h)))]"
              reveal={false}
            />
            {/* Saco do produto avançando sobre a borda da foto */}
            {p.packshots?.[0] && (
              <Packshot
                shot={p.packshots[0]}
                priority
                sizes="(min-width:1024px) 34vw, 70vw"
                className="hero-in absolute bottom-[4%] left-[2%] z-10 h-[70%] lg:-left-[19%] lg:h-[72%]"
              />
            )}
          </div>
        </div>
      </section>

      {/* Descrição */}
      <section className="section-y">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel>Descrição</SectionLabel>
          </div>
          <div className="space-y-8 lg:col-span-8 lg:col-start-5">
            {p.description.map((t, i) => (
              <p
                key={i}
                className={i === 0 ? "t-h3 !font-medium text-ink" : "t-lead text-ink-soft"}
                data-reveal
                style={{ ["--reveal-delay" as string]: `${i * 120}ms` }}
              >
                {t}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Aplicações: lista grande sobre verde + foto do solo */}
      <section className="bg-forest text-calcite">
        <div className="wrap grid gap-12 py-[var(--section-y)] lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel tone="dark">Principais aplicações</SectionLabel>
            <ol className="mt-10 border-t border-mint/15">
              {p.applications.map((a, i) => (
                <li key={a} className="grid grid-cols-[3.5rem_1fr] items-baseline gap-4 border-b border-mint/15 py-7" data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
                  <span className="t-label text-orange">{String(i + 1).padStart(2, "0")}</span>
                  <span className="t-h3">{a}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <Media
              src="/images/agro-soil-hand.webp"
              alt="Produtor avaliando o solo com as mãos"
              slot="Foto: produtor avaliando o solo"
              sizes="(min-width:1024px) 30vw, 100vw"
              className="aspect-[3/4] w-full"
              imgClassName="object-[30%_50%]"
            />
          </div>
        </div>
      </section>

      {/* Diferencial */}
      <section className="bg-mint">
        <div className="wrap py-[clamp(5rem,10vw,9rem)]">
          <p className="t-label text-green">Diferencial</p>
          <p className="t-h1 mt-8 max-w-[25ch] text-forest-deep" data-reveal>
            {p.differentials[0]}
          </p>
        </div>
      </section>

      <ProductContact p={p} />
      <OtherProducts current={p} />
    </main>
  );
}

import type { Metadata } from "next";
import { Media } from "@/components/Media";
import { Packshot } from "@/components/product/Packshot";
import { SectionLabel } from "@/components/SectionLabel";
import { Breadcrumb, Bullet, OtherProducts, ProductContact, productTrail } from "@/components/product/shared";
import { industriesServed, processadoMeshes, productBySlug } from "@/content/products";

const p = productBySlug["carbonato-de-calcio-processado"];

export const metadata: Metadata = {
  title: p.name,
  description: p.description[0],
  alternates: { canonical: "/produtos/carbonato-de-calcio-processado" },
};

// Espaços sem foto mostram o placeholder com o nome da aplicação
const applicationImages: (string | undefined)[] = ["/images/paint-cans.webp", "/images/wall-texture.webp", "/images/plasterer.webp", undefined, undefined];

export default function Page() {
  return (
    <main data-top="light">
      {/* Abertura: título centralizado + faixa de pó em largura total */}
      <section className="pt-[var(--header-h)]">
        <div className="wrap py-[clamp(2.5rem,5vw,4rem)]">
          <Breadcrumb items={productTrail(p)} />
          <div className="mt-[clamp(3rem,7vw,6rem)] grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="t-h1 hero-in lg:col-span-8" translate="no">
              {p.name}
            </h1>
            <div className="lg:col-span-4">
              <p className="t-label hero-in text-orange">{p.index} · Indústria</p>
              <p className="t-h4 hero-in mt-4 text-green" style={{ ["--d" as string]: "200ms" }}>
                {p.headline}
              </p>
            </div>
          </div>
        </div>
        <div className="relative">
          <Media src={p.image} alt={p.imageAlt} slot="Foto: Carbonato Processado" priority sizes="100vw" className="aspect-[16/9] w-full sm:aspect-[21/8]" reveal={false} />
          {/* Embalagem pousada sobre a faixa de pó */}
          {p.packshots?.[0] && (
            <div className="wrap pointer-events-none absolute inset-x-0 bottom-[6%] flex h-[84%] justify-end">
              <Packshot
                shot={p.packshots[0]}
                priority
                sizes="(min-width:1024px) 18vw, 35vw"
                className="hero-in h-full lg:mr-[6%]"
              />
            </div>
          )}
        </div>
      </section>

      {/* Três moagens */}
      <section className="section-y">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="space-y-7 lg:col-span-6">
            <SectionLabel>Descrição</SectionLabel>
            {p.description.map((t, i) => (
              <p key={i} className={i === 0 ? "t-h3 !font-medium" : "t-lead text-ink-soft"} data-reveal style={{ ["--reveal-delay" as string]: `${i * 120}ms` }}>
                {t}
              </p>
            ))}
          </div>
          <ol className="grid grid-cols-3 items-end gap-4 lg:col-span-5 lg:col-start-8" aria-label="Três processos de moagem">
            {[0, 1, 2].map((k) => (
              <li key={k} className="flex flex-col items-center gap-5" data-reveal style={{ ["--reveal-delay" as string]: `${k * 150}ms` }}>
                <svg viewBox="0 0 100 100" className="w-full text-green" aria-hidden>
                  {Array.from({ length: [6, 22, 70][k] }).map((_, d) => {
                    const count = [6, 22, 70][k];
                    const cols = Math.ceil(Math.sqrt(count));
                    const cell = 100 / cols;
                    const r = cell * [0.42, 0.36, 0.3][k];
                    const x = (d % cols) * cell + cell / 2 + ((d * 37) % 7) - 3;
                    const y = Math.floor(d / cols) * cell + cell / 2 + ((d * 53) % 5) - 2;
                    return <circle key={d} cx={x} cy={y} r={r} fill="currentColor" opacity={0.25 + ((d * 13) % 10) / 14} />;
                  })}
                </svg>
                <span className="t-label text-ink-soft">Moagem {String(k + 1).padStart(2, "0")}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Granulometrias em escala tipográfica: quanto mais fina, menor o número */}
      <section className="bg-calcite-2">
        <div className="wrap py-[var(--section-y)]">
          <SectionLabel>Granulometrias disponíveis</SectionLabel>
          <ul className="mt-12 flex flex-wrap items-baseline gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-6 border-b border-green/15 pb-10" translate="no">
            {processadoMeshes.map((m, i) => (
              <li
                key={m}
                className="t-num text-green"
                style={{ fontSize: `clamp(${3.2 - i * 0.45}rem, ${11 - i * 1.7}vw, ${11 - i * 1.6}rem)` }}
                data-reveal
              >
                {m}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Aplicações com imagens em faixa */}
      <section className="section-y">
        <div className="wrap">
          <SectionLabel>Principais aplicações</SectionLabel>
          <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {p.applications.map((a, i) => (
              <li key={a} data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
                <Media src={applicationImages[i]} alt="" slot={`Foto: ${a.replace(".", "")}`} sizes="(min-width:1024px) 20vw, 50vw" className="aspect-[3/4] w-full" reveal={false} />
                <p className="mt-4 flex items-baseline gap-3">
                  <span className="t-label text-orange">{String(i + 1).padStart(2, "0")}</span>
                  <span className="t-h4">{a}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Diferenciais e indústrias */}
      <section className="bg-forest text-calcite">
        <div className="wrap grid gap-12 py-[var(--section-y)] lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="t-label text-mint">Indústrias atendidas</p>
            <p className="t-h2 mt-6 first-letter:uppercase">{industriesServed[p.slug]}</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="t-label text-mint">Diferenciais</p>
            <ul className="mt-6 border-t border-mint/15">
              {p.differentials.map((d) => (
                <li key={d} className="flex gap-4 border-b border-mint/15 py-5">
                  <Bullet tone="dark" />
                  <span className="t-h4">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ProductContact p={p} tone="orange" />
      <OtherProducts current={p} />
    </main>
  );
}

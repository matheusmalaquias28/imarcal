import type { Metadata } from "next";
import { Media } from "@/components/Media";
import { Packshot } from "@/components/product/Packshot";
import { SectionLabel } from "@/components/SectionLabel";
import { MeshSelector } from "@/components/product/MeshSelector";
import { Breadcrumb, Bullet, OtherProducts, ProductContact, productTrail } from "@/components/product/shared";
import { industriesServed, peneiradoMeshes, productBySlug } from "@/content/products";

const p = productBySlug["carbonato-de-calcio-peneirado"];

export const metadata: Metadata = {
  title: p.name,
  description: p.description[0],
  alternates: { canonical: "/produtos/carbonato-de-calcio-peneirado" },
};

export default function Page() {
  return (
    <main data-top="light">
      {/* Abertura: título + textura quadrada */}
      <section className="pt-[var(--header-h)]">
        <div className="wrap grid gap-12 py-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-12 lg:col-span-7">
            <Breadcrumb items={productTrail(p)} />
            <div>
              <p className="t-label hero-in text-orange">{p.index} · Indústria</p>
              <h1 className="t-h1 hero-in mt-6 max-w-[18ch]" translate="no" style={{ ["--d" as string]: "100ms" }}>
                {p.name}
              </h1>
              <p className="t-h3 hero-in mt-8 max-w-[30ch] text-green" style={{ ["--d" as string]: "220ms" }}>
                {p.headline}
              </p>
            </div>
          </div>
          <div className="relative lg:col-span-5">
            <Media
              src="/images/wall-texture.webp"
              alt="Parede com textura rústica branca"
              slot="Foto: textura rústica aplicada"
              priority
              sizes="(min-width:1024px) 40vw, 100vw"
              className="aspect-square w-full"
              reveal={false}
            />
            {/* As duas embalagens da linha peneirada: IM40 atrás, Carbonato Natural à frente */}
            {p.packshots && (
              <div className="absolute inset-x-0 bottom-[7%] flex h-[80%] items-end justify-center">
                {p.packshots[1] && (
                  <Packshot
                    shot={p.packshots[1]}
                    priority
                    sizes="(min-width:1024px) 16vw, 40vw"
                    className="hero-in relative z-0 -mr-[12%] h-[88%]"
                  />
                )}
                <Packshot
                  shot={p.packshots[0]}
                  priority
                  sizes="(min-width:1024px) 18vw, 45vw"
                  className="hero-in relative z-10 h-full"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Descrição em duas colunas com foto do grão */}
      <section className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <Media
            src={p.image}
            alt={p.imageAlt}
            slot="Foto: grãos do Peneirado"
            sizes="(min-width:1024px) 30vw, 100vw"
            className="aspect-[4/5] w-full lg:col-span-4"
          />
          <div className="flex flex-col justify-end gap-7 lg:col-span-7 lg:col-start-6">
            <SectionLabel>Descrição</SectionLabel>
            {p.description.map((t, i) => (
              <p key={i} className={i === 0 ? "t-h3 !font-medium" : "t-lead text-ink-soft"} data-reveal style={{ ["--reveal-delay" as string]: `${i * 120}ms` }}>
                {t}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Granulometrias interativas */}
      <section className="bg-forest-deep text-calcite">
        <div className="wrap py-[var(--section-y)]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionLabel tone="dark">Granulometrias disponíveis</SectionLabel>
            <p className="text-[0.95rem] tracking-wide text-mint/70" translate="no">
              {peneiradoMeshes.join(" | ")}
            </p>
          </div>
          <div className="mt-12">
            <MeshSelector meshes={peneiradoMeshes} />
          </div>
        </div>
      </section>

      {/* Aplicações em grade numerada */}
      <section className="section-y">
        <div className="wrap">
          <SectionLabel>Principais aplicações</SectionLabel>
          <ol className="mt-10 grid border-l border-t border-green/15 sm:grid-cols-2 lg:grid-cols-3">
            {p.applications.map((a, i) => (
              <li
                key={a}
                className="flex min-h-44 flex-col justify-between gap-8 border-b border-r border-green/15 p-6 sm:p-8"
                data-reveal
                style={{ ["--reveal-delay" as string]: `${(i % 3) * 100}ms` }}
              >
                <span className="t-label text-orange">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-h3">{a}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Diferenciais + indústrias atendidas */}
      <section className="pb-[var(--section-y)]">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel>Diferenciais</SectionLabel>
            <ul className="mt-8 space-y-4">
              {p.differentials.map((d) => (
                <li key={d} className="flex gap-4">
                  <Bullet />
                  <span className="t-h4">{d}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-calcite-2 p-8 sm:p-10 lg:col-span-5 lg:col-start-8">
            <p className="t-label text-green">Indústrias atendidas</p>
            <p className="t-h2 mt-6 !text-[clamp(1.44rem,2.24vw,2.24rem)] first-letter:uppercase">{industriesServed[p.slug]}</p>
          </div>
        </div>
      </section>

      <ProductContact p={p} />
      <OtherProducts current={p} />
    </main>
  );
}

import type { Metadata } from "next";
import { Media } from "@/components/Media";
import { SectionLabel } from "@/components/SectionLabel";
import { Breadcrumb, Bullet, OtherProducts, ProductContact, productTrail } from "@/components/product/shared";
import { nutricalAnimals, productBySlug } from "@/content/products";

const p = productBySlug["im-nutrical"];

export const metadata: Metadata = {
  title: `${p.name}: calcário para nutrição animal`,
  description: p.description[0],
  alternates: { canonical: "/produtos/im-nutrical" },
};

export default function Page() {
  return (
    <main data-top="light">
      {/* Abertura tipográfica sobre tom mineral */}
      <section className="bg-mint-soft pt-[var(--header-h)]">
        <div className="wrap pb-[clamp(3rem,6vw,5rem)] pt-[clamp(2.5rem,5vw,4rem)]">
          <Breadcrumb items={productTrail(p)} />
          <div className="mt-[clamp(3rem,8vw,7rem)] grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="t-label hero-in text-orange">{p.index} · Nutrição animal</p>
              <h1 className="t-display hero-in mt-6 text-green" translate="no" style={{ ["--d" as string]: "100ms" }}>
                {p.name}
              </h1>
            </div>
            <p className="t-h3 hero-in max-w-[25ch] lg:col-span-5" style={{ ["--d" as string]: "250ms" }}>
              {p.headline}
            </p>
          </div>
        </div>

        {/* Indicado para */}
        <div className="wrap pb-[clamp(4rem,8vw,7rem)]">
          <SectionLabel>Indicado para</SectionLabel>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {nutricalAnimals.map((a, i) => (
              <li key={a.name} data-reveal style={{ ["--reveal-delay" as string]: `${i * 120}ms` }}>
                <Media src={a.image} alt={a.alt} slot={`Foto: ${a.name}`} sizes="(min-width:640px) 33vw, 100vw" className="aspect-[3/4] w-full" reveal={false} />
                <p className="t-h2 mt-5 !text-[clamp(1.29rem,2.04vw,2.04rem)]">{a.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Descrição */}
      <section className="section-y">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <p className="t-h2 !text-[clamp(1.22rem,2.18vw,2.18rem)] lg:col-span-7" data-reveal>
            {p.description[0]}
          </p>
          <div className="lg:col-span-4 lg:col-start-9 lg:self-end" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
            <span aria-hidden className="mb-6 block h-px w-16 bg-orange" />
            <p className="t-lead text-ink-soft">{p.description[1]}</p>
          </div>
        </div>
      </section>

      {/* Aplicações x Diferenciais */}
      <section className="pb-[var(--section-y)]">
        <div className="wrap">
        <div className="grid gap-px overflow-hidden border border-green/15 bg-green/15 lg:grid-cols-2">
          {[
            { title: "Principais aplicações", items: p.applications },
            { title: "Diferenciais", items: p.differentials },
          ].map((col, c) => (
            <div key={col.title} className={`${c === 0 ? "bg-calcite" : "bg-forest text-calcite"} p-8 sm:p-12`}>
              <p className={`t-label ${c === 0 ? "text-green" : "text-mint"}`}>{col.title}</p>
              <ul className="mt-8 space-y-5">
                {col.items.map((it) => (
                  <li key={it} className="flex gap-4">
                    <Bullet />
                    <span className="t-h3 !text-[clamp(0.88rem,1.22vw,1.19rem)]">{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        </div>
      </section>

      <ProductContact p={p} tone="green" />
      <OtherProducts current={p} />
    </main>
  );
}

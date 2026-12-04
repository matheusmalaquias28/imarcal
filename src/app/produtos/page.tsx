import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { Media } from "@/components/Media";
import { SectionLabel } from "@/components/SectionLabel";
import { Packshot } from "@/components/product/Packshot";
import { Breadcrumb } from "@/components/product/shared";
import { finalCta } from "@/content/institutional";
import { portfolioIntro, productHref, products } from "@/content/products";

export const metadata: Metadata = {
  title: "Produtos",
  description: portfolioIntro.text,
  alternates: { canonical: "/produtos" },
};

export default function ProdutosPage() {
  const groups = [
    { label: "Agronegócio", items: products.filter((p) => p.segment === "agro") },
    { label: "Indústria", items: products.filter((p) => p.segment === "industria") },
  ];
  return (
    <main data-top="light">
      <section className="pt-[var(--header-h)]">
        <div className="wrap pb-[clamp(3rem,6vw,5rem)] pt-[clamp(2.5rem,5vw,4rem)]">
          <Breadcrumb items={[{ label: "Produtos" }]} />
          <div className="mt-[clamp(3rem,8vw,7rem)] grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-12">
              <p className="t-label hero-in text-orange">{portfolioIntro.label}</p>
              <h1 className="t-display hero-in mt-6 max-w-[26ch]" style={{ ["--d" as string]: "100ms" }}>
                {portfolioIntro.headline}
              </h1>
            </div>
            <p className="t-lead hero-in text-ink-soft lg:col-span-5" style={{ ["--d" as string]: "250ms" }}>
              {portfolioIntro.text}
            </p>
          </div>
          {/* Índice rápido */}
          <ul className="mt-14 flex flex-wrap gap-2" translate="no">
            {products.map((p) => (
              <li key={p.slug}>
                <a href={`#${p.slug}`} className="inline-flex items-center gap-2 rounded-[3px] border border-green/20 px-3.5 py-2 text-[0.88rem] font-medium text-green transition-colors hover:bg-green hover:text-calcite">
                  <span className="text-orange">{p.index}</span> {p.short}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {groups.map((g, gi) => (
        <section key={g.label} id={gi === 0 ? "agronegocio" : "industria"} className={`scroll-mt-16 ${gi === 1 ? "bg-calcite-2/60" : ""}`}>
          <div className="wrap py-[var(--section-y)]">
            <SectionLabel index={`0${gi + 1}`}>{g.label}</SectionLabel>
            <div className="mt-12 space-y-[clamp(4rem,8vw,7rem)]">
              {g.items.map((p, i) => {
                const flip = i % 2 === 1;
                return (
                  <article id={p.slug} key={p.slug} className="grid scroll-mt-28 gap-10 lg:grid-cols-12 lg:items-center">
                    <Link
                      href={productHref(p.slug)}
                      className={`group block lg:col-span-7 ${flip ? "lg:order-2 lg:col-start-6" : ""}`}
                      aria-label={p.name}
                      tabIndex={-1}
                    >
                      <div className="relative">
                        <Media
                          src={p.image}
                          alt={p.imageAlt}
                          slot={`Foto: ${p.name}`}
                          sizes="(min-width:1024px) 58vw, 100vw"
                          className="aspect-[16/10] w-full"
                          imgClassName="transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                        />
                        {/* Embalagem real à esquerda; o segundo saco (quando há) fica atrás do primeiro */}
                        {p.packshots?.[0] && (
                          <div className="absolute bottom-[6%] left-[5%] flex h-[80%] items-end">
                            <Packshot
                              shot={p.packshots[0]}
                              hover="group"
                              sizes="(min-width:1024px) 16vw, 34vw"
                              className="relative z-10 h-full"
                            />
                            {p.packshots[1] && (
                              <Packshot
                                shot={p.packshots[1]}
                                hover="group"
                                sizes="(min-width:1024px) 14vw, 30vw"
                                className="-ml-[9%] h-[88%]"
                              />
                            )}
                          </div>
                        )}
                      </div>
                    </Link>
                    <div className={`lg:col-span-5 ${flip ? "lg:order-1 lg:col-start-1 lg:pr-6" : "lg:pl-6"}`} data-reveal>
                      <p className="t-label text-orange">{p.index}</p>
                      <h2 className="t-h2 mt-5 !text-[clamp(1.36rem,2.45vw,2.45rem)]" translate="no">
                        {p.name}
                      </h2>
                      <p className="t-lead mt-6 text-ink-soft">{p.summary}</p>
                      <ul className="mt-8 border-t border-green/15">
                        {p.applications.slice(0, 3).map((a) => (
                          <li key={a} className="border-b border-green/15 py-3 text-[0.95rem] text-ink">
                            {a}
                          </li>
                        ))}
                      </ul>
                      <ButtonLink href={productHref(p.slug)} variant="solid" className="mt-8">
                        Conheça o produto
                      </ButtonLink>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <CtaBand
        headline={finalCta.headline}
        text={finalCta.text}
        primary={{ label: finalCta.primary, href: "/contato#formulario" }}
        secondary={{ label: finalCta.secondary, href: "/contato" }}
      />
    </main>
  );
}

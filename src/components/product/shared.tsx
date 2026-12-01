import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { ArrowUpRight, WhatsApp } from "@/components/Icons";
import { Packshot } from "@/components/product/Packshot";
import { contacts, whatsappLink } from "@/content/site";
import { productHref, products, type Product } from "@/content/products";

export function Breadcrumb({ items, tone = "light" }: { items: { label: string; href?: string }[]; tone?: "light" | "dark" }) {
  const dim = tone === "dark" ? "text-calcite/60" : "text-ink-soft";
  return (
    <nav aria-label="Você está em" className="text-[0.82rem]">
      <ol className={`flex flex-wrap items-center gap-2 ${dim}`}>
        <li>
          <Link href="/" className="hover:underline">
            Início
          </Link>
        </li>
        {items.map((it) => (
          <li key={it.label} className="flex items-center gap-2">
            <span aria-hidden>/</span>
            {it.href ? (
              <Link href={it.href} className="hover:underline">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className={tone === "dark" ? "text-calcite" : "text-ink"} translate="no">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function productTrail(p: Product) {
  return [{ label: "Produtos", href: "/produtos" }, { label: p.name }];
}

export function salesChannel(p: Product) {
  return p.segment === "agro" ? contacts.agro : contacts.industria;
}

export function productWhatsapp(p: Product) {
  return whatsappLink(
    salesChannel(p).phones[0].tel,
    `Olá! Vim pelo site da IMARCAL e tenho interesse em ${p.name}.`,
  );
}

/** Chamada final de cada produto: copy do CTA + cotação + WhatsApp do time certo. */
export function ProductContact({ p, tone = "forest" }: { p: Product; tone?: "forest" | "green" | "orange" }) {
  const channel = salesChannel(p);
  const bg = tone === "forest" ? "bg-forest text-calcite" : tone === "green" ? "bg-green text-calcite" : "bg-orange text-forest-deep";
  const onOrange = tone === "orange";
  return (
    <section className={`${bg}`}>
      <div className="wrap grid gap-10 py-[clamp(5rem,10vw,9rem)] lg:grid-cols-12">
        <div className="lg:col-span-7" data-reveal>
          <p className={`t-label ${onOrange ? "text-forest-deep/70" : "text-orange"}`}>{channel.title}</p>
          <h2 className="t-h1 mt-6 max-w-[20ch]">{p.cta}</h2>
        </div>
        <div className="flex flex-col justify-end gap-3 lg:col-span-5 lg:pl-8" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
          <ButtonLink href={`/contato?produto=${p.slug}#formulario`} variant={onOrange ? "solid" : "orange"}>
            Solicite uma cotação
          </ButtonLink>
          <ButtonLink
            href={productWhatsapp(p)}
            variant={onOrange ? "ghost" : "ghost-light"}
            icon={<WhatsApp className="size-[1.1rem]" />}
            className={onOrange ? "!border-forest-deep/30 !text-forest-deep hover:!bg-forest-deep hover:!text-calcite" : ""}
          >
            Fale com nosso comercial
          </ButtonLink>
          <p className={`mt-3 text-[0.88rem] ${onOrange ? "text-forest-deep/75" : "text-mint/70"}`}>
            <span className="block">{channel.phones.map((ph) => ph.label).join(" · ")}</span>
            <span className="block">{channel.emails[0]}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/** Demais produtos, para seguir navegando. */
export function OtherProducts({ current }: { current: Product }) {
  const others = products.filter((p) => p.slug !== current.slug);
  return (
    <section className="py-[clamp(4.5rem,8vw,7rem)]">
      <div className="wrap">
        <div className="flex items-end justify-between gap-6">
          <p className="t-label text-green">Nosso portfólio</p>
          <Link href="/produtos" className="u-link text-[0.92rem] font-semibold text-green">
            Conheça todos os produtos
          </Link>
        </div>
        <ul className="mt-8 grid border-t border-green/15 sm:grid-cols-2 lg:grid-cols-5">
          {others.map((p) => (
            <li key={p.slug} className="border-b border-green/15 sm:[&:nth-child(odd)]:border-r lg:border-r lg:[&:nth-child(5)]:border-r-0">
              <Link href={productHref(p.slug)} className="group flex h-full flex-col gap-6 p-5 transition-colors hover:bg-calcite-2">
                <div className="relative aspect-[4/3]">
                  <div className="absolute inset-0 overflow-hidden bg-calcite-2">
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      sizes="(min-width:1024px) 18vw, 50vw"
                      className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-105"
                    />
                  </div>
                  {p.packshots?.[0] && (
                    <Packshot
                      shot={p.packshots[0]}
                      hover="group"
                      sizes="(min-width:1024px) 8vw, 25vw"
                      className="absolute bottom-[7%] left-[7%] h-[78%]"
                    />
                  )}
                </div>
                <div className="mt-auto flex items-end justify-between gap-3">
                  <div>
                    <span className="t-label text-orange">{p.index}</span>
                    <p className="mt-2 text-[0.98rem] font-semibold leading-snug text-ink group-hover:text-green" translate="no">
                      {p.name}
                    </p>
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-green" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Bullet({ tone = "light" }: { tone?: "light" | "dark" }) {
  return <span aria-hidden className={`mt-[0.6em] size-1.5 shrink-0 rotate-45 ${tone === "dark" ? "bg-orange" : "bg-orange"}`} />;
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Plus } from "@/components/Icons";
import type { Market } from "@/content/markets";
import { productHref } from "@/content/products";

/** Lista de mercados com imagem fixa que acompanha o item ativo. */
export function MarketsExplorer({ markets }: { markets: Market[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <ul className="border-t border-green/15 lg:col-span-6">
        {markets.map((m, i) => {
          const open = i === active;
          return (
            <li key={m.id} className="border-b border-green/15" onMouseEnter={() => setActive(i)}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-expanded={open}
                aria-controls={`mercado-${m.id}`}
                className="group flex w-full items-center gap-5 py-5 text-left sm:py-6"
              >
                <span className={`t-label w-7 shrink-0 transition-colors ${open ? "text-orange" : "text-ink-soft"}`}>{m.index}</span>
                <span
                  className={`t-h3 flex-1 transition-colors duration-300 ${open ? "text-green" : "text-ink group-hover:text-green"}`}
                >
                  {m.name}
                </span>
                <Plus
                  className={`size-5 shrink-0 transition-transform duration-500 ease-[var(--ease-out-expo)] ${
                    open ? "rotate-45 text-orange" : "text-ink-soft"
                  }`}
                />
              </button>
              <div
                id={`mercado-${m.id}`}
                className={`grid transition-[grid-template-rows] duration-700 ease-[var(--ease-out-expo)] ${
                  open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="pb-7 pl-12">
                    {/* Imagem no celular */}
                    <div className="relative mb-6 aspect-[16/10] overflow-hidden lg:hidden">
                      <Image src={m.image} alt={m.imageAlt} fill sizes="100vw" className="object-cover" style={{ objectPosition: m.imagePos }} />
                    </div>
                    <p className="t-body max-w-[52ch] text-ink-soft">{m.text}</p>
                    <p className="t-label mt-6 text-ink-soft">{m.productsLabel}</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {m.products.map((p) => (
                        <li key={p.slug}>
                          <Link
                            href={productHref(p.slug)}
                            className="inline-flex items-center gap-2 rounded-[3px] border border-green/25 px-3.5 py-2 text-[0.88rem] font-medium text-green transition-colors hover:border-green hover:bg-green hover:text-calcite"
                            translate="no"
                          >
                            {p.name}
                            <ArrowUpRight className="size-3.5" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="hidden lg:col-span-6 lg:block">
        <div className="sticky top-28">
          <div className="relative aspect-[5/6] overflow-hidden bg-calcite-2">
            {markets.map((m, i) => (
              <Image
                key={m.id}
                src={m.image}
                alt={i === active ? m.imageAlt : ""}
                fill
                sizes="45vw"
                style={{ objectPosition: m.imagePos }}
                className={`object-cover transition-[opacity,transform] duration-[1.1s] ease-[var(--ease-out-expo)] ${
                  i === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
                }`}
              />
            ))}
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-forest-deep/80 to-transparent p-6 pt-24 text-calcite">
              <p className="t-h3">{markets[active].name}</p>
              <p className="t-label text-orange">
                {markets[active].index} / {String(markets.length).padStart(2, "0")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { contacts, nav, whatsappLink } from "@/content/site";
import { productHref, products } from "@/content/products";
import { ArrowUpRight, Chevron, Close, Menu, WhatsApp } from "./Icons";
import { LanguageToggle } from "./LanguageToggle";
import { Logo } from "./Logo";

/** Rotas cujo topo é escuro (vídeo/foto): o header começa transparente com texto claro. */
const DARK_TOP = new Set([
  "/",
  "/produtos/im-fill",
  "/produtos/carbonato-de-calcio-micronizado",
  "/solucoes",
  "/sobre",
]);

type Panel = "A IMARCAL" | "Produtos" | null;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [mobile, setMobile] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const topDark = DARK_TOP.has(pathname);
  const solid = scrolled || !topDark || panel !== null;

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > 260 && y > last + 4) setHidden(true);
      else if (y < last - 4 || y < 260) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPanel(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const lenis = window.__lenis;
    if (mobile) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
  }, [mobile]);

  const close = () => {
    setPanel(null);
    setMobile(false);
  };

  const linkTone = solid ? "text-ink hover:text-green" : "text-calcite/90 hover:text-calcite";

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={() => setPanel(null)}
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-[var(--ease-out-expo)] ${
          hidden && panel === null && !mobile ? "-translate-y-full" : "translate-y-0"
        } ${solid ? "border-b border-green/12 bg-calcite" : "border-b border-transparent bg-transparent"}`}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" onClick={close} aria-label="IMARCAL, página inicial" className="shrink-0">
            <Logo tone={solid ? "dark" : "light"} className="w-[8.6rem] sm:w-[9.6rem]" priority />
          </Link>

          <nav aria-label="Principal" className="hidden h-full items-stretch lg:flex">
            {nav.map((item) => {
              const hasPanel = "children" in item || ("mega" in item && item.mega);
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              if (!hasPanel) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={close}
                    onMouseEnter={() => setPanel(null)}
                    className={`relative flex items-center whitespace-nowrap px-3.5 text-[0.95rem] font-medium transition-colors xl:px-5 ${linkTone}`}
                  >
                    {item.label}
                    {active && <span className="absolute inset-x-4 bottom-6 h-px bg-orange xl:inset-x-5" aria-hidden />}
                  </Link>
                );
              }
              const key = item.label as Panel;
              const isOpen = panel === key;
              return (
                <div key={item.label} className="relative flex" onMouseEnter={() => setPanel(key)}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`panel-${item.href.slice(1)}`}
                    onClick={() => setPanel(isOpen ? null : key)}
                    className={`relative flex items-center gap-1.5 whitespace-nowrap px-3.5 text-[0.95rem] font-medium transition-colors xl:px-5 ${linkTone}`}
                  >
                    {item.label}
                    <Chevron className={`size-3.5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                    {active && <span className="absolute inset-x-4 bottom-6 h-px bg-orange xl:inset-x-5" aria-hidden />}
                  </button>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageToggle tone={solid ? "light" : "dark"} className="hidden sm:flex" />
            <Link
              href="/contato#formulario"
              onClick={close}
              className={`hidden h-10 items-center gap-3 whitespace-nowrap rounded-[3px] pl-4 pr-3 text-[0.88rem] font-semibold transition-colors duration-300 md:flex lg:hidden xl:flex ${
                solid ? "bg-green text-calcite hover:bg-forest" : "bg-calcite text-forest-deep hover:bg-mint"
              }`}
            >
              Solicite uma cotação
              <ArrowUpRight className="size-4" />
            </Link>
            <button
              type="button"
              onClick={() => setMobile(true)}
              aria-label="Abrir menu"
              aria-expanded={mobile}
              className={`grid size-10 place-items-center rounded-[3px] border lg:hidden ${
                solid ? "border-green/20 text-ink" : "border-calcite/30 text-calcite"
              }`}
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>

        {/* Painel: A IMARCAL */}
        <div
          id="panel-sobre"
          hidden={panel !== "A IMARCAL"}
          className="absolute inset-x-0 top-full border-b border-green/12 bg-calcite"
        >
          <div className="wrap grid grid-cols-12 gap-8 py-10">
            <div className="col-span-4">
              <p className="t-label text-orange">A IMARCAL</p>
              <p className="t-h3 mt-5 max-w-sm text-ink">Uma indústria construída para atender diferentes mercados.</p>
            </div>
            <ul className="col-span-4 border-t border-green/12">
              {nav[0].children.map((c) => (
                <li key={c.href} className="border-b border-green/12">
                  <Link
                    href={c.href}
                    onClick={close}
                    className="group flex items-center justify-between py-3.5 text-[1.02rem] font-medium text-ink transition-colors hover:text-green"
                  >
                    {c.label}
                    <ArrowUpRight className="size-4 text-orange opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/sobre" onClick={close} className="group relative col-span-4 block aspect-[16/10] overflow-hidden">
              <Image
                src="/images/real-unit-aerial.webp"
                alt="Vista aérea da unidade IMARCAL em Vargem Alta, cercada por montanhas e mata"
                fill
                sizes="30vw"
                className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-forest-deep/85 px-4 py-3 text-sm font-medium text-calcite">
                Jazida própria.
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
          </div>
        </div>

        {/* Painel: Produtos */}
        <div
          id="panel-produtos"
          hidden={panel !== "Produtos"}
          className="absolute inset-x-0 top-full border-b border-green/12 bg-calcite"
        >
          <div className="wrap grid grid-cols-12 gap-8 py-10">
            {(["agro", "industria"] as const).map((seg) => (
              <div key={seg} className="col-span-4">
                <p className="t-label text-orange">{seg === "agro" ? "Agronegócio" : "Indústria"}</p>
                <ul className="mt-5 border-t border-green/12">
                  {products
                    .filter((p) => p.segment === seg)
                    .map((p) => (
                      <li key={p.slug} className="border-b border-green/12">
                        <Link href={productHref(p.slug)} onClick={close} className="group flex gap-4 py-4">
                          <span className="t-label pt-1.5 text-ink-soft">{p.index}</span>
                          <span>
                            <span className="block text-[1.02rem] font-semibold leading-snug text-ink transition-colors group-hover:text-green" translate="no">
                              {p.name}
                            </span>
                            <span className="t-small mt-1 line-clamp-2 block text-ink-soft">{p.summary}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
            <Link
              href="/produtos"
              onClick={close}
              className="group relative col-span-4 flex min-h-72 flex-col justify-end overflow-hidden bg-forest p-6 text-calcite"
            >
              <Image
                src="/images/powder-white.webp"
                alt=""
                fill
                sizes="30vw"
                className="object-cover opacity-35 mix-blend-luminosity transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-105"
              />
              <span className="relative t-h3">Um portfólio. Diferentes possibilidades.</span>
              <span className="relative mt-5 flex items-center gap-2 text-sm font-semibold">
                Conheça todos os produtos <ArrowUpRight className="size-4" />
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Menu mobile */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col bg-forest-deep text-calcite transition-[opacity,visibility] duration-500 lg:hidden ${
          mobile ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!mobile}
      >
        <div className="wrap flex h-[var(--header-h)] shrink-0 items-center justify-between">
          <Link href="/" onClick={close} aria-label="IMARCAL, página inicial">
            <Logo tone="light" className="w-[8.6rem]" />
          </Link>
          <button
            type="button"
            onClick={() => setMobile(false)}
            aria-label="Fechar menu"
            className="grid size-10 place-items-center rounded-[3px] border border-calcite/30"
          >
            <Close className="size-5" />
          </button>
        </div>
        <div className="wrap flex-1 overflow-y-auto pb-10" data-lenis-prevent>
          <nav aria-label="Menu" className="mt-6">
            <ul>
              {[
                { label: "A IMARCAL", href: "/sobre" },
                { label: "Produtos", href: "/produtos" },
                { label: "Soluções", href: "/solucoes" },
                { label: "Transparência", href: "/sobre/transparencia" },
                { label: "Contato", href: "/contato" },
              ].map((l, i) => (
                <li key={l.href} className="border-b border-mint/15">
                  <Link href={l.href} onClick={close} className="flex items-baseline gap-4 py-4">
                    <span className="t-label text-orange">{String(i + 1).padStart(2, "0")}</span>
                    <span className="t-h2 !text-[1.76rem]">{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="t-label mt-10 text-mint/70">Produtos</p>
          <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={productHref(p.slug)} onClick={close} className="block py-2 text-[1.02rem] text-calcite/85" translate="no">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <LanguageToggle tone="dark" />
            <a
              href={whatsappLink(contacts.geral.phones[0].tel, "Olá! Vim pelo site da IMARCAL e gostaria de atendimento.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 items-center gap-2 rounded-[3px] bg-calcite px-4 text-sm font-semibold text-forest-deep"
            >
              <WhatsApp className="size-4" /> Atendimento geral
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

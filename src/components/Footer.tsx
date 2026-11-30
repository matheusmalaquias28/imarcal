import Link from "next/link";
import { address, contacts, coverage, hours, site, socials, whatsappLink } from "@/content/site";
import { productHref, products } from "@/content/products";
import { ArrowUpRight, socialIcons, WhatsApp } from "./Icons";
import { Logo } from "./Logo";

const YEAR = 2026;

function IsoSeal() {
  return (
    <div className="flex items-center gap-4 border border-mint/20 p-4 pr-6">
      <svg viewBox="0 0 64 64" className="size-14 shrink-0 text-mint" aria-hidden>
        <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="32" cy="32" r="24.5" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="1.5 2.5" />
        <text x="32" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor" style={{ fontVariationSettings: "'wdth' 118" }}>
          ISO
        </text>
        <text x="32" y="43" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#F26E36">
          9001
        </text>
      </svg>
      <div>
        <p className="t-h4 text-calcite">ISO 9001</p>
        <p className="mt-1 max-w-56 text-[0.8rem] leading-snug text-mint/70">
          Sistema de gestão da qualidade certificado nas etapas de produção do carbonato de cálcio natural.
        </p>
      </div>
    </div>
  );
}

function SealSlot({ label }: { label: string }) {
  return (
    <div className="grid min-h-[5.5rem] min-w-40 place-items-center border border-dashed border-mint/25 px-5 text-center">
      <span className="t-label text-mint/45">{label}</span>
    </div>
  );
}

export function Footer() {
  const groups = [contacts.industria, contacts.agro];
  return (
    <footer className="relative overflow-hidden bg-forest-deep text-calcite">
      <div className="wrap pt-[clamp(4.5rem,9vw,8rem)]">
        {/* Topo */}
        <div className="grid gap-10 border-b border-mint/15 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Logo tone="light" className="w-44" />
            <p className="t-h2 mt-10 max-w-[20ch] text-calcite">{site.tagline}</p>
          </div>
          <div className="flex flex-col justify-end gap-6 lg:col-span-5">
            <p className="t-lead max-w-md text-mint/80">
              <strong className="font-semibold text-calcite">{coverage.title}</strong> {coverage.text}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contato#formulario"
                className="group inline-flex h-12 items-center gap-3 rounded-[3px] bg-orange px-5 text-[0.92rem] font-semibold text-forest-deep transition-colors hover:bg-calcite"
              >
                Solicite uma cotação <ArrowUpRight className="size-4" />
              </Link>
              <a
                href={whatsappLink(contacts.geral.phones[0].tel, "Olá! Vim pelo site da IMARCAL e gostaria de atendimento.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-3 rounded-[3px] border border-calcite/30 px-5 text-[0.92rem] font-semibold transition-colors hover:border-calcite hover:bg-calcite hover:text-forest-deep"
              >
                <WhatsApp className="size-4" /> Atendimento geral
              </a>
            </div>
          </div>
        </div>

        {/* Colunas */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-2">
            <p className="t-label text-orange">Navegação</p>
            <ul className="mt-6 space-y-3 text-[0.95rem] text-mint/85">
              {[
                ["Início", "/"],
                ["A IMARCAL", "/sobre"],
                ["Nossa história", "/sobre#historia"],
                ["Estrutura industrial", "/sobre#estrutura"],
                ["Qualidade", "/sobre#qualidade"],
                ["Soluções", "/solucoes"],
                ["Transparência", "/sobre/transparencia"],
                ["Contato", "/contato"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="u-link transition-colors hover:text-calcite">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="t-label text-orange">Produtos</p>
            <ul className="mt-6 space-y-3 text-[0.95rem] text-mint/85">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={productHref(p.slug)} className="u-link transition-colors hover:text-calcite" translate="no">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-9 lg:col-span-4">
            {groups.map((g) => (
              <div key={g.id}>
                <p className="t-label text-orange">{g.title}</p>
                <ul className="mt-4 space-y-1.5 text-[0.95rem]">
                  {g.phones.map((p) => (
                    <li key={p.tel}>
                      <a
                        href={whatsappLink(p.tel)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-calcite transition-colors hover:text-orange"
                      >
                        <WhatsApp className="size-3.5 text-mint/60" /> {p.label}
                      </a>
                    </li>
                  ))}
                  {g.emails.map((e) => (
                    <li key={e}>
                      <a href={`mailto:${e}`} className="u-link text-mint/85 hover:text-calcite">
                        {e}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="t-label text-orange">{contacts.geral.title}</p>
              <ul className="mt-4 space-y-1.5 text-[0.95rem]">
                {contacts.geral.phones.map((p) => (
                  <li key={p.tel}>
                    <a
                      href={whatsappLink(p.tel)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-calcite transition-colors hover:text-orange"
                    >
                      <WhatsApp className="size-3.5 text-mint/60" /> {p.label}
                    </a>
                  </li>
                ))}
                {contacts.geral.landlines.map((p) => (
                  <li key={p.tel}>
                    <a href={`tel:+${p.tel}`} className="u-link text-mint/85 hover:text-calcite">
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-9 lg:col-span-3">
            <div>
              <p className="t-label text-orange">Endereço</p>
              <address className="mt-4 text-[0.95rem] not-italic leading-relaxed text-mint/85">
                {address.street}
                <br />
                {address.district}
                <br />
                {address.city}
                <br />
                {address.zip}
              </address>
              <a
                href={address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-calcite hover:text-orange"
              >
                Abrir no mapa <ArrowUpRight className="size-3.5" />
              </a>
            </div>
            <div>
              <p className="t-label text-orange">Horário de atendimento</p>
              <ul className="mt-4 space-y-1 text-[0.95rem] text-mint/85">
                {hours.map((h) => (
                  <li key={h.days}>
                    <span className="text-calcite">{h.days}:</span> {h.time}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="t-label text-orange">Redes sociais</p>
              <ul className="mt-4 flex gap-2">
                {socials.map((s) => {
                  const Icon = socialIcons[s.name];
                  return (
                    <li key={s.name}>
                      <a
                        href={s.href}
                        aria-label={s.name}
                        className="grid size-11 place-items-center rounded-[3px] border border-mint/20 text-mint transition-colors hover:border-calcite hover:bg-calcite hover:text-forest-deep"
                      >
                        <Icon className="size-[1.1rem]" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* Selos */}
        <div className="flex flex-wrap items-stretch gap-4 border-t border-mint/15 py-10">
          <IsoSeal />
          <SealSlot label="Selo / certificação" />
          <SealSlot label="Selo / certificação" />
          <SealSlot label="Associação setorial" />
        </div>

        {/* Base */}
        <div className="flex flex-col gap-4 border-t border-mint/15 py-8 text-[0.82rem] text-mint/60 md:flex-row md:items-center md:justify-between">
          <p translate="no">
            © {YEAR} {site.legalName}. CNPJ [A CONFIRMAR].
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/sobre#politica-da-qualidade" className="hover:text-calcite">
                Política da Qualidade
              </Link>
            </li>
            <li>
              <Link href="/sobre/transparencia" className="hover:text-calcite">
                Transparência
              </Link>
            </li>
            <li>
              <Link href="/contato" className="hover:text-calcite">
                Contato
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

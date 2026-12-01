import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Clock, Mail, Phone, Pin, WhatsApp } from "@/components/Icons";
import { Media } from "@/components/Media";
import { Breadcrumb } from "@/components/product/shared";
import { contactPage } from "@/content/institutional";
import { address, contacts, coverage, hours, whatsappLink } from "@/content/site";

export const metadata: Metadata = {
  title: "Contato",
  description: contactPage.text,
  alternates: { canonical: "/contato" },
};

export default function ContatoPage() {
  const channels = [contacts.industria, contacts.agro, contacts.geral];
  return (
    <main data-top="light">
      <section className="pt-[var(--header-h)]">
        <div className="wrap pt-[clamp(2.5rem,5vw,4rem)]">
          <Breadcrumb items={[{ label: "Contato" }]} />
          <div className="mt-[clamp(3rem,8vw,6rem)] grid gap-10 lg:grid-cols-12 lg:items-end">
            <h1 className="t-h1 hero-in lg:col-span-8">{contactPage.headline}</h1>
            <p className="t-lead hero-in text-ink-soft lg:col-span-4" style={{ ["--d" as string]: "150ms" }}>
              {contactPage.text}
            </p>
          </div>
        </div>
      </section>

      {/* Canais */}
      <section className="pt-[clamp(3.5rem,7vw,6rem)]">
        <div className="wrap">
        <div className="grid gap-px overflow-hidden border border-green/15 bg-green/15 lg:grid-cols-3">
          {channels.map((c, i) => (
            <article key={c.id} className={`flex flex-col gap-8 p-7 sm:p-9 ${i === 2 ? "bg-forest text-calcite" : "bg-calcite"}`}>
              <div>
                <p className="t-label text-orange">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="t-h3 mt-4">{c.title}</h2>
                {c.subtitle && <p className={`t-small mt-2 ${i === 2 ? "text-mint/75" : "text-ink-soft"}`}>{c.subtitle}</p>}
              </div>
              <div>
                <p className={`t-label ${i === 2 ? "text-mint/70" : "text-ink-soft"}`}>Telefone / WhatsApp</p>
                <ul className="mt-3 space-y-2">
                  {c.phones.map((p) => (
                    <li key={p.tel}>
                      <a
                        href={whatsappLink(p.tel, "Olá! Vim pelo site da IMARCAL.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group inline-flex items-center gap-3 text-[1.15rem] font-semibold tabular-nums transition-colors ${i === 2 ? "hover:text-orange" : "text-green hover:text-orange-deep"}`}
                      >
                        <WhatsApp className="size-4 opacity-70" />
                        {p.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              {"landlines" in c && c.landlines.length > 0 && (
                <div>
                  <p className="t-label text-mint/70">Telefones</p>
                  <ul className="mt-3 space-y-2">
                    {c.landlines.map((p) => (
                      <li key={p.tel}>
                        <a href={`tel:+${p.tel}`} className="inline-flex items-center gap-3 text-[1.15rem] font-semibold tabular-nums hover:text-orange">
                          <Phone className="size-4 opacity-70" />
                          {p.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {c.emails.length > 0 && (
                <div className="mt-auto">
                  <p className={`t-label ${i === 2 ? "text-mint/70" : "text-ink-soft"}`}>{c.emails.length > 1 ? "E-mails" : "E-mail"}</p>
                  <ul className="mt-3 space-y-1.5">
                    {c.emails.map((e) => (
                      <li key={e}>
                        <a href={`mailto:${e}`} className="u-link inline-flex items-center gap-2 text-[0.98rem]">
                          <Mail className="size-4 opacity-60" />
                          {e}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
        </div>
      </section>

      {/* Formulário + endereço */}
      <section id="formulario" className="section-y scroll-mt-20">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="t-h2 max-w-[20ch]">{contactPage.cta}</h2>
            <div className="mt-10">
              <ContactForm />
            </div>
          </div>
          <aside className="space-y-10 lg:col-span-4 lg:col-start-9">
            <Media src="/images/real-team.webp" alt="Equipe da IMARCAL com EPI diante dos estoques de sacos de 50 kg" slot="Foto: fachada / unidade IMARCAL" sizes="(min-width:1024px) 30vw, 100vw" className="aspect-[4/3] w-full" />
            <div>
              <p className="t-label flex items-center gap-2 text-green">
                <Pin className="size-4" /> Endereço
              </p>
              <address className="t-lead mt-4 not-italic">
                {address.street}
                <br />
                {address.district}
                <br />
                {address.city}
                <br />
                {address.zip}
              </address>
              <a href={address.mapsUrl} target="_blank" rel="noopener noreferrer" className="u-link mt-3 inline-block text-[0.95rem] font-semibold text-green">
                Abrir no Google Maps
              </a>
            </div>
            <div>
              <p className="t-label flex items-center gap-2 text-green">
                <Clock className="size-4" /> Horário de atendimento
              </p>
              <ul className="mt-4 space-y-2">
                {hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-6 border-b border-green/15 pb-2 text-[1rem]">
                    <span>{h.days}</span>
                    <span className="font-semibold tabular-nums">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-mint-soft p-7">
              <p className="t-h4">{coverage.title}</p>
              <p className="t-small mt-3 text-ink-soft">{coverage.text}</p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

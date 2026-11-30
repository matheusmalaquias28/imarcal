"use client";

import { useEffect, useState, type FormEvent } from "react";
import { contacts, whatsappLink, type ContactChannel } from "@/content/site";
import { products } from "@/content/products";
import { ArrowUpRight } from "./Icons";

const field =
  "mt-2 w-full rounded-[3px] border border-green/20 bg-calcite px-4 py-3.5 text-[1rem] text-ink outline-none transition-colors placeholder:text-ink-soft/60 focus:border-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange";
const label = "t-label text-ink-soft";

/**
 * Formulário de contato. Sem servidor por enquanto: monta a mensagem e abre o
 * WhatsApp do time escolhido (indústria, agronegócio ou atendimento geral).
 * [A CONFIRMAR] integração com e-mail/CRM.
 */
export function ContactForm() {
  const [channel, setChannel] = useState<ContactChannel>("industria");
  const [product, setProduct] = useState("");
  const [line, setLine] = useState("");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const slug = q.get("produto");
    const found = products.find((p) => p.slug === slug);
    if (found) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- lê a URL, que só existe no cliente
      setProduct(found.name);
      setChannel(found.segment === "agro" ? "agro" : "industria");
    }
    const l = q.get("linha");
    if (l) setLine(l);
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const parts = [
      "Olá! Vim pelo site da IMARCAL.",
      `Nome: ${data.get("nome")}`,
      data.get("empresa") ? `Empresa: ${data.get("empresa")}` : "",
      data.get("email") ? `E-mail: ${data.get("email")}` : "",
      data.get("telefone") ? `Telefone: ${data.get("telefone")}` : "",
      product ? `Produto: ${product}${line ? ` (${line})` : ""}` : "",
      data.get("mensagem") ? `Mensagem: ${data.get("mensagem")}` : "",
    ].filter(Boolean);
    const tel = contacts[channel].phones[0].tel;
    window.open(whatsappLink(tel, parts.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2">
      <fieldset className="sm:col-span-2">
        <legend className={label}>Com quem você quer falar?</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {(Object.keys(contacts) as ContactChannel[]).map((k) => (
            <label
              key={k}
              className={`flex cursor-pointer items-center gap-3 rounded-[3px] border px-4 py-3.5 text-[0.95rem] font-medium transition-colors ${
                channel === k ? "border-green bg-green text-calcite" : "border-green/20 text-ink hover:border-green"
              }`}
            >
              <input type="radio" name="canal" value={k} checked={channel === k} onChange={() => setChannel(k)} className="sr-only" />
              <span aria-hidden className={`size-2 rotate-45 ${channel === k ? "bg-orange" : "bg-green/30"}`} />
              {contacts[k].title}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className={label}>Nome</span>
        <input name="nome" required autoComplete="name" className={field} />
      </label>
      <label className="block">
        <span className={label}>Empresa</span>
        <input name="empresa" autoComplete="organization" className={field} />
      </label>
      <label className="block">
        <span className={label}>E-mail</span>
        <input name="email" type="email" autoComplete="email" className={field} />
      </label>
      <label className="block">
        <span className={label}>Telefone / WhatsApp</span>
        <input name="telefone" type="tel" autoComplete="tel" className={field} />
      </label>
      <label className="block sm:col-span-2">
        <span className={label}>Produto de interesse</span>
        <select name="produto" value={product} onChange={(e) => setProduct(e.target.value)} className={field}>
          <option value="">Selecione (opcional)</option>
          {products.map((p) => (
            <option key={p.slug} value={p.name}>
              {p.name}
            </option>
          ))}
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className={label}>Mensagem</span>
        <textarea name="mensagem" rows={5} className={`${field} resize-y`} />
      </label>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="t-small max-w-md text-ink-soft">
          Ao enviar, abrimos o WhatsApp de {contacts[channel].title.toLowerCase()} com sua mensagem pronta.
        </p>
        <button
          type="submit"
          className="group inline-flex min-h-14 items-center justify-between gap-6 rounded-[3px] bg-green pl-6 pr-4 text-[0.95rem] font-semibold text-calcite transition-colors hover:bg-forest"
        >
          Enviar mensagem
          <ArrowUpRight className="size-[1.15rem] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      </div>
    </form>
  );
}

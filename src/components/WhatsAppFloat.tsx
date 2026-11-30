import { contacts, whatsappLink } from "@/content/site";
import { WhatsApp } from "./Icons";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(contacts.geral.phones[0].tel, "Olá! Vim pelo site da IMARCAL e gostaria de atendimento.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a IMARCAL pelo WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-green text-calcite shadow-[0_10px_30px_-10px_oklch(0.2_0.04_173/0.6)] transition-[background-color,transform] duration-300 hover:scale-105 hover:bg-forest sm:bottom-7 sm:right-7"
    >
      <WhatsApp className="size-6" />
    </a>
  );
}

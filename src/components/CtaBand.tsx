import Image from "next/image";
import { ButtonLink } from "./Button";

type Props = {
  headline: string;
  text?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  image?: string;
  tone?: "forest" | "green" | "calcite";
};

/** Chamada final das páginas. */
export function CtaBand({ headline, text, primary, secondary, image = "/images/quarry-conveyor.webp", tone = "forest" }: Props) {
  const dark = tone !== "calcite";
  const bg = tone === "forest" ? "bg-forest" : tone === "green" ? "bg-green" : "bg-calcite-2";
  return (
    <section className={`relative isolate overflow-hidden ${bg} ${dark ? "text-calcite" : "text-ink"}`}>
      {image && dark && (
        <>
          <Image src={image} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-30 mix-blend-luminosity" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-deep via-forest-deep/80 to-forest-deep/20" aria-hidden />
        </>
      )}
      <div className="wrap grid gap-10 py-[clamp(6rem,12vw,11rem)] lg:grid-cols-12 lg:gap-y-14">
        <h2 className="t-h1 max-w-[24ch] lg:col-span-12" data-reveal>
          {headline}
        </h2>
        <div className="grid gap-8 lg:col-span-12 lg:grid-cols-12 lg:items-end" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
          {text && <p className={`t-lead lg:col-span-6 ${dark ? "text-mint/85" : "text-ink-soft"}`}>{text}</p>}
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:col-start-8 lg:flex-col">
            <ButtonLink href={primary.href} variant={dark ? "orange" : "solid"} className="flex-1">
              {primary.label}
            </ButtonLink>
            {secondary && (
              <ButtonLink href={secondary.href} variant={dark ? "ghost-light" : "ghost"} className="flex-1">
                {secondary.label}
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

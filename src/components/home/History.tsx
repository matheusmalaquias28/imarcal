import { ButtonLink } from "@/components/Button";
import { Grafismo } from "@/components/Grafismo";
import { Media } from "@/components/Media";
import { SectionLabel } from "@/components/SectionLabel";
import { history } from "@/content/institutional";

export function Timeline({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <ol className="relative grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
      <span aria-hidden className={`absolute left-0 right-0 top-[0.4rem] hidden h-px lg:block ${dark ? "bg-mint/20" : "bg-green/15"}`} />
      {history.text.map((t, i) => (
        <li key={i} className="relative" data-reveal style={{ ["--reveal-delay" as string]: `${i * 110}ms` }}>
          <span aria-hidden className={`relative z-10 block size-3.5 rotate-45 ${i === 0 ? "bg-orange" : dark ? "bg-mint" : "bg-green"}`} />
          <p className={`t-label mt-6 ${i === 0 ? "text-orange" : dark ? "text-mint/70" : "text-ink-soft"}`}>
            {String(i + 1).padStart(2, "0")}
          </p>
          <p className={`t-body mt-3 ${dark ? "text-mint/85" : "text-ink-soft"} ${i === 0 ? (dark ? "!text-calcite" : "!text-ink") : ""}`}>{t}</p>
        </li>
      ))}
    </ol>
  );
}

export function History() {
  return (
    <section className="section-y bg-calcite-2/60">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8" data-reveal>
            <SectionLabel index="06">{history.label}</SectionLabel>
            <h2 className="t-h2 mt-8 max-w-[30ch]">{history.headline}</h2>
          </div>
          <div className="flex items-end lg:col-span-4 lg:justify-end" data-reveal>
            <ButtonLink href="/sobre#historia" variant="ghost">
              {history.button}
            </ButtonLink>
          </div>
        </div>

        <div className="relative isolate mt-[clamp(3rem,6vw,5rem)]">
          <Grafismo name="chevrons" className="-bottom-8 -left-4 -z-10 w-[min(30rem,45%)] text-green opacity-20 sm:-bottom-12 sm:-left-10" />
          <Media
            src="/images/real-unit-aerial.webp"
            alt="Vista aérea da unidade IMARCAL em Vargem Alta, cercada por montanhas e mata atlântica"
            slot="Foto aérea da unidade IMARCAL em Vargem Alta"
            sizes="100vw"
            className="aspect-[4/3] w-full sm:aspect-[21/9]"
          />
        </div>

        <div className="mt-[clamp(3rem,6vw,5rem)]">
          <Timeline />
        </div>
      </div>
    </section>
  );
}

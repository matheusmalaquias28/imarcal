import { Grafismo } from "@/components/Grafismo";
import { Media } from "@/components/Media";
import { SectionLabel } from "@/components/SectionLabel";
import { quality } from "@/content/institutional";
import { GranuloCurve } from "./GranuloCurve";

export function IsoBadge({ className = "" }: { className?: string }) {
  return (
    <div className={`bg-forest p-6 text-calcite sm:p-8 ${className}`}>
      <div className="flex items-center gap-5">
        <svg viewBox="0 0 64 64" className="size-16 shrink-0 text-mint" aria-hidden>
          <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="32" cy="32" r="24.5" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="1.5 2.5" />
          <text x="32" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
            ISO
          </text>
          <text x="32" y="43" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#F26E36">
            9001
          </text>
        </svg>
        <p className="t-h2 !text-[clamp(1.36rem,2.18vw,2.04rem)]" translate="no">
          {quality.seal.title}
        </p>
      </div>
      <p className="t-small mt-5 max-w-[36ch] text-mint/85">{quality.seal.text}</p>
    </div>
  );
}

export function Quality() {
  return (
    <section className="section-y overflow-hidden">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative isolate lg:col-span-6">
          <Grafismo name="blocos" className="-left-4 -top-6 -z-10 w-[62%] text-orange opacity-30 sm:-left-10 sm:-top-10" />
          <Media
            src="/images/real-lab.webp"
            alt="Analista do laboratório da IMARCAL realizando titulação"
            slot="Foto do laboratório IMARCAL"
            sizes="(min-width:1024px) 50vw, 100vw"
            className="aspect-[4/5] w-full lg:aspect-[5/6]"
            imgClassName="object-[60%_50%]"
          />
          <IsoBadge className="relative -mt-24 ml-auto w-[min(26rem,88%)] lg:absolute lg:-right-10 lg:bottom-12 lg:mt-0" />
        </div>
        <div className="flex flex-col justify-center lg:col-span-6">
          <div data-reveal>
            <SectionLabel index="05">{quality.label}</SectionLabel>
            <h2 className="t-h2 mt-8 max-w-[18ch]">{quality.headline}</h2>
          </div>
          <div className="t-body mt-8 max-w-[58ch] space-y-5 text-ink-soft" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
            {quality.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <GranuloCurve className="mt-12" />
        </div>
      </div>
    </section>
  );
}

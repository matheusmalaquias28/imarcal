import { CountUp } from "@/components/CountUp";
import { Grafismo } from "@/components/Grafismo";
import { Media } from "@/components/Media";
import { SectionLabel } from "@/components/SectionLabel";
import { numbers } from "@/content/institutional";

export function Numbers() {
  return (
    <section id="numeros" className="section-y relative isolate scroll-mt-20">
      <Grafismo name="blocos" className="right-0 top-0 -z-10 w-[min(44rem,70vw)] text-green opacity-[0.05]" />
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <SectionLabel index="01">{numbers.label}</SectionLabel>
            <h2 className="t-h2 mt-8 max-w-[19ch]">{numbers.headline}</h2>
          </div>
          <p className="t-lead self-end text-ink-soft lg:col-span-5" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
            {numbers.text}
          </p>
        </div>

        <div className="mt-[clamp(3.5rem,7vw,6.5rem)] grid gap-10 lg:grid-cols-12">
          <ul className="border-t border-green/15 lg:col-span-8">
            {numbers.items.map((it, i) => (
              <li
                key={it.label}
                className="grid grid-cols-12 items-end gap-4 border-b border-green/15 py-7 sm:py-9"
                data-reveal
                style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
              >
                <p className="t-num col-span-12 whitespace-nowrap text-[clamp(2.89rem,6.8vw,6.97rem)] text-green sm:col-span-7">
                  {it.prefix === "+" && <span className="text-orange">+</span>}
                  {it.prefix.startsWith("Desde") && (
                    <span className="mr-[0.12em] align-[0.95em] text-[0.22em] font-semibold tracking-[0.02em] text-ink-soft">
                      Desde
                    </span>
                  )}
                  <CountUp value={it.value} grouping={it.value === 10000} />
                  {it.suffix && <span className="ml-[0.08em] text-[0.52em] tracking-[-0.03em]">{it.suffix.trim()}</span>}
                  {it.unit === "m²" && <span className="ml-[0.1em] text-[0.4em] tracking-[-0.02em]">m²</span>}
                </p>
                <div className="col-span-12 sm:col-span-5 sm:pb-2">
                  {it.unit && it.unit !== "m²" && <p className="t-h4 text-ink">{it.unit}</p>}
                  <p className={it.unit && it.unit !== "m²" ? "t-small mt-1 text-ink-soft" : "t-h4 text-ink"}>{it.label}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="lg:col-span-4">
            <div className="relative isolate lg:sticky lg:top-28">
              {/* Grafismo da marca saindo por trás da foto */}
              <Grafismo name="chevrons" className="-bottom-6 -right-4 -z-10 w-[70%] text-green opacity-25 sm:-bottom-10 sm:-right-10" />
              <Media
                src="/images/real-loading.webp"
                alt="Colaboradores da IMARCAL com EPI carregando sacos de carbonato de cálcio"
                slot="Foto da equipe IMARCAL"
                sizes="(min-width:1024px) 32vw, 100vw"
                className="aspect-[4/5] w-full"
                imgClassName="object-[52%_50%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

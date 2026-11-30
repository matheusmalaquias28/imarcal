import type { Metadata } from "next";
import { ArrowUpRight, Download } from "@/components/Icons";
import { Breadcrumb } from "@/components/product/shared";
import { transparency } from "@/content/institutional";
import { transparencyReports } from "@/content/site";

export const metadata: Metadata = {
  title: "Transparência",
  description: transparency.text,
  alternates: { canonical: "/sobre/transparencia" },
};

export default function TransparenciaPage() {
  return (
    <main data-top="light">
      <section className="pt-[var(--header-h)]">
        <div className="wrap pb-[var(--section-y)] pt-[clamp(2.5rem,5vw,4rem)]">
          <Breadcrumb items={[{ label: "A IMARCAL", href: "/sobre" }, { label: "Transparência" }]} />
          <div className="mt-[clamp(3rem,8vw,7rem)] grid gap-10 lg:grid-cols-12 lg:items-end">
            <h1 className="t-display hero-in lg:col-span-7">{transparency.title}</h1>
            <p className="t-lead hero-in text-ink-soft lg:col-span-5" style={{ ["--d" as string]: "150ms" }}>
              {transparency.text}
            </p>
          </div>

          <ul className="mt-[clamp(3rem,6vw,5rem)] border-t border-green/15">
            {transparencyReports.map((r) => (
              <li key={r.href} className="grid gap-4 border-b border-green/15 py-7 sm:grid-cols-12 sm:items-center sm:px-4">
                <span className="t-label text-orange sm:col-span-3">{r.period}</span>
                <div className="sm:col-span-6">
                  <a href={r.href} target="_blank" rel="noopener noreferrer" className="t-h3 u-link transition-colors hover:text-green">
                    {r.title}
                  </a>
                  <p className="mt-2 text-[0.88rem] text-ink-soft">PDF · {r.size}</p>
                </div>
                <div className="flex gap-2 sm:col-span-3 sm:justify-self-end">
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-[3px] border border-green/25 px-4 text-[0.88rem] font-semibold text-green transition-colors hover:border-green hover:bg-green hover:text-calcite"
                  >
                    Abrir PDF <ArrowUpRight className="size-4" />
                  </a>
                  <a
                    href={r.href}
                    download
                    aria-label={`Baixar ${r.title}, ${r.period}`}
                    className="grid size-11 place-items-center rounded-[3px] border border-green/25 text-green transition-colors hover:border-green hover:bg-green hover:text-calcite"
                  >
                    <Download className="size-4" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

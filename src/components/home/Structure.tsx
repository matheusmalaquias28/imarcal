import { ButtonLink } from "@/components/Button";
import { SectionLabel } from "@/components/SectionLabel";
import { MineralStage } from "@/components/three/MineralStage";
import { structure } from "@/content/institutional";
import { micronizadoLines, peneiradoMeshes, processadoMeshes } from "@/content/products";

const stages = [
  { title: "Jazida própria." },
  { title: "Carbonato de Cálcio Natural Peneirado", detail: peneiradoMeshes.join(" | ") },
  { title: "Carbonato de Cálcio Natural Processado", detail: processadoMeshes.join(" | ") },
  { title: "Carbonato de Cálcio Natural Micronizado", detail: micronizadoLines.join(" · ") },
];

function Copy({ compact = false }: { compact?: boolean }) {
  return (
    <div>
      <SectionLabel index="04" tone="dark">
        {structure.label}
      </SectionLabel>
      <h2 className={`mt-7 text-calcite ${compact ? "t-h2 !text-[clamp(1.68rem,2.64vw,2.8rem)]" : "t-h2"}`}>{structure.headline}</h2>
      <div className={`mt-6 space-y-4 text-mint/80 ${compact ? "t-small max-w-[48ch]" : "t-body"}`}>
        {structure.text.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </div>
      <ul className={`mt-7 grid gap-x-6 border-t border-mint/15 ${compact ? "xl:grid-cols-2" : ""}`}>
        {structure.highlights.map((h) => (
          <li key={h} className="flex gap-3 border-b border-mint/15 py-2.5 text-[0.9rem] text-calcite">
            <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rotate-45 bg-orange" />
            {h}
          </li>
        ))}
      </ul>
      <ButtonLink href="/sobre#estrutura" variant="light" className="mt-8">
        {structure.button}
      </ButtonLink>
    </div>
  );
}

export function Structure() {
  return (
    <section className="relative bg-forest-deep text-calcite">
      {/* Celular: texto antes da cena */}
      <div className="wrap pt-[var(--section-y)] lg:hidden">
        <Copy />
      </div>
      <MineralStage stages={stages}>
        <Copy compact />
      </MineralStage>
    </section>
  );
}

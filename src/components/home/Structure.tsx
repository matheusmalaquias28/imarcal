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
      <h2 className={`t-h2 text-calcite ${compact ? "mt-6" : "mt-7"}`}>{structure.headline}</h2>
      <p className={`text-mint/80 ${compact ? "t-body mt-5 max-w-[44ch]" : "t-body mt-6"}`}>{structure.summary}</p>
      <ul className="mt-7 grid border-t border-mint/15">
        {structure.summaryHighlights.map((h) => (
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
    // Desktop: respiro verde antes da cena fixa, para não colar na seção de cima
    <section className="relative bg-forest-deep text-calcite lg:pt-[clamp(4rem,7vw,7rem)]">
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

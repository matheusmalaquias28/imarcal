"use client";

import { useState } from "react";

/**
 * Seletor de granulometrias (malhas). A tela desenhada tem tantas aberturas por
 * lado quanto o número da malha: quanto maior o número, menor a abertura.
 */
export function MeshSelector({ meshes }: { meshes: string[] }) {
  const [i, setI] = useState(0);
  const n = parseInt(meshes[i].replace(/\D/g, ""), 10);
  const size = 320;
  const step = size / n;

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-6">
        <div role="radiogroup" aria-label="Granulometrias disponíveis" className="flex flex-wrap gap-2" translate="no">
          {meshes.map((m, k) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={k === i}
              onClick={() => setI(k)}
              onMouseEnter={() => setI(k)}
              className={`h-12 min-w-16 rounded-[3px] border px-4 text-[1rem] font-semibold tabular-nums transition-colors duration-300 [font-variation-settings:'wdth'_112] ${
                k === i ? "border-orange bg-orange text-forest-deep" : "border-mint/25 text-calcite hover:border-calcite"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <p className="t-num mt-10 text-[clamp(6rem,16vw,15rem)] text-calcite" aria-live="polite" translate="no">
          {meshes[i]}
        </p>
      </div>
      <div className="lg:col-span-5 lg:col-start-8">
        <svg viewBox={`-2 -2 ${size + 4} ${size + 4}`} className="aspect-square w-full max-w-[28rem] text-mint" aria-hidden>
          <rect x="0" y="0" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" />
          {Array.from({ length: n - 1 }).map((_, k) => (
            <g key={`${n}-${k}`}>
              <line x1={(k + 1) * step} y1="0" x2={(k + 1) * step} y2={size} stroke="currentColor" strokeWidth={Math.max(0.6, 2.2 - n / 22)} opacity="0.75" />
              <line x1="0" y1={(k + 1) * step} x2={size} y2={(k + 1) * step} stroke="currentColor" strokeWidth={Math.max(0.6, 2.2 - n / 22)} opacity="0.75" />
            </g>
          ))}
          {/* Um grão parado numa abertura, em escala com a malha */}
          <rect x={step * Math.floor(n / 2) + step * 0.18} y={step * Math.floor(n / 2) + step * 0.18} width={step * 0.64} height={step * 0.64} fill="#F26E36" />
        </svg>
      </div>
    </div>
  );
}

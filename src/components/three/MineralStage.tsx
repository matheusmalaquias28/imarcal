"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { MineralScene } from "./mineralScene";

type Stage = { title: string; detail?: string };

const THRESHOLDS = [0.27, 0.53, 0.77];

/**
 * Seção fixa (sticky) com a cena 3D do calcário. O scroll dentro dela conduz a
 * fragmentação: bloco, peneirado, processado, micronizado.
 */
export function MineralStage({ stages, children }: { stages: Stage[]; children: ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [stage, setStage] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const outer = outerRef.current!;
    const canvas = canvasRef.current!;
    const mobile = window.matchMedia("(max-width: 1023px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scene: MineralScene | null = null;
    let visible = false;
    let disposed = false;

    import("./mineralScene").then(({ createMineralScene }) => {
      if (disposed) return;
      try {
        scene = createMineralScene(canvas, { mobile, reduced });
      } catch {
        return; // sem WebGL: a seção continua legível sem a cena
      }
      setReady(true);
      if (visible) scene.start();
    });

    const st = ScrollTrigger.create({
      trigger: outer,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const p = self.progress;
        scene?.setProgress(p);
        if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
        const s = p < THRESHOLDS[0] ? 0 : p < THRESHOLDS[1] ? 1 : p < THRESHOLDS[2] ? 2 : 3;
        setStage((prev) => (prev === s ? prev : s));
      },
    });

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) scene?.start();
      else scene?.stop();
    });
    io.observe(outer);

    const ro = new ResizeObserver(() => scene?.resize());
    ro.observe(canvas);

    const onMove = (e: PointerEvent) => {
      scene?.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    };
    if (!mobile && !reduced) window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      disposed = true;
      st.kill();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene?.dispose();
    };
  }, []);

  return (
    <div ref={outerRef} className="relative h-[400vh] motion-reduce:h-auto lg:h-[460vh]">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden motion-reduce:relative motion-reduce:h-[85svh]">
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
          aria-hidden
        />
        {/* Mantém o texto legível quando a nuvem de pó passa por trás dele */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[58%] bg-[linear-gradient(90deg,var(--color-forest-deep)_0%,oklch(0.215_0.04_173/0.92)_55%,transparent_100%)] lg:block"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(0deg,var(--color-forest-deep),transparent)]"
        />
        <div className="wrap relative grid h-full grid-rows-[1fr_auto] lg:grid-cols-12 lg:grid-rows-1 lg:gap-10">
          {/* Texto (desktop): fica fixo ao lado da cena */}
          <div className="relative z-10 hidden flex-col justify-center pb-24 pt-[var(--header-h)] lg:col-span-6 lg:flex">{children}</div>

          {/* Cena */}
          <div className="relative min-h-0 lg:col-span-6">
            {/* Etapa atual */}
            <div className="pointer-events-none absolute inset-x-0 top-[calc(var(--header-h)+1rem)] flex items-start justify-between gap-6 lg:top-[calc(var(--header-h)+2rem)]">
              <p className="t-label shrink-0 whitespace-nowrap text-orange tabular-nums" aria-hidden>
                {String(stage + 1).padStart(2, "0")} / {String(stages.length).padStart(2, "0")}
              </p>
              <div className="max-w-[22rem] text-right" aria-live="polite">
                <p key={stage} className="hero-in t-h4 text-calcite" translate="no">
                  {stages[stage].title}
                </p>
                {stages[stage].detail && (
                  <p key={`d${stage}`} className="hero-in mt-2 text-[0.82rem] tracking-wide text-mint/70" translate="no" style={{ ["--d" as string]: "120ms" }}>
                    {stages[stage].detail}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Linha do tempo das etapas */}
          <div className="col-span-full pb-8 lg:absolute lg:inset-x-[var(--gutter)] lg:bottom-0 lg:pb-10">
            <div className="relative h-px bg-mint/20">
              <span ref={barRef} className="absolute inset-0 origin-left scale-x-0 bg-orange" aria-hidden />
            </div>
            <ol className="mt-4 grid grid-cols-4 gap-3">
              {stages.map((s, i) => (
                <li
                  key={s.title}
                  className={`text-[0.72rem] leading-snug transition-colors duration-500 sm:text-[0.8rem] ${
                    i <= stage ? "text-calcite" : "text-mint/40"
                  }`}
                  translate="no"
                >
                  <span className="t-label mb-1.5 block !text-[0.62rem] text-orange/90">{String(i + 1).padStart(2, "0")}</span>
                  <span className="hidden sm:inline">{s.title}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

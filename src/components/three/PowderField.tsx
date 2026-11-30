"use client";

import { useEffect, useRef, useState } from "react";
import type { MineralScene } from "./mineralScene";

/** Nuvem de pó mineral girando devagar (variação da cena 3D da home). */
export function PowderField({ className = "", offsetX = 0.3 }: { className?: string; offsetX?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = ref.current!;
    const mobile = window.matchMedia("(max-width: 1023px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scene: MineralScene | null = null;
    let disposed = false;
    let visible = false;

    import("./mineralScene").then(({ createMineralScene }) => {
      if (disposed) return;
      try {
        scene = createMineralScene(canvas, { mobile, reduced, mode: "powder", offsetX });
      } catch {
        return;
      }
      setReady(true);
      if (visible) scene.start();
    });

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) scene?.start();
      else scene?.stop();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => scene?.resize());
    ro.observe(canvas);
    const onMove = (e: PointerEvent) =>
      scene?.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    if (!mobile && !reduced) window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      disposed = true;
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene?.dispose();
    };
  }, [offsetX]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={`h-full w-full transition-opacity duration-[1.6s] ${ready ? "opacity-100" : "opacity-0"} ${className}`}
    />
  );
}

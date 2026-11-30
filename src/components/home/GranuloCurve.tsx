"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Ilustração de curvas granulométricas (sem valores: é um desenho, não um laudo).
 * As curvas se desenham quando entram na tela.
 */
export function GranuloCurve({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const ref = useRef<SVGSVGElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const grid = tone === "dark" ? "oklch(0.9 0.03 178 / 0.14)" : "oklch(0.42 0.078 174 / 0.12)";
  const main = tone === "dark" ? "#CDE4E0" : "#005949";

  // Curvas acumuladas (forma de S) com inclinações diferentes
  const curves = [
    { d: "M0 220 C 90 218, 150 205, 200 160 S 300 30, 400 18 L 600 14", color: main, w: 2.2, delay: 0 },
    { d: "M0 220 C 120 219, 200 212, 260 170 S 370 40, 470 22 L 600 18", color: "#F26E36", w: 1.8, delay: 250 },
    { d: "M0 220 C 60 216, 100 196, 140 150 S 220 36, 300 22 L 600 16", color: main, w: 1.2, delay: 500, dash: true },
  ];

  return (
    <svg ref={ref} viewBox="0 0 600 240" className={`w-full ${className}`} aria-hidden>
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 100} y1="0" x2={i * 100} y2="230" stroke={grid} strokeWidth="1" />
      ))}
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={`h${i}`} x1="0" y1={10 + i * 55} x2="600" y2={10 + i * 55} stroke={grid} strokeWidth="1" />
      ))}
      {curves.map((c, i) => (
        <path
          key={i}
          d={c.d}
          fill="none"
          stroke={c.color}
          strokeWidth={c.w}
          strokeDasharray={c.dash ? "4 6" : "900"}
          strokeDashoffset={c.dash ? 0 : on ? 0 : 900}
          opacity={c.dash ? (on ? 0.7 : 0) : 1}
          style={{
            transition: `stroke-dashoffset 2.4s cubic-bezier(0.16,1,0.3,1) ${c.delay}ms, opacity 1.2s ease ${c.delay + 600}ms`,
          }}
        />
      ))}
    </svg>
  );
}

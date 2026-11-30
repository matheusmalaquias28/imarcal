"use client";

import { useEffect, useRef, useState } from "react";

/** Número que sobe até o valor final quando entra na tela. */
export function CountUp({
  value,
  grouping = true,
  duration = 1800,
  className = "",
}: {
  value: number;
  grouping?: boolean;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  const fmt = (n: number) =>
    new Intl.NumberFormat("pt-BR", { useGrouping: grouping, maximumFractionDigits: 0 }).format(n);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const from = grouping ? 0 : Math.max(0, value - 40);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 4);
          setShown(Math.round(from + (value - from) * eased));
          if (t < 1) raf = requestAnimationFrame(step);
        };
        setShown(from);
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, grouping, duration]);

  return (
    <span ref={ref} className={className}>
      {fmt(shown)}
    </span>
  );
}

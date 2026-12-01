"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Logo } from "./Logo";

const MIN_TIME = 1.7; // s mínimos na tela, para a animação respirar
const MAX_WAIT = 5000; // ms: em conexão lenta, sai mesmo sem o load completo
const EXPO = "expo.inOut";

/**
 * Pré-loader da primeira visita da sessão. Uma faixa laranja corre sobre a logo
 * (o mesmo gesto dos títulos), o contador acompanha o carregamento e o painel
 * sobe revelando a página. O script no <head> decide se ele aparece: marca
 * html.is-loading na primeira visita ou nada (visitas seguintes e movimento reduzido).
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const band = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("is-loading") || !root.current) return;
    window.__lenis?.stop();

    const loaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
      window.setTimeout(resolve, MAX_WAIT);
    });

    const progress = { v: 0 };
    const render = () => {
      if (count.current) count.current.textContent = String(Math.round(progress.v)).padStart(3, "0");
      if (bar.current) bar.current.style.transform = `scaleX(${progress.v / 100})`;
    };

    const ctx = gsap.context(() => {
      // Entrada: a faixa varre a logo da esquerda para a direita e a logo aparece atrás dela
      gsap
        .timeline({ delay: 0.15 })
        .fromTo(band.current, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "power3.in" })
        .set(logo.current, { clipPath: "inset(0% 0% 0% 0%)" })
        .to(band.current, { clipPath: "inset(0% 0% 0% 100%)", duration: 0.75, ease: "power3.out" });

      // Contador sobe até ~86% sozinho e espera o load para completar
      gsap.to(progress, { v: 86, duration: MIN_TIME, ease: "power2.out", onUpdate: render });
    }, root);

    let done = false;
    const minTime = new Promise((r) => window.setTimeout(r, MIN_TIME * 1000));
    Promise.all([loaded, minTime]).then(() => {
      if (done) return;
      done = true;
      ctx.add(() => {
        gsap
          .timeline()
          .to(progress, { v: 100, duration: 0.45, ease: "power2.out", onUpdate: render })
          .to(logo.current, { yPercent: -60, opacity: 0, duration: 0.6, ease: "power3.in" }, "+=0.1")
          .to(".pl-foot", { opacity: 0, duration: 0.4 }, "<")
          .add(() => {
            // A página começa a entrar enquanto o painel sobe
            html.classList.remove("is-loading");
            window.__lenis?.start();
            window.dispatchEvent(new Event("imarcal:loaded"));
          }, "-=0.15")
          .to(root.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: EXPO }, "<")
          .add(() => {
            try {
              sessionStorage.setItem("imarcal-loaded", "1");
            } catch {}
            if (root.current) root.current.style.display = "none";
          });
      });
    });

    return () => {
      // Não tira o is-loading aqui: no modo estrito o efeito roda duas vezes e a segunda execução recomeça a animação
      done = true;
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[100] place-items-center bg-forest-deep text-calcite"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      aria-hidden
    >
      <div className="relative">
        <div ref={logo} style={{ clipPath: "inset(0% 100% 0% 0%)" }}>
          <Logo tone="light" priority className="w-52 sm:w-72" />
        </div>
        <span ref={band} className="absolute -inset-y-2 -inset-x-3 bg-orange" style={{ clipPath: "inset(0% 100% 0% 0%)" }} />
      </div>

      <div className="pl-foot absolute inset-x-0 bottom-0">
        <div className="wrap flex items-end justify-between pb-7 sm:pb-9">
          <p className="t-label text-mint/60">Vargem Alta – ES · Desde 2007</p>
          <p className="t-label tabular-nums text-orange">
            <span ref={count}>000</span>
          </p>
        </div>
        <span className="block h-px bg-mint/15">
          <span ref={bar} className="block h-full origin-left scale-x-0 bg-orange" />
        </span>
      </div>
    </div>
  );
}

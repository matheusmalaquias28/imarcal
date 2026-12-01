"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

/**
 * Revelação dos títulos com uma faixa laranja: cada linha recebe um bloco que
 * corre da esquerda para a direita e o texto aparece logo atrás dele.
 *
 * Vale para todo h1/h2 com .t-display, .t-h1 ou .t-h2 (o CSS os esconde antes).
 * O texto só é quebrado em linhas quando o título entra na tela e volta ao HTML
 * original no fim, então React, NoWidows e o tradutor continuam lidando com o
 * texto normal. Para desligar em um título: data-no-title-reveal.
 */

export const TITLE_SELECTOR =
  ":is(h1, h2):is(.t-display, .t-h1, .t-h2):not([data-no-title-reveal])";

const DURATION = 1.3; // s por linha
const STAGGER = 0.27; // s entre linhas
const BAND = 25; // largura da faixa, em % da linha

/** cubic-bezier(.43, .195, .02, 1) */
function bezier(x1: number, y1: number, x2: number, y2: number) {
  const a = (p1: number, p2: number) => 1 - 3 * p2 + 3 * p1;
  const b = (p1: number, p2: number) => 3 * p2 - 6 * p1;
  const c = (p1: number) => 3 * p1;
  const at = (t: number, p1: number, p2: number) => ((a(p1, p2) * t + b(p1, p2)) * t + c(p1)) * t;
  const slope = (t: number, p1: number, p2: number) => 3 * a(p1, p2) * t * t + 2 * b(p1, p2) * t + c(p1);
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const d = slope(t, x1, x2);
      if (Math.abs(d) < 1e-6) break;
      t -= (at(t, x1, x2) - x) / d;
    }
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 20 && Math.abs(at(t, x1, x2) - x) > 1e-5; i++) {
      if (at(t, x1, x2) < x) lo = t;
      else hi = t;
      t = (lo + hi) / 2;
    }
    return at(t, y1, y2);
  };
}
const ease = bezier(0.43, 0.195, 0.02, 1);

/** O React marca cada nó hidratado com uma chave interna. */
function isHydrated(node: Node) {
  for (const key in node) if (key.startsWith("__reactFiber$")) return true;
  return false;
}

/** Com o pré-loader na tela, o título espera ele sair para começar a faixa. */
function afterPreloader(fn: () => void) {
  if (!document.documentElement.classList.contains("is-loading")) return fn();
  window.addEventListener("imarcal:loaded", fn, { once: true });
}

function finish(el: HTMLElement) {
  el.classList.remove("tr-active");
  el.classList.add("tr-done");
}

function reveal(el: HTMLElement) {
  const cs = getComputedStyle(el);
  const align = cs.textAlign;
  const delay = (parseFloat(el.style.getPropertyValue("--d")) || 0) / 1000;

  // Conteúdo de ::after (ex.: o ponto laranja do hero) entra na última linha durante a animação
  const after = getComputedStyle(el, "::after");
  const afterText = after.content && after.content !== "none" && after.content !== "normal" ? after.content.replace(/^["']|["']$/g, "") : "";

  const split = SplitText.create(el, { type: "lines", tag: "span", linesClass: "tr-line", aria: "auto" });
  const lines = split.lines.map((line) => {
    const inner = document.createElement("span");
    inner.className = "tr-inner";
    while (line.firstChild) inner.appendChild(line.firstChild);
    const band = document.createElement("span");
    band.className = "tr-band";
    band.setAttribute("aria-hidden", "true");
    // Estilos essenciais em linha: a faixa sai laranja cheia mesmo sem o CSS global
    Object.assign(inner.style, { display: "block" });
    Object.assign(band.style, {
      position: "absolute",
      inset: "0",
      background: "var(--color-orange, #f26e36)",
      pointerEvents: "none",
    });
    line.append(inner, band);
    const s = (line as HTMLElement).style;
    Object.assign(s, { position: "relative", display: "block", width: "fit-content" });
    if (align === "center") s.marginInline = "auto";
    else if (align === "right" || align === "end") s.marginLeft = "auto";
    return { inner, band };
  });

  if (afterText && lines.length) {
    const dot = document.createElement("span");
    dot.textContent = afterText;
    dot.style.color = after.color;
    lines[lines.length - 1].inner.appendChild(dot);
  }

  const render = (t: number) => {
    const span = 100 + BAND;
    lines.forEach(({ inner, band }, i) => {
      const u = ease((t - i * STAGGER) / DURATION);
      const lead = Math.min(100, u * span);
      const tail = Math.max(0, u * span - BAND);
      inner.style.clipPath = `inset(-30% ${100 - tail}% -30% 0%)`;
      band.style.clipPath = `inset(0% ${100 - lead}% 0% ${tail}%)`;
    });
  };
  render(0);
  el.classList.add("tr-active");

  const total = (lines.length - 1) * STAGGER + DURATION;
  const state = { t: 0 };
  gsap.to(state, {
    t: total,
    duration: total,
    delay,
    ease: "none",
    onUpdate: () => render(state.t),
    onComplete: () => {
      split.revert();
      finish(el);
    },
  });
}

export function TitleReveal() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(SplitText);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Com a página traduzida pelo Google, não mexemos nos nós de texto
    const translated = /(?:^|;\s*)googtrans=\/pt\/en/.test(document.cookie);

    const waiting = new Set<HTMLElement>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          io.unobserve(entry.target);
          waiting.delete(entry.target as HTMLElement);
          const el = entry.target as HTMLElement;
          document.fonts.ready.then(() => afterPreloader(() => reveal(el)));
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    // Antes da hidratação o React precisa encontrar o HTML intacto; quem ainda não hidratou é tentado de novo
    let retry = 0;
    const scan = () => {
      window.clearTimeout(retry);
      let pendingHydration = false;
      document.querySelectorAll<HTMLElement>(`${TITLE_SELECTOR}:not([data-tr])`).forEach((el) => {
        if (!isHydrated(el)) {
          pendingHydration = true;
          return;
        }
        el.dataset.tr = "";
        if (reduced || translated) finish(el);
        else {
          waiting.add(el);
          io.observe(el);
        }
      });
      if (pendingHydration) retry = window.setTimeout(scan, 100);
    };
    scan();

    let pending = 0;
    const mo = new MutationObserver(() => {
      window.clearTimeout(pending);
      pending = window.setTimeout(scan, 80);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
      window.clearTimeout(pending);
      window.clearTimeout(retry);
      // Títulos que ainda não entraram na tela voltam a ser procurados na próxima execução
      for (const el of waiting) delete el.dataset.tr;
    };
  }, [pathname]);

  return null;
}

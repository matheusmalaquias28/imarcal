"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Evita palavras "viúvas" (uma palavra sozinha na última linha) medindo o layout
 * real: quando a última linha de um bloco tem uma palavra só, troca o espaço antes
 * dela por um espaço fixo (U+00A0) para descer junto com a anterior. Se a junção
 * não couber na largura do bloco, desfaz. Recalcula ao trocar de página e ao
 * redimensionar a janela. Complementa o `text-wrap: balance | pretty` do CSS.
 */

const NBSP = " ";
const SELECTOR = "h1, h2, h3, h4, p, li, dd, dt, blockquote, figcaption, label, a, span";
const original = new WeakMap<Text, string>();
const touched = new Set<Text>();
let waitingHydration = false;

/** O React marca cada nó hidratado com uma chave interna; antes disso não mexemos no texto. */
function isHydrated(node: Node) {
  for (const key in node) if (key.startsWith("__reactFiber$")) return true;
  return false;
}

function restore() {
  for (const node of touched) {
    const v = original.get(node);
    if (v !== undefined && node.isConnected) node.nodeValue = v;
  }
  touched.clear();
}

function isInlineOnly(el: Element) {
  const cs = getComputedStyle(el);
  if (cs.display.includes("flex") || cs.display.includes("grid") || cs.display === "inline") return false;
  if (el.closest("[aria-hidden='true'], [data-no-widows], svg, select, textarea, script, style")) return false;
  for (const child of el.children) {
    const d = getComputedStyle(child).display;
    if (d !== "inline" && d !== "inline-block" && d !== "contents") return false;
  }
  return true;
}

type Word = { node: Text; start: number; end: number; top: number };

function words(el: Element): Word[] {
  const out: Word[] = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let n: Node | null;
  while ((n = walker.nextNode())) {
    const node = n as Text;
    // unidade = palavras ligadas por espaço fixo contam como uma só
    const re = /[^ \n\t\r]+/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(node.data))) {
      range.setStart(node, m.index);
      range.setEnd(node, m.index + m[0].length);
      const rects = range.getClientRects();
      if (!rects.length) continue;
      out.push({ node, start: m.index, end: m.index + m[0].length, top: Math.round(rects[rects.length - 1].top) });
    }
  }
  return out;
}

function fix(el: Element) {
  const ws = words(el);
  if (ws.length < 3) return;
  const lastTop = ws[ws.length - 1].top;
  const firstTop = ws[0].top;
  if (Math.abs(lastTop - firstTop) < 4) return; // uma linha só
  const onLast = ws.filter((w) => Math.abs(w.top - lastTop) < 4);
  if (onLast.length !== 1) return;
  const last = onLast[0];
  // já unida numa passada anterior (ex.: o TitleReveal recria os nós com o espaço fixo): não junta de novo
  if (last.node.data.slice(last.start, last.end).includes(NBSP)) return;
  const prev = ws[ws.indexOf(last) - 1];
  // só quando a palavra anterior está no mesmo nó de texto, separada por um espaço comum
  if (!prev || prev.node !== last.node) return;
  const gap = last.node.data.slice(prev.end, last.start);
  if (gap !== " ") return;
  const node = last.node;
  // texto único dentro de um elemento não tem fibra própria: vale a do elemento pai
  if (!isHydrated(node) && !(node.parentNode && isHydrated(node.parentNode))) {
    waitingHydration = true;
    return;
  }
  if (!original.has(node)) original.set(node, node.data);
  const before = node.data;
  const box = el as HTMLElement;
  const widthBefore = box.getBoundingClientRect().width;
  const pageBefore = document.documentElement.scrollWidth;
  node.data = before.slice(0, prev.end) + NBSP + before.slice(last.start);
  touched.add(node);
  // se a junção estourar a largura (palavras longas em título grande), desfaz.
  // Dentro de grid/flex o bloco cresce junto em vez de transbordar, então também
  // conferimos se ele ficou mais largo ou se a página passou a rolar para o lado.
  if (
    box.scrollWidth > box.clientWidth + 1 ||
    box.getBoundingClientRect().width > widthBefore + 1 ||
    document.documentElement.scrollWidth > pageBefore
  ) {
    node.data = before;
  }
}

function run(): boolean {
  restore();
  waitingHydration = false;
  const scope = document.querySelectorAll("main, footer, header");
  for (const root of scope) {
    for (const el of root.querySelectorAll(SELECTOR)) {
      if (!el.textContent || el.textContent.trim().split(/\s+/).length < 3) continue;
      if (!isInlineOnly(el)) continue;
      fix(el);
    }
  }
  return waitingHydration;
}

export function NoWidows() {
  const pathname = usePathname();

  useEffect(() => {
    let raf = 0;
    let timer = 0;
    let retries = 0;
    const schedule = (delay = 0) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          // trechos ainda não hidratados: tenta de novo em seguida
          if (run() && retries++ < 20) schedule(250);
        });
      }, delay);
    };
    document.fonts?.ready.then(() => schedule());
    schedule(60);
    // repete depois da hidratação dos componentes cliente e do carregamento das imagens
    const late = [700, 1600].map((ms) => window.setTimeout(() => schedule(), ms));
    const onLoad = () => schedule();
    window.addEventListener("load", onLoad);
    let lastW = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === lastW) return; // ignora a barra do navegador no celular
      lastW = window.innerWidth;
      schedule(180);
    };
    window.addEventListener("resize", onResize);
    // conteúdo que muda depois (acordeões, menus, tradução)
    const mo = new MutationObserver((list) => {
      if (list.some((r) => r.type === "childList" && r.addedNodes.length)) schedule(250);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      late.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("load", onLoad);
      window.removeEventListener("resize", onResize);
      mo.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return null;
}

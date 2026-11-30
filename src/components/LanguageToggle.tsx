"use client";

import { useEffect, useState } from "react";

/**
 * Alterna PT/EN com tradução automática do Google Tradutor.
 * A escolha fica no cookie `googtrans` (/pt/en); o script do Google só é
 * carregado quando o visitante pede inglês, então quem fica em PT não baixa
 * nenhum recurso de terceiro.
 */

type Lang = "pt" | "en";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: { translate: { TranslateElement: new (opts: object, id: string) => unknown } };
  }
}

const SCRIPT_ID = "google-translate-script";

function readLang(): Lang {
  return /(?:^|;\s*)googtrans=\/pt\/en/.test(document.cookie) ? "en" : "pt";
}

function setCookie(value: string | null) {
  const host = location.hostname;
  // O Google grava o cookie no host e no domínio raiz; gravar/limpar nos dois evita estado preso
  const domains = ["", host, host.split(".").slice(-2).join(".")];
  const expires = value ? "" : "; expires=Thu, 01 Jan 1970 00:00:00 GMT";
  for (const d of new Set(domains)) {
    document.cookie = `googtrans=${value ?? ""}; path=/${d ? `; domain=${d}` : ""}${expires}`;
  }
}

/**
 * O Google Tradutor troca nós de texto do DOM; quando o React tenta remover um
 * nó que já foi trocado, a página quebra. Este ajuste conhecido evita o erro.
 */
function patchDomForTranslate() {
  const proto = Node.prototype as Node & { __imarcalPatched?: boolean };
  if (proto.__imarcalPatched) return;
  proto.__imarcalPatched = true;
  const removeChild = proto.removeChild;
  proto.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return removeChild.call(this, child) as T;
  };
  const insertBefore = proto.insertBefore;
  proto.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) return node;
    return insertBefore.call(this, node, ref) as T;
  };
}

function loadTranslate() {
  if (document.getElementById(SCRIPT_ID)) return;
  patchDomForTranslate();
  window.googleTranslateElementInit = () => {
    if (!window.google) return;
    new window.google.translate.TranslateElement(
      { pageLanguage: "pt", includedLanguages: "en", autoDisplay: false },
      "google_translate_element",
    );
  };
  const s = document.createElement("script");
  s.id = SCRIPT_ID;
  s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  s.async = true;
  document.body.appendChild(s);
}

export function LanguageToggle({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const [lang, setLang] = useState<Lang>("pt");

  useEffect(() => {
    if (readLang() === "en") {
      loadTranslate();
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sincroniza com o cookie, que só existe no cliente
      setLang("en");
    }
  }, []);

  const choose = (next: Lang) => {
    if (next === lang) return;
    setCookie(next === "en" ? "/pt/en" : null);
    location.reload();
  };

  const dark = tone === "dark";

  return (
    <div
      role="group"
      aria-label="Idioma / Language"
      translate="no"
      className={`notranslate relative flex h-10 items-center gap-0.5 rounded-[3px] border p-0.5 transition-colors duration-300 ${
        dark ? "border-calcite/25 text-calcite/70" : "border-green/20 text-ink-soft"
      } ${className}`}
    >
      {(["pt", "en"] as const).map((l) => {
        const active = l === lang;
        return (
          <button
            key={l}
            type="button"
            onClick={() => choose(l)}
            aria-pressed={active}
            aria-label={l === "pt" ? "Português (Brasil)" : "English (US)"}
            className={`t-label grid h-full w-11 place-items-center rounded-[2px] !text-[0.68rem] transition-colors duration-300 ${
              active
                ? dark
                  ? "bg-calcite text-forest-deep"
                  : "bg-green text-calcite"
                : dark
                  ? "hover:text-calcite"
                  : "hover:text-green"
            }`}
          >
            {l === "pt" ? "PT" : "EN"}
          </button>
        );
      })}
    </div>
  );
}

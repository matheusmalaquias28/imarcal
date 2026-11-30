/**
 * Microtipografia em português: evita palavras "viúvas" e preposições soltas no
 * fim da linha trocando alguns espaços por espaços fixos (U+00A0). O texto
 * continua idêntico na tela e para buscadores; só muda onde a linha pode quebrar.
 *
 * 1. Palavras de 1 ou 2 letras (e, a, o, à, de, do, em, no...) ficam presas à seguinte.
 * 2. As duas últimas palavras ficam juntas quando são curtas (até 14 caracteres),
 *    para nenhuma palavra cair sozinha na última linha sem risco de estourar no celular.
 *
 * Em navegadores modernos o CSS (`text-wrap: balance | pretty`) faz o resto.
 */

const NBSP = "\u00A0";
const SHORT_WORD = /(^|[\s(“"])([\p{L}]{1,2})\s+(?=\S)/gu;
const LAST_TWO = /(^|\s)(\S+) (\S+)$/u;

export function noWidows(text: string): string {
  if (!/\s/.test(text) || /^(https?:|mailto:|tel:|\/|#)/.test(text)) return text;
  // aplica duas vezes para cobrir sequências como "e a"
  let out = text.replace(SHORT_WORD, `$1$2${NBSP}`).replace(SHORT_WORD, `$1$2${NBSP}`);
  out = out.replace(LAST_TWO, (whole, lead: string, a: string, b: string) =>
    a.length + b.length + 1 <= 14 ? `${lead}${a}${NBSP}${b}` : whole,
  );
  return out;
}

/** Aplica `noWidows` em todas as strings de um objeto de conteúdo (sem mudar o tipo). */
export function typo<T>(value: T): T {
  if (typeof value === "string") return noWidows(value) as T;
  if (Array.isArray(value)) return value.map((v) => typo(v)) as T;
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      // chaves técnicas nunca mudam
      out[k] = ["slug", "id", "href", "image", "tel", "mapsUrl", "url", "segment", "index", "imagePos"].includes(k) ? v : typo(v);
    }
    return out as T;
  }
  return value;
}

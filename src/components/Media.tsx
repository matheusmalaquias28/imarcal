import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

type Props = {
  src?: string;
  alt: string;
  /** Nome do espaço, mostrado quando ainda não há imagem (para o cliente saber o que enviar) */
  slot?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  reveal?: boolean;
  quality?: 75 | 85;
};

function exists(src?: string) {
  if (!src) return false;
  if (/^https?:/.test(src)) return true;
  try {
    return fs.existsSync(path.join(process.cwd(), "public", src));
  } catch {
    return false;
  }
}

/**
 * Moldura de imagem. Se o arquivo não existir em /public, mostra um placeholder
 * desenhado com o nome do espaço, pronto para receber a foto real.
 */
export function Media({
  src,
  alt,
  slot,
  sizes = "100vw",
  priority,
  className = "",
  imgClassName = "",
  reveal = true,
  quality = 75,
}: Props) {
  const has = exists(src);
  return (
    <div
      className={`relative overflow-hidden bg-calcite-2 ${className}`}
      data-reveal={reveal ? "clip" : undefined}
    >
      {has ? (
        <Image
          src={src!}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          quality={quality}
          className={`object-cover ${imgClassName}`}
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center p-6 text-center">
          <div className="flex flex-col items-center gap-3 text-ink-soft">
            <svg viewBox="0 0 48 48" className="size-10 opacity-60" fill="none" stroke="currentColor" strokeWidth={1.2} aria-hidden>
              <rect x="6" y="10" width="36" height="28" />
              <path d="m6 32 10-10 9 9 6-6 11 11" />
              <circle cx="32" cy="18" r="3" />
            </svg>
            <span className="t-label">{slot ?? "Imagem"}</span>
          </div>
        </div>
      )}
    </div>
  );
}

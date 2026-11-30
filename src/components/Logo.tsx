import Image from "next/image";

/** Logo oficial (PNG enviado). `tone="light"` = texto branco, para fundos escuros. */
export function Logo({
  tone = "dark",
  className = "",
  priority,
}: {
  tone?: "light" | "dark";
  className?: string;
  priority?: boolean;
}) {
  return (
    <span className={`relative block aspect-[1070/213] ${className}`} translate="no">
      <Image
        src={tone === "light" ? "/brand/imarcal-logo-white.png" : "/brand/imarcal-logo-green.png"}
        alt="IMARCAL"
        fill
        sizes="240px"
        priority={priority}
        loading={priority ? "eager" : undefined}
        className="object-contain"
      />
    </span>
  );
}

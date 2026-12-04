import { ButtonLink } from "@/components/Button";
import { ArrowDown } from "@/components/Icons";
import { HeroProducts } from "@/components/home/HeroProducts";
import { hero } from "@/content/institutional";

/**
 * Hero com vídeo de fundo. Para trocar o vídeo, substitua
 * /public/video/hero.mp4 (desktop) e /public/video/hero-mobile.mp4 (celular)
 * e o quadro de capa /public/images/hero-poster.webp.
 */
export function Hero() {
  const words = hero.headline.replace(/\.$/, "");
  return (
    // No celular a hero passa da altura da tela: o título desce para a parte escura do degradê
    // e sobra um respiro acima dele para o vídeo aparecer
    <section className="relative isolate flex min-h-[40rem] flex-col max-md:min-h-[132svh] md:h-svh justify-end overflow-hidden bg-forest-deep text-calcite">
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/images/hero-poster.webp"
        aria-hidden
      >
        <source src="/video/hero-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      {/* Leitura: escurece base e topo sem esconder a imagem */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,oklch(0.215_0.04_173/0.55)_0%,oklch(0.215_0.04_173/0)_28%,oklch(0.215_0.04_173/0.35)_50%,oklch(0.215_0.04_173/0.92)_100%)]"
      />
      {/* Celular: o degradê fecha antes, para o título cair já no escuro */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent_28%,oklch(0.215_0.04_173/0.7)_46%,oklch(0.215_0.04_173/0.92)_62%)] md:hidden" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_0%_100%,oklch(0.215_0.04_173/0.6),transparent_60%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,oklch(0.215_0.04_173/0.5)_0%,oklch(0.215_0.04_173/0.15)_55%,transparent_80%)]" />

      <div className="wrap pb-8 sm:pb-10">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          {/* O ponto laranja vem do CSS para o tradutor não separá-lo da palavra. Desktop: 3 linhas */}
          <h1
            className="t-h1 hero-in max-w-[16ch] after:text-orange after:content-['.'] lg:col-span-6 lg:max-w-[20ch]"
            style={{ ["--d" as string]: "150ms" }}
          >
            {words}
          </h1>
          <div className="lg:col-span-6">
            <HeroProducts />
          </div>
        </div>

        <div className="mt-10 grid gap-8 border-t border-calcite/20 pt-8 lg:grid-cols-12 lg:items-end">
          <p className="t-lead hero-in max-w-[46ch] text-calcite/85 lg:col-span-6" style={{ ["--d" as string]: "380ms" }}>
            {hero.short}
          </p>
          <div
            className="hero-in flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end"
            style={{ ["--d" as string]: "520ms" }}
          >
            <ButtonLink href="/produtos" variant="light" className="sm:min-w-64">
              {hero.primary}
            </ButtonLink>
            <ButtonLink href="/contato" variant="ghost-light" className="sm:min-w-64">
              {hero.secondary}
            </ButtonLink>
          </div>
        </div>

        <div className="hero-in mt-8 flex items-center justify-between text-calcite/60" style={{ ["--d" as string]: "700ms" }}>
          <p className="t-label">Vargem Alta – ES · Desde 2007</p>
          <a href="#numeros" aria-label="Ir para o conteúdo" className="grid size-10 place-items-center rounded-full border border-calcite/30 transition-colors hover:border-calcite hover:text-calcite">
            <ArrowDown className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

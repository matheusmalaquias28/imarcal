import { ButtonLink } from "@/components/Button";

export default function NotFound() {
  return (
    <main data-top="light" className="pt-[var(--header-h)]">
      <section className="wrap flex min-h-[70svh] flex-col justify-center py-24">
        <p className="t-label text-orange">404</p>
        <h1 className="t-h1 mt-6 max-w-[20ch]">Esta página não foi encontrada.</h1>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/">Ir para o início</ButtonLink>
          <ButtonLink href="/produtos" variant="ghost">
            Conheça nossos produtos
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "./Icons";

type Variant = "solid" | "light" | "ghost" | "ghost-light" | "orange";

const base =
  "group/btn inline-flex min-h-14 items-center justify-between gap-6 rounded-[3px] pl-6 pr-4 text-[0.95rem] font-semibold tracking-[-0.005em] transition-[background-color,color,border-color] duration-300 ease-out [font-variation-settings:'wdth'_108]";

const variants: Record<Variant, string> = {
  solid: "bg-green text-calcite hover:bg-forest",
  light: "bg-calcite text-forest-deep hover:bg-mint",
  orange: "bg-orange text-forest-deep hover:bg-calcite",
  ghost: "border border-green/30 text-green hover:border-green hover:bg-green hover:text-calcite",
  "ghost-light": "border border-calcite/35 text-calcite hover:border-calcite hover:bg-calcite hover:text-forest-deep",
};

type Props = {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

export function ButtonLink({ href, variant = "solid", children, className = "", icon, ...rest }: Props) {
  const external = /^https?:|^mailto:|^tel:/.test(href);
  const content = (
    <>
      <span>{children}</span>
      <span className="grid size-8 place-items-center overflow-hidden" aria-hidden>
        {icon ?? (
          <ArrowUpRight className="size-[1.15rem] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        )}
      </span>
    </>
  );
  if (external) {
    return (
      <a
        href={href}
        className={`${base} ${variants[variant]} ${className}`}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {content}
    </Link>
  );
}

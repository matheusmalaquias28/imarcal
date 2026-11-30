type Props = {
  index?: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
  rule?: boolean;
};

/** Rótulo de seção: índice laranja + texto em caixa alta + linha fina. */
export function SectionLabel({ index, children, tone = "light", className = "", rule = true }: Props) {
  const text = tone === "dark" ? "text-mint" : "text-green";
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {index && <span className="t-label text-orange">{index}</span>}
      <span className={`t-label ${text}`}>{children}</span>
      {rule && (
        <span
          aria-hidden
          className={`h-px flex-1 ${tone === "dark" ? "bg-mint/20" : "bg-green/15"} max-w-40`}
        />
      )}
    </div>
  );
}

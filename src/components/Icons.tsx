import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

export function ArrowUpRight(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden {...props}>
      <path d="M7 17 17 7M8.5 7H17v8.5" strokeLinecap="square" />
    </svg>
  );
}

export function ArrowRight(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden {...props}>
      <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="square" />
    </svg>
  );
}

export function ArrowDown(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden {...props}>
      <path d="M12 4v15M6 13l6 6 6-6" strokeLinecap="square" />
    </svg>
  );
}

export function Plus(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden {...props}>
      <path d="M12 4v16M4 12h16" />
    </svg>
  );
}

export function Chevron(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function Menu(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden {...props}>
      <path d="M3 8h18M3 16h18" />
    </svg>
  );
}

export function Close(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden {...props}>
      <path d="m5 5 14 14M19 5 5 19" />
    </svg>
  );
}

export function Phone(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden {...props}>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}

export function Mail(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden {...props}>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function Pin(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden {...props}>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

export function Clock(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function Download(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden {...props}>
      <path d="M12 4v11M7 10l5 5 5-5M5 20h14" strokeLinecap="square" />
    </svg>
  );
}

export function WhatsApp(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.2 8.2 0 0 1 5.83 2.42 8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.24 8.22Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.22-.08-.39-.12-.55.13-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06a6.7 6.7 0 0 1-1.99-1.23 7.5 7.5 0 0 1-1.38-1.72c-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.55-1.34-.76-1.83-.2-.48-.4-.42-.55-.43h-.47a.9.9 0 0 0-.66.31c-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

export function Instagram(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LinkedIn(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1v5.46h-4v-4.84c0-1.16-.02-2.64-1.61-2.64-1.6 0-1.85 1.25-1.85 2.56v4.92h-4v-11Z" />
    </svg>
  );
}

export function Facebook(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.55V4.63A20.6 20.6 0 0 0 14.25 4.5c-2.24 0-3.78 1.37-3.78 3.89v2.17H7.94v2.94h2.53V21h3.03Z" />
    </svg>
  );
}

/* Ícones dos mercados atendidos: traço fino, pontas arredondadas. */
function LineIcon({ children, ...props }: P) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      {children}
    </svg>
  );
}

export const marketIcons: Record<string, (props: P) => React.JSX.Element> = {
  // Broto
  agronegocio: (p) => (
    <LineIcon {...p}>
      <path d="M12 20v-8" />
      <path d="M12 12c0-4 2.8-7 7-7 0 4.2-3 7-7 7Z" />
      <path d="M12 14.5C12 11.3 9.7 9 6 9c0 3.4 2.4 5.5 6 5.5Z" />
      <path d="M7 20h10" />
    </LineIcon>
  ),
  // Cabeça de bovino
  "nutricao-animal": (p) => (
    <LineIcon {...p}>
      <path d="M8 9h8v6.5a4 4 0 0 1-8 0Z" />
      <path d="M8 10.5c-1.8 0-3.2-.6-4-1.8 1.2-.6 2.8-.6 4 .3" />
      <path d="M16 10.5c1.8 0 3.2-.6 4-1.8-1.2-.6-2.8-.6-4 .3" />
      <path d="M9.5 9C8.4 7.9 8 6.4 8.5 4.5" />
      <path d="M14.5 9c1.1-1.1 1.5-2.6 1-4.5" />
      <path d="M10.6 17.2h.01M13.4 17.2h.01" strokeWidth={2} />
    </LineIcon>
  ),
  // Parede de tijolos
  "construcao-civil": (p) => (
    <LineIcon {...p}>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="M3 9.7h18M3 14.3h18" />
      <path d="M9 5v4.7M15 5v4.7M6 9.7v4.6M12 9.7v4.6M18 9.7v4.6M9 14.3V19M15 14.3V19" />
    </LineIcon>
  ),
  // Rolo de pintura
  "tintas-e-revestimentos": (p) => (
    <LineIcon {...p}>
      <rect x="3.5" y="3.5" width="13" height="5" rx="1.5" />
      <path d="M16.5 6h2.5a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1h-7V14" />
      <rect x="10.5" y="14" width="3" height="6.5" rx="1" />
    </LineIcon>
  ),
  // Cadeia polimérica
  "plasticos-e-polimeros": (p) => (
    <LineIcon {...p}>
      <path d="m3.5 15 4.25-6 4.25 6 4.25-6 4.25 6" />
      <circle cx="3.5" cy="15" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="7.75" cy="9" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="12" cy="15" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="16.25" cy="9" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="20.5" cy="15" r="1.4" fill="currentColor" stroke="none" />
    </LineIcon>
  ),
  // Folha de papel
  "papel-e-borrachas": (p) => (
    <LineIcon {...p}>
      <path d="M6 3h8l4 4v14H6Z" />
      <path d="M14 3v4h4" />
      <path d="M9 12h6M9 16h6" />
    </LineIcon>
  ),
  // Frasco com válvula pump
  cosmeticos: (p) => (
    <LineIcon {...p}>
      <rect x="6.5" y="10" width="11" height="11" rx="2" />
      <path d="M10 10V7.5h4V10" />
      <path d="M12 7.5V4H8.5" />
      <path d="M9.5 15.5h5" />
    </LineIcon>
  ),
};

/* Ícones dos números da página Sobre (mesma ordem de numbers.items) */
export const statIcons: ((props: P) => React.JSX.Element)[] = [
  // Capacidade produtiva: monte de minério com escala de peso
  (p) => (
    <LineIcon {...p}>
      <path d="M3 20h18" />
      <path d="M5 20l4.5-7 2.5 3 3-5L19 20" />
      <path d="M12 4v3M10.5 5.5h3" />
    </LineIcon>
  ),
  // Área: planta com cotas
  (p) => (
    <LineIcon {...p}>
      <rect x="5" y="5" width="14" height="14" />
      <path d="M5 12h7v7" />
      <path d="M3 3l2 2M21 21l-2-2" />
    </LineIcon>
  ),
  // Equipe: duas pessoas
  (p) => (
    <LineIcon {...p}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <circle cx="16.5" cy="9.5" r="2.5" />
      <path d="M16 14.6a4.5 4.5 0 0 1 4.5 4.4" />
    </LineIcon>
  ),
  // Desde: calendário
  (p) => (
    <LineIcon {...p}>
      <rect x="4" y="5.5" width="16" height="14.5" rx="1" />
      <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
      <path d="M9 14.5h.01M12 14.5h.01M15 14.5h.01" strokeWidth={2} />
    </LineIcon>
  ),
];

export const socialIcons = {
  Instagram,
  LinkedIn,
  Facebook,
} as const;

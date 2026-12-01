import { typo } from "@/lib/typo";
/**
 * Dados institucionais e de contato (copy aprovada pelo cliente).
 * Campos marcados com [A CONFIRMAR] ainda não foram enviados pela IMARCAL.
 */

export const site = typo({
  name: "IMARCAL",
  legalName: "IMARCAL – Indústria de Mármores e Calcário",
  /** Razão social e CNPJ conforme cadastro na Receita Federal. */
  registeredName: "Imarcal Indústria de Mármores e Calcário Ltda",
  cnpj: "08.916.852/0001-35",
  url: "https://imarcal.com.br",
  tagline: "Matéria-prima que movimenta diferentes indústrias.",
  description:
    "Da agricultura à indústria de transformação, a IMARCAL desenvolve e fornece soluções minerais com qualidade, tecnologia e capacidade produtiva para atender diferentes demandas do mercado.",
});

export type Phone = { label: string; tel: string; whatsapp?: boolean };

const phone = (label: string, whatsapp = true): Phone => ({
  label,
  tel: "55" + label.replace(/\D/g, ""),
  whatsapp,
});

export const contacts = typo({
  industria: {
    id: "industria",
    title: "Vendas para indústria",
    subtitle: "Orçamentos e atendimento comercial.",
    phones: [phone("(28) 99922-5862"), phone("(28) 99962-1343")],
    emails: ["comercial@imarcal.com.br", "comercial2@imarcal.com.br"],
  },
  agro: {
    id: "agro",
    title: "Vendas para agronegócio",
    subtitle: "Orçamentos e atendimento comercial.",
    phones: [phone("(28) 99985-8779"), phone("(28) 99913-0085"), phone("(28) 99986-3416")],
    emails: ["comercial.agro@imarcal.com.br"],
  },
  geral: {
    id: "geral",
    title: "Atendimento geral",
    subtitle: "",
    phones: [phone("(28) 99924-9173")],
    landlines: [phone("(28) 3036-8132", false), phone("(28) 3036-8709", false)],
    emails: [] as string[],
  },
} as const);

export type ContactChannel = keyof typeof contacts;

export const address = typo({
  street: "Rodovia ES 486, km 10,5, s/n",
  district: "Alto Gironda, Jaciguá",
  city: "Vargem Alta – ES",
  zip: "CEP 29.297-000",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rodovia+ES+486,+Alto+Gironda,+Jacigu%C3%A1,+Vargem+Alta+-+ES,+29297-000",
});

export const hours = typo([
  { days: "Segunda-feira", time: "07h às 16h" },
  { days: "Terça a sexta-feira", time: "07h às 17h" },
]);

export const coverage = typo({
  title: "Atendimento em todo o Brasil.",
  text: "A IMARCAL atende clientes em todo o território nacional, levando soluções minerais para diferentes regiões e setores produtivos.",
});

/** Perfis oficiais da IMARCAL. */
export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/imarcal.oficial/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/imarcal-es/" },
  { name: "Facebook", href: "https://www.facebook.com/oficial.imarcal" },
] as const;

export function whatsappLink(tel: string, message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${tel}${text}`;
}

export const mainWhatsapp = contacts.geral.phones[0];

export const nav = [
  {
    label: "A IMARCAL",
    href: "/sobre",
    children: [
      { label: "Sobre a IMARCAL", href: "/sobre" },
      { label: "Nossa história", href: "/sobre#historia" },
      { label: "Estrutura industrial", href: "/sobre#estrutura" },
      { label: "Qualidade e tecnologia", href: "/sobre#qualidade" },
      { label: "Sustentabilidade", href: "/sobre#sustentabilidade" },
      { label: "Transparência", href: "/sobre/transparencia" },
    ],
  },
  { label: "Produtos", href: "/produtos", mega: true },
  { label: "Soluções", href: "/solucoes" },
  { label: "Contato", href: "/contato" },
] as const;

/**
 * Relatórios de Transparência. Os PDFs ficam em /public no mesmo caminho do site
 * antigo, então links já compartilhados continuam funcionando após a troca.
 */
export const transparencyReports = typo([
  {
    period: "2º semestre de 2026",
    title: "Relatório de Transparência e Igualdade Salarial",
    href: "/arquivos/documentos/pdf/2b23043c-5856-4841-a8e2-b0be8fcce734-muojobrc.pdf",
    size: "185 KB",
  },
  {
    period: "1º semestre de 2026",
    title: "Relatório de Transparência e Igualdade Salarial",
    href: "/arquivos/documentos/pdf/9e926044-ec51-4cc1-99fb-d25b0947f945-muojnt1o.pdf",
    size: "198 KB",
  },
  {
    period: "2º semestre de 2025",
    title: "Relatório de Transparência e Igualdade Salarial",
    href: "/arquivos/documentos/pdf/b8b31d8a-805c-4dcc-8c21-6eb5223b2c34-muojm8ao.pdf",
    size: "63 KB",
  },
  {
    period: "1º semestre de 2025",
    title: "Relatório de Transparência e Igualdade Salarial",
    href: "/arquivos/documentos/pdf/d156f5d0-605c-40ab-89b8-4d03b57e8f0d-muoiwd1v.pdf",
    size: "196 KB",
  },
]);

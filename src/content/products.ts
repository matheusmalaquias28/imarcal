import { typo } from "@/lib/typo";
/** Copy aprovada: Páginas de produtos + textos do portfólio da home. */

export type ProductSlug =
  | "calcario-agricola"
  | "im-fill"
  | "im-nutrical"
  | "carbonato-de-calcio-peneirado"
  | "carbonato-de-calcio-processado"
  | "carbonato-de-calcio-micronizado";

export type Product = {
  slug: ProductSlug;
  index: string;
  name: string;
  /** Nome curto para menus e chips */
  short: string;
  segment: "agro" | "industria";
  /** Texto do portfólio (home / listagem) */
  summary: string;
  headline: string;
  description: string[];
  applications: string[];
  differentials: string[];
  cta: string;
  image: string;
  imageAlt: string;
  /** Fotos reais da embalagem (PNG com fundo transparente em /public/produtos) */
  packshots?: Packshot[];
};

export type Packshot = { src: string; alt: string; width: number; height: number };

export const products: Product[] = typo([
  {
    slug: "calcario-agricola",
    index: "01",
    name: "Calcário Agrícola",
    short: "Calcário Agrícola",
    segment: "agro",
    summary: "Para correção da acidez do solo e fornecimento de cálcio e magnésio.",
    headline: "Mais equilíbrio para o solo. Mais potencial para a produção agrícola.",
    description: [
      "O Calcário Agrícola IMARCAL é utilizado na correção da acidez do solo e como fonte de cálcio e magnésio, nutrientes essenciais para o desenvolvimento das plantas.",
      "O produto contribui para melhorar as condições químicas do solo, reduzir os efeitos tóxicos do alumínio e potencializar o aproveitamento dos fertilizantes, favorecendo a capacidade produtiva da terra.",
    ],
    applications: [
      "Correção da acidez do solo.",
      "Fornecimento de cálcio e magnésio.",
      "Redução dos efeitos tóxicos do alumínio.",
      "Melhoria das condições de desenvolvimento das culturas.",
    ],
    differentials: ["Excelente custo-benefício para produtores rurais e comércios agrícolas."],
    cta: "Solicite informações sobre o Calcário Agrícola.",
    image: "/images/agro-spreader.webp",
    imageAlt: "Vista aérea de máquina distribuindo corretivo em lavoura preparada para o plantio",
    packshots: [
      { src: "/produtos/calcario-agricola-saco.png", alt: "Saco de 50 kg de Calcário Agrícola IMARCAL", width: 747, height: 1202 },
    ],
  },
  {
    slug: "im-fill",
    index: "02",
    name: "IM-Fill",
    short: "IM-Fill",
    segment: "agro",
    summary:
      "Corretivo de solo de alta performance, desenvolvido para proporcionar maior eficiência na correção da acidez.",
    headline: "Correção de solo com mais eficiência e desempenho.",
    description: [
      "O IM-Fill é um corretivo de solo de alta performance, desenvolvido para fornecer maiores quantidades de cálcio e magnésio e promover a correção da acidez com mais rapidez e eficácia.",
      "Sua granulometria otimizada proporciona maior poder de ação e neutralização, contribuindo para o melhor aproveitamento do produto e para o desenvolvimento das plantas.",
    ],
    applications: [
      "Correção da acidez do solo.",
      "Áreas com maior exigência nutricional.",
      "Fornecimento de cálcio e magnésio.",
      "Redução dos efeitos tóxicos do alumínio.",
      "Desenvolvimento e vigor das plantas.",
    ],
    differentials: [
      "Maior quantidade de cálcio e magnésio.",
      "Granulometria otimizada.",
      "Maior eficiência de ação e neutralização.",
    ],
    cta: "Conheça o IM-Fill.",
    image: "/images/agro-split.webp",
    imageAlt: "Vista aérea de lavoura dividida entre solo preparado e cultura verde em desenvolvimento",
    packshots: [
      { src: "/produtos/im-fill.png", alt: "Saco de 50 kg do corretivo de solo IM-Fill IMARCAL", width: 888, height: 1372 },
    ],
  },
  {
    slug: "im-nutrical",
    index: "03",
    name: "IM-Nutrical",
    short: "IM-Nutrical",
    segment: "agro",
    summary: "Calcário desenvolvido especialmente para aplicações na alimentação animal.",
    headline: "Nutrição mineral para o desenvolvimento animal.",
    description: [
      "O IM-Nutrical é um calcário desenvolvido especialmente para aplicações na alimentação animal. Rico em cálcio e magnésio, fornece minerais essenciais para a saúde óssea e o desempenho produtivo dos animais.",
      "Sua alta biodisponibilidade de nutrientes favorece a absorção pelo organismo animal.",
    ],
    applications: ["Fabricação de rações.", "Suplementos minerais.", "Misturas para sal proteinado."],
    differentials: [
      "Fonte de cálcio e magnésio.",
      "Alta biodisponibilidade de nutrientes.",
      "Absorção eficiente pelo organismo animal.",
    ],
    cta: "Conheça o IM-Nutrical.",
    image: "/images/animal-cattle-pasture.webp",
    imageAlt: "Vacas em pastagem verde com montanhas ao fundo",
  },
  {
    slug: "carbonato-de-calcio-peneirado",
    index: "04",
    name: "Carbonato de Cálcio Natural Peneirado",
    short: "Peneirado",
    segment: "industria",
    summary: "Diferentes granulometrias para aplicações em revestimentos, construção civil e outras formulações.",
    headline: "Uniformidade e desempenho para diferentes aplicações industriais.",
    description: [
      "O Carbonato de Cálcio Natural Peneirado IMARCAL passa por dois processos de moagem e posteriormente por peneiramento, resultando em produtos com diferentes granulometrias, coloração branca e grãos uniformes.",
      "Suas características permitem maior controle sobre as propriedades físicas e químicas dos materiais em que é aplicado.",
    ],
    applications: [
      "Texturas rústicas.",
      "Grafiato.",
      "Blocos pré-fabricados.",
      "Bloquetes.",
      "Mármores sintéticos.",
      "Argamassa de reboco projetável.",
    ],
    differentials: [
      "Diferentes opções granulométricas.",
      "Coloração branca.",
      "Uniformidade dos grãos.",
      "Controle das características do produto final.",
    ],
    cta: "Solicite a ficha técnica.",
    image: "/images/real-grains-hand.webp",
    imageAlt: "Grãos brancos de Carbonato de Cálcio Peneirado IMARCAL escorrendo pela mão",
    packshots: [
      { src: "/produtos/carbonato-peneirado.png", alt: "Saco de 50 kg de Carbonato de Cálcio Natural IMARCAL", width: 986, height: 1594 },
      { src: "/produtos/aditivo-mineral-im40.png", alt: "Saco de 50 kg de Aditivo Mineral IM40 IMARCAL", width: 989, height: 1591 },
    ],
  },
  {
    slug: "carbonato-de-calcio-processado",
    index: "05",
    name: "Carbonato de Cálcio Natural Processado",
    short: "Processado",
    segment: "industria",
    summary: "Granulometrias mais finas para aplicações na construção civil e em formulações industriais.",
    headline: "Granulometrias mais finas para aplicações industriais.",
    description: [
      "O Carbonato de Cálcio Natural Processado IMARCAL passa por três processos de moagem, resultando em produtos com granulometrias menores e características adequadas a diferentes aplicações.",
      "Sua uniformidade granulométrica e coloração branca contribuem para o controle das propriedades físicas e químicas do produto final.",
    ],
    applications: ["Tintas.", "Texturas.", "Massa acrílica.", "Massa corrida.", "Acabamentos de gesso."],
    differentials: [
      "Diferentes opções de granulometria.",
      "Coloração branca.",
      "Uniformidade do material.",
      "Controle das características do produto final.",
    ],
    cta: "Solicite a ficha técnica.",
    image: "/images/powder-dunes.webp",
    imageAlt: "Superfície de pó mineral branco e fino formando ondulações",
    packshots: [
      { src: "/produtos/aditivo-mineral-im325.png", alt: "Saco de 50 kg de Aditivo Mineral IM325 IMARCAL", width: 988, height: 1592 },
    ],
  },
  {
    slug: "carbonato-de-calcio-micronizado",
    index: "06",
    name: "Carbonato de Cálcio Natural Micronizado",
    short: "Micronizado",
    segment: "industria",
    summary:
      "Linha de alto desempenho para formulações industriais que exigem partículas finas, uniformidade e consistência.",
    headline: "Alta performance mineral para formulações industriais.",
    description: [
      "O Carbonato de Cálcio Natural Micronizado IMARCAL integra uma linha de alto desempenho, desenvolvida para formulações industriais que exigem finura, pureza e consistência em escala.",
      "Obtido de fontes naturais e submetido a processos de moagem e micronização, apresenta partículas muito pequenas, granulometria uniforme e coloração branca.",
      "Suas características permitem maior controle sobre as propriedades físicas e químicas das formulações industriais.",
    ],
    applications: [
      "Polímeros.",
      "Tintas de alto padrão.",
      "Papel.",
      "Borrachas.",
      "EVA.",
      "Masterbatch.",
      "Cosméticos.",
    ],
    differentials: [
      "Origem mineral natural.",
      "Partículas de dimensões reduzidas.",
      "Granulometria uniforme.",
      "Coloração branca.",
      "Consistência para formulações industriais.",
    ],
    cta: "Encontre a linha ideal para sua aplicação.",
    image: "/images/powder-white.webp",
    imageAlt: "Pó branco de carbonato de cálcio micronizado em textura macro",
  },
]);

export const productBySlug = Object.fromEntries(products.map((p) => [p.slug, p])) as Record<
  ProductSlug,
  Product
>;

export const productHref = (slug: ProductSlug) => `/produtos/${slug}`;

/** Dados específicos por página */
export const nutricalAnimals = typo([
  { name: "Bovinos.", image: "/images/animal-cattle-pasture.webp", alt: "Gado bovino em pastagem" },
  { name: "Suínos.", image: "/images/animal-pigs.webp", alt: "Suínos em granja" },
  { name: "Aves.", image: "/images/animal-poultry.webp", alt: "Aves em granja de corte" },
]);

export const peneiradoMeshes = ["#10", "#12", "#14", "#16", "#20", "#30", "#40"];
export const processadoMeshes = ["#60", "#80", "#100", "#200", "#325"];
export const micronizadoLines = typo(["IMARC 03", "IMARC 04", "IMARC 05", "IMARC Premium", "IMARC Prime", "IMARC Fine"]);

export const industriesServed: Partial<Record<ProductSlug, string>> = typo({
  "carbonato-de-calcio-peneirado": "tintas, revestimentos e construção civil.",
  "carbonato-de-calcio-processado": "construção civil, tintas e revestimentos.",
  "carbonato-de-calcio-micronizado":
    "plásticos, tintas, papel, borrachas, cosméticos e outros segmentos de transformação.",
});

export const portfolioIntro = typo({
  label: "Nosso portfólio",
  headline: "Um portfólio. Diferentes possibilidades.",
  text: "Produzimos calcário e carbonato de cálcio em diferentes formas e granulometrias para atender às necessidades específicas de aplicações agrícolas e industriais.",
  button: "Conheça todos os produtos",
});

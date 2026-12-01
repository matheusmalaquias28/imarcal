import { typo } from "@/lib/typo";
import type { ProductSlug } from "./products";

/** Copy aprovada: Mercados atendidos. */

export type Market = {
  id: string;
  index: string;
  name: string;
  text: string;
  productsLabel: "Produtos" | "Produto";
  products: { name: string; slug: ProductSlug }[];
  image: string;
  imageAlt: string;
  /** object-position da foto (enquadramento) */
  imagePos?: string;
};

export const marketsIntro = typo({
  label: "Mercados atendidos",
  headline: "Soluções minerais para diferentes indústrias.",
  text: "O calcário e o carbonato de cálcio estão presentes em diferentes etapas da produção agrícola e industrial. Com um portfólio diversificado, a IMARCAL atende segmentos que exigem matérias-primas com características e granulometrias específicas.",
});

export const markets: Market[] = typo([
  {
    id: "agronegocio",
    index: "01",
    name: "Agronegócio",
    text: "Soluções minerais para correção da acidez do solo e fornecimento de cálcio e magnésio, contribuindo para melhores condições de desenvolvimento das culturas.",
    productsLabel: "Produtos",
    products: [
      { name: "Calcário Agrícola", slug: "calcario-agricola" },
      { name: "IM-Fill", slug: "im-fill" },
    ],
    image: "/images/agro-tractor.webp",
    imagePos: "82% 55%",
    imageAlt: "Trator preparando o solo em grande área agrícola, vista aérea",
  },
  {
    id: "nutricao-animal",
    index: "02",
    name: "Nutrição animal",
    text: "Produtos minerais destinados à composição de rações e suplementos, fornecendo cálcio e magnésio para a alimentação animal.",
    productsLabel: "Produto",
    products: [{ name: "IM-Nutrical", slug: "im-nutrical" }],
    image: "/images/animal-cattle-pasture.webp",
    imageAlt: "Vacas em pastagem verde com montanhas ao fundo",
  },
  {
    id: "construcao-civil",
    index: "03",
    name: "Construção civil",
    text: "Carbonato de cálcio em diferentes granulometrias para aplicações em argamassas, texturas, massas, revestimentos e materiais de construção.",
    productsLabel: "Produtos",
    products: [
      { name: "Carbonato de Cálcio Natural Peneirado", slug: "carbonato-de-calcio-peneirado" },
      { name: "Carbonato de Cálcio Natural Processado", slug: "carbonato-de-calcio-processado" },
    ],
    image: "/images/plasterer.webp",
    imageAlt: "Profissional aplicando argamassa em parede com desempenadeira",
  },
  {
    id: "tintas-e-revestimentos",
    index: "04",
    name: "Tintas e revestimentos",
    text: "Matérias-primas minerais para formulações que exigem uniformidade granulométrica, coloração branca e controle das características do produto final.",
    productsLabel: "Produtos",
    products: [
      { name: "Carbonato de Cálcio Natural Peneirado", slug: "carbonato-de-calcio-peneirado" },
      { name: "Carbonato de Cálcio Natural Processado", slug: "carbonato-de-calcio-processado" },
      { name: "Carbonato de Cálcio Natural Micronizado", slug: "carbonato-de-calcio-micronizado" },
    ],
    image: "/images/paint-cans.webp",
    imageAlt: "Latas de tinta abertas em cores variadas",
  },
  {
    id: "plasticos-e-polimeros",
    index: "05",
    name: "Plásticos e polímeros",
    text: "Carbonato de cálcio micronizado para aplicações industriais que exigem partículas finas e uniformidade nas formulações.",
    productsLabel: "Produto",
    products: [{ name: "Carbonato de Cálcio Natural Micronizado", slug: "carbonato-de-calcio-micronizado" }],
    image: "/images/plastics-pvc.webp",
    imageAlt: "Conexões plásticas de PVC dispostas sobre fundo laranja",
  },
  {
    id: "papel-e-borrachas",
    index: "06",
    name: "Papel e borrachas",
    text: "Soluções minerais utilizadas em diferentes formulações e processos de transformação industrial.",
    productsLabel: "Produto",
    products: [{ name: "Carbonato de Cálcio Natural Micronizado", slug: "carbonato-de-calcio-micronizado" }],
    image: "/images/paper.webp",
    imageAlt: "Operador manuseando pilha de papel em máquina industrial",
  },
  {
    id: "cosmeticos",
    index: "07",
    name: "Cosméticos",
    text: "Carbonato de cálcio micronizado para aplicações em formulações que utilizam matérias-primas minerais.",
    productsLabel: "Produto",
    products: [{ name: "Carbonato de Cálcio Natural Micronizado", slug: "carbonato-de-calcio-micronizado" }],
    image: "/images/cosmetics-makeup.webp",
    imageAlt: "Maquiagens, pós compactos e bases sobre mesa clara",
  },
]);

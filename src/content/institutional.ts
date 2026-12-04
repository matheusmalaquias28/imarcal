import { typo } from "@/lib/typo";
/** Copy aprovada: home (números, estrutura, qualidade, história, chamada final) e página Sobre. */

export const hero = typo({
  headline: "Matéria-prima que movimenta diferentes indústrias.",
  text: "Da agricultura à indústria de transformação, a IMARCAL desenvolve e fornece soluções minerais com qualidade, tecnologia e capacidade produtiva para atender diferentes demandas do mercado.",
  // Versão curta exibida na hero (cabe em 3 linhas)
  short: "Da agricultura à indústria de transformação, a IMARCAL fornece soluções minerais com qualidade, tecnologia e capacidade produtiva.",
  primary: "Conheça nossos produtos",
  secondary: "Fale com nosso comercial",
});

export const numbers = typo({
  label: "IMARCAL em números",
  headline: "Capacidade industrial para atender grandes demandas.",
  text: "Com uma estrutura industrial de 10.000 m², equipe de 180 colaboradores e capacidade produtiva superior a 200 mil toneladas por ano, a IMARCAL reúne estrutura e conhecimento técnico para atender diferentes setores do mercado.",
  items: [
    { prefix: "+", value: 200, suffix: " mil", unit: "toneladas/ano", label: "Capacidade produtiva" },
    { prefix: "", value: 10000, suffix: "", unit: "m²", label: "Área da unidade industrial" },
    { prefix: "", value: 180, suffix: "", unit: "colaboradores", label: "Uma equipe dedicada à operação" },
    { prefix: "Desde ", value: 2007, suffix: "", unit: "", label: "Atuação no mercado de minerais" },
  ],
});

export const structure = typo({
  label: "Estrutura industrial",
  headline: "Da origem ao produto final, controle em cada etapa.",
  text: [
    "Nossa operação integra jazida própria, processos de beneficiamento e tecnologia de produção, garantindo controle e rastreabilidade da matéria-prima.",
    "Com produção e laboratório em funcionamento 24 horas, acompanhamos as características dos materiais por meio de análises químicas e granulométricas.",
  ],
  highlights: [
    "Jazida própria.",
    "Produção em operação 24 horas.",
    "Laboratório próprio em funcionamento 24 horas.",
    "Análises químicas e granulométricas.",
    "Tecnologia para controle da distribuição granulométrica.",
  ],
  button: "Conheça nossa estrutura",
  // Versão enxuta para a home
  summary: "Jazida própria, beneficiamento e laboratório integrados, com controle e rastreabilidade da matéria-prima.",
  summaryHighlights: ["Jazida própria.", "Produção e laboratório 24 horas.", "Análises químicas e granulométricas."],
});

export const quality = typo({
  label: "Qualidade e tecnologia",
  headline: "Qualidade controlada em cada etapa.",
  text: [
    "A qualidade faz parte dos nossos processos. Investimos em tecnologia e controle técnico para acompanhar as características dos materiais produzidos e atender às especificações de diferentes aplicações.",
    "Nosso laboratório próprio realiza análises químicas e granulométricas e conta com analisador de partículas por dispersão úmida, permitindo controlar com precisão as curvas granulométricas dos produtos.",
  ],
  seal: {
    title: "ISO 9001",
    text: "Sistema de gestão da qualidade certificado nas etapas de produção do carbonato de cálcio natural.",
  },
});

export const history = typo({
  label: "Nossa história",
  headline: "Uma trajetória de evolução e desenvolvimento industrial.",
  text: [
    "Fundada em 2007, em Vargem Alta, no sul do Espírito Santo, a IMARCAL nasceu com o propósito de processar calcário de forma responsável e eficiente.",
    "O crescimento da empresa começou com o atendimento ao setor agrícola e evoluiu para uma atuação cada vez mais ampla no mercado industrial.",
    "Ao longo dessa trajetória, ampliamos nosso portfólio, investimos em tecnologia e aprimoramos nossos processos para atender diferentes necessidades do mercado.",
    "Hoje, fornecemos soluções minerais para o agronegócio, construção civil e indústrias de transformação, mantendo o compromisso com a qualidade, a confiabilidade e a evolução contínua.",
  ],
  button: "Conheça nossa história",
});

export const finalCta = typo({
  headline: "Sua indústria precisa de soluções minerais?",
  text: "Conte com a estrutura, a capacidade produtiva e o conhecimento técnico da IMARCAL. Nossa equipe está preparada para entender sua necessidade e apresentar as soluções mais adequadas para sua aplicação.",
  primary: "Solicite uma cotação",
  secondary: "Fale com nosso comercial",
});

export const about = typo({
  headline: "Uma indústria construída para atender diferentes mercados.",
  text: [
    "A IMARCAL – Indústria de Mármores e Calcário é uma empresa de mineração estabelecida em Vargem Alta, no sul do Espírito Santo.",
    "Fundada em 2007 por um grupo de empreendedores com experiência e interesse no setor mineral, iniciou suas atividades com o processamento de calcário e expandiu sua atuação ao longo dos anos, desenvolvendo um portfólio de soluções minerais para atender o agronegócio e diferentes segmentos industriais.",
    "Hoje, conta com jazida própria, unidade industrial de 10.000 m², equipe de 180 colaboradores e capacidade produtiva superior a 200 mil toneladas por ano.",
    "Com investimentos em tecnologia, controle de qualidade e aprimoramento dos processos, a IMARCAL trabalha para oferecer matérias-primas que atendam às especificações e necessidades de seus clientes.",
  ],
  commitment: "Nosso compromisso é transformar recursos minerais em soluções para diferentes cadeias produtivas.",
});

/** Conteúdos institucionais complementares */
export const qualityPolicy = typo({
  title: "Política da Qualidade",
  intro:
    "A política da qualidade da IMARCAL orienta seus processos e estabelece o compromisso da empresa com a melhoria contínua, a confiabilidade dos produtos e a satisfação dos clientes.",
  /**
   * Texto oficial publicado no site atual (imarcal.com.br). [A CONFIRMAR] se é a versão
   * aprovada vigente; a copy pede "inserir o documento oficial aprovado pela empresa".
   */
  document: [
    "A Imarcal busca garantir a satisfação dos clientes, promovendo o desenvolvimento contínuo de seus colaboradores, o envolvimento de parceiros estratégicos, o atendimento aos requisitos legais ou outros requisitos aplicáveis e a construção de uma cultura voltada para a qualidade. Este compromisso está alicerçado na melhoria contínua do Sistema de Gestão da Qualidade e na busca pela excelência em todas as suas atividades.",
    "Todos os colaboradores conhecem e aplicam a política em suas atividades diárias. A aplicação prática é acompanhada por meio da análise de indicadores de desempenho e dos resultados vinculados aos objetivos da qualidade.",
    "A Diretoria assegura os recursos necessários e lidera pelo exemplo, demonstrando compromisso efetivo com a qualidade em todos os níveis organizacionais.",
  ],
});

/** Textos oficiais publicados no site atual (imarcal.com.br). [A CONFIRMAR] versão vigente. */
export const mvv = typo({
  title: "Missão, Visão e Valores",
  mission:
    "Transformar rochas calcíticas e dolomíticas em matéria-prima para diversos segmentos industriais, com reaproveitamento de recursos minerais e responsabilidade ambiental.",
  vision:
    "Ser reconhecida e preferida por colaboradores, clientes, fornecedores e comunidade pela qualidade, atendimento e promoção humana.",
  values: [
    "Valorizar e respeitar as pessoas.",
    "Agir com comprometimento e honestidade.",
    "Preservar a segurança como bem maior: a vida.",
    "Buscar evolução contínua.",
  ],
});

export const transparency = typo({
  title: "Transparência",
  text: "Acesse os Relatórios de Transparência da IMARCAL e consulte as informações disponibilizadas pela empresa.",
});

export const sustainability = typo({
  title: "Sustentabilidade",
  text: "A IMARCAL busca desenvolver suas atividades com responsabilidade ambiental, aprimorando processos e investindo em soluções que contribuam para a utilização eficiente dos recursos naturais.",
});

export const contactPage = typo({
  headline: "Vamos encontrar a solução ideal para sua necessidade?",
  text: "Cada indústria possui suas próprias exigências. Conte para nossa equipe o que você precisa e encontre a solução mineral mais adequada para sua aplicação.",
  cta: "Entre em contato com nossa equipe.",
});

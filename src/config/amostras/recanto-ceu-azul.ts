import type { SiteConfig } from "../types";

/**
 * Amostra para o Recanto Céu Azul (São José dos Pinhais). Rota: /amostra/recanto-ceu-azul
 * Fontes: Instagram @recantoceuazuloficial, anúncio no casamentos.com.br e perfil no Google.
 * Preços e datas ficam sob consulta: o atendimento deles pede data, tipo, pessoas e serviços.
 */
const IMG = "/recanto-ceu-azul";

export const recantoCeuAzul: SiteConfig = {
  theme: {
    primary: "#1F4E79",
    primaryForeground: "#FFFFFF",
    secondary: "#E4EDF6",
    background: "#FFFFFF",
    foreground: "#1C2430",
    card: "#FFFFFF",
    muted: "#F3F7FB",
    surfaceDark: "#14263B",
    surfaceDarkForeground: "#E8EEF5",
    radius: "0.5rem",
    fonts: { heading: "playfair", body: "manrope" },
  },

  seo: {
    title: "Recanto Céu Azul · Chácara para eventos em São José dos Pinhais",
    description:
      "Casamentos, 15 anos, formaturas e eventos corporativos numa chácara no Miringuava, em São José dos Pinhais. Consulte a sua data pelo WhatsApp.",
    url: "https://www.recantoceuazul.com.br",
  },

  contact: {
    whatsapp: "5541987108920",
    whatsappMessage:
      "Olá! Vim pelo site e quero um orçamento.\nData do evento:\nTipo de evento:\nNúmero de pessoas:\nServiços que quero contratar:",
    phoneDisplay: "(41) 98710-8920",
    instagram: "https://www.instagram.com/recantoceuazuloficial/",
    instagramHandle: "@recantoceuazuloficial",
    address: "Rua Francisco Burakowski, 1688, Miringuava, São José dos Pinhais, PR",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Rua%20Francisco%20Burakowski%2C%201688%2C%20S%C3%A3o%20Jos%C3%A9%20dos%20Pinhais&t=&z=14&ie=UTF8&iwloc=&output=embed",
  },

  header: {
    logoText: "Recanto Céu Azul",
    monogram: "CA",
    subtitle: "Espaço para eventos",
    links: [],
    ctaLabel: "Consultar data",
  },

  hero: {
    eyebrow: "Chácara para eventos · São José dos Pinhais",
    headline: "Seu evento ao ar livre, **no meio do verde**.",
    subheadline:
      "Casamentos, 15 anos, formaturas e eventos de empresa numa chácara no Miringuava, a poucos minutos da cidade. Salão climatizado, gazebo para cerimônia e espaço só pra você no dia.",
    primaryCta: "Consultar minha data",
    image: `${IMG}/gazebo.jpg`,
    imageAlt: "Gazebo de madeira para cerimônia ao ar livre, com bancos e jardim",
    badges: ["Até 400 convidados", "Um evento por dia"],
    floatCard: { icon: "Star", value: "4,7", label: "332 avaliações no Google" },
  },

  gallery: {
    title: "Eventos que **aconteceram aqui**",
    subtitle: "Fotos reais do Recanto Céu Azul.",
    layout: "grid",
    items: [
      { image: `${IMG}/casamento-jardim.jpg`, label: "Casamento no jardim" },
      { image: `${IMG}/noivos.jpg`, label: "Ensaio dos noivos" },
      { image: `${IMG}/mesa-posta.jpg`, label: "Mesa posta" },
      { image: `${IMG}/painel-15-anos.jpg`, label: "Festa de 15 anos" },
      { image: `${IMG}/mesa-doces.jpg`, label: "Mesa de doces" },
      { image: `${IMG}/salao-flores.jpg`, label: "Salão decorado" },
    ],
  },

  services: {
    title: "Para cada **celebração**",
    subtitle: "Você escolhe: só o espaço ou o pacote com buffet, decoração e equipe.",
    items: [
      {
        icon: "Heart",
        title: "Casamentos",
        description: "Cerimônia no gazebo, recepção no salão e festa até de madrugada.",
      },
      {
        icon: "Cake",
        title: "15 anos e aniversários",
        description: "Espaço para a família toda, com parquinho e área externa.",
      },
      {
        icon: "GraduationCap",
        title: "Formaturas",
        description: "Salão amplo para receber a turma e os convidados.",
      },
      {
        icon: "Briefcase",
        title: "Eventos corporativos",
        description: "Confraternizações e encontros de empresa com estacionamento no local.",
      },
      {
        icon: "UtensilsCrossed",
        title: "Buffet próprio",
        description: "Cozinha tradicional e regional, com cardápio montado com você.",
      },
      {
        icon: "Sparkles",
        title: "Decoração e som",
        description: "Decoração, iluminação, DJ e cerimonialista sob consulta.",
      },
    ],
  },

  about: {
    title: "Natureza e estrutura **no mesmo lugar**",
    paragraphs: [
      "O Recanto Céu Azul é uma chácara no Miringuava, em São José dos Pinhais. Tem salão climatizado, gazebo para cerimônia ao ar livre, jardins, piscina e alojamento com banheiros para quem vai ficar.",
      "Recebemos um evento por dia. Assim o espaço inteiro fica com você e seus convidados, do começo ao fim da festa.",
    ],
    image: `${IMG}/vista-aerea.jpg`,
    imageAlt: "Vista aérea da chácara, com gramado e mata ao redor",
    credentials: [
      { label: "Salão climatizado e gazebo para cerimônia" },
      { label: "Jardins, piscina e parquinho" },
      { label: "Alojamento feminino e masculino com banheiros" },
      { label: "Estacionamento e acessibilidade" },
    ],
    signatureName: "Recanto Céu Azul",
    signatureTitle: "Espaço para eventos",
  },

  stats: {
    items: [
      { value: "400", label: "convidados", icon: "Users" },
      { value: "1", label: "evento por dia", icon: "Calendar" },
      { value: "4,7", label: "nota no Google", icon: "Star" },
      { value: "332", label: "avaliações", icon: "MessageCircle" },
    ],
  },

  testimonials: {
    title: "Quem fez a festa **aqui**",
    subtitle: "Trechos de avaliações reais publicadas no Casamentos.com.br.",
    google: {
      rating: "4,7",
      reviewsLabel: "332 avaliações",
      url: "https://maps.google.com/maps?cid=14169365746073509280",
    },
    items: [
      {
        quote: "Fomos recepcionados muito bem.",
        author: "Daiane",
        role: "Casamento, 2025",
        rating: 5,
      },
      {
        quote: "Lugar perfeito.",
        author: "Valéria",
        role: "Casamento, 2022",
        rating: 5,
      },
      {
        quote: "A dona é bem querida.",
        author: "Sandrielly",
        role: "Casamento",
        rating: 5,
      },
    ],
  },

  faq: {
    title: "Antes de **reservar**",
    items: [
      {
        question: "Quanto custa?",
        answer:
          "Depende da data, do número de convidados e dos serviços. Mande esses dados no WhatsApp que a gente monta o orçamento do seu evento.",
      },
      {
        question: "Posso alugar só o espaço?",
        answer:
          "Pode. Você aluga só o espaço e traz os seus fornecedores, ou fecha com o nosso buffet e serviços.",
      },
      {
        question: "Posso trazer meu fotógrafo, DJ ou bolo?",
        answer: "Pode. Não exigimos exclusividade de fotógrafo nem de música, e o bolo pode vir de fora.",
      },
      {
        question: "Como funciona a reserva?",
        answer:
          "A data é garantida com contrato e sinal. As condições de pagamento a gente passa junto com o orçamento.",
      },
      {
        question: "Posso visitar a chácara?",
        answer: "Pode e recomendamos. Combine o melhor horário pelo WhatsApp.",
      },
    ],
  },

  cta: {
    subtitle: "Um evento por dia.",
    title: "Veja se a sua data está livre",
    note: "Mande a data, o tipo de evento e o número de pessoas. A gente responde com o orçamento.",
    primaryCta: "Consultar pelo WhatsApp",
  },

  location: {
    title: "Como **chegar**",
    subtitle: "No Miringuava, área rural de São José dos Pinhais, perto da cidade.",
    hours: [
      { days: "Visitas", hours: "Com hora marcada" },
      { days: "Orçamentos", hours: "Pelo WhatsApp" },
    ],
  },

  footer: {
    monogram: "CA",
    name: "Recanto Céu Azul",
    subline: "Espaço para eventos · Casamentos, 15 anos, formaturas e corporativos",
    copyright: "São José dos Pinhais, PR",
  },

  sections: {
    order: ["hero", "gallery", "services", "about", "stats", "testimonials", "faq", "cta", "location"],
  },
};

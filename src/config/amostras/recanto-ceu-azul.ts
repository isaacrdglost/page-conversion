import type { VenueConfig } from "../venue";

/**
 * Amostra para o Recanto Céu Azul (São José dos Pinhais). Rota: /amostra/recanto-ceu-azul
 * Identidade: logo e verdes do próprio espaço (folha verde e mostarda).
 * Fontes: Instagram @recantoceuazuloficial, anúncio no casamentos.com.br e perfil no Google.
 * Preço fica sob consulta: o atendimento deles pede data, tipo, pessoas e serviços.
 */
const IMG = "/recanto-ceu-azul";

export const recantoCeuAzul: VenueConfig = {
  theme: {
    primary: "#505926",
    primaryForeground: "#FFFFFF",
    secondary: "#EDEBD9",
    background: "#FBFAF5",
    foreground: "#22251A",
    card: "#FFFFFF",
    muted: "#F2F0E6",
    surfaceDark: "#2F3517",
    surfaceDarkForeground: "#F4F2E6",
    radius: "0.375rem",
    fonts: { heading: "cormorant", body: "manrope" },
  },

  seo: {
    title: "Recanto Céu Azul · Chácara para casamentos e eventos em São José dos Pinhais",
    description:
      "Casamentos, 15 anos, formaturas e eventos de empresa numa chácara no Miringuava, em São José dos Pinhais. Até 400 convidados, um evento por dia.",
    url: "https://www.recantoceuazul.com.br",
  },

  contact: {
    whatsapp: "5541987108920",
    whatsappMessage:
      "Olá! Vim pelo site e quero um orçamento.\n\nData do evento: \nTipo de evento: \nNúmero de pessoas: \nServiços que quero contratar: ",
    phoneDisplay: "(41) 98710-8920",
    instagram: "https://www.instagram.com/recantoceuazuloficial/",
    instagramHandle: "@recantoceuazuloficial",
    address: "Rua Francisco Burakowski, 1688, Miringuava, São José dos Pinhais, PR",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Rua%20Francisco%20Burakowski%2C%201688%2C%20S%C3%A3o%20Jos%C3%A9%20dos%20Pinhais&t=&z=14&ie=UTF8&iwloc=&output=embed",
  },

  logo: { src: `${IMG}/logo.svg`, alt: "Recanto Céu Azul", width: 882, height: 462 },
  google: { score: 4.7, count: 332, url: "https://maps.google.com/maps?cid=14169365746073509280" },

  nav: [
    { label: "O espaço", href: "#espaco" },
    { label: "Casamentos", href: "#casamentos" },
    { label: "15 anos", href: "#quinze-anos" },
    { label: "Empresas", href: "#empresas" },
    { label: "Dúvidas", href: "#duvidas" },
  ],

  hero: {
    eyebrow: "Chácara para eventos · São José dos Pinhais",
    title: "Casamentos e festas no meio do verde",
    text: "Chácara no Miringuava, perto da cidade, com salão climatizado e gazebo para cerimônia ao ar livre.",
    cta: "Consultar data",
    secondaryCta: "Ver o espaço",
    photos: [
      { src: `${IMG}/gazebo.jpg`, alt: "Gazebo de madeira para cerimônia ao ar livre, com bancos no gramado" },
      { src: `${IMG}/casamento-jardim.jpg`, alt: "Noivos comemorando com os padrinhos no jardim" },
      { src: `${IMG}/mesa-posta.jpg`, alt: "Mesa posta com arranjo de flores no salão" },
    ],
  },

  stats: [
    { value: "400", label: "convidados", icon: "Users" },
    { value: "332", label: "avaliações no Google", icon: "Star" },
    { value: "4h", label: "fim da festa", icon: "Moon" },
    { value: "1", label: "evento por dia", icon: "CalendarCheck" },
  ],

  space: {
    eyebrow: "O espaço",
    title: "Natureza e estrutura no mesmo lugar",
    text: "Você pode alugar só o espaço e trazer seus fornecedores, ou fechar com o buffet e os serviços da casa.",
    features: [
      { title: "Salão climatizado", text: "Amplo, para recepção, jantar e pista.", icon: "Snowflake" },
      { title: "Gazebo e jardins", text: "Cerimônia ao ar livre, com bancos de madeira.", icon: "Trees" },
      { title: "Piscina e parquinho", text: "Área externa para as crianças.", icon: "WavesLadder" },
      { title: "Alojamento", text: "Feminino e masculino, com banheiros.", icon: "BedDouble" },
      { title: "Buffet próprio", text: "Cardápio montado com você.", icon: "UtensilsCrossed" },
      { title: "Estacionamento", text: "No local, com acessibilidade.", icon: "Car" },
    ],
    photos: [
      { src: `${IMG}/vista-aerea.jpg`, alt: "Vista aérea da chácara, com gramado e mata ao redor", label: "Vista aérea" },
      { src: `${IMG}/salao-mesas.jpg`, alt: "Salão com mesas postas e arranjos de flores", label: "Salão" },
      { src: `${IMG}/salao-flores.jpg`, alt: "Mesa de honra com flores no salão", label: "Mesa de honra" },
      { src: `${IMG}/bolo.jpg`, alt: "Bolo branco de três andares com painel de fundo", label: "Bolo" },
      { src: `${IMG}/mesa-doces.jpg`, alt: "Mesa de doces decorada com flores", label: "Mesa de doces" },
    ],
  },

  events: [
    {
      id: "casamentos",
      eyebrow: "Casamentos",
      title: "Do sim no gazebo à festa até de madrugada",
      text: "Cerimônia ao ar livre, recepção no salão e a festa no mesmo lugar, sem deslocamento para os convidados.",
      highlights: [
        "Gazebo com bancos de madeira para a cerimônia",
        "Festa liberada até as 4h",
        "Fotógrafo, DJ e bolo de sua escolha, sem exclusividade",
        "Alojamento para os noivos e a família",
      ],
      photos: [
        { src: `${IMG}/casamento-jardim.jpg`, alt: "Noivos comemorando no jardim com os padrinhos" },
        { src: `${IMG}/noivos.jpg`, alt: "Retrato dos noivos ao ar livre" },
        { src: `${IMG}/noivos-jardim.jpg`, alt: "Noivos abraçados sob as árvores" },
      ],
      cta: "Orçar meu casamento",
      formType: "casamento",
    },
    {
      id: "quinze-anos",
      eyebrow: "15 anos e aniversários",
      title: "Uma festa do tamanho da família",
      text: "Salão para receber todo mundo, área externa para as crianças e a decoração montada do seu jeito.",
      highlights: [
        "Painel, mesa de doces e decoração sob medida",
        "Parquinho e piscina de bolinhas para as crianças",
        "Buffet da casa ou o seu",
      ],
      photos: [
        { src: `${IMG}/painel-15-anos.jpg`, alt: "Painel de folhagens e flores com o número 15 iluminado" },
        { src: `${IMG}/mesa-flores-15.jpg`, alt: "Estante com flores e fotos da debutante" },
        { src: `${IMG}/mesa-doces.jpg`, alt: "Mesa de doces com arranjo suspenso de flores" },
      ],
      cta: "Orçar minha festa",
      formType: "15 anos ou aniversário",
    },
    {
      id: "empresas",
      eyebrow: "Formaturas e empresas",
      title: "Confraternizações com espaço de sobra",
      text: "Para formaturas, festas de fim de ano e encontros de equipe, com estacionamento e salão climatizado.",
      highlights: [
        "Até 400 convidados",
        "Estacionamento no local",
        "Campo de futebol suíço e área de lazer",
      ],
      photos: [
        { src: `${IMG}/salao-mesas.jpg`, alt: "Salão montado com mesas redondas" },
        { src: `${IMG}/mesa-honra.jpg`, alt: "Mesa principal decorada com flores laranja" },
        { src: `${IMG}/mesa-posta.jpg`, alt: "Detalhe de mesa posta" },
      ],
      cta: "Orçar meu evento",
      formType: "formatura ou evento de empresa",
    },
  ],

  steps: [
    { icon: "MessageCircle", title: "Conte o seu evento", text: "Data, tipo de festa e número de convidados. A gente responde com o orçamento." },
    { icon: "MapPinned", title: "Visite a chácara", text: "Marque um horário para conhecer o salão, o gazebo e os jardins." },
    { icon: "Handshake", title: "Garanta a data", text: "A reserva é feita com contrato e sinal. Um evento por dia, então a data é sua." },
  ],

  reviews: {
    title: "Quem fez a festa aqui",
    items: [
      { quote: "Fomos recepcionados muito bem.", author: "Daiane", detail: "Casamento, 2025", source: "Casamentos.com.br" },
      { quote: "Lugar perfeito.", author: "Valéria", detail: "Casamento, 2022", source: "Casamentos.com.br" },
      { quote: "A dona é bem querida.", author: "Sandrielly", detail: "Casamento", source: "Casamentos.com.br" },
    ],
  },

  faq: [
    {
      question: "Quanto custa?",
      answer:
        "Depende da data, do número de convidados e dos serviços. Preencha o pedido de orçamento que a gente responde com os valores do seu evento.",
    },
    {
      question: "Posso alugar só o espaço?",
      answer: "Pode. Você aluga o espaço e traz seus fornecedores, ou fecha com o buffet e os serviços da casa.",
    },
    {
      question: "Posso trazer fotógrafo, DJ e bolo?",
      answer: "Pode. Não exigimos exclusividade de fotógrafo nem de música, e o bolo pode vir de fora.",
    },
    {
      question: "Até que horas vai a festa?",
      answer: "A festa pode ir até as 4h.",
    },
    {
      question: "Como funciona a reserva?",
      answer: "A data é garantida com contrato e sinal. As condições de pagamento vão junto com o orçamento.",
    },
    {
      question: "Posso visitar a chácara?",
      answer: "Pode e recomendamos. Combine o melhor horário pelo WhatsApp.",
    },
  ],

  quote: {
    title: "Veja se a sua data está livre",
    text: "Preencha o básico e a mensagem chega pronta no nosso WhatsApp. Respondemos com o orçamento e os horários de visita.",
    types: [
      { label: "Casamento", icon: "Heart" },
      { label: "15 anos ou aniversário", icon: "Cake" },
      { label: "Formatura", icon: "GraduationCap" },
      { label: "Evento de empresa", icon: "Briefcase" },
      { label: "Outro", icon: "Sparkles" },
    ],
    guests: ["Até 100", "100 a 200", "200 a 300", "300 a 400"],
    services: ["Só o espaço", "Buffet", "Decoração", "Iluminação e DJ", "Cerimonialista", "Alojamento"],
  },

  location: {
    title: "No Miringuava, perto da cidade",
    text: "Área rural de São José dos Pinhais, com acesso fácil para quem vem de Curitiba e região.",
  },

  footer: {
    line: "Espaço para eventos · Casamentos, 15 anos, formaturas e empresas",
    city: "São José dos Pinhais, PR",
  },
};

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

  facebook: "https://www.facebook.com/RecantoCeuAzul/",
  logo: { src: `${IMG}/logo.svg`, alt: "Recanto Céu Azul", width: 882, height: 462 },
  google: { score: 4.7, count: 332, url: "https://maps.google.com/maps?cid=14169365746073509280" },

  nav: [
    { label: "O espaço", href: "#espaco" },
    { label: "Casamentos", href: "#casamentos" },
    { label: "15 anos", href: "#quinze-anos" },
    { label: "Empresas", href: "#empresas" },
    { label: "Galeria", href: "#galeria" },
    { label: "Dúvidas", href: "#duvidas" },
  ],

  hero: {
    eyebrow: "Chácara para eventos · São José dos Pinhais",
    title: "Casamentos e festas no meio do verde",
    text: "Chácara no Miringuava, perto da cidade, com salão climatizado e gazebo para cerimônia ao ar livre.",
    cta: "Consultar data",
    secondaryCta: "Ver o espaço",
    photos: [
      { src: `${IMG}/noivos-brinde.jpg`, alt: "Noivos sorrindo e brindando com espumante no salão", focus: "50% 30%" },
      { src: `${IMG}/madrinhas.jpg`, alt: "Noiva e madrinhas no gramado em frente ao pergolado", focus: "50% 75%" },
      { src: `${IMG}/padrinhos.jpg`, alt: "Noivo carregado pelos padrinhos no gramado", focus: "50% 70%" },
    ],
  },

  stats: [
    { value: "400", label: "convidados", icon: "Users" },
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
      { src: `${IMG}/salao.jpg`, alt: "Salão com paredes de vidro e mesas decoradas", label: "Salão" },
      { src: `${IMG}/salao-vista.jpg`, alt: "Mesa posta no salão com vista para a mata", label: "Vista para a mata" },
      { src: `${IMG}/lounge.jpg`, alt: "Lounge com sofá verde, poltronas e jardim vertical", label: "Lounge" },
      { src: `${IMG}/piscina.jpg`, alt: "Piscina ao lado do quiosque, cercada de palmeiras", label: "Piscina" },
      { src: `${IMG}/natureza.jpg`, alt: "Tucanos nas árvores da chácara", label: "Natureza" },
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
        { src: `${IMG}/noivos-carro.jpg`, alt: "Noivos abraçados ao lado de um carro antigo, com o véu ao vento" },
        { src: `${IMG}/cerimonia-convidados.jpg`, alt: "Convidados sentados nos bancos durante a cerimônia no gramado", focus: "50% 80%" },
        { src: `${IMG}/noiva-gramado.jpg`, alt: "Noiva sentada no gramado com o vestido aberto e buquê de rosas" },
      ],
      cta: "Orçar meu casamento",
      quoteType: "Casamento",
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
        { src: `${IMG}/quinze-anos.jpg`, alt: "Mesa do bolo com o número 15 decorado" },
        { src: `${IMG}/mesa-doces.jpg`, alt: "Mesa de doces e bolos com folhagens tropicais" },
        { src: `${IMG}/bolos.jpg`, alt: "Bolos e doces com arranjos de flores" },
      ],
      cta: "Orçar minha festa",
      quoteType: "15 anos ou aniversário",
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
        { src: `${IMG}/salao-noite.jpg`, alt: "Salão montado com toalhas escuras e iluminação de palco" },
        { src: `${IMG}/mesa-madeira.jpg`, alt: "Mesa de madeira posta com flores e taças" },
        { src: `${IMG}/mesa-posta.jpg`, alt: "Detalhe de mesa posta com cardápio e taças" },
      ],
      cta: "Orçar meu evento",
      quoteType: "Evento de empresa",
    },
  ],

  gallery: {
    eyebrow: "Galeria",
    title: "Momentos que aconteceram aqui",
    photos: [
      { src: `${IMG}/galeria/pergolado-flores.jpg`, alt: "Cerimônia montada no pergolado com flores e passarela vermelha" },
      { src: `${IMG}/galeria/cerimonia-campo.jpg`, alt: "Bancos de madeira e arranjos de rosas para cerimônia no campo" },
      { src: `${IMG}/galeria/buffet-noiva.jpg`, alt: "Noiva e convidados no salão, ao lado do buffet" },
      { src: `${IMG}/galeria/cerimonia-tenda-luzes.jpg`, alt: "Convidados na cerimônia sob a tenda com varal de luzes" },
      { src: `${IMG}/galeria/mesa-verde.jpg`, alt: "Mesa posta com guardanapos verdes e arranjo de flores" },
      { src: `${IMG}/galeria/arco-noite.jpg`, alt: "Arco de capim dos pampas no gramado ao anoitecer" },
      { src: `${IMG}/galeria/buque.jpg`, alt: "Noiva segurando o buquê de rosas" },
      { src: `${IMG}/galeria/tenda-flores.jpg`, alt: "Tenda transparente com arranjo de flores suspenso" },
      { src: `${IMG}/galeria/decoracao-estante.jpg`, alt: "Estante decorada com flores e vasos azuis" },
      { src: `${IMG}/galeria/passarela-campo.jpg`, alt: "Passarela branca no gramado entre os bancos" },
      { src: `${IMG}/galeria/mesas-salao.jpg`, alt: "Mesas redondas postas no salão" },
      { src: `${IMG}/galeria/mesa-doces-madeira.jpg`, alt: "Mesa de doces sobre mesa de madeira antiga" },
    ],
  },

  steps: [
    { icon: "MessageCircle", title: "Conte o seu evento", text: "Data, tipo de festa e número de convidados. A gente responde com o orçamento." },
    { icon: "MapPinned", title: "Visite a chácara", text: "Marque um horário para conhecer o salão, o gazebo e os jardins." },
    { icon: "Handshake", title: "Garanta a data", text: "A reserva é feita com contrato e sinal. Um evento por dia, então a data é sua." },
  ],

  reviews: {
    title: "Quem fez a festa aqui",
    items: [
      { quote: "As duas festas mais importantes que realizamos foram realizadas nessa chácara. Nosso casamento em 2015 e o 1º aninho de nossa filha em 2023. O lugar é perfeito, tudo muito organizado, recomendamos muito a todos!", author: "Mariane C.", kind: "Casamento e aniversário", rating: 5, source: "Google", date: "2023" },
      { quote: "Local excelente, amplo, lindo. Fui numa confraternização de fim de ano da empresa e fomos muito bem recebidos e a comida é ótima. Super recomendo.", author: "Sandra M.", kind: "Confraternização de empresa", rating: 5, source: "Google", date: "2023" },
      { quote: "Vamos lá todo ano em novembro, com a igreja, boas conversas, momentos de comunhão e diversão.", author: "Quarentona", kind: "Encontro da igreja", rating: 5, source: "Google", date: "2026" },
      { quote: "Excelente estrutura para eventos! Atendimento exemplar e comida maravilhosa. Recomendo.", author: "Vanessa A.", kind: "Evento", rating: 5, source: "Google", date: "2019" },
      { quote: "Lugar lindo, aconchegante, muito bom e atendimento de primeira. Fomos muito bem atendidos e a comida maravilhosa, tudo feito com muito carinho. Super recomendo.", author: "Gustavo R.", kind: "Evento", rating: 5, source: "Google", date: "2023" },
      { quote: "Lugar maravilhoso!", author: "Franiele G.", kind: "Festa", rating: 5, source: "Google", date: "2026" },
      { quote: "Lugar lindo, comida muito saborosa com bastante variedade, piscina aquecida, banheiro com duchas que não dá vontade de sair. Super recomendo, espero voltar em breve!", author: "Nara O.", kind: "Evento", rating: 5, source: "Google", date: "2023" },
      { quote: "Lindo recanto, um lugar para ficar muito à vontade. Todas as paisagens são lindas em volta, fora que estão sempre reformando e melhorando suas comodidades!", author: "Lucas S.", kind: "Evento", rating: 5, source: "Google", date: "2024" },
      { quote: "Lugar top, comida excelente, super recomendo!", author: "Claudinei S.", kind: "Aniversário", rating: 5, source: "Google", date: "2023" },
      { quote: "Ótima estrutura, atendimento excelente.", author: "Elaine H.", kind: "Evento", rating: 4, source: "Google", date: "2022" },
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

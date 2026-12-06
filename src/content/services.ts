export type Service = {
  title: string;
  description: string;
};

export type ServiceIcon = "store" | "menu" | "calendar" | "gear";

export const services: (Service & { icon: ServiceIcon })[] = [
  {
    icon: "store",
    title: "Página do seu negócio",
    description:
      "Quem você é, o que oferece, fotos, horários e mapa. Para ser encontrado no Google.",
  },
  {
    icon: "menu",
    title: "Cardápio ou catálogo digital",
    description: "Seus produtos e preços num link fácil de mandar pelo WhatsApp e pelo Instagram.",
  },
  {
    icon: "calendar",
    title: "Agendamento simples",
    description:
      "Seu cliente escolhe o horário e você recebe a confirmação, sem troca de mensagens.",
  },
  {
    icon: "gear",
    title: "Sistema sob medida",
    description: "Cadastro de clientes, controle de pedidos ou o que o seu dia a dia pedir.",
  },
];

export const steps: Service[] = [
  {
    title: "A gente conversa",
    description: "Pelo WhatsApp, você conta como funciona o seu negócio e o que precisa.",
  },
  {
    title: "Você vê antes",
    description: "Mostramos um modelo da página para você aprovar ou pedir ajustes.",
  },
  {
    title: "Seu site no ar",
    description: "Publicamos com endereço próprio e ensinamos você a usar.",
  },
];

/** Faixa que rola abaixo do topo: o que todo site do estúdio tem. */
export const benefits = [
  "Pronto para celular",
  "Botão direto para o WhatsApp",
  "Aparece no Google",
  "Endereço próprio",
  "Mapa e horário de funcionamento",
  "Fotos dos seus produtos",
  "Mudanças rápidas",
];

/** Destaques em números grandes. */
export const highlights = [
  { value: "1 link", label: "para mandar no WhatsApp, no Instagram e no Google" },
  { value: "Zero", label: "configuração: domínio, hospedagem e publicação ficam com a gente" },
  { value: "3 passos", label: "da primeira conversa até o site no ar" },
];

// TODO: revisar as respostas com as condições reais do estúdio (prazos e preços).
export const faq = [
  {
    question: "Serve para o meu tipo de negócio?",
    answer:
      "Se você atende clientes, serve. Padaria, salão, oficina, loja, consultório, prestador de serviço: o site é montado em volta do que o seu negócio faz.",
  },
  {
    question: "Preciso entender de tecnologia?",
    answer:
      "Não. Você conta como funciona o seu negócio e a gente cuida do resto: domínio, hospedagem e publicação.",
  },
  {
    question: "Quanto tempo leva para ficar pronto?",
    answer:
      "Depende do que o seu negócio precisa. Uma página simples costuma ficar pronta em poucos dias depois que você aprova o modelo.",
  },
  {
    question: "O que eu preciso ter para começar?",
    answer:
      "Logo (se tiver), algumas fotos, horários, endereço e a lista de serviços ou produtos. Não precisa estar tudo pronto: o que faltar, a gente ajuda a resolver junto.",
  },
  {
    question: "Não tenho logo nem fotos boas. E agora?",
    answer:
      "Dá para começar com o que você tem. Ajudamos a escolher cores, organizar as fotos do celular e montar uma cara bonita para o negócio.",
  },
  {
    question: "Consigo mudar preços e horários depois?",
    answer: "Sim. Mudanças pequenas são rápidas: é só mandar uma mensagem.",
  },
];

/** Comparativo "Instagram ou site?": o que cada um entrega. */
export const comparison = [
  { item: "Aparece quando procuram no Google", instagram: false, site: true },
  { item: "Endereço próprio, como seunegocio.com.br", instagram: false, site: true },
  { item: "Não depende do algoritmo para ser visto", instagram: false, site: true },
  { item: "Serviços, horários e mapa organizados num lugar só", instagram: false, site: true },
  { item: "Mostra fotos e o dia a dia do negócio", instagram: true, site: true },
];

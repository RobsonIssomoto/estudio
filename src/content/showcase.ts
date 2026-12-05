// Telas ilustrativas que passam no iPhone do topo da home. Nomes fictícios.
// Fotos: Unsplash (licença livre para uso comercial), em /public/images.

export type Showcase = {
  business: string;
  niche: string;
  service: string;
  image: string;
  imageAlt: string;
  status: string;
  /** Linhas da tela: nome à esquerda, detalhe (preço, horário) à direita. */
  items: { name: string; detail: string }[];
  action: string;
};

export const showcases: Showcase[] = [
  {
    business: "Pão da Esquina",
    niche: "Padaria",
    service: "Página do negócio",
    image: "/images/padaria.webp",
    imageAlt: "Vitrine de padaria com croissants e pães doces",
    status: "Aberto hoje · 6h às 20h",
    items: [
      { name: "Pão francês", detail: "R$ 0,90" },
      { name: "Croissant", detail: "R$ 7" },
      { name: "Café coado", detail: "R$ 5" },
      { name: "Bolo de fubá", detail: "R$ 18" },
    ],
    action: "Como chegar",
  },
  {
    business: "Brasa Burger",
    niche: "Hamburgueria",
    service: "Cardápio digital",
    image: "/images/hamburgueria.webp",
    imageAlt: "Hambúrguer com queijo, alface e tomate",
    status: "Entrega no bairro · 18h às 23h",
    items: [
      { name: "Clássico", detail: "R$ 28" },
      { name: "Duplo bacon", detail: "R$ 36" },
      { name: "Batata rústica", detail: "R$ 16" },
      { name: "Milkshake", detail: "R$ 19" },
    ],
    action: "Pedir no WhatsApp",
  },
  {
    business: "Navalha Barbearia",
    niche: "Barbearia",
    service: "Agendamento",
    image: "/images/barbearia.webp",
    imageAlt: "Barbeiro aparando a barba de um cliente",
    status: "Horários livres hoje",
    items: [
      { name: "Corte", detail: "10h" },
      { name: "Barba", detail: "14h30" },
      { name: "Corte + barba", detail: "16h" },
      { name: "Sobrancelha", detail: "17h30" },
    ],
    action: "Agendar horário",
  },
];

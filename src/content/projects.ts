export type Project = {
  slug: string;
  title: string;
  niche: string;
  summary: string;
  /** Caminho em /public, ex.: "/projects/padaria.webp". Sem imagem, o card mostra um fundo neutro. */
  image?: string;
  /** Sem url, o projeto aparece como "em breve". */
  url?: string;
  stack: string[];
  date: string;
};

export const projects: Project[] = [
  {
    slug: "estudio",
    title: "Este site",
    niche: "Estúdio web",
    summary: "A vitrine do próprio estúdio: tema claro e escuro, design system e deploy contínuo.",
    image: "/projects/estudio.webp",
    url: "https://estudio-omega-one.vercel.app",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    date: "2026-12",
  },
  {
    slug: "alecrim",
    title: "Alecrim Cozinha & Bar",
    niche: "Restaurante",
    summary:
      "Site-modelo para restaurantes: cardápio online, unidades com mapa e pedido de reserva.",
    image: "/projects/restaurante.webp",
    url: "https://restaurante-livid-one.vercel.app",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    date: "2026-12",
  },
];

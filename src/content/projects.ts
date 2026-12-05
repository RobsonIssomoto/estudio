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
    summary: "A vitrine do próprio estúdio: design system, testes automatizados e deploy contínuo.",
    url: "https://github.com/RobsonIssomoto/estudio",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    date: "2026-12",
  },
  {
    slug: "proximo",
    title: "Próximo projeto",
    niche: "Nicho a definir",
    summary: "Uma página-demo para um pequeno negócio, em construção.",
    stack: [],
    date: "2027-01",
  },
];

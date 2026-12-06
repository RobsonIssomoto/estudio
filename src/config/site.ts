// Dados do estúdio. Trocar o nome, contatos e textos só aqui.
// TODO: substituir o WhatsApp e o e-mail pelos reais antes do deploy.
export const site = {
  name: "Estúdio",
  description:
    "Sites simples para o seu negócio: o que você faz, seus horários, onde fica e um botão direto para o seu WhatsApp.",
  // Trocar pelo domínio próprio quando for comprado.
  url: "https://estudio-omega-one.vercel.app",
  city: "Atibaia (SP)",
  // Mesma cidade em partes, para os dados estruturados do Google (JSON-LD).
  locality: "Atibaia",
  region: "SP",
  // Opcionais: aparecem no rodapé só quando preenchidos.
  address: "",
  cnpj: "",
  whatsapp: "(11)97464-6579",
  whatsappMessage: "Olá! Vi o site do Estúdio e quero conversar sobre um site para o meu negócio.",
  email: "robson.issomoto@cps.aluno.sp.gov.br",
} as const;

/** Links do menu principal, usados no header e no rodapé. */
export const navLinks = [
  { href: "/#servicos", label: "Serviços" },
  { href: "/projetos", label: "Projetos" },
  { href: "/sobre", label: "Sobre" },
  { href: "/#duvidas", label: "Dúvidas" },
] as const;

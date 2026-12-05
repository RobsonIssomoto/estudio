# 03 — Casos de uso e arquitetura

## Atores

- **Visitante**: dono de pequeno negócio ou recrutador.
- **Administrador**: o dono do estúdio (você).

## Casos de uso

### UC01 — Conhecer os serviços

1. O visitante abre o site (Google, Instagram, link direto).
2. Lê a proposta de valor e rola até Serviços.
3. Entende o que é oferecido e para quem.

- **Resultado:** o visitante sabe se o estúdio resolve o problema dele.

### UC02 — Ver um projeto

1. O visitante vai até Projetos.
2. Vê o card (imagem, nicho, resumo).
3. Clica em "Ver projeto" e o projeto abre em nova aba.

- **Alternativo:** projeto com status "em breve" mostra o card sem link.

### UC03 — Entrar em contato

1. O visitante clica em "Falar no WhatsApp" (hero, CTA final ou botão flutuante).
2. O WhatsApp abre com mensagem pré-preenchida (`https://wa.me/55DDDNUMERO?text=...`).

- **Alternativo:** clica no e-mail (`mailto:`).

### UC04 — Publicar um projeto (administrador)

1. Coloca a imagem em `public/projects/<slug>.webp`.
2. Adiciona um item em `src/content/projects.ts`.
3. Faz commit e push na `main`; o CI roda e a Vercel publica.

## Modelo de dados

```ts
type Project = {
  slug: string; // "padaria-pao-quente"
  title: string;
  niche: string; // "Padaria", "Quadra de futebol"
  summary: string;
  image: string; // "/projects/padaria-pao-quente.webp"
  url?: string; // ausente = "em breve"
  stack: string[];
  date: string; // "2027-01"
  status: "publicado" | "em-breve";
};
```

## Arquitetura

```
GitHub (main) ──push──> GitHub Actions (lint, testes, build, e2e)
      │
      └──────────────> Vercel (build Next.js, site estático/SSG, CDN, HTTPS)
                              ▲
Cloudflare DNS (domínio) ─────┘
```

- Site estático gerado no build (sem servidor nem banco na v1).
- Conteúdo em arquivos TypeScript: tipado, versionado, sem custo.
- Quando houver formulário/painel, entram Supabase (Postgres) + Prisma e Server Actions.

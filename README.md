# Estúdio

Site institucional de um estúdio de desenvolvimento web que cria sites, aplicações e sistemas para pequenos negócios e MEIs.

**No ar:** https://estudio-omega-one.vercel.app

> "Estúdio" é um nome provisório, definido em `src/config/site.ts`.

## Páginas

- **Início**: topo com foto em duotone, faixa de benefícios, serviços, "Por que ter um site", comparativo Instagram × site, como funciona, perguntas frequentes e contato.
- **Projetos**: portfólio.
- **Sobre**: quem somos, o que fazemos e como trabalhamos.

O site tem tema claro e escuro (segue o sistema e lembra a escolha), transição suave entre páginas e um botão flutuante do WhatsApp.

## Tecnologias

- [Next.js 16](https://nextjs.org) (App Router, `cacheComponents`), React 19 e TypeScript
- Tailwind CSS v4 (tokens de cor no `@theme` de `src/app/globals.css`)
- Vitest + Testing Library (testes unitários) e Playwright (e2e, desktop e celular)
- GitHub Actions (CI), Vercel (hospedagem) e Cloudflare (DNS)

## Como rodar

Requer Node 24.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Comando          | O que faz                                                      |
| ---------------- | -------------------------------------------------------------- |
| `npm run dev`    | Servidor de desenvolvimento                                    |
| `npm run build`  | Build de produção                                              |
| `npm run check`  | Formatação + lint + tipos + testes unitários (antes do commit) |
| `npm test`       | Testes unitários (Vitest)                                      |
| `npm run e2e`    | Testes ponta a ponta (Playwright)                              |
| `npm run format` | Aplica o Prettier                                              |

## Onde editar

| O quê                                           | Arquivo                   |
| ----------------------------------------------- | ------------------------- |
| Nome, contatos, cidade, domínio                 | `src/config/site.ts`      |
| Serviços, passos, benefícios, FAQ e comparativo | `src/content/services.ts` |
| Projetos do portfólio                           | `src/content/projects.ts` |
| Cores e tokens do tema                          | `src/app/globals.css`     |
| Fotos                                           | `public/images/`          |

Os componentes não guardam texto de conteúdo; tudo o que é editável fica nesses arquivos.

## Documentação

Visão do produto, requisitos, casos de uso e design system em [`docs/`](docs/).

## Deploy

Cada push na `main` roda o CI (formatação, lint, tipos, testes, build e e2e), e a Vercel publica automaticamente.

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Projeto

Site institucional de um estúdio web que vende sites simples para pequenos negócios (MEIs). Responder ao usuário em **pt-BR**. O usuário está no plano básico: economizar tokens (sem subagentes desnecessários, leituras focadas).

Docs de produto em `docs/` (visão, requisitos, casos de uso, design system). `design/preview.html` é uma prévia estática do design system, fora do build.

## Comandos

- `npm run dev`: servidor local (http://localhost:3000)
- `npm run check`: format:check + lint + typecheck + testes unitários (rodar antes de commitar)
- `npm test` / `npm run test:watch`: Vitest. Um teste: `npx vitest run src/lib/whatsapp.test.ts` ou `-t "nome"`
- `npm run e2e`: Playwright (faz build + start sozinho; projetos `desktop` e `celular`). Um teste: `npx playwright test e2e/home.spec.ts --project=desktop`
- `npm run format`: aplica o Prettier

## Stack e convenções

- Next.js 16 (App Router, `cacheComponents` ligado), React 19, TypeScript, Tailwind CSS v4 (tokens no `@theme` de `src/app/globals.css`, sem `tailwind.config`).
- Tokens de cor semânticos na convenção shadcn/ui (`primary`, `muted-foreground`, …) mais `cta` e `success`; tabela em `docs/04-design-system.md`. Componentes usam só os tokens semânticos.
- Conteúdo editável (projetos, serviços, contatos) fica em arquivos TS (`src/content/`, `src/config/site.ts`), não nos componentes. O nome do estúdio é um placeholder centralizado em `src/config/site.ts`.
- Testes unitários junto do código (`*.test.ts(x)` em `src/`); e2e em `e2e/`.
- v1 sem banco de dados. Supabase + Prisma só no backlog.

## Armadilhas

- npm bug #4828: `npm install <pkg>`/`npm uninstall` às vezes apaga o binário nativo do rolldown (Vitest falha com "Cannot find native binding") e tira as entradas `@rolldown/binding-*` do `package-lock.json`, o que quebra o `npm ci` no CI. Correção: apagar `node_modules` e `package-lock.json` e rodar `npm install`; conferir que o lock tem `@rolldown/binding-linux-x64-gnu`.
- Vitest no Git Bash (Windows) falha de forma intermitente com "failed to find the current suite" / "no tests": o caminho vira `d:` minúsculo e o Vitest carrega o projeto duas vezes. Rodar pelo PowerShell (`D:\`). No CI (Linux) não acontece.
- `.claude/` fica no `.prettierignore`: o Claude Code reescreve `settings.json` fora do padrão e isso quebrava o `format:check` do CI.

## Git

Conventional Commits em pt-BR, no imperativo, **sem** a linha `Co-Authored-By`:
`feat:` funcionalidade · `fix:` correção · `docs:` documentação · `style:` formatação · `refactor:` refatoração · `test:` testes · `chore:` configuração/dependências · `ci:` pipeline. Ex.: `feat: adiciona seção de serviços`.
Além do título, sempre um corpo com tópicos curtos e objetivos do que mudou (`- item`).

## Deploy

CI no GitHub Actions (`.github/workflows/ci.yml`); hospedagem na Vercel (deploy automático da `main`); domínio/DNS na Cloudflare.

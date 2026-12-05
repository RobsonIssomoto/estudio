# 02 — Requisitos

## Requisitos funcionais (v1)

| ID   | Requisito                                                                                                    | Prioridade |
| ---- | ------------------------------------------------------------------------------------------------------------ | ---------- |
| RF01 | Home com proposta de valor e botão de contato em destaque                                                    | Alta       |
| RF02 | Seção **Serviços**: página institucional, cardápio/catálogo digital, agendamento simples, sistema sob medida | Alta       |
| RF03 | Seção **Projetos**: card com imagem, título, nicho, resumo e link para o projeto                             | Alta       |
| RF04 | Seção **Como funciona** (3 passos: conversa → protótipo → no ar)                                             | Média      |
| RF05 | Seção **Sobre** (o fundador, a missão do estúdio)                                                            | Média      |
| RF06 | **Contato** por botão de WhatsApp (mensagem pré-preenchida) e e-mail; botão flutuante de WhatsApp            | Alta       |
| RF07 | Menu de navegação até as seções (âncoras), responsivo                                                        | Alta       |
| RF08 | Página 404 personalizada                                                                                     | Baixa      |

## Requisitos não funcionais

| ID    | Requisito                                                                                        |
| ----- | ------------------------------------------------------------------------------------------------ |
| RNF01 | Mobile-first e responsivo (360px até desktop)                                                    |
| RNF02 | Lighthouse ≥ 90 em Performance, Acessibilidade, Boas práticas e SEO                              |
| RNF03 | Acessibilidade WCAG 2.1 AA (contraste, foco visível, textos alternativos, navegação por teclado) |
| RNF04 | SEO: metadata, Open Graph, `sitemap.xml`, `robots.txt`, HTML semântico                           |
| RNF05 | LGPD: sem cookies nem rastreamento na v1 (sem formulário, nenhum dado coletado)                  |
| RNF06 | Custo mensal ~R$ 0 (Vercel grátis); só o domínio é pago                                          |
| RNF07 | Conteúdo (projetos, serviços, contatos) editável em arquivos, sem mexer em componentes           |
| RNF08 | Qualidade: lint, formatação, testes unitários e e2e rodando no CI a cada push                    |

## Restrições técnicas

Next.js (App Router) + TypeScript + Tailwind CSS · Vercel · domínio/DNS na Cloudflare · só pt-BR.

## Backlog futuro (pós-v1)

1. Páginas-demo por nicho (cada uma vira um projeto)
2. **Módulos genéricos reutilizáveis** (servem ao estúdio e aos clientes):
   - Mapa (Google Maps embed, depois API)
   - WhatsApp (botão flutuante + links com mensagem pré-preenchida)
   - Formulário de contato/cadastro (Server Action + Zod + Resend + Cloudflare Turnstile)
   - Sistema de agendamento (horários disponíveis, confirmação por WhatsApp/e-mail)
3. Supabase + Prisma: guardar contatos, cadastros, agendamentos e projetos
4. Painel admin para cadastrar projetos e ver contatos/agendamentos
5. Página individual de cada projeto (galeria, desafios, stack)
6. Blog / dicas para pequenos negócios (SEO)
7. Versão em inglês
8. E-commerce (para clientes lojistas)

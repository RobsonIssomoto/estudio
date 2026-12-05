# 04 — Design system

Visualização: abra `design/preview.html` no navegador.

## Conceito: "a vitrine do bairro"

O estúdio coloca o pequeno negócio na internet, então o site fala a língua do comércio de rua: **faixas de cor largas e com contraste forte**, como fachadas (referência de layout: Mailchimp), e um único elemento memorável, **o toldo**: a faixa azul do topo termina com a borda recortada, como o toldo de uma loja. O resto é calmo e direto.

## Cores

Duas camadas de tokens (prática de mercado):

1. **Primitivos**: a escala crua de tons, vinda do design system anterior (Figma). Usamos só os tons necessários; um tom novo sai da escala do Figma.
2. **Semânticos**: nomes de papel, na convenção do **shadcn/ui** (padrão no ecossistema Next + Tailwind). Cada fundo tem um par `-foreground` para o texto em cima dele. Os componentes usam **só** os semânticos (`bg-primary`, `text-muted-foreground`…), definidos no `@theme` do Tailwind.

O Tailwind traz uma paleta padrão (blue-50…950), mas não traz "primária/secundária" nem botões prontos: isso é definido aqui e no componente `Button`.

| Token semântico                      | Uso                                                   | Primitivo (Figma)   | Hex                   |
| ------------------------------------ | ----------------------------------------------------- | ------------------- | --------------------- |
| `background` / `foreground`          | Fundo / texto principal                               | branco / azul-130   | `#FFFFFF` / `#09122D` |
| `primary` / `primary-foreground`     | Marca, faixa do topo, botões, links / texto sobre ela | azul-100 / branco   | `#1E3A8A` / `#FFFFFF` |
| `secondary` / `secondary-foreground` | Botão secundário, fundo de imagens                    | azul-20 / azul-100  | `#DDE6F4` / `#1E3A8A` |
| `muted` / `muted-foreground`         | Faixa clara / texto secundário                        | azul-10 / cinza-100 | `#EEF2F9` / `#5C5C5C` |
| `card`                               | Fundo de cards                                        | gelo                | `#F5F8FD`             |
| `duo-dark` / `duo-light`             | Duotone da foto do topo (sombras / luzes)             | azul-130 / —        | `#09122D` / `#3D74E0` |
| `hero-foreground` / `hero-accent`    | Texto e destaque sobre a foto (iguais nos dois temas) | branco / azul-claro | `#FFFFFF` / `#7CB8FF` |
| `cta` / `cta-foreground`             | Botões de contato (WhatsApp)                          | laranja / azul-130  | `#F97316` / `#09122D` |
| `whatsapp`                           | Botão flutuante do WhatsApp (cor oficial)             | —                   | `#25D366`             |
| `border`                             | Bordas                                                | cinza-10            | `#E0E0E0`             |
| `ring`                               | Contorno de foco                                      | laranja             | `#F97316`             |
| `success` / `destructive`            | Mensagens de sucesso / erro                           | sucesso / erro      | `#10B981` / `#EF4444` |

`cta` e `success` não existem no shadcn; são extensões comuns.

**Tema escuro** (classe `.dark` no `<html>`, botão no header; padrão segue o sistema): fundo `#070C1A`, cards `#0E1628`, texto `#EEF2F9`, texto secundário `#9FB0CC`, bordas `#22304F` e **`primary` azul-claro `#7CB8FF`** (texto sobre ele: `#070C1A`). `cta` não muda. Valores em `src/app/globals.css`.

Regras:

- O laranja é **a cor da ação**: só em botões de contato e no foco. Ele contrasta com o azul e se destaca em qualquer faixa.
- Texto sobre o laranja: sempre `cta-foreground` (contraste 6,5:1), nunca branco.
- Contrastes: primary × branco 10:1 · foreground × branco 19:1 · muted-foreground × branco 6,7:1 (todos AA).

## Tipografia

| Papel   | Fonte                                                                           |
| ------- | ------------------------------------------------------------------------------- |
| Títulos | **Bricolage Grotesque** (700–800, largura 85–90%): cara de letreiro de comércio |
| Texto   | **Atkinson Hyperlegible** (400/700): feita para máxima legibilidade             |

Escala (base 18px, razão ~1,25): 14 · 18 · 22 · 28 · 44 · topo `clamp(2.75rem, 7vw, 4.75rem)`.
Texto: altura de linha 1,6, máximo de 65 caracteres por linha. Títulos: altura de linha 1,05–1,15, espaçamento de letras −0,02em.
Evitar: rótulos em caixa alta, palavra destacada no meio do título, "→" nos botões.

## Layout

- Faixas em largura total, alternando fundo: topo em duotone → faixa rolante → Serviços (fundo) → Por que ter um site (muted) → Instagram ou site? (fundo) → Como funciona (muted) → Dúvidas (fundo) → bloco de contato (primary) → rodapé.
- Container de 1200px, conteúdo **alinhado à esquerda**. Faixas com padding vertical de 96px (desktop) e 64px (celular).
- Raios conforme a hierarquia: botões em pílula, cards 16px, imagens 12px. Sem sombras decorativas.
- Serviços, passos e listas do Sobre em **lista com divisores** (`border-t`), não em cards: o layout fica simétrico e leve. Comparativo Instagram × site em tabela com divisores. Cards só em Projetos e nas perguntas frequentes.
- Rodapé com os dados da empresa (marca, navegação, contato, cidade; endereço e CNPJ opcionais em `src/config/site.ts`).

## Movimento

Duas animações discretas, ambas desligadas com `prefers-reduced-motion`:

- **Faixa rolante** abaixo do topo (45s, linear).
- **Troca de página**: a página antiga some subindo e a nova entra de baixo (View Transitions do React, componente `PageTransition` em cada `page.tsx`). Header e botão flutuante do WhatsApp ficam parados. Links de âncora da home (Serviços, Dúvidas) só rolam suave.

O header não tem botão de contato: o WhatsApp fica no botão flutuante (verde oficial). O botão de tema mostra uma etiqueta com a ação ao passar o mouse ou focar.

## Componentes

Button (variantes `cta`, `primary`, `secondary`, `outline`, no padrão shadcn) · Container · Section (`tom`: branco/claro/marca/escuro) · ProjectCard (publicado/em breve) · Header · Footer · WhatsAppFloat.

## Princípios

1. Um destaque só: o toldo. O resto fica quieto.
2. Falar como o cliente: "cardápio", "horários", "WhatsApp"; nada de jargão.
3. Contraste antes de enfeite: sem gradientes nem sombras decorativas.
4. Celular primeiro: o cliente vai abrir o site pelo link do WhatsApp.

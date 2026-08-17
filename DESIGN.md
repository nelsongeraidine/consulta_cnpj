---
name: Consulta de CNPJ
description: SPA que consulta CNPJ na Receita Federal e mostra qualquer campo retornado pela API, de forma recursiva e automática.
colors:
  ink: "rgb(0, 0, 10)"
  surface: "rgb(18, 18, 28)"
  lavender: "rgb(245, 245, 255)"
  support: "rgb(150, 150, 255)"
  violet-deep: "rgb(75, 0, 255)"
  violet-mid: "rgb(100, 100, 255)"
  violet-light: "rgb(200, 200, 255)"
  classic-ink: "rgb(2, 6, 23)"
  classic-surface: "rgb(15, 23, 42)"
  classic-lavender: "rgb(241, 245, 249)"
  classic-support: "rgb(45, 212, 191)"
  classic-teal-deep: "rgb(20, 184, 166)"
  classic-teal-mid: "rgb(45, 212, 191)"
  classic-teal-light: "rgb(94, 234, 212)"
  rose-error: "#f43f5e"
typography:
  display:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 4vw, 2.25rem)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.3
  body:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.05em"
  mono:
    fontFamily: "ui-monospace, monospace"
    fontSize: "0.75rem"
rounded:
  full: "9999px"
  lg: "16px"
  xl: "24px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.violet-deep}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "10px 24px"
  button-secondary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.lavender}"
    rounded: "{rounded.full}"
    padding: "10px 16px"
  badge-ok:
    backgroundColor: "{colors.violet-mid}"
    textColor: "{colors.violet-light}"
    rounded: "{rounded.full}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.lavender}"
    rounded: "{rounded.xl}"
    padding: "24px"
---

# Design System: Consulta de CNPJ

## Overview

**Creative North Star: "O Dossiê Digital"**

A app trata o retorno bruto de uma API pública como um dossiê cadastral que
merece ser lido com conforto, não como uma tabela crua da Receita Federal.
O fundo quase-preto com leve tom azulado (`ink`) e os cards em cinza-azulado
escuro (`surface`) criam uma superfície de leitura silenciosa; o único
acento cromático — um gradiente violeta-elétrico — aparece só em pontos de
decisão (o botão de consultar, o badge de situação cadastral ativa), nunca
como decoração de fundo.

A tipografia mono aparece pontualmente (rótulos de campo, CNPJ, CEP,
telefone, JSON bruto) para sinalizar "isto é dado", enquanto o corpo em
Poppins mantém a leitura confortável. Não há sombra em lugar nenhum: a
profundidade vem inteiramente de camadas de cor (`ink` por trás, `surface`
nos cards, bordas `support/15` finas separando blocos) — uma escolha de
"quase-flat" que reforça a sensação de painel sóbrio, não de app de
consumo.

O sistema é bicromático por design: uma segunda paleta "clássica" (slate +
teal) convive com a violeta via `data-theme`, trocando só a cor, nunca
estrutura, espaçamento ou tipografia — as duas são igualmente válidas
expressões do mesmo Dossiê Digital, nunca um tema "extra" mal cuidado.

**Key Characteristics:**
- Fundo quase-preto + cards em uma camada de cor acima, sem sombra em lugar nenhum.
- Um único acento cromático (gradiente violeta) reservado a pontos de decisão.
- Rótulos e valores técnicos (CNPJ, CEP, JSON) sempre em fonte mono; prosa sempre em Poppins.
- Cantos generosamente arredondados (pill em botões/badges, 16–24px em cards).
- Duas paletas escuras intercambiáveis via `data-theme`; nunca modo claro.

## Colors

Paleta de baixa saturação sobre fundo quase-preto, com um único acento
cromático de alta saturação reservado para decisão e status.

### Primary
- **Violeta Elétrico** (gradiente `#4B00FF` → `#6464FF` → `#C8C8FF`, tokens `violet-deep`/`violet-mid`/`violet-light`): usado só no botão de ação principal (`.btn-cta`) e no badge de situação cadastral ativa. O gradiente é orientado da esquerda (escura) para a direita (clara) para que o texto centralizado do botão sempre recaia sobre a metade clara — evita o par de baixo contraste (`#00000A` sobre `#4B00FF`, ~2,7:1, reprovado em WCAG).

### Neutral
- **Tinta** (`ink`, `#00000A`): fundo da página inteira; quase preto com leve tom azulado, nunca preto puro.
- **Superfície** (`surface`, `#12121C`): fundo de cards, barra de busca, badges neutros — uma camada de cor acima de `ink`, é a única forma de profundidade no sistema.
- **Lavanda** (`lavender`, `#F5F5FF`): texto principal; branco levemente lavanda, nunca branco puro — mais premium, menos clínico.
- **Suporte** (`support`, `#9696FF`): indicador de status "ao vivo" no header, bordas de card (`support/15`), texto secundário e rótulos mono.
- **Rosa de erro** (`#f43f5e`, Tailwind `rose-500`, fora da paleta temática): reservado exclusivamente para o estado de erro da consulta — é a única cor no sistema que não muda com o tema.

### Named Rules
**A Regra do Acento Único.** O gradiente violeta aparece em no máximo dois lugares por tela: o CTA principal e o badge de status ativo. Nunca em fundo, nunca em texto de corpo, nunca decorativo.

**A Regra do Gradiente Legível.** Qualquer texto sobre `.btn-cta` deve recair sobre a metade clara do gradiente (últimos ~45% do `background-position`); a orientação existe para isso, não é estética.

## Typography

**Body/Display Font:** Poppins (com fallback `system-ui, sans-serif`)
**Label/Mono Font:** monoespaçada do sistema (`ui-monospace, monospace`)

**Character:** Uma única família (Poppins) carrega toda a prosa, variando só peso e tamanho — o título principal usa peso normal/light (400/300), nunca bold, para não competir com o acento violeta. A fonte mono é reservada a dado técnico (identificadores, valores, JSON), nunca a título ou prosa.

### Hierarchy
- **Display** (peso 400, `text-3xl`/`text-4xl` clamp, tracking apertado): título "Consulta de CNPJ" no header — o único uso de escala grande na app.
- **Title** (peso 500, `text-lg`): razão social no card de resumo.
- **Body** (peso 400, `text-sm`): prosa geral, valores de campo, mensagens de erro/estado.
- **Label** (peso 500, `text-[10px]`–`text-xs`, uppercase, tracking largo): rótulos de campo (`SummaryField`, `dt` do renderizador dinâmico) — sempre acompanhados de cor `lavender/45` ou `support/80` para ficar subordinado ao valor.
- **Mono** (`text-xs`/`text-sm`, `font-mono`): CNPJ, CEP, telefone, contador de campos, JSON bruto.

### Named Rules
**A Regra do Rótulo Silencioso.** Todo rótulo (`dt`, `SummaryField` label) fica em caixa alta, tamanho reduzido e opacidade baixa (`/45`–`/55`) — o valor, nunca o rótulo, carrega a ênfase visual.

## Layout

Container único centralizado (`max-w-4xl`, `xl:max-w-5xl`) com padding lateral que cresce em telas largas (`px-5 sm:px-10`) e respiro vertical generoso (`py-8 sm:py-16`). Sem grid de página — é uma coluna única de blocos empilhados (`space-y-4`/`space-y-6`), cada bloco um card de largura total.

Dentro dos cards, o resumo curado usa grid responsivo de 2 a 4 colunas (`grid-cols-2 sm:grid-cols-3 xl:grid-cols-4`) para os campos de `SummaryField`. O renderizador dinâmico (`DynamicObject`) usa uma grid de duas colunas fixas (`minmax(140px, auto) 1fr`) para pares rótulo/valor, independente da largura da tela.

Em impressão (`@media print`), a barra de busca e os botões de ação somem (`print:hidden`) e as cores viram preto-sobre-branco — o layout de coluna única se mantém.

## Elevation & Depth

Sistema estritamente flat: nenhum `box-shadow` em nenhum componente. A profundidade é comunicada só por camadas de cor — `ink` (fundo da página) atrás, `surface` (cards, barra de busca, badges neutros) uma camada acima, delimitada por bordas finas semitransparentes (`border-support/15`, `border-support/20`, `border-support/25`). Elementos interativos ganham um leve aumento de opacidade de fundo no hover (`hover:bg-support/10`) em vez de qualquer sombra ou elevação.

### Named Rules
**A Regra do Flat Absoluto.** Nenhum elemento usa `box-shadow`. Se uma tela pedir "peso" ou destaque extra, a resposta é uma borda mais opaca ou uma camada de cor a mais — nunca sombra.

## Shapes

Cantos generosamente arredondados em toda a interface: `rounded-full` (pill) em botões, badges, chips e no input de busca; `rounded-2xl`/`rounded-xl` (16–24px) em cards e blocos de conteúdo. Bordas são sempre finas (1px) e semitransparentes sobre a cor `support`, nunca opacas ou grossas. Não há elementos com cantos retos — a app não tem essa linguagem geométrica.

## Components

Contidos e funcionais: cada componente resolve uma função (agrupar, rotular, sinalizar estado) sem ornamento próprio. O único gesto de destaque do sistema inteiro é o gradiente animado do botão CTA e a cor do badge de status — todo o resto é bordas finas e camadas de cor neutra.

### Buttons
- **Shape:** pill (`rounded-full`).
- **Primary (`.btn-cta`):** gradiente violeta animado (`background-position` desliza no hover, 0.35s ease), texto na cor `ink` (escuro sobre claro), `disabled` remove o gradiente e cai para `bg-surface`/`text-lavender/30`.
- **Secondary/Ghost:** fundo `surface` ou `ink`, borda `support/15`–`support/25`, texto `lavender/70`, hover `bg-support/10`. Usado em "Limpar", "Copiar JSON", "Ver JSON bruto", "Exportar PDF", toggle de tema.
- **Hover/Focus:** primary desliza o gradiente; secondary ganha um leve fundo `support/10`; foco de teclado no input usa `ring-2 ring-violet-mid/40`.

### Badges
- **Situação cadastral / booleano verdadeiro:** fundo `violet-mid/15`, texto `violet-light`, borda `violet-mid/40`.
- **Situação cadastral inativa/erro:** fundo `rose-500/15`, texto `rose-300`, borda `rose-500/30` — única exceção à Regra do Acento Único, reservada a estados negativos.
- **Booleano falso/neutro:** fundo `surface`, texto `lavender/45`, borda `support/15`.

### Chips (arrays de valores primitivos)
- **Style:** fundo `surface`, borda `support/20`, texto mono `violet-light`, `rounded-md`, tamanho `text-xs`.

### Cards / Containers
- **Corner Style:** `rounded-2xl` (24px) para cards de nível superior (resumo, barra de ações, dados dinâmicos); `rounded-xl` (16px) para blocos aninhados dentro do renderizador dinâmico.
- **Background:** `surface`, ocasionalmente `surface/50`–`surface/60` para blocos aninhados (reduz contraste conforme a profundidade de aninhamento aumenta).
- **Shadow Strategy:** nenhuma — ver Elevation & Depth.
- **Border:** sempre `border-support/15` (ou `/20` em blocos aninhados).
- **Internal Padding:** `p-3` a `p-6` dependendo do nível de aninhamento (cards de topo mais generosos, blocos aninhados mais compactos).

### Inputs / Fields
- **Style:** fundo `ink`, borda `support/25`, `rounded-full`, texto mono, placeholder `lavender/30`.
- **Focus:** `ring-2 ring-violet-mid/40` + `border-violet-mid/60`.
- **Error:** não há estado de erro no próprio input — erros de consulta aparecem como bloco separado abaixo da barra de busca.

### Renderizador Dinâmico (componente de assinatura)
`DynamicObject`/`DynamicValue` é o componente que define o produto: percorre qualquer JSON recursivamente e decide a apresentação por forma do dado, não por nome de campo conhecido — array de primitivos vira chips, array de objetos vira cards numerados ("Sócios #1"), objeto aninhado vira um card com borda mais sutil, valor folha vira texto formatado (ou badge, se booleano). A profundidade de aninhamento reduz opacidade de fundo e borda a cada nível, criando uma hierarquia visual sem precisar de mais cores.

## Do's and Don'ts

### Do:
- **Do** reservar o gradiente violeta a CTA principal e badge de status ativo (Regra do Acento Único).
- **Do** manter o texto do `.btn-cta` sempre sobre a metade clara do gradiente (Regra do Gradiente Legível).
- **Do** usar fonte mono para todo dado técnico (CNPJ, CEP, telefone, JSON, contadores) e Poppins para toda prosa.
- **Do** comunicar profundidade só com camada de cor (`ink` → `surface` → `surface/50-60`) e bordas `support/15-25`, nunca com sombra.
- **Do** manter cantos arredondados generosos (pill em interativos, 16–24px em cards) em toda a interface.
- **Do** preservar as duas paletas (violeta e clássica) trocando só cor via `data-theme`, nunca estrutura ou espaçamento.

### Don't:
- **Don't** usar `box-shadow` em nenhum componente — quebra a Regra do Flat Absoluto.
- **Don't** usar o rosa de erro (`rose-500`) fora do estado de erro/inativo — é a única cor fora do sistema temático e deve ficar assim.
- **Don't** introduzir modo claro — as duas paletas disponíveis são deliberadamente escuras.
- **Don't** hardcodar cor em hex/rgb direto no JSX — sempre via classes Tailwind que resolvem `--c-*-rgb`, é o que mantém o toggle de tema funcionando.
- **Don't** dar ênfase visual ao rótulo (`dt`, `SummaryField` label) — ele deve ficar sempre subordinado ao valor (Regra do Rótulo Silencioso).

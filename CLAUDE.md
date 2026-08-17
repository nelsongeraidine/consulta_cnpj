# CLAUDE.md

Data de Atualização: 17-08-2026_Versão 1.06

## Visão geral

SPA em React que consulta CNPJ na API pública `publica.cnpj.ws` e mostra o
resultado com um resumo curado e uma seção que exibe **qualquer** campo
retornado pela API, de forma recursiva e automática, sem precisar de deploy
novo quando a API adiciona campos.

## Arquitetura em uma página

Tudo vive em `src/App.jsx` (sem roteamento, sem estado global):
- Helpers de formatação (`maskCNPJ`, `formatCNPJValue`, `formatCEP`,
  `formatDateValue`, `formatCurrencyBRL`) — decidem o formato pelo **nome
  da chave** via regex, nunca por lista fixa de campos conhecidos.
- `DynamicObject`/`DynamicValue` — renderizador recursivo que desenha
  qualquer objeto/array retornado pela API; empilha label/valor em 1 coluna
  até `sm` e só vira 2 colunas em telas largas (evita overflow horizontal
  e valores quebrando letra por letra em nesting profundo).
- `buildSummary` — único trecho com conhecimento do shape específico da
  API `cnpj.ws`; é aqui que se ajusta se a API mudar nomes de campo. Inclui
  `formatCompanyAge` (calcula "Aberta há X anos e Y meses" a partir de
  `data_inicio_atividade`).
- `isValidCNPJ` — valida os dígitos verificadores (mod 11) antes de bater
  na API; evita HTTP 400 exposto ao usuário por CNPJ bem-formado mas
  inválido.
- `App` — estado, fetch, e o tema (toggle violeta/clássico via
  `data-theme` + variáveis CSS em `src/index.css`, persistido em
  `localStorage`). Erros retryable (rede, 429, HTTP genérico) mostram botão
  "Tentar novamente"; erros de validação/404 não mostram (repetir não
  ajudaria).
- Motion: `animate-rise-in` (entrada com fade+translateY, cascata de
  0/60/120ms nos três blocos do resultado) e `animate-pop-in` (confirmação
  pontual, ex. ícone de check ao copiar) em `src/index.css`. Ambos têm
  fallback via `prefers-reduced-motion`. Hover/press de botões usa só
  `transform`/opacidade (sem animar propriedades de layout).
- Exportar PDF usa `window.print()` nativo (sem lib) + CSS `@media print`
  em `src/index.css`, que força cores preto-sobre-branco (com `surface`
  cinza-claro distinto do fundo branco, pra preservar a única pista de
  profundidade do sistema flat) e esconde os elementos marcados com
  `print:hidden`.
- Stack: Vite + React 19 + Tailwind CSS v3 (config clássica, não v4).
- Não há mock de dados dentro de `src/` — dado de exemplo para testar em
  Artifact fica fora do projeto real.

## Escopo do projeto

Ver @PRD.md para o que está dentro/fora do escopo, requisitos não-
funcionais e limites conhecidos. Nunca implementar algo listado como "fora
do escopo" em @PRD.md sem antes confirmar com o usuário (ver regra 5).

## Regras de comportamento

1. Antes de qualquer mudança não-trivial (que toque mais de um arquivo ou
   mude comportamento existente), proponha um plano antes de executar.
2. Nunca adicione bibliotecas externas, CDNs ou pacotes sem consultar
   antes.
3. Comentários em português. Comentários explicam o "porquê" do código,
   não o "o quê".
4. Antes de criar arquivo novo além de `src/App.jsx`, `src/index.css` e
   `src/main.jsx`, justifique por que ele precisa existir.
5. Se uma feature pedida conflitar com @PRD.md, avise antes de implementar.
6. Toda atualização do projeto deve ficar documentada com data e versão,
   no formato: `Data de Atualização: DD-MM-YYYY_Versão X.XX`.

## Convenções de código

- Funções em camelCase (`formatCEP`); componentes React em PascalCase
  (`SummaryField`).
- Projeto é `.jsx` puro, sem TypeScript.
- Cor sempre via `tailwind.config.js` + variáveis CSS (`--c-*-rgb`), nunca
  hex direto no JSX — é o que faz o toggle de tema funcionar.
- Formatação de valores sempre por regex no nome da chave (ver
  `formatLeaf`), nunca por lista fixa de campos.

## Como rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de produção em dist/
```

No Windows, `validar-e-testar.bat` (raiz do projeto) faz os três passos
acima em sequência — instala dependências se faltar, roda lint, valida o
build e sobe o dev server com o navegador já aberto — útil pra QA manual
sem abrir terminal.

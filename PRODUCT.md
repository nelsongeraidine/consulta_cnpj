# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React 19 + Vite, Tailwind CSS v3 (config clássica). Projeto `.jsx` puro, sem
TypeScript, sem roteamento, sem estado global. Ver @CLAUDE.md para detalhes
de arquitetura.

## Users

Qualquer pessoa que precise checar rapidamente a situação cadastral de uma
empresa (razão social, se está ativa, endereço, sócios) a partir do CNPJ —
uso pessoal ou interno, pontual, sem necessidade de histórico, login ou
múltiplos usuários. Não há um público profissional específico (contador,
jurídico, compras) — o alvo é genérico.

## Product Purpose

Substituir a consulta manual no site oficial da Receita Federal por uma SPA
única e rápida: o usuário digita um CNPJ e recebe, na mesma tela, um resumo
curado dos dados mais úteis e a totalidade dos campos retornados pela API
`publica.cnpj.ws` — inclusive campos que a API venha a adicionar no futuro,
sem exigir deploy novo ou cadastro/chave de API.

## Positioning

Um concorrente comum resolveria isso mostrando um layout fixo com campos
pré-selecionados (como o site oficial da Receita). O diferencial real deste
produto é a renderização recursiva e automática de **qualquer** campo que a
API retornar — a interface nunca fica desatualizada em relação ao shape da
API, sem que o time precise tocar no código.

## Operating Context

- Fonte de dados: API pública `GET https://publica.cnpj.ws/cnpj/{cnpj}`,
  sem autenticação, sem chave, sem backend próprio — chamada direto do
  front-end.
- Sujeita a rate limit (HTTP 429) da API pública; sem retry automático ou
  fila.
- Export para PDF via `window.print()` nativo (sem lib), com CSS
  `@media print` dedicado.
- Não há ambiente de staging/produção definido além de rodar localmente
  (`npm run dev`) — ver "Próximos passos" em @PRD.md para deploy futuro via
  Vercel (não implementado).

## Capabilities and Constraints

- Zero configuração para rodar: `npm install && npm run dev`, sem `.env`,
  sem chaves.
- Resiliente a mudanças de shape da API: campo novo aparece automaticamente
  na seção "Todos os dados retornados"; só entra no resumo curado por
  decisão explícita (ver `buildSummary` em `src/App.jsx`).
- Sem dependências de UI pesadas: ícones SVG inline, sem lib de ícones ou
  de componentes.
- Sem histórico de buscas, favoritos, autenticação, contas, multi-tenant,
  ou internacionalização (textos e formatos são pt-BR fixos) — decisões
  deliberadas de escopo, não lacunas.
- Chamadas à API não funcionam dentro de preview de Artifact (CSP do
  sandbox bloqueia fetch externo) — existe réplica separada fora de `src/`
  com dado de exemplo só para essa visualização.

## Brand Commitments

Nenhum. Projeto pessoal/sem marca formal — sem nome comercial, logo, ou
domínio a preservar além da identidade visual já registrada em
@DESIGN.md.

## Evidence on Hand

Nenhum dado real, testemunho ou case de uso documentado — a API pública é a
única fonte de dados, consultada ao vivo. Nenhuma prova social a fabricar.

## Product Principles

1. Nunca hardcodar o shape da API — formatação por regex no nome da chave,
   renderização recursiva, nunca lista fixa de campos conhecidos.
2. Resumo curado e "todos os dados" são camadas separadas: o resumo é
   curadoria deliberada, não um subconjunto acidental do JSON bruto.
3. Zero fricção de setup e zero dependência de backend próprio — a app
   inteira roda client-side contra a API pública.
4. Fora do escopo é decisão, não esquecimento — não expandir para
   histórico, contas, ou i18n sem decisão explícita (ver @PRD.md).

## Accessibility & Inclusion

Nenhum requisito específico de acessibilidade foi estabelecido além do
padrão razoável esperado de uma SPA (contraste, foco de teclado). Ambas as
paletas de tema são escuras por decisão de identidade visual — não há modo
claro.

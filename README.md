# Consulta de CNPJ

Aplicação web para consultar dados públicos de CNPJ direto na base da
Receita Federal, sem cadastro, sem chave de API e sem backend próprio.
Digite o CNPJ, veja um resumo curado (razão social, situação cadastral,
endereço, contato) e explore **todos** os campos retornados pela API numa
seção que se organiza sozinha — inclusive campos novos que a API venha a
adicionar no futuro, sem precisar de deploy.

## Funcionalidades

- Máscara automática de CNPJ (`00.000.000/0000-00`) enquanto digita, com
  validação do dígito verificador antes de consultar a API. Aceita o CNPJ
  alfanumérico, em vigor desde 31/07/2026.
- Card de resumo: razão social, nome fantasia, tempo de atividade ("Aberta
  há X anos e Y meses"), situação cadastral (com destaque visual se
  ativa/inativa), CNAE, endereço, CEP, telefone, e-mail, inscrições
  estaduais.
- Formatação automática por tipo/nome de campo — CNPJ, CEP, datas, moeda
  (capital social) e booleanos são reconhecidos e formatados sozinhos, em
  qualquer campo do JSON, não só nos do resumo.
- Renderização recursiva de qualquer estrutura: objetos aninhados, listas
  de valores simples, listas de objetos (sócios, inscrições estaduais...) —
  responsiva, sem overflow horizontal em telas estreitas.
- Contador de campos preenchidos, botão de copiar o JSON completo e opção
  de ver o JSON bruto.
- Botão "Limpar" para resetar a busca e o resultado.
- Botão "Exportar PDF" (usa o diálogo de impressão nativo do navegador,
  sem biblioteca externa).
- Erros de rede/limite de taxa mostram botão "Tentar novamente"; skeleton
  de carregamento espelha a forma real do resultado.
- Microinterações sutis (entrada em cascata, feedback de hover/press,
  confirmação animada ao copiar) com suporte completo a
  `prefers-reduced-motion`.
- Alternância entre duas paletas de tema (persistida no navegador).

## Rodando localmente

```bash
npm install
npm run dev
```

Abra http://localhost:5173.

No Windows, dê duplo-clique em `validar-e-testar.bat` — ele instala as
dependências se faltar, roda lint, valida o build e sobe o servidor de dev
com o navegador já aberto.

## Build de produção

```bash
npm run build
npm run preview
```

## Testes

```bash
npm test
```

## Stack

- [Vite](https://vite.dev/) + React 19
- [Tailwind CSS](https://tailwindcss.com/) v3
- Sem backend — consome `https://publica.cnpj.ws/cnpj/{cnpj}`
  ([publica.cnpj.ws](https://publica.cnpj.ws), API pública e gratuita)
  diretamente do navegador

## Documentação do projeto

- [CLAUDE.md](./CLAUDE.md) — arquitetura, convenções e regras de
  desenvolvimento do projeto.
- [PRD.md](./PRD.md) — escopo, requisitos e decisões de produto.
- [PRODUCT.md](./PRODUCT.md) — usuários, propósito e posicionamento.
- [DESIGN.md](./DESIGN.md) — sistema visual (cores, tipografia, componentes).

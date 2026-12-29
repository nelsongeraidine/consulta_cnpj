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
  ativa/inativa), CNAE, porte, Simples Nacional, endereço, CEP, telefone, e-mail, inscrições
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

## Performance

Data de Atualização: 29-12-2026_Versão 1.08

Medido com Chrome DevTools no build de produção local (`npm run preview`),
com recarga sem cache. GPU: NVIDIA RTX 4050 Laptop.

| Métrica | Meta | Desktop, sem limitação | Celular, CPU 4x e Slow 4G (3 medições) |
|---|---|---|---|
| LCP | até 2,5 s | 0,17 s | 1,98 a 2,10 s |
| CLS | até 0,1 | 0,00 | 0,01 |
| Maior tarefa na carga | até 200 ms | 52 ms | **195 a 250 ms (fora da meta em 2 de 3)** |
| Bloqueio total na carga | sem meta | 2 ms | 167 a 277 ms |
| Maior tarefa na primeira consulta, 55 sócios | até 200 ms | não medido | **267 a 318 ms (fora da meta, 4 medições)** |

- **Carga:** a maior tarefa é o primeiro cálculo de layout da página (174 a
  223 ms com a CPU 4x mais lenta). Na 1.07 a tarefa ia de 286 a 330 ms, mas a
  1.08 não mexeu nisso; a diferença pode ser variação da máquina. A causa
  exata não foi identificada.
- **Consulta no celular:** o resultado com 55 sócios tem cerca de 3.500
  elementos. Repetir a consulta na mesma página gera tarefas de 87 a 254 ms.
  Não é regressão: a 1.07 publicada, no mesmo teste, deu 84 a 443 ms na
  primeira consulta. O "até 183 ms" registrado na 1.07 estava subestimado.
- **Recurso bloqueante:** só o CSS (5 kB com gzip); cerca de 0,5 s de ganho
  estimado no LCP do celular se fosse embutido no HTML.
- **Console:** nenhum erro ou aviso.
- **Memória:** sem vazamento em 10 repetições de consultar e limpar (heap de
  3.481 para 3.546 kB, sem elementos retidos).

## Documentação do projeto

- [CLAUDE.md](./CLAUDE.md) — arquitetura, convenções e regras de
  desenvolvimento do projeto.
- [PRD.md](./PRD.md) — escopo, requisitos e decisões de produto.
- [PRODUCT.md](./PRODUCT.md) — usuários, propósito e posicionamento.
- [DESIGN.md](./DESIGN.md) — sistema visual (cores, tipografia, componentes).

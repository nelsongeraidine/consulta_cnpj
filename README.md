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

Data de Atualização: 29-12-2026_Versão 1.07

Medido com Chrome DevTools no build de produção local (`npm run preview`),
com recarga sem cache. GPU: NVIDIA RTX 4050 Laptop.

| Métrica | Meta | Desktop, sem limitação | Celular, CPU 4x e Slow 4G (3 medições) |
|---|---|---|---|
| LCP | até 2,5 s | 0,20 s | 2,15 a 2,22 s |
| CLS | até 0,1 | 0,00 | 0,01 |
| Maior tarefa | até 200 ms | 63 ms | **286 a 330 ms (fora da meta)** |
| Bloqueio total | sem meta | 13 ms | 345 a 377 ms |

- **Tarefa fora da meta:** é o primeiro cálculo de layout da página (252 a
  294 ms com a CPU 4x mais lenta). Trocar as fontes de reserva não mudou o
  resultado; a causa exata não foi identificada.
- **Consulta no celular:** resultado com 55 sócios (cerca de 3.500 elementos)
  gerou tarefa de até 183 ms.
- **Recurso bloqueante:** só o CSS (5 kB com gzip); cerca de 0,47 s de ganho
  estimado no LCP do celular se fosse embutido no HTML.
- **Console:** nenhum erro; um aviso de campo sem `id` ou `name`, corrigido na
  versão 1.08.
- **Memória:** sem vazamento em 10 repetições de consultar e limpar (heap de
  3.476 para 3.533 kB, sem elementos retidos).

## Documentação do projeto

- [CLAUDE.md](./CLAUDE.md) — arquitetura, convenções e regras de
  desenvolvimento do projeto.
- [PRD.md](./PRD.md) — escopo, requisitos e decisões de produto.
- [PRODUCT.md](./PRODUCT.md) — usuários, propósito e posicionamento.
- [DESIGN.md](./DESIGN.md) — sistema visual (cores, tipografia, componentes).

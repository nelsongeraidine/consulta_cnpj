// Fuso fixo: o bug de data que estes testes cobrem só aparece a oeste de UTC.
process.env.TZ = "America/Sao_Paulo";

import test from "node:test";
import assert from "node:assert/strict";
import {
  cleanCNPJ,
  formatAddress,
  formatCNAE,
  formatCNPJValue,
  formatCompanyAge,
  formatSimples,
  formatStatusPeriod,
  isActiveStatus,
  isCNPJLike,
  isValidCNPJ,
  maskCNPJ,
  maskCPFs,
} from "./cnpj.js";

test("valida CNPJ numérico e alfanumérico", () => {
  assert.equal(isValidCNPJ("00000000000191"), true);
  assert.equal(isValidCNPJ("33000167000101"), true);
  // Primeiro alfanumérico emitido e exemplo oficial da Receita.
  assert.equal(isValidCNPJ("00000000E08G12"), true);
  assert.equal(isValidCNPJ("12ABC34501DE35"), true);
});

test("recusa dígito errado, repetição, tamanho e letra no verificador", () => {
  assert.equal(isValidCNPJ("00000000000192"), false);
  assert.equal(isValidCNPJ("12ABC34501DE36"), false);
  assert.equal(isValidCNPJ("11111111111111"), false);
  assert.equal(isValidCNPJ("0000000000019"), false);
  assert.equal(isValidCNPJ("12ABC34501DEA5"), false);
});

test("aplica a máscara progressivamente", () => {
  const steps = {
    "": "",
    "12": "12",
    "12a": "12.A",
    "12abc3": "12.ABC.3",
    "12abc3450": "12.ABC.345/0",
    "12abc34501de3": "12.ABC.345/01DE-3",
    "12abc34501de35": "12.ABC.345/01DE-35",
  };
  for (const [input, expected] of Object.entries(steps)) {
    assert.equal(maskCNPJ(input), expected);
  }
});

test("ignora excesso e letras no dígito verificador", () => {
  assert.equal(maskCNPJ("00.000.000/0001-919"), "00.000.000/0001-91");
  assert.equal(maskCNPJ("00.000.000/0001-X9"), "00.000.000/0001-9");
});

test("extrai o CNPJ de um texto colado", () => {
  assert.equal(cleanCNPJ("CNPJ: 00.000.000/0001-91"), "00000000000191");
  assert.equal(cleanCNPJ("cnpj 00000000e08g12 "), "00000000E08G12");
});

test("formata só valores com cara de CNPJ", () => {
  assert.equal(formatCNPJValue("00000000E08G12"), "00.000.000/E08G-12");
  assert.equal(formatCNPJValue("00000000"), "00000000");
  assert.equal(isCNPJLike("***111222**"), false);
});

test("mascara CPF completo em qualquer nível da resposta", () => {
  const input = {
    razao_social: "EMPRESA 12345678901",
    socios: [
      { cpf_cnpj_socio: "12345678901", cpf_representante_legal: null },
      { cpf_cnpj_socio: "123.456.789-01", dados: { CPF: 12345678901 } },
      { cpf_cnpj_socio: "***456789**" },
      { cpf_cnpj_socio: "00000000000191" },
    ],
    lista_cpf: ["12345678901"],
    telefone: "61912345678",
  };
  const original = structuredClone(input);
  assert.deepEqual(maskCPFs(input), {
    razao_social: "EMPRESA 12345678901",
    socios: [
      { cpf_cnpj_socio: "***456789**", cpf_representante_legal: null },
      { cpf_cnpj_socio: "***456789**", dados: { CPF: "***456789**" } },
      { cpf_cnpj_socio: "***456789**" },
      { cpf_cnpj_socio: "00000000000191" },
    ],
    lista_cpf: ["***456789**"],
    telefone: "61912345678",
  });
  assert.deepEqual(input, original);
});

test("monta CNAE e endereço do resumo", () => {
  assert.equal(formatCNAE({ subclasse: "6422-1/00", descricao: "Bancos" }), "6422-1/00 · Bancos");
  assert.equal(formatCNAE({ descricao: "Bancos" }), "Bancos");
  assert.equal(formatCNAE(null), null);
  assert.equal(
    formatAddress({
      tipo_logradouro: "QUADRA",
      logradouro: "201",
      numero: "S/N",
      complemento: "SETOR SHCN CL        BLOCO D      LOJA  80",
    }),
    "QUADRA 201, S/N, SETOR SHCN CL BLOCO D LOJA 80"
  );
  assert.equal(
    formatAddress({ tipo_logradouro: "AVENIDA", logradouro: "REPUBLICA DO CHILE", numero: "65", complemento: null }),
    "AVENIDA REPUBLICA DO CHILE, 65"
  );
  assert.equal(formatAddress({}), null);
});

test("descreve o Simples Nacional sem inventar resposta", () => {
  assert.equal(formatSimples(null), null);
  assert.equal(formatSimples({ simples: null }), null);
  assert.equal(formatSimples({ simples: "Não", mei: "Não" }), "Não optante");
  assert.equal(formatSimples({ simples: "Sim", mei: "Não" }), "Optante");
  assert.equal(
    formatSimples({ simples: "Sim", mei: "Sim", data_opcao_simples: "2019-08-24" }),
    "Optante (MEI) desde 24/08/2019"
  );
});

test("calcula a idade no fuso local", () => {
  const age = (start, now) => formatCompanyAge(start, new Date(now));
  assert.equal(age("2026-01-01", "2026-12-31T12:00:00-03:00"), "Aberta há 11 meses");
  assert.equal(age("2025-12-30", "2026-12-29T12:00:00-03:00"), "Aberta há 11 meses");
  assert.equal(age("2025-12-29", "2026-12-29T00:30:00-03:00"), "Aberta há 1 ano");
  assert.equal(age("2024-11-29", "2026-12-29T12:00:00-03:00"), "Aberta há 2 anos e 1 mês");
  assert.equal(age("2026-12-20", "2026-12-29T12:00:00-03:00"), "Aberta há menos de 1 mês");
  assert.equal(age("2027-01-01", "2026-12-29T12:00:00-03:00"), null);
  assert.equal(formatCompanyAge(null), null);
});

test("descreve o período conforme a situação cadastral", () => {
  const est = {
    data_inicio_atividade: "2000-08-01",
    data_situacao_cadastral: "2015-02-09",
  };
  const now = new Date("2026-12-29T12:00:00-03:00");
  assert.equal(formatStatusPeriod(est, "Ativa", now), "Aberta há 26 anos e 4 meses");
  assert.equal(formatStatusPeriod(est, "Baixada", now), "Baixada em 09/02/2015");
  assert.equal(formatStatusPeriod(est, "Inapta", now), "Inapta desde 09/02/2015");
  assert.equal(formatStatusPeriod({}, "Baixada", now), null);
  assert.equal(isActiveStatus("Inativa"), false);
});

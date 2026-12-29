// Funções puras de CNPJ e data. Ficam fora do App.jsx para poderem ser
// testadas com `node --test`, que não entende JSX.

// Desde 31/07/2026 a Receita emite CNPJ alfanumérico: as 12 primeiras posições
// aceitam letras e números; as 2 últimas (dígito verificador) só números.
const CNPJ_PATTERN = /^[0-9A-Z]{12}\d{2}$/;
const CNPJ_IN_TEXT =
  /\b[0-9A-Z]{2}\.?[0-9A-Z]{3}\.?[0-9A-Z]{3}\/?[0-9A-Z]{4}-?\d{2}\b/;

export function onlyDigits(s) {
  return (s || "").replace(/\D/g, "");
}

export function cleanCNPJ(raw) {
  const text = String(raw ?? "").toUpperCase();
  // Colar "CNPJ: 00.000.000/0001-91" é comum. Como letras agora são válidas,
  // sem este recorte a palavra "CNPJ" entraria no campo como se fosse o número.
  const source = text.match(CNPJ_IN_TEXT)?.[0] ?? text;
  const chars = source.replace(/[^0-9A-Z]/g, "");
  return chars.slice(0, 12) + onlyDigits(chars.slice(12)).slice(0, 2);
}

export function maskCNPJ(raw) {
  const c = cleanCNPJ(raw);
  let out = c.slice(0, 2);
  if (c.length > 2) out += "." + c.slice(2, 5);
  if (c.length > 5) out += "." + c.slice(5, 8);
  if (c.length > 8) out += "/" + c.slice(8, 12);
  if (c.length > 12) out += "-" + c.slice(12);
  return out;
}

export function isCNPJLike(v) {
  return CNPJ_PATTERN.test(String(v).toUpperCase().replace(/[.\-/\s]/g, ""));
}

export function formatCNPJValue(v) {
  return isCNPJLike(v) ? maskCNPJ(v) : String(v);
}

// Valida os dígitos verificadores (mod 11) antes de gastar uma das 3 consultas
// por minuto da API. O valor de cada caractere é o código ASCII menos 48, regra
// da Receita que mantém o resultado dos CNPJs só numéricos.
export function isValidCNPJ(cnpj) {
  if (!CNPJ_PATTERN.test(cnpj) || /^(\d)\1{13}$/.test(cnpj)) return false;
  const values = [...cnpj].map((c) => c.charCodeAt(0) - 48);
  const calcDigit = (base) => {
    // Pesos de 2 a 9, da direita para a esquerda, reiniciando após o 9.
    const sum = base.reduceRight(
      (acc, value, i) => acc + value * (2 + ((base.length - 1 - i) % 8)),
      0
    );
    const rest = sum % 11;
    return rest < 2 ? 0 : 11 - rest;
  };
  return (
    values[12] === calcDigit(values.slice(0, 12)) &&
    values[13] === calcDigit(values.slice(0, 13))
  );
}

// A API costuma mandar o CPF já mascarado, mas às vezes o devolve completo.
// Percorre a resposta inteira porque o app exibe qualquer campo que vier; usa
// o mesmo formato da API (***456789**). CNPJ no mesmo campo fica como está.
export function maskCPFs(node, key = "") {
  if (Array.isArray(node)) return node.map((item) => maskCPFs(item, key));
  if (node !== null && typeof node === "object") {
    return Object.fromEntries(
      Object.entries(node).map(([k, v]) => [k, maskCPFs(v, k)])
    );
  }
  if (!/cpf/i.test(key) || node === null || node === undefined) return node;
  const digits = String(node).trim().replace(/[.\-\s]/g, "");
  return /^\d{11}$/.test(digits) ? `***${digits.slice(3, 9)}**` : node;
}

export function isISODateString(v) {
  return typeof v === "string" && /^\d{4}-\d{2}-\d{2}([ T].*)?$/.test(v);
}

export function formatDateValue(v) {
  const [y, m, d] = v.slice(0, 10).split("-");
  if (!y || !m || !d) return v;
  return `${d}/${m}/${y}`;
}

export function isActiveStatus(situacao) {
  return /^ativa$/i.test(String(situacao ?? "").trim());
}

export function formatCompanyAge(dateStr, now = new Date()) {
  if (!isISODateString(dateStr)) return null;
  // new Date("AAAA-MM-DD") é lido como UTC e, no Brasil, cai no dia anterior;
  // montar pelas partes mantém a data no fuso local.
  const [y, m, d] = dateStr.slice(0, 10).split("-").map(Number);
  const start = new Date(y, m - 1, d);
  if (Number.isNaN(start.getTime()) || start > now) return null;
  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  if (now.getDate() < start.getDate()) months -= 1;
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  if (years === 0 && months === 0) return "Aberta há menos de 1 mês";
  const parts = [];
  if (years > 0) parts.push(`${years} ano${years > 1 ? "s" : ""}`);
  if (months > 0) parts.push(`${months} ${months > 1 ? "meses" : "mês"}`);
  return `Aberta há ${parts.join(" e ")}`;
}

export function formatCNAE(atividade) {
  return [atividade?.subclasse, atividade?.descricao].filter(Boolean).join(" · ") || null;
}

export function formatAddress(est) {
  const rua = [est.tipo_logradouro, est.logradouro].filter(Boolean).join(" ");
  // A Receita preenche o complemento com colunas de espaços ("BLOCO D      LOJA 80").
  return (
    [rua, est.numero, est.complemento]
      .map((part) => String(part ?? "").replace(/\s+/g, " ").trim())
      .filter(Boolean)
      .join(", ") || null
  );
}

// Sem registro no Simples a API manda null, e isso não é o mesmo que "Não":
// afirmar "Não optante" sem o dado seria inventar a resposta.
export function formatSimples(simples) {
  const flag = simples?.simples;
  if (!flag) return null;
  if (!/^sim$/i.test(flag)) return "Não optante";
  const label = /^sim$/i.test(simples.mei ?? "") ? "Optante (MEI)" : "Optante";
  return isISODateString(simples.data_opcao_simples)
    ? `${label} desde ${formatDateValue(simples.data_opcao_simples)}`
    : label;
}

// "Aberta há X anos" só é verdade para empresa ativa. Nas demais situações,
// o que importa é desde quando ela está assim.
export function formatStatusPeriod(est, situacao, now = new Date()) {
  if (!situacao || isActiveStatus(situacao)) {
    return formatCompanyAge(est.data_inicio_atividade, now);
  }
  if (!isISODateString(est.data_situacao_cadastral)) return null;
  const date = formatDateValue(est.data_situacao_cadastral);
  return /^baixada$/i.test(situacao.trim())
    ? `Baixada em ${date}`
    : `${situacao} desde ${date}`;
}

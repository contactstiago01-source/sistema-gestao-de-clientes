/** Retorna a data local no formato ISO (AAAA-MM-DD), sem deslocamento UTC. */
export function hojeISO() {
  const agora = new Date();
  const local = new Date(agora.getTime() - agora.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

/** Calcula quantos dias faltam para o vencimento. */
export function diasAteVencer(dataVencimento) {
  const hoje = new Date(`${hojeISO()}T00:00:00`);
  const vencimento = new Date(`${dataVencimento}T00:00:00`);
  if (Number.isNaN(vencimento.getTime())) return null;
  return Math.round((vencimento - hoje) / 86400000);
}

/** Classifica contratos: ativo, vencendo em até sete dias ou vencido. */
export function calcularStatus(dataVencimento) {
  const dias = diasAteVencer(dataVencimento);
  if (dias === null || dias < 0) return "expired";
  if (dias <= 7) return "expiring";
  return "active";
}

/** Formata datas ISO para o padrão brasileiro. */
export function formatarData(data) {
  if (!data) return "—";
  const [ano, mes, dia] = data.split("-");
  return dia && mes && ano ? `${dia}/${mes}/${ano}` : "—";
}

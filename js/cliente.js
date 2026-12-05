const CHAVE_ARMAZENAMENTO = "gestao360_clientes_v1";

/** Recupera os cadastros salvos neste navegador. */
export function carregarClientes() {
  try {
    const dados = JSON.parse(localStorage.getItem(CHAVE_ARMAZENAMENTO) || "[]");
    return Array.isArray(dados) ? dados : [];
  } catch (erro) {
    console.error("Não foi possível ler os clientes salvos:", erro);
    return [];
  }
}

/** Persiste a lista de clientes no armazenamento local. */
export function salvarClientes(clientes) {
  try {
    localStorage.setItem(CHAVE_ARMAZENAMENTO, JSON.stringify(clientes));
    return true;
  } catch (erro) {
    console.error("Não foi possível salvar os clientes:", erro);
    alert("Não foi possível salvar. Verifique o espaço disponível no navegador.");
    return false;
  }
}

/** Gera identificador único para um novo cadastro. */
export function criarId() {
  return globalThis.crypto?.randomUUID?.() || `cli-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

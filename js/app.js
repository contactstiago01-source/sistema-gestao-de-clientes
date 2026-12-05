import { carregarClientes, salvarClientes, criarId } from "./cliente.js";
import { calcularStatus, diasAteVencer, formatarData, hojeISO } from "./status.js";

let clientes = carregarClientes();
let toastTimer;

const $ = (id) => document.getElementById(id);
const elementos = {
  tabela: $("clients-table-body"), vazio: $("empty-state"), busca: $("search-client"),
  filtro: $("status-filter"), ordem: $("sort-filter"), dialogo: $("client-dialog"),
  formulario: $("client-form"), toast: $("toast")
};

const moeda = (valor) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(valor) || 0);
const escapar = (valor = "") => String(valor).replace(/[&<>"']/g, (char) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
const iniciais = (nome) => nome.trim().split(/\s+/).slice(0,2).map((parte) => parte[0]?.toUpperCase() || "").join("");

function notificar(mensagem) {
  elementos.toast.textContent = mensagem;
  elementos.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elementos.toast.classList.remove("show"), 2800);
}

function persistir() {
  salvarClientes(clientes);
  atualizarPainel();
  renderizarClientes();
}

function atualizarPainel() {
  const status = clientes.map((cliente) => ({ cliente, situacao: calcularStatus(cliente.expirationDate) }));
  const ativos = status.filter((item) => item.situacao === "active");
  const vencendo = status.filter((item) => item.situacao === "expiring");
  const vencidos = status.filter((item) => item.situacao === "expired");
  $("total-clients").textContent = clientes.length;
  $("active-clients").textContent = ativos.length;
  $("expiring-clients").textContent = vencendo.length;
  $("expired-clients").textContent = vencidos.length;
  $("monthly-revenue").textContent = moeda(ativos.reduce((total, item) => total + Number(item.cliente.value || 0), 0));
  $("revenue-clients").textContent = `${ativos.length} ${ativos.length === 1 ? "cliente ativo" : "clientes ativos"}`;
  const atencao = vencendo.length + vencidos.length;
  $("attention-count").textContent = atencao ? `${atencao} contrato(s) precisam de atenção` : "Tudo em dia!";
  $("attention-description").textContent = vencidos.length
    ? `${vencidos.length} vencido(s) e ${vencendo.length} próximo(s) do vencimento. Entre em contato para renovar.`
    : vencendo.length ? `${vencendo.length} contrato(s) vencem nos próximos 7 dias.` : "Nenhum contrato exige atenção imediata.";
}

function badge(situacao) {
  const rotulos = { active: "Ativo", expiring: "Vencendo", expired: "Vencido" };
  return `<span class="status-badge status-${situacao}">${rotulos[situacao]}</span>`;
}

function clientesFiltrados() {
  const termo = elementos.busca.value.trim().toLocaleLowerCase("pt-BR");
  const filtro = elementos.filtro.value;
  const lista = clientes.filter((cliente) => {
    const texto = [cliente.name, cliente.email, cliente.phone, cliente.service].join(" ").toLocaleLowerCase("pt-BR");
    return texto.includes(termo) && (filtro === "all" || calcularStatus(cliente.expirationDate) === filtro);
  });
  const comparadores = {
    expiration: (a,b) => a.expirationDate.localeCompare(b.expirationDate),
    name: (a,b) => a.name.localeCompare(b.name, "pt-BR"),
    value: (a,b) => Number(b.value) - Number(a.value),
    recent: (a,b) => b.createdAt.localeCompare(a.createdAt)
  };
  return lista.sort(comparadores[elementos.ordem.value] || comparadores.expiration);
}

function linkWhatsApp(telefone, nome, vencimento) {
  const numero = String(telefone || "").replace(/\D/g, "");
  if (numero.length < 10) return "";
  const mensagem = encodeURIComponent(`Olá, ${nome}! Tudo bem? Estou entrando em contato para falar sobre seu contrato, com vencimento em ${formatarData(vencimento)}. Podemos conversar sobre a renovação?`);
  return `https://wa.me/55${numero}?text=${mensagem}`;
}

function renderizarClientes() {
  const lista = clientesFiltrados();
  elementos.tabela.innerHTML = lista.map((cliente) => {
    const situacao = calcularStatus(cliente.expirationDate);
    const link = linkWhatsApp(cliente.phone, cliente.name, cliente.expirationDate);
    return `<tr>
      <td><div class="client-cell"><span class="client-avatar">${escapar(iniciais(cliente.name))}</span><span class="client-info"><strong>${escapar(cliente.name)}</strong><small>${escapar(cliente.email || cliente.phone)}</small></span></div></td>
      <td><span class="service-name">${escapar(cliente.service)}</span></td>
      <td class="date-cell">${formatarData(cliente.expirationDate)}</td>
      <td class="value-cell">${moeda(cliente.value)}</td>
      <td>${badge(situacao)}</td>
      <td><div class="row-actions">
        ${link ? `<a class="row-action whatsapp" href="${link}" target="_blank" rel="noopener noreferrer" title="Conversar pelo WhatsApp" aria-label="Conversar com ${escapar(cliente.name)} pelo WhatsApp"><i data-lucide="message-circle"></i></a>` : ""}
        <button class="row-action" data-action="edit" data-id="${escapar(cliente.id)}" title="Editar cliente" aria-label="Editar ${escapar(cliente.name)}"><i data-lucide="pencil"></i></button>
        <button class="row-action" data-action="delete" data-id="${escapar(cliente.id)}" title="Excluir cliente" aria-label="Excluir ${escapar(cliente.name)}"><i data-lucide="trash-2"></i></button>
      </div></td>
    </tr>`;
  }).join("");
  elementos.vazio.style.display = lista.length ? "none" : "block";
  elementos.tabela.parentElement.style.display = lista.length ? "table" : "none";
  $("table-count").textContent = `${lista.length} de ${clientes.length} registro(s)`;
  if (window.lucide) window.lucide.createIcons();
}

function abrirFormulario(cliente = null) {
  elementos.formulario.reset();
  $("client-id").value = cliente?.id || "";
  $("dialog-title").textContent = cliente ? "Editar cliente" : "Novo cliente";
  $("client-name").value = cliente?.name || "";
  $("client-phone").value = cliente?.phone || "";
  $("client-email").value = cliente?.email || "";
  $("client-service").value = cliente?.service || "";
  $("client-value").value = cliente?.value ?? "";
  $("client-start").value = cliente?.startDate || hojeISO();
  $("client-expiration").value = cliente?.expirationDate || "";
  $("client-notes").value = cliente?.notes || "";
  elementos.dialogo.showModal();
  $("client-name").focus();
}

function salvarFormulario(evento) {
  evento.preventDefault();
  const id = $("client-id").value;
  const dados = {
    id: id || criarId(),
    name: $("client-name").value.trim(),
    phone: $("client-phone").value.trim(),
    email: $("client-email").value.trim(),
    service: $("client-service").value.trim(),
    value: Number($("client-value").value),
    startDate: $("client-start").value,
    expirationDate: $("client-expiration").value,
    notes: $("client-notes").value.trim(),
    createdAt: clientes.find((cliente) => cliente.id === id)?.createdAt || new Date().toISOString()
  };
  if (dados.expirationDate < dados.startDate) {
    notificar("A data de vencimento não pode ser anterior ao início.");
    $("client-expiration").focus();
    return;
  }
  if (!Number.isFinite(dados.value) || dados.value < 0) {
    notificar("Informe um valor mensal válido.");
    $("client-value").focus();
    return;
  }
  clientes = id ? clientes.map((cliente) => cliente.id === id ? dados : cliente) : [dados, ...clientes];
  persistir();
  elementos.dialogo.close();
  notificar(id ? "Cadastro atualizado com sucesso." : "Cliente cadastrado com sucesso.");
}

function excluirCliente(id) {
  const cliente = clientes.find((item) => item.id === id);
  if (!cliente || !confirm(`Deseja realmente excluir o cadastro de ${cliente.name}?`)) return;
  clientes = clientes.filter((item) => item.id !== id);
  persistir();
  notificar("Cadastro excluído.");
}

function exportarCSV() {
  if (!clientes.length) return notificar("Não há clientes para exportar.");
  const colunas = ["Nome", "Telefone", "E-mail", "Serviço", "Valor mensal", "Data de início", "Vencimento", "Situação", "Observações"];
  const linhas = clientes.map((cliente) => [cliente.name, cliente.phone, cliente.email, cliente.service, cliente.value, formatarData(cliente.startDate), formatarData(cliente.expirationDate), calcularStatus(cliente.expirationDate), cliente.notes]);
  const csv = [colunas, ...linhas].map((linha) => linha.map((valor) => `"${String(valor ?? "").replace(/"/g, '""')}"`).join(";")).join("\r\n");
  const arquivo = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(arquivo);
  const link = document.createElement("a");
  link.href = url;
  link.download = `gestao360-clientes-${hojeISO()}.csv`;
  link.click();
  URL.revokeObjectURL(url);
  notificar("Arquivo CSV exportado.");
}

function inserirDemonstracao() {
  if (clientes.length && !confirm("Adicionar três clientes fictícios à base atual?")) return;
  const hoje = new Date();
  const data = (dias) => { const d = new Date(hoje); d.setDate(d.getDate() + dias); return d.toISOString().slice(0,10); };
  const exemplos = [
    { name:"Mariana Costa", phone:"95999990001", email:"mariana.exemplo@email.com", service:"Plano Essencial", value:49.9, startDate:data(-22), expirationDate:data(8), notes:"Cadastro demonstrativo." },
    { name:"Rafael Almeida", phone:"95999990002", email:"rafael.exemplo@email.com", service:"Plano Profissional", value:89.9, startDate:data(-25), expirationDate:data(3), notes:"Cadastro demonstrativo." },
    { name:"Camila Souza", phone:"95999990003", email:"camila.exemplo@email.com", service:"Plano Básico", value:29.9, startDate:data(-55), expirationDate:data(-2), notes:"Cadastro demonstrativo." }
  ].map((item) => ({ ...item, id:criarId(), createdAt:new Date().toISOString() }));
  clientes = [...exemplos, ...clientes];
  persistir();
  notificar("Dados fictícios adicionados para demonstração.");
}

$("add-client-button").addEventListener("click", () => abrirFormulario());
$("empty-add-button").addEventListener("click", () => abrirFormulario());
$("close-dialog").addEventListener("click", () => elementos.dialogo.close());
$("cancel-dialog").addEventListener("click", () => elementos.dialogo.close());
elementos.formulario.addEventListener("submit", salvarFormulario);
[elementos.busca, elementos.filtro, elementos.ordem].forEach((elemento) => elemento.addEventListener("input", renderizarClientes));
elementos.tabela.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-action]");
  if (!botao) return;
  const cliente = clientes.find((item) => item.id === botao.dataset.id);
  if (botao.dataset.action === "edit" && cliente) abrirFormulario(cliente);
  if (botao.dataset.action === "delete") excluirCliente(botao.dataset.id);
});
$("export-button").addEventListener("click", exportarCSV);
$("demo-button").addEventListener("click", inserirDemonstracao);
$("show-expiring-button").addEventListener("click", () => {
  elementos.filtro.value = "expiring";
  document.querySelector("#clientes").scrollIntoView({ behavior:"smooth" });
  renderizarClientes();
});
$("current-date").textContent = new Intl.DateTimeFormat("pt-BR", { dateStyle:"full" }).format(new Date());
persistir();

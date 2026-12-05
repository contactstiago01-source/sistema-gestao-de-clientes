# Gestão360 — Gestão inteligente de clientes

Sistema web de gestão de relacionamento e contratos, desenvolvido como projeto de portfólio para demonstrar desenvolvimento Front-end, organização de dados e automação de rotinas administrativas.

**Demonstração:** abra o arquivo `index.html` localmente ou publique o repositório com GitHub Pages.

## Objetivo do projeto

Centralizar cadastros, acompanhar prazos de contratos e facilitar ações de relacionamento. A aplicação calcula automaticamente a situação de cada contrato e destaca os registros que precisam de atenção.

## Funcionalidades

- Cadastro e edição de clientes com nome, telefone, e-mail, serviço, valor, datas e observações.
- Exclusão de registros com confirmação.
- Dashboard com total de clientes, contratos ativos, vencimentos próximos e contratos vencidos.
- Cálculo automático de status: **Ativo**, **Vencendo** (até 7 dias) e **Vencido**.
- Indicador de receita mensal estimada com base nos contratos ativos.
- Busca por nome, e-mail, telefone ou serviço.
- Filtros por situação e ordenação por vencimento, nome, valor ou data de cadastro.
- Atalho para iniciar uma conversa de renovação pelo WhatsApp (com mensagem pré-preenchida).
- Exportação dos cadastros para CSV, compatível com Excel.
- Dados demonstrativos para apresentação do sistema.
- Persistência de dados no navegador com `localStorage`.
- Interface responsiva, acessível por teclado e adaptada a dispositivos móveis.

## Tecnologias e conceitos

- **HTML5:** estrutura semântica, formulários e acessibilidade.
- **CSS3:** layout responsivo, variáveis CSS, componentes e estados visuais.
- **JavaScript ES Modules:** lógica de negócio, manipulação do DOM, eventos e validação.
- **Web Storage API:** persistência local.
- **Blob e URL API:** geração de arquivo CSV no navegador.
- **Intl API:** formatação de datas e moeda no padrão brasileiro.

## Estrutura do projeto

```text
client-management-automation/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── cliente.js
│   └── status.js
└── README.md
```

## Como executar

1. Clone ou baixe este repositório.
2. Abra a pasta no Visual Studio Code.
3. Inicie o arquivo `index.html` com a extensão **Live Server** (recomendado para módulos JavaScript).
4. Clique em **Inserir demonstração** para carregar dados fictícios ou em **Novo cliente** para cadastrar seus próprios registros.

Também é possível publicar a pasta raiz com GitHub Pages.

## Regras de negócio

- Um contrato é considerado **Vencido** quando a data de vencimento já passou.
- É considerado **Vencendo** quando faltam de 0 a 7 dias para o vencimento.
- É considerado **Ativo** quando faltam mais de 7 dias.
- A receita mensal estimada soma o valor mensal dos contratos ativos.
- Os dados ficam no armazenamento local do navegador e não são enviados a um servidor.

## Limitações conhecidas e próximos passos

Esta versão é um protótipo Front-end funcional. O `localStorage` mantém os dados apenas no navegador e no dispositivo em que foram cadastrados. Ainda não há autenticação, banco de dados remoto, sincronização entre usuários, envio automático de mensagens nem integração oficial com a API do WhatsApp.

Evoluções possíveis: API REST, banco de dados, autenticação e perfis de acesso, histórico de renovações, notificações agendadas, testes automatizados e integração oficial com WhatsApp Business Platform.

## Autor

**Tiago Caetano Melo**  
Projeto de portfólio — Automação, desenvolvimento de sistemas e solução de problemas.

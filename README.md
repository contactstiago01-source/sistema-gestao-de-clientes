# Gestão de Clientes — Gestão360

> **Categoria:** Sistemas e soluções comerciais  
> **Tipo:** Projeto de portfólio aplicado  
> **Responsável:** Tiago Caetano Melo  
> **Nome recomendado do repositório:** `gestao-de-clientes`

Sistema web de gestão de clientes, contratos e rotinas administrativas. O projeto demonstra como transformar uma necessidade operacional em uma solução digital organizada, com indicadores, acompanhamento de vencimentos e ferramentas de relacionamento.

## Visão do produto

O Gestão360 centraliza informações de clientes e contratos em um painel simples. A aplicação identifica contratos que exigem atenção e ajuda o administrador a acompanhar a receita mensal estimada.

## Funcionalidades implementadas

- Cadastro, edição e exclusão de clientes.
- Registro de nome, telefone, e-mail, serviço, valor, datas e observações.
- Painel com total de clientes, clientes ativos, vencimentos próximos e contratos vencidos.
- Classificação automática de contratos: **Ativo**, **Vencendo** (até 7 dias) e **Vencido**.
- Estimativa de receita mensal a partir dos contratos ativos.
- Pesquisa por nome, e-mail, telefone ou serviço.
- Filtros por situação e ordenação por vencimento, nome, valor ou data de cadastro.
- Atalho de WhatsApp com mensagem de renovação pré-preenchida.
- Exportação dos registros em CSV, compatível com Excel.
- Dados fictícios para demonstração.
- Persistência local no navegador com `localStorage`.
- Interface responsiva para desktop e dispositivos móveis.

## Tecnologias

| Tecnologia | Aplicação no projeto |
|---|---|
| HTML5 | Estrutura semântica, formulários e acessibilidade |
| CSS3 | Layout responsivo, identidade visual e componentes |
| JavaScript ES Modules | Regras de negócio, eventos, validação e DOM |
| Web Storage API | Persistência dos cadastros no navegador |
| Blob e URL API | Geração do arquivo CSV |
| Intl API | Formatação de datas e valores em pt-BR |

## Estrutura de arquivos

```text
gestao-de-clientes/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── cliente.js
│   └── status.js
└── README.md
```

## Executar localmente

1. Clone o repositório.
2. Abra a pasta no Visual Studio Code.
3. Inicie o `index.html` com a extensão **Live Server** para executar os módulos JavaScript.
4. Use **Inserir demonstração** para carregar cadastros fictícios ou **Novo cliente** para começar um cadastro.

O projeto também pode ser publicado pelo GitHub Pages usando a branch principal e a pasta raiz.

## Regras de negócio

- **Vencido:** a data de vencimento já passou.
- **Vencendo:** faltam de zero a sete dias para o vencimento.
- **Ativo:** faltam mais de sete dias.
- **Receita mensal estimada:** soma dos valores dos contratos classificados como ativos.

## Arquitetura e limitações atuais

Esta entrega é uma aplicação Front-end. Os registros ficam no armazenamento local do navegador e não são sincronizados entre dispositivos. Não há, nesta versão, autenticação, banco de dados remoto, envio automático de mensagens ou integração oficial com WhatsApp Business.

### Evoluções planejadas

- API e banco de dados para persistência centralizada.
- Autenticação segura e perfis de acesso.
- Histórico de pagamentos, renovações e alterações.
- Notificações programadas para vencimentos.
- Integração oficial com WhatsApp Business Platform.
- Testes automatizados e pipeline de integração contínua.

## Apresentação profissional

Este projeto integra a categoria **Sistemas e soluções comerciais** do portfólio de Tiago Caetano Melo, com foco em automação de processos, organização de informações e resolução de problemas do dia a dia.

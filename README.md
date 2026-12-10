# Gestão360 | Sistema de Gestão de Clientes

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)

**Categoria:** Sistemas e soluções comerciais  
**Tipo:** Projeto de portfólio aplicado  
**Responsável:** Tiago Caetano Melo

Aplicação web para organizar clientes, serviços e vencimentos em um painel administrativo. O projeto explora como transformar rotinas operacionais em fluxos digitais simples e acompanháveis.

## Funcionalidades implementadas

- Cadastro, edição e exclusão de clientes.
- Registro de contato, serviço, valor, datas e observações.
- Indicadores de clientes e contratos.
- Classificação de contratos como **Ativo**, **Vencendo** ou **Vencido**.
- Pesquisa, filtros e ordenação de registros.
- Atalho para abrir uma conversa no WhatsApp com texto de renovação preenchido.
- Exportação dos registros em CSV.
- Interface responsiva.
- Dados de exemplo para facilitar os testes.

## Tecnologias

| Tecnologia | Uso |
|---|---|
| HTML5 | Estrutura da interface |
| CSS3 | Layout e responsividade |
| JavaScript ES Modules | Eventos, validações e regras de negócio |
| Web Storage API | Persistência local no navegador |
| Blob e URL API | Exportação CSV |
| Intl API | Formatação de datas e valores |

## Estrutura

```text
sistema-gestao-de-clientes/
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
3. Inicie o `index.html` com uma extensão de servidor local, como Live Server.
4. Utilize os dados de exemplo ou cadastre um novo cliente.

## Regras de negócio

- **Vencido:** a data de vencimento já passou.
- **Vencendo:** faltam até sete dias para o vencimento.
- **Ativo:** faltam mais de sete dias.
- **Receita mensal estimada:** soma dos valores dos contratos classificados como ativos.

## Arquitetura e limitações atuais

Esta versão é exclusivamente Front-end. Os registros ficam no `localStorage` do navegador e não são sincronizados entre dispositivos. Ainda não há autenticação, API, banco de dados remoto, envio automático de mensagens ou integração oficial com WhatsApp Business.

## Próximas evoluções

- API e banco de dados para persistência centralizada.
- Autenticação segura e perfis de acesso.
- Histórico de pagamentos, renovações e alterações.
- Notificações programadas para vencimentos.
- Integração oficial com WhatsApp Business Platform.
- Testes automatizados e integração contínua.

---

Projeto de **Tiago Caetano Melo**, com foco em automação de processos e resolução de problemas operacionais.

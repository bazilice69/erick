# RPREV — Assessoria Previdenciária

Demonstração navegável de uma vitrine de captação e sistema de gestão inicial para atendimento previdenciário. O projeto apresenta o fluxo completo: site público → pré-atendimento → triagem → cliente → agenda → financeiro → casos/processos.

## Módulos demonstrados

- Site público responsivo, baseado na identidade preto, dourado e azul-marinho da RPREV.
- WhatsApp `(11) 95333-8793` e link para o Instagram `@rprev_`.
- Formulário de pré-atendimento sem documentos, com protocolo automático.
- Painel de visão geral com funil de captação, agenda e indicadores financeiros.
- Gestão de pré-atendimentos com busca, status, detalhes, histórico e conversão para cliente.
- Cadastro demonstrativo de clientes.
- Agenda de retornos, consultas e tarefas.
- Financeiro com valores recebidos, a vencer, em atraso e despesas.
- Casos/processos em formato de histórico.
- Estrutura visual de documentos e contratos para a próxima fase.

## Acesso de demonstração

- **Site:** `index.html`
- **Login administrativo:** `login.html`
- **Painel:** `painel.html`
- **E-mail:** `admin@rprev.com.br`
- **Senha:** `teste123`

O painel usa dados totalmente fictícios, armazenados somente no navegador pela chave `rprev-demo-operacao-v1`. Formulários enviados no site também entram apenas nessa demonstração local.

## Estrutura

```text
index.html              Site público e formulário de pré-atendimento
login.html              Login administrativo de demonstração
painel.html             Painel com módulos por navegação interna
assets/rprev-logo.svg   Marca vetorial provisória para a demonstração
assets/styles.css       Identidade visual e responsividade
js/core.js              Dados fictícios e persistência local
js/app.js               Vitrine RPREV e captação
js/login.js             Sessão de demonstração
js/painel.js            Dashboard, leads, clientes, agenda, financeiro e processos
```

## Limites obrigatórios antes de produção

Esta demonstração não deve receber dados reais. Ela não possui backend, banco de dados, login seguro, permissões, auditoria, cópias de segurança, integração oficial do WhatsApp, armazenamento privado de documentos ou notificações reais.

Antes de colocar o sistema em uso real, será necessário:

1. Backend com banco de dados e autenticação segura.
2. Perfis e permissões por usuário.
3. HTTPS, backups, logs e trilha de auditoria.
4. Política de privacidade, consentimentos e procedimentos compatíveis com a LGPD.
5. Armazenamento privado para documentos.
6. Integração oficial de WhatsApp, e-mail e/ou chatbot.
7. Dados institucionais confirmados: CNPJ, endereço, e-mail profissional e dados de registro aplicáveis.
8. Revisar SEO e substituir `noindex, nofollow` somente no lançamento.

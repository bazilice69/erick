# Erick Advocacia Previdenciária

Protótipo inicial de uma vitrine de captação e painel de pré-atendimentos para um escritório de Direito Previdenciário.

## O que já funciona

- Página pública responsiva, com visual em preto, dourado e azul-marinho.
- Formulário de pré-atendimento sem pedido de documentos.
- Geração automática de protocolo no formato `PRE-ANO-NÚMERO`.
- Armazenamento local no navegador, apenas para demonstração.
- Painel com lista de solicitações, filtros, status e detalhes do possível cliente.
- Botão para abrir uma conversa no WhatsApp com mensagem inicial preenchida.
- Área administrativa de demonstração com login e logout.

## Como demonstrar

Abra `index.html` no navegador. A entrada administrativa fica em `login.html` e o painel protegido por demonstração fica em `painel.html`.

Use as credenciais de teste:

- **E-mail:** `admin@erickadvocacia.com.br`
- **Senha:** `teste123`

O painel contém exemplos de demonstração somente quando não houver dados locais. Eles ficam armazenados no navegador atual e podem ser apagados ao limpar os dados do site.

## Limites desta primeira versão

Este é um protótipo visual e de fluxo. O login exibido é apenas de demonstração e ainda **não** possui servidor, banco de dados, autenticação segura, integração real com WhatsApp, envio de e-mail ou armazenamento seguro de documentos.

Antes de atender pessoas reais, as próximas etapas obrigatórias são:

1. Backend com banco de dados e usuários com permissões.
2. Hospedagem com HTTPS, cópias de segurança e logs de acesso.
3. Proteção de dados e política de privacidade compatíveis com a LGPD.
4. Área segura para documentos, contratos, casos/processos e agenda.
5. Integração oficial de mensagens e notificações.

## Estrutura

```text
index.html          Página pública e formulário inicial
painel.html         Painel de pré-cadastros
assets/styles.css   Identidade visual e responsividade
assets/logo-mark.svg Monograma provisório ER
js/app.js           Captura e salva pré-cadastros de demonstração
js/painel.js        Lista, filtra e atualiza os pré-cadastros
```

O monograma `ER` é provisório e deve ser substituído quando o Erick enviar a marca oficial.

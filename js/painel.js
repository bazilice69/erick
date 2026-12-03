const SESSION_KEY = 'erick-admin-session';
const VIEWS = ['dashboard', 'leads', 'clientes', 'agenda', 'financeiro', 'processos', 'documentos'];
const STATUS_OPTIONS = ['Novo contato', 'Aguardando retorno', 'Em triagem', 'Consulta agendada', 'Proposta enviada', 'Cliente ativo', 'Não convertido'];

function session() {
  try {
    const value = JSON.parse(localStorage.getItem(SESSION_KEY));
    return value?.email ? { name: value.name || 'RPREV', role: value.role || 'Administrador', ...value } : null;
  } catch { return null; }
}

function activeView() {
  const view = window.location.hash.replace('#', '');
  return VIEWS.includes(view) ? view : 'dashboard';
}

function navItem(view, icon, label) {
  return `<a href="#${view}" class="${activeView() === view ? 'active' : ''}"><span aria-hidden="true">${icon}</span>${label}</a>`;
}

function statusClass(status) {
  return ({ 'Novo contato': 'badge-new', 'Aguardando retorno': 'badge-waiting', 'Em triagem': 'badge-triage', 'Consulta agendada': 'badge-blue', 'Proposta enviada': 'badge-violet', 'Cliente ativo': 'badge-client', 'Não convertido': 'badge-closed' })[status] || 'badge-closed';
}

function money(value) { return RprevStore.money(value); }
function escape(value) { return RprevStore.escape(value); }
function shortDate(value) { return RprevStore.date(value, { dateStyle: 'short', timeStyle: 'short' }); }

function dashboardContent(data) {
  const newLeads = data.leads.filter((lead) => lead.status === 'Novo contato').length;
  const pending = data.leads.filter((lead) => ['Aguardando retorno', 'Em triagem', 'Consulta agendada'].includes(lead.status)).length;
  const expected = data.financeiro.filter((item) => item.valor > 0).reduce((sum, item) => sum + item.valor, 0);
  const received = data.financeiro.filter((item) => ['Recebido', 'Pago'].includes(item.status) && item.valor > 0).reduce((sum, item) => sum + item.valor, 0);
  const overdue = data.financeiro.filter((item) => item.status === 'Em atraso').reduce((sum, item) => sum + item.valor, 0);
  const maxFunnel = Math.max(data.leads.length, 1);
  return `
    <section class="demo-banner"><strong>Demonstração operacional:</strong> todos os nomes, valores, processos e compromissos abaixo são fictícios e ficam somente neste navegador.</section>
    <section class="rprev-metric-grid">
      <article class="rprev-metric gold"><span>Novos contatos</span><strong>${newLeads}</strong><small>Para analisar hoje</small></article>
      <article class="rprev-metric navy"><span>Retornos e triagens</span><strong>${pending}</strong><small>Organize a próxima ação</small></article>
      <article class="rprev-metric green"><span>Recebido no período</span><strong>${money(received)}</strong><small>Honorários confirmados</small></article>
      <article class="rprev-metric red"><span>Em atraso</span><strong>${money(overdue)}</strong><small>Clientes para acompanhar</small></article>
    </section>
    <section class="dashboard-grid">
      <article class="panel-card panel-span-7"><header class="panel-card-header"><div><span class="panel-kicker">Captação</span><h2>Funil de novos atendimentos</h2></div><a href="#leads" class="text-link">Ver pré-atendimentos</a></header>
        <div class="funnel">
          ${[['Contatos recebidos', data.leads.length, 'gold'], ['Em triagem', data.leads.filter((item) => item.status === 'Em triagem').length, 'navy'], ['Consultas agendadas', data.leads.filter((item) => item.status === 'Consulta agendada').length, 'blue'], ['Propostas enviadas', data.leads.filter((item) => item.status === 'Proposta enviada').length, 'violet']].map(([label, total, tone]) => `<div class="funnel-row"><span>${label}</span><div><i class="${tone}" style="width:${Math.max((total / maxFunnel) * 100, 10)}%"></i></div><strong>${total}</strong></div>`).join('')}
        </div>
      </article>
      <article class="panel-card panel-span-5"><header class="panel-card-header"><div><span class="panel-kicker">Financeiro</span><h2>Visão do mês</h2></div><a href="#financeiro" class="text-link">Abrir financeiro</a></header>
        <div class="money-summary"><div><span>Previsto</span><strong>${money(expected)}</strong></div><div><span>Recebido</span><strong class="positive">${money(received)}</strong></div><div><span>Pendente</span><strong class="negative">${money(Math.max(expected - received, 0))}</strong></div></div>
        <div class="progress-money"><i style="width:${Math.min((received / Math.max(expected, 1)) * 100, 100)}%"></i></div><small class="muted">Percentual de recebimento no período demonstrativo.</small>
      </article>
      <article class="panel-card panel-span-7"><header class="panel-card-header"><div><span class="panel-kicker">Próximas ações</span><h2>Agenda e retornos</h2></div><a href="#agenda" class="text-link">Ver agenda</a></header>
        <div class="action-list">${data.agenda.slice(0, 5).map((event) => `<div class="action-item"><span class="event-dot ${event.tipo.toLowerCase()}"></span><div><strong>${escape(event.titulo)}</strong><small>${escape(event.cliente)} · ${shortDate(event.data)}</small></div><span class="event-status">${escape(event.status)}</span></div>`).join('')}</div>
      </article>
      <article class="panel-card panel-span-5"><header class="panel-card-header"><div><span class="panel-kicker">Ações rápidas</span><h2>Organize o escritório</h2></div></header>
        <div class="quick-actions"><button data-create-lead>+ Novo pré-atendimento</button><a href="#clientes">Ver clientes</a><a href="#processos">Atualizar processos</a><a href="index.html" target="_blank">Abrir site público</a></div>
      </article>
    </section>`;
}

function leadsContent(data) {
  return `<section class="page-heading"><div><span class="panel-kicker">Captação e triagem</span><h1>Pré-atendimentos</h1><p>Cada formulário, WhatsApp, indicação ou Instagram entra em um único funil.</p></div><button class="button button-gold button-small" data-create-lead>Novo pré-cadastro</button></section>
    <section class="panel-card"><header class="panel-card-header panel-filters"><div><h2>Possíveis clientes</h2><small>${data.leads.length} cadastros de demonstração</small></div><input id="lead-search" placeholder="Buscar nome, protocolo ou assunto" aria-label="Buscar pré-atendimento" /></header>
      <div id="leads-table" class="table-wrap">${leadRows(data.leads)}</div></section>`;
}

function leadRows(leads) {
  if (!leads.length) return '<div class="empty-state">Nenhum pré-atendimento encontrado.</div>';
  return `<table class="rprev-table"><thead><tr><th>Possível cliente</th><th>Demanda</th><th>Origem</th><th>Próxima ação</th><th>Status</th><th></th></tr></thead><tbody>${leads.map((lead) => `<tr><td><strong>${escape(lead.nome)}</strong><small>${escape(lead.id)} · ${escape(lead.cidade)}</small></td><td>${escape(lead.assunto)}</td><td>${escape(lead.origem)}</td><td>${lead.proximoRetorno ? shortDate(lead.proximoRetorno) : 'Definir retorno'}</td><td><span class="badge ${statusClass(lead.status)}">${escape(lead.status)}</span></td><td><button class="row-action" data-open-lead="${escape(lead.id)}">Abrir</button></td></tr>`).join('')}</tbody></table>`;
}

function clientsContent(data) {
  return `<section class="page-heading"><div><span class="panel-kicker">Relacionamento</span><h1>Clientes</h1><p>Cadastro central para atendimento, documentos, agenda, contratos e financeiro.</p></div><div class="page-stat">${data.clientes.length}<small>clientes ativos</small></div></section>
    <section class="client-grid">${data.clientes.map((client) => `<article class="client-card"><header><span class="client-avatar">${escape(client.nome.split(' ').slice(0, 2).map((word) => word[0]).join(''))}</span><div><strong>${escape(client.nome)}</strong><small>${escape(client.id)} · ${escape(client.cidade)}</small></div><span class="badge ${client.situacao === 'Em atraso' ? 'badge-red' : 'badge-client'}">${escape(client.situacao)}</span></header><dl><div><dt>Atendimento</dt><dd>${escape(client.tipo)}</dd></div><div><dt>Documentos</dt><dd>${escape(client.documentos)}</dd></div><div><dt>Próximo evento</dt><dd>${escape(client.proximoEvento)}</dd></div><div><dt>Casos vinculados</dt><dd>${client.casos}</dd></div></dl><footer><a href="https://wa.me/55${String(client.telefone).replace(/\D/g, '')}" target="_blank" rel="noopener">WhatsApp</a><button data-client-info="${escape(client.id)}">Ver ficha</button></footer></article>`).join('')}</section>`;
}

function agendaContent(data) {
  const events = [...data.agenda].sort((a, b) => new Date(a.data) - new Date(b.data));
  return `<section class="page-heading"><div><span class="panel-kicker">Compromissos e prazos</span><h1>Agenda</h1><p>Todo compromisso pode ser ligado ao cliente, processo ou retorno comercial.</p></div><button class="button button-gold button-small" data-create-event>Novo compromisso</button></section>
    <section class="agenda-board">${events.map((event) => `<article class="agenda-card"><div class="agenda-date"><strong>${new Intl.DateTimeFormat('pt-BR', { day: '2-digit' }).format(new Date(event.data))}</strong><span>${new Intl.DateTimeFormat('pt-BR', { month: 'short' }).format(new Date(event.data)).replace('.', '')}</span></div><div><span class="event-type ${event.tipo.toLowerCase()}">${escape(event.tipo)}</span><h2>${escape(event.titulo)}</h2><p>${escape(event.cliente)} · ${new Intl.DateTimeFormat('pt-BR', { timeStyle: 'short' }).format(new Date(event.data))}</p></div><span class="badge ${event.status === 'Confirmado' ? 'badge-client' : 'badge-waiting'}">${escape(event.status)}</span></article>`).join('')}</section>`;
}

function financeContent(data) {
  const receivables = data.financeiro.filter((item) => item.valor > 0);
  const received = receivables.filter((item) => item.status === 'Recebido').reduce((sum, item) => sum + item.valor, 0);
  const overdue = receivables.filter((item) => item.status === 'Em atraso').reduce((sum, item) => sum + item.valor, 0);
  const toReceive = receivables.filter((item) => item.status === 'A vencer').reduce((sum, item) => sum + item.valor, 0);
  const expenses = data.financeiro.filter((item) => item.valor < 0).reduce((sum, item) => sum + item.valor, 0);
  return `<section class="page-heading"><div><span class="panel-kicker">Honorários e despesas</span><h1>Financeiro</h1><p>Veja pagamentos recebidos, parcelas futuras, inadimplência e despesas em um único lugar.</p></div><button class="button button-gold button-small" data-create-finance>Nova movimentação</button></section>
    <section class="finance-cards"><article><span>Honorários recebidos</span><strong>${money(received)}</strong><small>Período demonstrativo</small></article><article><span>A receber</span><strong>${money(toReceive)}</strong><small>Parcelas ainda não vencidas</small></article><article class="overdue-card"><span>Em atraso</span><strong>${money(overdue)}</strong><small>Clientes para acompanhar</small></article><article><span>Despesas</span><strong>${money(expenses)}</strong><small>Custos do escritório</small></article></section>
    <section class="dashboard-grid"><article class="panel-card panel-span-5"><header class="panel-card-header"><div><span class="panel-kicker">Recebimento</span><h2>Clientes pagaram?</h2></div></header><div class="finance-donut"><div><strong>${Math.round((received / Math.max(received + toReceive + overdue, 1)) * 100)}%</strong><span>recebido</span></div></div><div class="legend-list"><span><i class="received"></i> Recebido ${money(received)}</span><span><i class="pending"></i> A vencer ${money(toReceive)}</span><span><i class="late"></i> Em atraso ${money(overdue)}</span></div></article><article class="panel-card panel-span-7"><header class="panel-card-header"><div><span class="panel-kicker">Cobranças</span><h2>Movimentações do período</h2></div></header><div class="table-wrap"><table class="rprev-table"><thead><tr><th>Cliente / descrição</th><th>Vencimento</th><th>Categoria</th><th>Valor</th><th>Status</th></tr></thead><tbody>${data.financeiro.map((item) => `<tr><td><strong>${escape(item.cliente)}</strong><small>${escape(item.descricao)}</small></td><td>${new Intl.DateTimeFormat('pt-BR').format(new Date(`${item.vencimento}T12:00:00`))}</td><td>${escape(item.categoria)}</td><td class="${item.valor < 0 ? 'negative' : 'positive'}">${money(item.valor)}</td><td><span class="badge ${item.status === 'Em atraso' ? 'badge-red' : item.status === 'Recebido' || item.status === 'Pago' ? 'badge-client' : 'badge-waiting'}">${escape(item.status)}</span></td></tr>`).join('')}</tbody></table></div></article></section>`;
}

function processContent(data) {
  return `<section class="page-heading"><div><span class="panel-kicker">Casos e acompanhamentos</span><h1>Processos</h1><p>O caso concentra atualizações, agenda, documentos e o histórico de cada cliente.</p></div><button class="button button-gold button-small" data-create-case>Novo caso</button></section>
    <section class="process-list">${data.processos.map((item) => `<article class="process-card"><header><div><span class="panel-kicker">${escape(item.id)}</span><h2>${escape(item.assunto)}</h2><p>${escape(item.cliente)} · ${escape(item.tipo)}</p></div><span class="badge badge-triage">${escape(item.fase)}</span></header><div class="timeline-entry"><span></span><div><strong>Última atualização</strong><p>${escape(item.ultimaAtualizacao)}</p><small>${new Intl.DateTimeFormat('pt-BR').format(new Date(`${item.data}T12:00:00`))}</small></div></div><footer><button>Registrar atualização</button><button>Documentos</button><button>Agenda</button><button>Portal do cliente</button></footer></article>`).join('')}</section>`;
}

function documentsContent() {
  return `<section class="page-heading"><div><span class="panel-kicker">Documentos e contratos</span><h1>Documentos</h1><p>Estrutura planejada para checklists, modelos, contratos e arquivos por cliente ou caso.</p></div></section>
    <section class="document-roadmap"><article><span>01</span><h2>Checklist por atendimento</h2><p>O chatbot e a equipe pedem apenas os documentos definidos para cada demanda.</p></article><article><span>02</span><h2>Envio por link seguro</h2><p>Cliente envia pelo portal, sem espalhar arquivos pessoais pelo WhatsApp.</p></article><article><span>03</span><h2>Modelos automáticos</h2><p>Contrato, procuração e termos recebem dados do cliente e preservam a versão gerada.</p></article></section><div class="notice document-notice"><strong>Proteção necessária:</strong> este módulo será liberado somente junto com backend, login seguro, armazenamento privado, auditoria e política de privacidade.</div>`;
}

function contentFor(view, data) { return ({ dashboard: dashboardContent, leads: leadsContent, clientes: clientsContent, agenda: agendaContent, financeiro: financeContent, processos: processContent, documentos: documentsContent })[view](data); }

function renderApp() {
  const user = session();
  if (!user) { window.location.replace('login.html'); return; }
  const data = RprevStore.ensure();
  const view = activeView();
  document.querySelector('#panel-app').innerHTML = `<div class="panel-shell rprev-panel-shell"><aside class="sidebar rprev-sidebar"><a class="brand" href="#dashboard"><img src="assets/rprev-logo.svg" alt="RPREV"/><span>RPREV<small>Gestão previdenciária</small></span></a><nav aria-label="Menu principal">${navItem('dashboard', '⌂', 'Visão geral')}${navItem('leads', '◉', 'Pré-atendimentos')}${navItem('clientes', '♙', 'Clientes')}${navItem('agenda', '▣', 'Agenda')}${navItem('processos', '▤', 'Processos')}${navItem('documentos', '▧', 'Documentos')}${navItem('financeiro', 'R$', 'Financeiro')}</nav><div class="sidebar-note"><strong>RPREV demonstração</strong><br/>Dados fictícios e armazenamento local. Não usar para dados reais.</div></aside><div class="panel-main"><header class="panel-topbar"><button class="mobile-menu" data-mobile-menu aria-label="Abrir menu">☰</button><div class="top-search"><span>⌕</span><input id="global-search" placeholder="Buscar clientes, protocolo ou processo" /></div><div class="user-pill"><a href="index.html" target="_blank">Ver site</a><span class="user-avatar">${escape(user.name.charAt(0))}</span><span>${escape(user.name)}<br/><small>${escape(user.role)}</small></span><button class="row-action" data-logout>Sair</button></div></header><main class="panel-content">${contentFor(view, data)}</main></div></div><div id="modal-backdrop" class="modal-backdrop" aria-hidden="true"></div>`;
  bindEvents();
}

function openModal(markup) { const backdrop = document.querySelector('#modal-backdrop'); backdrop.innerHTML = `<article class="modal rprev-modal">${markup}</article>`; backdrop.classList.add('show'); backdrop.setAttribute('aria-hidden', 'false'); backdrop.addEventListener('click', (event) => { if (event.target === backdrop) closeModal(); }); backdrop.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', closeModal)); return backdrop; }
function closeModal() { const backdrop = document.querySelector('#modal-backdrop'); if (backdrop) { backdrop.classList.remove('show'); backdrop.setAttribute('aria-hidden', 'true'); backdrop.innerHTML = ''; } }

function openLead(id) {
  const data = RprevStore.read(); const lead = data.leads.find((item) => item.id === id); if (!lead) return;
  const backdrop = openModal(`<header class="modal-head"><div><span class="panel-kicker">${escape(lead.id)}</span><h2>${escape(lead.nome)}</h2></div><button class="close" data-close aria-label="Fechar">×</button></header><div class="modal-body"><div class="detail-grid"><div class="detail-item"><span>Telefone</span><strong>${escape(lead.telefone)}</strong></div><div class="detail-item"><span>Demanda</span><strong>${escape(lead.assunto)}</strong></div><div class="detail-item"><span>Origem</span><strong>${escape(lead.origem)}</strong></div><div class="detail-item"><span>Melhor horário</span><strong>${escape(lead.horario)}</strong></div><div class="detail-item"><span>Responsável</span><strong>${escape(lead.responsavel || 'Não informado')}</strong></div><div class="detail-item"><span>Próximo retorno</span><strong>${lead.proximoRetorno ? shortDate(lead.proximoRetorno) : 'Definir'}</strong></div></div><div class="note-box"><strong>Descrição inicial</strong><br/>${escape(lead.descricao || 'Não foi deixada uma descrição.')}</div><div class="field light-field"><label for="lead-status">Status do atendimento</label><select id="lead-status">${STATUS_OPTIONS.map((status) => `<option ${status === lead.status ? 'selected' : ''}>${status}</option>`).join('')}</select></div><div class="note-box"><strong>Observações internas</strong><br/>${escape(lead.observacoes.join('\n') || 'Nenhuma observação registrada.')}</div><div class="timeline-mini"><strong>Histórico</strong>${lead.historico.map((item) => `<p><small>${shortDate(item.data)}</small>${escape(item.texto)}</p>`).join('')}</div><div class="modal-actions"><button class="button button-dark button-small" data-save-lead="${escape(lead.id)}">Salvar status</button><button class="button button-gold button-small" data-convert="${escape(lead.id)}">Converter em cliente</button><a class="button button-outline button-small modal-wa" href="https://wa.me/55${String(lead.telefone).replace(/\D/g, '')}?text=${encodeURIComponent(`Olá, ${lead.nome}. Recebemos sua solicitação na RPREV e vamos organizar seu atendimento inicial.`)}" target="_blank" rel="noopener">WhatsApp</a></div></div>`);
  backdrop.querySelector('[data-save-lead]').addEventListener('click', () => { const updated = RprevStore.read(); const record = updated.leads.find((item) => item.id === id); record.status = backdrop.querySelector('#lead-status').value; record.historico.push({ data: new Date().toISOString(), texto: `Status alterado para: ${record.status}.` }); RprevStore.save(updated); closeModal(); renderApp(); });
  backdrop.querySelector('[data-convert]').addEventListener('click', () => convertLead(id));
}

function convertLead(id) { const data = RprevStore.read(); const lead = data.leads.find((item) => item.id === id); if (!lead) return; if (!data.clientes.some((client) => client.telefone === lead.telefone)) data.clientes.unshift({ id: RprevStore.id('CLI', data.clientes), nome: lead.nome, telefone: lead.telefone, cidade: lead.cidade, tipo: lead.assunto, situacao: 'Em análise', documentos: '0 de 0', proximoEvento: lead.proximoRetorno ? shortDate(lead.proximoRetorno) : 'Definir agenda', casos: 0, origem: lead.origem }); lead.status = 'Cliente ativo'; lead.historico.push({ data: new Date().toISOString(), texto: 'Convertido em cliente no ambiente de demonstração.' }); RprevStore.save(data); closeModal(); window.location.hash = 'clientes'; renderApp(); }

function createLeadModal() { const backdrop = openModal(`<header class="modal-head"><div><span class="panel-kicker">Captação manual</span><h2>Novo pré-atendimento</h2></div><button class="close" data-close aria-label="Fechar">×</button></header><form id="manual-lead-form" class="modal-body"><div class="form-row"><div class="field light-field"><label>Nome *</label><input name="nome" required /></div><div class="field light-field"><label>Telefone *</label><input name="telefone" required /></div></div><div class="form-row"><div class="field light-field"><label>Cidade *</label><input name="cidade" required /></div><div class="field light-field"><label>Origem</label><select name="origem"><option>WhatsApp</option><option>Instagram</option><option>Indicação</option><option>Telefone</option><option>Site</option></select></div></div><div class="field light-field"><label>Demanda *</label><select name="assunto" required><option value="">Selecione</option><option>Aposentadoria por idade</option><option>BPC/LOAS</option><option>Benefício do INSS negado, suspenso ou cortado</option><option>Pensão por morte</option><option>Benefício por incapacidade</option><option>Outro assunto previdenciário</option></select></div><div class="field light-field"><label>Resumo</label><textarea name="descricao"></textarea></div><div class="modal-actions"><button class="button button-gold button-small" type="submit">Criar pré-cadastro</button></div></form>`); backdrop.querySelector('#manual-lead-form').addEventListener('submit', (event) => { event.preventDefault(); const form = new FormData(event.currentTarget); if (!event.currentTarget.checkValidity()) { event.currentTarget.reportValidity(); return; } RprevStore.addLead({ nome: form.get('nome').trim(), telefone: form.get('telefone').trim(), cidade: form.get('cidade').trim(), assunto: form.get('assunto'), descricao: form.get('descricao').trim(), responsavel: '', horario: 'A confirmar', origem: form.get('origem') }); closeModal(); window.location.hash = 'leads'; renderApp(); }); }

function bindEvents() {
  document.querySelector('[data-logout]')?.addEventListener('click', () => { localStorage.removeItem(SESSION_KEY); window.location.replace('login.html'); });
  document.querySelectorAll('[data-open-lead]').forEach((button) => button.addEventListener('click', () => openLead(button.dataset.openLead)));
  document.querySelectorAll('[data-create-lead]').forEach((button) => button.addEventListener('click', createLeadModal));
  document.querySelectorAll('[data-create-event]').forEach((button) => button.addEventListener('click', createEventModal));
  document.querySelectorAll('[data-create-finance]').forEach((button) => button.addEventListener('click', createFinanceModal));
  document.querySelectorAll('[data-create-case]').forEach((button) => button.addEventListener('click', createCaseModal));
  document.querySelectorAll('[data-client-info]').forEach((button) => button.addEventListener('click', () => openClientInfo(button.dataset.clientInfo)));
  document.querySelector('[data-mobile-menu]')?.addEventListener('click', () => document.querySelector('.rprev-sidebar').classList.toggle('mobile-open'));
  document.querySelector('#lead-search')?.addEventListener('input', (event) => { const query = event.target.value.toLocaleLowerCase('pt-BR'); const leads = RprevStore.read().leads.filter((lead) => [lead.nome, lead.id, lead.assunto, lead.cidade].join(' ').toLocaleLowerCase('pt-BR').includes(query)); document.querySelector('#leads-table').innerHTML = leadRows(leads); document.querySelectorAll('[data-open-lead]').forEach((button) => button.addEventListener('click', () => openLead(button.dataset.openLead))); });
  document.querySelector('#global-search')?.addEventListener('keydown', (event) => { if (event.key !== 'Enter') return; const query = event.currentTarget.value.trim(); if (!query) return; window.location.hash = 'leads'; renderApp(); const search = document.querySelector('#lead-search'); if (search) { search.value = query; search.dispatchEvent(new Event('input')); } });
}

window.addEventListener('hashchange', renderApp);
if (session()) { renderApp(); } else { window.location.replace('login.html'); }


function openClientInfo(id) {
  const client = RprevStore.read().clientes.find((item) => item.id === id);
  if (!client) return;
  openModal(`<header class="modal-head"><div><span class="panel-kicker">${escape(client.id)}</span><h2>${escape(client.nome)}</h2></div><button class="close" data-close aria-label="Fechar">×</button></header><div class="modal-body"><div class="detail-grid"><div class="detail-item"><span>Telefone</span><strong>${escape(client.telefone)}</strong></div><div class="detail-item"><span>Cidade</span><strong>${escape(client.cidade)}</strong></div><div class="detail-item"><span>Demanda</span><strong>${escape(client.tipo)}</strong></div><div class="detail-item"><span>Situação financeira</span><strong>${escape(client.situacao)}</strong></div><div class="detail-item"><span>Documentos</span><strong>${escape(client.documentos)}</strong></div><div class="detail-item"><span>Próximo evento</span><strong>${escape(client.proximoEvento)}</strong></div></div><div class="notice document-notice"><strong>Ficha de demonstração:</strong> dados pessoais, documentos e contratos reais entram apenas na fase com backend seguro.</div><div class="modal-actions"><a class="button button-gold button-small" href="https://wa.me/55${String(client.telefone).replace(/\D/g, '')}" target="_blank" rel="noopener">WhatsApp</a><button class="button button-dark button-small" data-close>Fechar</button></div></div>`);
}

function createEventModal() {
  const clients = RprevStore.read().clientes;
  const backdrop = openModal(`<header class="modal-head"><div><span class="panel-kicker">Agenda</span><h2>Novo compromisso</h2></div><button class="close" data-close aria-label="Fechar">×</button></header><form id="event-form" class="modal-body"><div class="form-row"><div class="field light-field"><label>Título *</label><input name="titulo" required /></div><div class="field light-field"><label>Tipo</label><select name="tipo"><option>Consulta</option><option>Retorno</option><option>Documento</option><option>Processo</option></select></div></div><div class="form-row"><div class="field light-field"><label>Cliente</label><select name="cliente"><option>Sem cliente vinculado</option>${clients.map((client) => `<option>${escape(client.nome)}</option>`).join('')}</select></div><div class="field light-field"><label>Data e hora *</label><input type="datetime-local" name="data" required /></div></div><div class="modal-actions"><button class="button button-gold button-small" type="submit">Salvar compromisso</button></div></form>`);
  backdrop.querySelector('#event-form').addEventListener('submit', (event) => { event.preventDefault(); const form = event.currentTarget; if (!form.checkValidity()) { form.reportValidity(); return; } const values = new FormData(form); const data = RprevStore.read(); data.agenda.push({ id: `AGD-${String(data.agenda.length + 1).padStart(3, '0')}`, titulo: values.get('titulo').trim(), cliente: values.get('cliente'), tipo: values.get('tipo'), data: values.get('data'), status: 'Pendente' }); RprevStore.save(data); closeModal(); window.location.hash = 'agenda'; renderApp(); });
}

function createFinanceModal() {
  const clients = RprevStore.read().clientes;
  const backdrop = openModal(`<header class="modal-head"><div><span class="panel-kicker">Financeiro</span><h2>Nova movimentação</h2></div><button class="close" data-close aria-label="Fechar">×</button></header><form id="finance-form" class="modal-body"><div class="form-row"><div class="field light-field"><label>Tipo</label><select name="tipo"><option value="receita">Receita / honorário</option><option value="despesa">Despesa</option></select></div><div class="field light-field"><label>Cliente</label><select name="cliente"><option>Escritório</option>${clients.map((client) => `<option>${escape(client.nome)}</option>`).join('')}</select></div></div><div class="form-row"><div class="field light-field"><label>Descrição *</label><input name="descricao" required /></div><div class="field light-field"><label>Valor *</label><input type="number" min="0.01" step="0.01" name="valor" required /></div></div><div class="form-row"><div class="field light-field"><label>Vencimento *</label><input type="date" name="vencimento" required /></div><div class="field light-field"><label>Status</label><select name="status"><option>A vencer</option><option>Recebido</option><option>Em atraso</option></select></div></div><div class="modal-actions"><button class="button button-gold button-small" type="submit">Salvar movimentação</button></div></form>`);
  backdrop.querySelector('#finance-form').addEventListener('submit', (event) => { event.preventDefault(); const form = event.currentTarget; if (!form.checkValidity()) { form.reportValidity(); return; } const values = new FormData(form); const data = RprevStore.read(); const amount = Number(values.get('valor')) * (values.get('tipo') === 'despesa' ? -1 : 1); data.financeiro.push({ id: `FIN-${String(data.financeiro.length + 1).padStart(3, '0')}`, cliente: values.get('cliente'), descricao: values.get('descricao').trim(), vencimento: values.get('vencimento'), valor: amount, status: values.get('status'), categoria: values.get('tipo') === 'despesa' ? 'Despesa' : 'Honorários' }); RprevStore.save(data); closeModal(); window.location.hash = 'financeiro'; renderApp(); });
}

function createCaseModal() {
  const clients = RprevStore.read().clientes;
  const backdrop = openModal(`<header class="modal-head"><div><span class="panel-kicker">Casos e processos</span><h2>Novo caso</h2></div><button class="close" data-close aria-label="Fechar">×</button></header><form id="case-form" class="modal-body"><div class="form-row"><div class="field light-field"><label>Cliente *</label><select name="cliente" required>${clients.map((client) => `<option>${escape(client.nome)}</option>`).join('')}</select></div><div class="field light-field"><label>Tipo</label><select name="tipo"><option>Requerimento administrativo</option><option>Consulta</option><option>Recurso</option><option>Processo judicial</option></select></div></div><div class="form-row"><div class="field light-field"><label>Assunto *</label><input name="assunto" placeholder="Ex.: BPC/LOAS" required /></div><div class="field light-field"><label>Fase</label><input name="fase" value="Em análise" required /></div></div><div class="field light-field"><label>Atualização inicial</label><textarea name="atualizacao" placeholder="Descreva a situação inicial do caso."></textarea></div><div class="modal-actions"><button class="button button-gold button-small" type="submit">Criar caso</button></div></form>`);
  backdrop.querySelector('#case-form').addEventListener('submit', (event) => { event.preventDefault(); const form = event.currentTarget; if (!form.checkValidity()) { form.reportValidity(); return; } const values = new FormData(form); const data = RprevStore.read(); data.processos.unshift({ id: `CAS-2026-${String(data.processos.length + 1).padStart(3, '0')}`, cliente: values.get('cliente'), tipo: values.get('tipo'), assunto: values.get('assunto').trim(), fase: values.get('fase').trim(), ultimaAtualizacao: values.get('atualizacao').trim() || 'Caso criado no ambiente de demonstração.', data: new Date().toISOString().slice(0, 10) }); RprevStore.save(data); closeModal(); window.location.hash = 'processos'; renderApp(); });
}

const STORAGE_KEY = 'erick-pre-cadastros';
const SESSION_KEY = 'erick-admin-session';
const STATUS_OPTIONS = ['Novo contato', 'Aguardando retorno', 'Em triagem', 'Cliente ativo', 'Não convertido'];

function getSession() {
  try {
    const session = JSON.parse(localStorage.getItem(SESSION_KEY));
    return session?.email ? session : null;
  } catch {
    return null;
  }
}

const currentSession = getSession();

function readLeads() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function writeLeads(leads) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
}

function ensureDemoLeads() {
  if (localStorage.getItem(STORAGE_KEY) !== null) return;
  writeLeads([
    {
      id: 'PRE-2026-0003', nome: 'Rosa de Almeida', telefone: '(11) 98765-2201', cidade: 'São Paulo/SP', responsavel: 'Carlos de Almeida (filho)', assunto: 'BPC/LOAS',
      descricao: 'Gostaria de entender se minha mãe pode solicitar o benefício.', horario: 'Tarde', status: 'Novo contato', origem: 'Site', submittedAt: new Date(Date.now() - 1000 * 60 * 46).toISOString(), observacoes: ''
    },
    {
      id: 'PRE-2026-0002', nome: 'José Pereira', telefone: '(11) 99877-5110', cidade: 'Guarulhos/SP', responsavel: '', assunto: 'Benefício do INSS negado, suspenso ou cortado',
      descricao: 'Meu benefício foi negado e preciso de uma orientação.', horario: 'Manhã', status: 'Aguardando retorno', origem: 'Site', submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), observacoes: 'Retornar amanhã de manhã, conforme preferência informada.'
    },
    {
      id: 'PRE-2026-0001', nome: 'Antônio da Silva', telefone: '(11) 99102-4078', cidade: 'Osasco/SP', responsavel: '', assunto: 'Aposentadoria',
      descricao: '', horario: 'Fim da tarde', status: 'Em triagem', origem: 'Indicação', submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(), observacoes: 'Primeiro contato realizado. Aguardando informações adicionais.'
    }
  ]);
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]);
}

function formatDate(value) {
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(value));
}

function badgeClass(status) {
  return ({
    'Novo contato': 'badge-new',
    'Aguardando retorno': 'badge-waiting',
    'Em triagem': 'badge-triage',
    'Cliente ativo': 'badge-client',
    'Não convertido': 'badge-closed'
  })[status] || 'badge-closed';
}

function normalizePhone(phone) {
  let digits = String(phone).replace(/\D/g, '');
  if (digits.length === 10 || digits.length === 11) digits = `55${digits}`;
  return digits;
}

function renderPanel(search = '', filter = 'Todos') {
  const leads = readLeads();
  const query = search.trim().toLocaleLowerCase('pt-BR');
  const filtered = leads.filter((lead) => {
    const matchesSearch = !query || [lead.nome, lead.id, lead.assunto, lead.cidade].some((item) => String(item).toLocaleLowerCase('pt-BR').includes(query));
    const matchesStatus = filter === 'Todos' || lead.status === filter;
    return matchesSearch && matchesStatus;
  });
  const newCount = leads.filter((lead) => lead.status === 'Novo contato').length;
  const triageCount = leads.filter((lead) => lead.status === 'Em triagem' || lead.status === 'Aguardando retorno').length;
  const clientCount = leads.filter((lead) => lead.status === 'Cliente ativo').length;

  document.querySelector('#panel-app').innerHTML = `
    <div class="panel-shell">
      <aside class="sidebar">
        <a class="brand" href="painel.html"><img src="assets/logo-mark.svg" alt="Monograma ER" /><span>Erick Advocacia<small>Painel de atendimento</small></span></a>
        <nav aria-label="Menu do painel">
          <a class="active" href="painel.html">▦ &nbsp; Pré-atendimentos</a>
          <a href="#" aria-disabled="true">◷ &nbsp; Agenda <small>(em breve)</small></a>
          <a href="#" aria-disabled="true">◫ &nbsp; Clientes <small>(em breve)</small></a>
          <a href="#" aria-disabled="true">▤ &nbsp; Processos <small>(em breve)</small></a>
          <a href="#" aria-disabled="true">▣ &nbsp; Documentos <small>(em breve)</small></a>
        </nav>
        <div class="sidebar-note">Ambiente inicial de pré-atendimentos. Os próximos módulos serão liberados conforme o fluxo do escritório for validado.</div>
      </aside>

      <div class="panel-main">
        <header class="panel-topbar">
          <div class="breadcrumb">Atendimento <strong>Pré-cadastros</strong></div>
          <div class="user-pill"><span class="user-avatar">${escapeHtml(currentSession.name.charAt(0))}</span><span>${escapeHtml(currentSession.name)}<br /><small>${escapeHtml(currentSession.role)}</small></span><button class="row-action" type="button" data-logout>Sair</button></div>
        </header>
        <main class="panel-content">
          <div class="demo-banner"><strong>Protótipo navegável:</strong> os dados ficam somente neste navegador para demonstração. A versão real usará base de dados protegida e acesso com senha.</div>
          <section class="metric-grid" aria-label="Resumo dos atendimentos">
            <article class="metric gold"><span>Novos contatos</span><strong>${newCount}</strong></article>
            <article class="metric navy"><span>Aguardando ou em triagem</span><strong>${triageCount}</strong></article>
            <article class="metric green"><span>Clientes ativos</span><strong>${clientCount}</strong></article>
            <article class="metric red"><span>Total de pré-cadastros</span><strong>${leads.length}</strong></article>
          </section>

          <section class="panel-card">
            <div class="panel-card-header">
              <div><h2>Solicitações recebidas</h2><small>Abra um cadastro para analisar os dados e responder pelo WhatsApp.</small></div>
              <div class="controls">
                <label class="sr-only" for="status-filter">Filtrar por status</label>
                <select id="status-filter"><option>Todos</option>${STATUS_OPTIONS.map((status) => `<option ${filter === status ? 'selected' : ''}>${status}</option>`).join('')}</select>
                <label class="sr-only" for="lead-search">Buscar pré-cadastro</label>
                <input id="lead-search" value="${escapeHtml(search)}" placeholder="Buscar nome ou protocolo" />
              </div>
            </div>
            <div class="table-wrap">
              ${filtered.length ? `
                <table>
                  <thead><tr><th>Possível cliente</th><th>Assunto</th><th>Entrada</th><th>Status</th><th>Ação</th></tr></thead>
                  <tbody>
                    ${filtered.map((lead) => `
                      <tr>
                        <td><strong>${escapeHtml(lead.nome)}</strong><small>${escapeHtml(lead.id)} · ${escapeHtml(lead.cidade)}</small></td>
                        <td>${escapeHtml(lead.assunto)}</td>
                        <td>${formatDate(lead.submittedAt)}</td>
                        <td><span class="badge ${badgeClass(lead.status)}">${escapeHtml(lead.status)}</span></td>
                        <td><button class="row-action" data-action="open" data-id="${escapeHtml(lead.id)}">Abrir cadastro</button></td>
                      </tr>`).join('')}
                  </tbody>
                </table>` : '<div class="empty-state">Nenhum pré-cadastro encontrado com esses filtros.</div>'}
            </div>
          </section>
        </main>
      </div>
    </div>
    <div id="modal-backdrop" class="modal-backdrop" aria-hidden="true"></div>
  `;

  document.querySelector('#lead-search').addEventListener('input', (event) => renderPanel(event.target.value, document.querySelector('#status-filter').value));
  document.querySelector('#status-filter').addEventListener('change', (event) => renderPanel(document.querySelector('#lead-search').value, event.target.value));
  document.querySelectorAll('[data-action="open"]').forEach((button) => button.addEventListener('click', () => openLead(button.dataset.id)));
  document.querySelector('[data-logout]').addEventListener('click', () => {
    localStorage.removeItem(SESSION_KEY);
    window.location.replace('login.html');
  });
}

function openLead(id) {
  const lead = readLeads().find((item) => item.id === id);
  if (!lead) return;
  const backdrop = document.querySelector('#modal-backdrop');
  backdrop.innerHTML = `
    <article class="modal" role="dialog" aria-modal="true" aria-labelledby="lead-title">
      <header class="modal-head"><div><small>${escapeHtml(lead.id)}</small><h2 id="lead-title">${escapeHtml(lead.nome)}</h2></div><button class="close" type="button" aria-label="Fechar" data-close>×</button></header>
      <div class="modal-body">
        <div class="detail-grid">
          <div class="detail-item"><span>Telefone / WhatsApp</span><strong>${escapeHtml(lead.telefone)}</strong></div>
          <div class="detail-item"><span>Cidade</span><strong>${escapeHtml(lead.cidade)}</strong></div>
          <div class="detail-item"><span>Assunto</span><strong>${escapeHtml(lead.assunto)}</strong></div>
          <div class="detail-item"><span>Melhor horário</span><strong>${escapeHtml(lead.horario)}</strong></div>
          <div class="detail-item"><span>Familiar ou responsável</span><strong>${escapeHtml(lead.responsavel || 'Não informado')}</strong></div>
          <div class="detail-item"><span>Recebido em</span><strong>${formatDate(lead.submittedAt)}</strong></div>
        </div>
        <div class="note-box"><strong>Descrição inicial</strong><br />${escapeHtml(lead.descricao || 'A pessoa não deixou uma descrição nesta etapa.')}</div>
        <div class="field" style="margin-top:21px"><label for="lead-status">Status do atendimento</label><select id="lead-status">${STATUS_OPTIONS.map((status) => `<option ${lead.status === status ? 'selected' : ''}>${status}</option>`).join('')}</select></div>
        <div class="note-box"><strong>Observações internas</strong><br />${escapeHtml(lead.observacoes || 'Nenhuma observação registrada.')}</div>
        <div class="modal-actions">
          <button class="button button-dark button-small" type="button" data-save-status>Salvar status</button>
          <button class="button button-gold button-small" type="button" data-whatsapp>Responder no WhatsApp</button>
        </div>
      </div>
    </article>`;
  backdrop.classList.add('show');
  backdrop.setAttribute('aria-hidden', 'false');

  const close = () => { backdrop.classList.remove('show'); backdrop.setAttribute('aria-hidden', 'true'); backdrop.innerHTML = ''; };
  backdrop.querySelector('[data-close]').addEventListener('click', close);
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); }, { once: true });
  backdrop.querySelector('[data-save-status]').addEventListener('click', () => {
    const leads = readLeads();
    const item = leads.find((current) => current.id === id);
    item.status = backdrop.querySelector('#lead-status').value;
    writeLeads(leads);
    close();
    renderPanel();
  });
  backdrop.querySelector('[data-whatsapp]').addEventListener('click', () => {
    const text = `Olá, ${lead.nome}. Recebemos sua solicitação de análise previdenciária pelo site do escritório. Sou o Dr. Erick. Vou fazer algumas perguntas iniciais para entender melhor sua situação.`;
    window.open(`https://wa.me/${normalizePhone(lead.telefone)}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });
}

if (currentSession) {
  ensureDemoLeads();
  renderPanel();
} else {
  window.location.replace('login.html');
}

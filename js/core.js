const RPREV_DATA_KEY = 'rprev-demo-operacao-v1';

const RPREV_SEED = {
  leads: [
    { id: 'PRE-2026-0012', nome: 'Maria de Lourdes S.', telefone: '(11) 98871-4402', cidade: 'São Paulo/SP', responsavel: 'Ana S. (filha)', assunto: 'BPC/LOAS', descricao: 'A filha quer saber quais documentos precisa separar para uma análise inicial.', horario: 'Tarde', status: 'Novo contato', origem: 'Instagram', criadoEm: '2026-12-02T09:18:00', proximoRetorno: '2026-12-02T15:00:00', etiquetas: ['Prioridade', 'Familiar'], observacoes: ['Formulário enviado pelo Instagram.'], historico: [{ data: '2026-12-02T09:18:00', texto: 'Pré-cadastro criado pelo site.' }] },
    { id: 'PRE-2026-0011', nome: 'João Carlos P.', telefone: '(11) 97622-1984', cidade: 'Guarulhos/SP', responsavel: '', assunto: 'Benefício do INSS negado, suspenso ou cortado', descricao: 'Relatou que recebeu uma comunicação do INSS e deseja orientação.', horario: 'Manhã', status: 'Em triagem', origem: 'WhatsApp', criadoEm: '2026-12-01T10:24:00', proximoRetorno: '2026-12-03T10:30:00', etiquetas: ['Documentos pendentes'], observacoes: ['Aguardando carta de indeferimento.'], historico: [{ data: '2026-12-01T10:24:00', texto: 'Contato registrado via WhatsApp.' }, { data: '2026-12-01T11:02:00', texto: 'Checklist inicial enviado.' }] },
    { id: 'PRE-2026-0010', nome: 'Antônio Ribeiro M.', telefone: '(11) 96430-0765', cidade: 'Osasco/SP', responsavel: '', assunto: 'Aposentadoria por idade', descricao: '', horario: 'Fim da tarde', status: 'Consulta agendada', origem: 'Indicação', criadoEm: '2026-11-29T16:42:00', proximoRetorno: '2026-12-03T17:00:00', etiquetas: ['Consulta'], observacoes: ['Consulta presencial confirmada.'], historico: [{ data: '2026-11-29T16:42:00', texto: 'Indicação registrada.' }, { data: '2026-12-01T14:00:00', texto: 'Consulta agendada para 03/12 às 17h.' }] },
    { id: 'PRE-2026-0009', nome: 'Elisa Ferreira A.', telefone: '(11) 99710-3312', cidade: 'São Paulo/SP', responsavel: 'Paulo A. (filho)', assunto: 'Pensão por morte', descricao: 'Família pediu análise inicial da documentação.', horario: 'Qualquer horário comercial', status: 'Proposta enviada', origem: 'Site', criadoEm: '2026-11-26T13:20:00', proximoRetorno: '2026-12-04T14:00:00', etiquetas: ['Proposta'], observacoes: ['Aguardando retorno da família.'], historico: [{ data: '2026-11-26T13:20:00', texto: 'Pré-cadastro criado pelo site.' }, { data: '2026-11-28T15:30:00', texto: 'Proposta de atendimento enviada.' }] }
  ],
  clientes: [
    { id: 'CLI-2026-0004', nome: 'Rosa Aparecida M.', telefone: '(11) 95522-8973', cidade: 'São Paulo/SP', tipo: 'BPC/LOAS', situacao: 'Em dia', documentos: '5 de 6', proximoEvento: '05 dez · 10:00', casos: 1, origem: 'Instagram' },
    { id: 'CLI-2026-0003', nome: 'José Roberto L.', telefone: '(11) 98941-2270', cidade: 'Mauá/SP', tipo: 'Aposentadoria por idade', situacao: 'Parcela a vencer', documentos: '4 de 4', proximoEvento: '08 dez · 14:30', casos: 1, origem: 'Indicação' },
    { id: 'CLI-2026-0002', nome: 'Célia da Silva P.', telefone: '(11) 96702-1158', cidade: 'São Paulo/SP', tipo: 'Revisão de benefício', situacao: 'Em atraso', documentos: '6 de 6', proximoEvento: '09 dez · 09:00', casos: 2, origem: 'WhatsApp' },
    { id: 'CLI-2026-0001', nome: 'Francisco Alves N.', telefone: '(11) 97312-4962', cidade: 'Diadema/SP', tipo: 'Benefício por incapacidade', situacao: 'Em dia', documentos: '3 de 5', proximoEvento: '11 dez · 16:00', casos: 1, origem: 'Site' }
  ],
  agenda: [
    { id: 'AGD-001', titulo: 'Retorno para Maria de Lourdes', cliente: 'Maria de Lourdes S.', tipo: 'Retorno', data: '2026-12-02T15:00:00', status: 'Pendente' },
    { id: 'AGD-002', titulo: 'Consulta presencial', cliente: 'Antônio Ribeiro M.', tipo: 'Consulta', data: '2026-12-03T17:00:00', status: 'Confirmado' },
    { id: 'AGD-003', titulo: 'Conferir carta de indeferimento', cliente: 'João Carlos P.', tipo: 'Documento', data: '2026-12-03T10:30:00', status: 'Pendente' },
    { id: 'AGD-004', titulo: 'Retorno da proposta', cliente: 'Elisa Ferreira A.', tipo: 'Retorno', data: '2026-12-04T14:00:00', status: 'Pendente' },
    { id: 'AGD-005', titulo: 'Atualização de caso', cliente: 'Rosa Aparecida M.', tipo: 'Processo', data: '2026-12-05T10:00:00', status: 'Confirmado' }
  ],
  financeiro: [
    { id: 'FIN-001', cliente: 'Rosa Aparecida M.', descricao: 'Parcela de honorários — BPC/LOAS', vencimento: '2026-12-01', valor: 450, status: 'Recebido', categoria: 'Honorários' },
    { id: 'FIN-002', cliente: 'José Roberto L.', descricao: 'Parcela de honorários — aposentadoria', vencimento: '2026-12-08', valor: 350, status: 'A vencer', categoria: 'Honorários' },
    { id: 'FIN-003', cliente: 'Célia da Silva P.', descricao: 'Parcela de honorários — revisão', vencimento: '2026-11-28', valor: 280, status: 'Em atraso', categoria: 'Honorários' },
    { id: 'FIN-004', cliente: 'Francisco Alves N.', descricao: 'Entrada de honorários — incapacidade', vencimento: '2026-12-11', valor: 500, status: 'A vencer', categoria: 'Honorários' },
    { id: 'FIN-005', cliente: 'Escritório', descricao: 'Internet e telefone', vencimento: '2026-12-05', valor: -180, status: 'A vencer', categoria: 'Despesa' },
    { id: 'FIN-006', cliente: 'Escritório', descricao: 'Ferramenta de atendimento', vencimento: '2026-12-01', valor: -90, status: 'Pago', categoria: 'Despesa' }
  ],
  processos: [
    { id: 'CAS-2026-003', cliente: 'Rosa Aparecida M.', tipo: 'Requerimento administrativo', assunto: 'BPC/LOAS', fase: 'Aguardando análise', ultimaAtualizacao: 'Documentos iniciais conferidos e cadastro organizado.', data: '2026-12-01' },
    { id: 'CAS-2026-002', cliente: 'Célia da Silva P.', tipo: 'Análise de revisão', assunto: 'Revisão de benefício', fase: 'Em análise', ultimaAtualizacao: 'Cliente encaminhou carta de concessão para avaliação.', data: '2026-11-30' },
    { id: 'CAS-2026-001', cliente: 'José Roberto L.', tipo: 'Planejamento previdenciário', assunto: 'Aposentadoria por idade', fase: 'Documentação em conferência', ultimaAtualizacao: 'Extrato e documentos recebidos para cálculo inicial.', data: '2026-11-29' }
  ]
};

function cloneSeed() { return JSON.parse(JSON.stringify(RPREV_SEED)); }
function readRprevData() { try { return JSON.parse(localStorage.getItem(RPREV_DATA_KEY)) || cloneSeed(); } catch { return cloneSeed(); } }
function saveRprevData(data) { localStorage.setItem(RPREV_DATA_KEY, JSON.stringify(data)); return data; }
function ensureRprevData() { const data = readRprevData(); if (!localStorage.getItem(RPREV_DATA_KEY)) saveRprevData(data); return data; }
function rprevId(prefix, collection) { const highest = collection.reduce((max, item) => Math.max(max, Number(String(item.id).split('-').pop()) || 0), 0); return `${prefix}-2026-${String(highest + 1).padStart(4, '0')}`; }
function rprevFormatMoney(value) { return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value); }
function rprevFormatDate(value, options = { dateStyle: 'short', timeStyle: 'short' }) { return new Intl.DateTimeFormat('pt-BR', options).format(new Date(value)); }
function rprevEscape(value = '') { return String(value).replace(/[&<>'\"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]); }
function rprevAddLead(input) {
  const data = ensureRprevData();
  const lead = { id: rprevId('PRE', data.leads), status: 'Novo contato', origem: input.origem || 'Site', criadoEm: new Date().toISOString(), proximoRetorno: '', etiquetas: [], observacoes: [], historico: [{ data: new Date().toISOString(), texto: 'Pré-cadastro criado.' }], ...input };
  data.leads.unshift(lead); saveRprevData(data); return lead;
}
function rprevResetDemo() { saveRprevData(cloneSeed()); }

window.RprevStore = { ensure: ensureRprevData, read: readRprevData, save: saveRprevData, addLead: rprevAddLead, reset: rprevResetDemo, id: rprevId, money: rprevFormatMoney, date: rprevFormatDate, escape: rprevEscape };

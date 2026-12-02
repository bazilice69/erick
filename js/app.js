const STORAGE_KEY = 'erick-pre-cadastros';
const DEMO_TESTIMONIALS = [
  { initials: 'MS', name: 'Maria S.', area: 'Aposentadoria', quote: '“Fui atendida com atenção e consegui entender os próximos passos.”' },
  { initials: 'JR', name: 'João R.', area: 'Benefício do INSS', quote: '“A explicação foi clara e minha família se sentiu acolhida.”' },
  { initials: 'AC', name: 'Ana C.', area: 'BPC/LOAS', quote: '“O atendimento trouxe mais tranquilidade para nossa família.”' },
  { initials: 'PL', name: 'Pedro L.', area: 'Aposentadoria', quote: '“Tive orientação desde o primeiro contato com o escritório.”' },
  { initials: 'EF', name: 'Elisa F.', area: 'Pensão por morte', quote: '“Fui ouvida com respeito em um momento muito delicado.”' },
  { initials: 'CS', name: 'Carlos S.', area: 'Benefício por incapacidade', quote: '“A conversa foi simples e tirou muitas das minhas dúvidas.”' },
  { initials: 'RM', name: 'Rita M.', area: 'BPC/LOAS', quote: '“O escritório explicou o atendimento de uma forma que eu entendi.”' },
  { initials: 'GP', name: 'Gilberto P.', area: 'Aposentadoria', quote: '“Recebi atenção e soube exatamente como seguir.”' },
  { initials: 'LS', name: 'Luciana S.', area: 'Benefício do INSS', quote: '“A equipe demonstrou cuidado desde o primeiro retorno.”' },
  { initials: 'AM', name: 'Antônio M.', area: 'Atendimento previdenciário', quote: '“A orientação inicial foi muito importante para minha decisão.”' }
];

function getLeads() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveLeads(leads) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
}

function nextId() {
  const year = new Date().getFullYear();
  const currentYear = getLeads().filter((lead) => lead.id?.startsWith(`PRE-${year}`));
  const highest = currentYear.reduce((max, lead) => {
    const sequence = Number(lead.id.split('-').pop());
    return Number.isFinite(sequence) ? Math.max(max, sequence) : max;
  }, 0);

  return `PRE-${year}-${String(highest + 1).padStart(4, '0')}`;
}

function renderPage() {
  document.querySelector('#app').innerHTML = `
    <header class="public-nav">
      <div class="container">
        <a class="brand" href="#inicio" aria-label="Erick Advocacia Previdenciária, início">
          <img src="assets/logo-mark.svg" alt="Monograma ER" />
          <span>Erick Advocacia<small>Previdenciária</small></span>
        </a>
        <nav class="nav-links" aria-label="Navegação principal">
          <a href="#como-ajudamos">Como ajudamos</a>
          <a href="#atendimento">Atendimento</a>
          <a href="login.html">Área do escritório</a>
          <a class="button button-gold button-small" href="#solicitar">Solicitar análise</a>
        </nav>
      </div>
    </header>

    <main id="inicio">
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <div class="eyebrow">Direito Previdenciário</div>
            <h1 class="display">Orientação clara para seus <span>direitos no INSS.</span></h1>
            <p class="hero-copy">Atendimento humano e cuidadoso para aposentadorias, benefícios negados, BPC/LOAS, pensão por morte e outras questões previdenciárias.</p>
            <div class="hero-actions">
              <a class="button button-gold" href="#solicitar">Solicitar análise inicial <span aria-hidden="true">→</span></a>
              <a class="button button-outline" href="tel:+550000000000" aria-label="Ligar para o escritório">Ligar para o escritório</a>
            </div>
            <p class="trust-line"><span class="trust-dot" aria-hidden="true"></span> Atendimento presencial e on-line, com linguagem simples.</p>
          </div>
          <aside class="hero-card" aria-label="Como funciona o primeiro atendimento">
            <div class="eyebrow">Primeiro atendimento</div>
            <h2 class="display">Comece com tranquilidade.</h2>
            <p>Conte brevemente o que aconteceu. O escritório analisa a solicitação e entra em contato no melhor horário para você.</p>
            <ul class="mini-list">
              <li>Formulário simples e seguro</li>
              <li>Sem envio de documentos nesta etapa</li>
              <li>Retorno por WhatsApp ou telefone</li>
            </ul>
          </aside>
        </div>
      </section>

      <section id="como-ajudamos" class="section section-light">
        <div class="container">
          <div class="section-heading">
            <div class="eyebrow">Atuação previdenciária</div>
            <h2 class="display">Uma análise atenta para cada situação.</h2>
            <p>O primeiro passo é entender sua necessidade. Cada caso é analisado individualmente pelo advogado.</p>
          </div>
          <div class="benefit-grid">
            <article class="benefit"><div class="icon-box">01</div><strong>Aposentadorias</strong><p>Orientação para aposentadoria por idade, tempo de contribuição e outras modalidades aplicáveis.</p></article>
            <article class="benefit"><div class="icon-box">02</div><strong>Benefícios do INSS</strong><p>Análise de benefícios negados, suspensos, cortados ou que precisam de revisão.</p></article>
            <article class="benefit"><div class="icon-box">03</div><strong>BPC, pensão e incapacidade</strong><p>Atendimento para BPC/LOAS, pensão por morte e benefícios por incapacidade.</p></article>
          </div>
        </div>
      </section>

      <section id="depoimentos" class="section testimonials-section">
        <div class="container">
          <div class="section-heading">
            <div class="eyebrow">Experiências de clientes</div>
            <h2 class="display">Atendimento que começa com escuta.</h2>
            <p>Veja como essa área ficará no site final, quando houver relatos reais e autorizados.</p>
          </div>
          <div class="demo-testimonial-alert"><strong>Demonstração visual:</strong> os nomes, avatares e textos abaixo são fictícios e existem somente para mostrar o layout. Eles não serão publicados na versão final.</div>
          <div class="testimonial-grid" aria-label="Demonstração visual de depoimentos">
            ${DEMO_TESTIMONIALS.map((testimonial) => `
              <article class="testimonial-placeholder">
                <div class="testimonial-avatar" aria-label="Avatar ilustrativo de ${testimonial.name}">${testimonial.initials}</div>
                <div><span>${testimonial.area}</span><strong>${testimonial.name}</strong></div>
                <p>${testimonial.quote}</p>
              </article>`).join('')}
          </div>
          <p class="testimonial-note">Na versão final, cada card será substituído por relato verdadeiro, nome abreviado e foto somente quando houver autorização expressa do cliente.</p>
        </div>
      </section>

      <section id="solicitar" class="section section-navy">
        <div class="container form-layout">
          <div class="form-intro">
            <div class="eyebrow">Solicite uma análise inicial</div>
            <h2 class="display">Vamos entender sua situação.</h2>
            <p>Preencha os dados abaixo. O escritório avaliará sua solicitação e entrará em contato pelo telefone ou WhatsApp informado.</p>
            <div class="notice"><strong>Importante:</strong> nesta primeira etapa, não envie senhas, dados bancários, documentos ou informações médicas detalhadas.</div>
          </div>

          <form id="intake-form" class="intake-form" novalidate>
            <div class="form-row">
              <div class="field"><label for="nome">Nome completo *</label><input id="nome" name="nome" autocomplete="name" required /></div>
              <div class="field"><label for="telefone">Telefone com WhatsApp *</label><input id="telefone" name="telefone" inputmode="tel" autocomplete="tel" placeholder="(11) 99999-9999" required /></div>
            </div>
            <div class="form-row">
              <div class="field"><label for="cidade">Cidade e estado *</label><input id="cidade" name="cidade" autocomplete="address-level2" placeholder="Ex.: São Paulo/SP" required /></div>
              <div class="field"><label for="responsavel">Familiar ou responsável</label><input id="responsavel" name="responsavel" placeholder="Se outra pessoa está preenchendo" /></div>
            </div>
            <div class="field">
              <label for="assunto">Como podemos ajudar? *</label>
              <select id="assunto" name="assunto" required>
                <option value="">Selecione uma opção</option>
                <option>Aposentadoria</option>
                <option>Benefício do INSS negado, suspenso ou cortado</option>
                <option>BPC/LOAS</option>
                <option>Pensão por morte</option>
                <option>Benefício por incapacidade</option>
                <option>Outro assunto previdenciário</option>
              </select>
            </div>
            <div class="field">
              <label for="descricao">Conte brevemente o que aconteceu <span aria-hidden="true">(opcional)</span></label>
              <textarea id="descricao" name="descricao" maxlength="800" placeholder="Escreva somente o que for necessário para o primeiro contato."></textarea>
              <small>Evite informar senhas, dados bancários e enviar documentos nesta etapa.</small>
            </div>
            <div class="field">
              <label for="horario">Melhor horário para retorno *</label>
              <select id="horario" name="horario" required>
                <option value="">Selecione</option><option>Manhã</option><option>Tarde</option><option>Fim da tarde</option><option>Qualquer horário comercial</option>
              </select>
            </div>
            <label class="checkbox"><input type="checkbox" name="consentimento" required /><span>Autorizo o escritório a entrar em contato pelos dados informados e declaro estar ciente do uso dessas informações para o atendimento inicial.</span></label>
            <button class="button button-gold" type="submit">Enviar solicitação <span aria-hidden="true">→</span></button>
            <p id="form-message" class="form-message" role="status"></p>
          </form>
        </div>
      </section>

      <section id="atendimento" class="section section-light">
        <div class="container section-heading">
          <div class="eyebrow">Atendimento responsável</div>
          <h2 class="display">O primeiro contato é o começo de uma conversa.</h2>
          <p>O envio deste formulário não constitui contratação ou garantia de resultado. Cada situação depende de análise individual do advogado.</p>
        </div>
      </section>
    </main>

    <footer class="footer"><div class="container"><p>© ${new Date().getFullYear()} Erick Advocacia Previdenciária.</p><p>Informação, orientação e atendimento individualizado.</p></div></footer>
  `;
}

function initForm() {
  const form = document.querySelector('#intake-form');
  const message = document.querySelector('#form-message');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const lead = {
      id: nextId(),
      nome: formData.get('nome').trim(),
      telefone: formData.get('telefone').trim(),
      cidade: formData.get('cidade').trim(),
      responsavel: formData.get('responsavel').trim(),
      assunto: formData.get('assunto'),
      descricao: formData.get('descricao').trim(),
      horario: formData.get('horario'),
      status: 'Novo contato',
      origem: 'Site',
      submittedAt: new Date().toISOString(),
      observacoes: ''
    };

    const leads = getLeads();
    leads.unshift(lead);
    saveLeads(leads);
    form.reset();
    message.textContent = `Solicitação enviada com sucesso. Protocolo: ${lead.id}. O escritório retornará pelo contato informado.`;
    message.classList.add('show');
    message.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

renderPage();
initForm();

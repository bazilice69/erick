const RPREV_PHONE = '5511953338793';
const RPREV_INSTAGRAM = 'https://www.instagram.com/rprev_/';

const DEMO_TESTIMONIALS = [
  { initials: 'MS', name: 'Maria S.', area: 'Aposentadoria', quote: '“Fui atendida com atenção e consegui entender os próximos passos.”' },
  { initials: 'JR', name: 'João R.', area: 'Benefício do INSS', quote: '“A explicação foi clara e minha família se sentiu acolhida.”' },
  { initials: 'AC', name: 'Ana C.', area: 'BPC/LOAS', quote: '“O atendimento trouxe mais tranquilidade para nossa família.”' },
  { initials: 'EF', name: 'Elisa F.', area: 'Pensão por morte', quote: '“Fui ouvida com respeito em um momento muito delicado.”' }
];

function whatsappLink(message) {
  return `https://wa.me/${RPREV_PHONE}?text=${encodeURIComponent(message)}`;
}

function renderPage() {
  document.querySelector('#app').innerHTML = `
    <header class="public-nav rprev-nav">
      <div class="container">
        <a class="brand rprev-brand" href="#inicio" aria-label="RPREV Assessoria Previdenciária, início">
          <img src="assets/rprev-logo.svg" alt="Logo RPREV" />
          <span>RPREV<small>Assessoria Previdenciária</small></span>
        </a>
        <nav class="nav-links" aria-label="Navegação principal">
          <a class="desktop-nav-link" href="#atuacao">Atuação</a>
          <a class="desktop-nav-link" href="#como-funciona">Como funciona</a>
          <a class="desktop-nav-link" href="#duvidas">Dúvidas</a>
          <a class="button button-outline button-small instagram-nav-button" href="${RPREV_INSTAGRAM}" target="_blank" rel="noopener" aria-label="Abrir Instagram da RPREV">◎ <span>Instagram</span></a>
          <a class="button button-outline button-small admin-nav-button" href="login.html" aria-label="Entrar na área administrativa">▣ <span>Painel</span></a>
          <a class="button button-gold button-small" href="#solicitar">Solicitar análise</a>
        </nav>
      </div>
    </header>

    <main id="inicio">
      <section class="hero rprev-hero">
        <div class="container hero-grid">
          <div>
            <div class="eyebrow">Planejamento · Segurança · Tranquilidade</div>
            <h1 class="display">Seus direitos previdenciários merecem <span>atenção especializada.</span></h1>
            <p class="hero-copy">Orientação inicial para aposentadoria, benefícios do INSS, BPC/LOAS, pensão por morte, revisão de benefício e outras demandas previdenciárias.</p>
            <div class="hero-actions">
              <a class="button button-gold" href="#solicitar">Solicitar análise inicial <span aria-hidden="true">→</span></a>
              <a class="button button-outline whatsapp-button" href="${whatsappLink('Olá! Gostaria de solicitar uma orientação inicial sobre previdência.') }" target="_blank" rel="noopener">◔ Falar no WhatsApp</a>
              <a class="button button-outline instagram-button" href="${RPREV_INSTAGRAM}" target="_blank" rel="noopener">◎ Ver Instagram</a>
            </div>
            <div class="rprev-contact-strip"><span>WhatsApp</span><strong>(11) 95333-8793</strong><a href="${RPREV_INSTAGRAM}" target="_blank" rel="noopener">@rprev_</a></div>
          </div>
          <aside class="rprev-hero-card" aria-label="Informações sobre o primeiro atendimento">
            <img src="assets/rprev-logo.svg" alt="RPREV" />
            <div>
              <div class="eyebrow">Primeiro passo</div>
              <h2 class="display">Conte sua situação com tranquilidade.</h2>
              <p>Você ou um familiar preenche um formulário simples. A equipe organiza o pedido e retorna pelo canal informado.</p>
              <ul class="mini-list"><li>Sem documentos nesta primeira etapa</li><li>Atendimento pensado para você e sua família</li><li>Retorno por WhatsApp ou telefone</li></ul>
            </div>
          </aside>
        </div>
      </section>

      <section id="atuacao" class="section section-light">
        <div class="container">
          <div class="section-heading"><div class="eyebrow">Como a RPREV pode ajudar</div><h2 class="display">Orientação para momentos importantes.</h2><p>Uma conversa inicial clara para entender sua necessidade e indicar os próximos passos adequados ao seu caso.</p></div>
          <div class="benefit-grid rprev-services">
            <article class="benefit"><div class="icon-box">01</div><strong>Aposentadorias</strong><p>Por idade, tempo de contribuição, modalidades especiais e planejamento previdenciário.</p></article>
            <article class="benefit"><div class="icon-box">02</div><strong>Benefícios do INSS</strong><p>Orientação inicial em situações de benefício negado, suspenso, cortado ou em revisão.</p></article>
            <article class="benefit"><div class="icon-box">03</div><strong>BPC e pensão</strong><p>Informações iniciais para BPC/LOAS, pensão por morte e benefícios por incapacidade.</p></article>
          </div>
        </div>
      </section>

      <section id="como-funciona" class="section rprev-dark-section">
        <div class="container"><div class="section-heading"><div class="eyebrow">Atendimento organizado</div><h2 class="display">Um caminho simples do primeiro contato à análise.</h2></div>
          <div class="steps-grid">
            <article><span>1</span><strong>Solicite a análise</strong><p>Preencha os dados essenciais ou fale pelo WhatsApp.</p></article>
            <article><span>2</span><strong>Conte o básico</strong><p>Você explica brevemente sua situação, sem enviar senhas ou documentos nesta etapa.</p></article>
            <article><span>3</span><strong>Receba o retorno</strong><p>A equipe organiza o pedido e entra em contato para orientar os próximos passos.</p></article>
          </div>
        </div>
      </section>

      <section id="depoimentos" class="section testimonials-section">
        <div class="container"><div class="section-heading"><div class="eyebrow">Experiências de clientes</div><h2 class="display">Atendimento que começa com escuta.</h2><p>Veja como essa área ficará quando houver relatos reais e autorizados.</p></div>
          <div class="demo-testimonial-alert"><strong>Demonstração visual:</strong> nomes, avatares e textos abaixo são fictícios e existem somente para mostrar o layout. Eles não serão publicados na versão final.</div>
          <div class="testimonial-grid">${DEMO_TESTIMONIALS.map((item) => `<article class="testimonial-placeholder"><div class="testimonial-avatar">${item.initials}</div><div><span>${item.area}</span><strong>${item.name}</strong></div><p>${item.quote}</p></article>`).join('')}</div>
        </div>
      </section>

      <section id="solicitar" class="section section-navy">
        <div class="container form-layout">
          <div class="form-intro"><div class="eyebrow">Solicite uma análise inicial</div><h2 class="display">Vamos entender sua situação.</h2><p>Preencha os dados abaixo. A equipe avalia sua solicitação e entra em contato pelo telefone ou WhatsApp informado.</p><div class="notice"><strong>Importante:</strong> nesta primeira etapa, não envie senhas, dados bancários, fotos de documentos ou informações médicas detalhadas.</div></div>
          <form id="intake-form" class="intake-form" novalidate>
            <div class="form-row"><div class="field"><label for="nome">Nome completo *</label><input id="nome" name="nome" autocomplete="name" required /></div><div class="field"><label for="telefone">Telefone com WhatsApp *</label><input id="telefone" name="telefone" inputmode="tel" autocomplete="tel" placeholder="(11) 99999-9999" required /></div></div>
            <div class="form-row"><div class="field"><label for="cidade">Cidade e estado *</label><input id="cidade" name="cidade" placeholder="Ex.: São Paulo/SP" required /></div><div class="field"><label for="responsavel">Familiar ou responsável</label><input id="responsavel" name="responsavel" placeholder="Se outra pessoa está preenchendo" /></div></div>
            <div class="field"><label for="assunto">Como podemos ajudar? *</label><select id="assunto" name="assunto" required><option value="">Selecione uma opção</option><option>Aposentadoria por idade</option><option>Aposentadoria por tempo de contribuição</option><option>Aposentadoria especial</option><option>Benefício do INSS negado, suspenso ou cortado</option><option>BPC/LOAS</option><option>Pensão por morte</option><option>Benefício por incapacidade</option><option>Revisão de benefício</option><option>Outro assunto previdenciário</option></select></div>
            <div class="field"><label for="descricao">Conte brevemente o que aconteceu <span aria-hidden="true">(opcional)</span></label><textarea id="descricao" name="descricao" maxlength="800" placeholder="Escreva somente o necessário para o primeiro contato."></textarea><small>Evite informar senhas, dados bancários, documentos ou informações médicas detalhadas.</small></div>
            <div class="field"><label for="horario">Melhor horário para retorno *</label><select id="horario" name="horario" required><option value="">Selecione</option><option>Manhã</option><option>Tarde</option><option>Fim da tarde</option><option>Qualquer horário comercial</option></select></div>
            <label class="checkbox"><input type="checkbox" name="consentimento" required /><span>Autorizo o contato da RPREV pelos dados informados e declaro estar ciente do uso dessas informações para o atendimento inicial.</span></label>
            <button class="button button-gold" type="submit">Enviar solicitação <span aria-hidden="true">→</span></button><p id="form-message" class="form-message" role="status"></p>
          </form>
        </div>
      </section>

      <section id="duvidas" class="section section-light"><div class="container faq-layout"><div class="section-heading"><div class="eyebrow">Dúvidas frequentes</div><h2 class="display">Informação simples antes do primeiro contato.</h2></div><div class="faq-list"><details><summary>Preciso enviar documentos pelo site?</summary><p>Não. Neste primeiro contato, informe apenas os dados básicos. A equipe orientará sobre documentos quando for necessário.</p></details><details><summary>Um familiar pode solicitar atendimento?</summary><p>Sim. O familiar pode preencher o formulário e informar seu nome no campo de responsável.</p></details><details><summary>O envio do formulário garante um benefício?</summary><p>Não. Cada situação depende de análise individual e do atendimento adequado ao caso.</p></details></div></div></section>
    </main>
    <a class="floating-whatsapp" href="${whatsappLink('Olá! Gostaria de falar com a RPREV.') }" target="_blank" rel="noopener" aria-label="Falar com a RPREV pelo WhatsApp">◔ <span>WhatsApp</span></a>
    <footer class="footer"><div class="container"><div><strong>RPREV Assessoria Previdenciária</strong><p>Planejamento, segurança e tranquilidade.</p></div><div class="footer-links"><a class="footer-social" href="${RPREV_INSTAGRAM}" target="_blank" rel="noopener">◎ Instagram @rprev_</a><a class="footer-social" href="${whatsappLink('Olá! Gostaria de falar com a RPREV.') }" target="_blank" rel="noopener">◔ WhatsApp (11) 95333-8793</a><a class="footer-admin" href="login.html">▣ Área administrativa</a></div></div></footer>
  `;
}

function initForm() {
  const form = document.querySelector('#intake-form');
  const message = document.querySelector('#form-message');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const values = new FormData(form);
    const lead = RprevStore.addLead({ nome: values.get('nome').trim(), telefone: values.get('telefone').trim(), cidade: values.get('cidade').trim(), responsavel: values.get('responsavel').trim(), assunto: values.get('assunto'), descricao: values.get('descricao').trim(), horario: values.get('horario') });
    form.reset();
    message.textContent = `Solicitação recebida. Seu protocolo é ${lead.id}. A RPREV retornará pelo contato informado.`;
    message.classList.add('show');
  });
}

RprevStore.ensure();
renderPage();
initForm();

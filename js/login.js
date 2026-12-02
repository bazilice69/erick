const SESSION_KEY = 'erick-admin-session';
const DEMO_CREDENTIALS = {
  email: 'admin@erickadvocacia.com.br',
  password: 'teste123',
  name: 'Dr. Erick'
};

function hasSession() {
  try {
    return Boolean(JSON.parse(localStorage.getItem(SESSION_KEY))?.email);
  } catch {
    return false;
  }
}

function renderLogin() {
  document.querySelector('#login-app').innerHTML = `
    <section class="login-shell">
      <a class="brand login-brand" href="index.html" aria-label="Voltar para o site público">
        <img src="assets/logo-mark.svg" alt="Monograma ER" />
        <span>Erick Advocacia<small>Painel de atendimento</small></span>
      </a>
      <div class="login-card">
        <div class="eyebrow">Área restrita</div>
        <h1 class="display">Acesse o painel.</h1>
        <p>Entre para acompanhar solicitações, organizar retornos e iniciar o atendimento de possíveis clientes.</p>
        <form id="login-form" novalidate>
          <div class="field"><label for="email">E-mail</label><input id="email" name="email" type="email" autocomplete="email" required /></div>
          <div class="field"><label for="password">Senha</label><input id="password" name="password" type="password" autocomplete="current-password" required /></div>
          <button class="button button-gold login-submit" type="submit">Entrar no painel <span aria-hidden="true">→</span></button>
          <p id="login-error" class="login-error" role="alert"></p>
        </form>
        <div class="demo-credentials">
          <strong>Acesso de demonstração</strong>
          <span>E-mail: <code>admin@erickadvocacia.com.br</code></span>
          <span>Senha: <code>teste123</code></span>
          <button id="fill-demo" type="button">Preencher dados de teste</button>
        </div>
      </div>
      <p class="login-disclaimer">Este login existe somente para demonstrar o fluxo visual. Ele não protege informações reais e será substituído por autenticação segura na versão de produção.</p>
    </section>
  `;

  const form = document.querySelector('#login-form');
  const error = document.querySelector('#login-error');
  const email = form.elements.email;
  const password = form.elements.password;

  document.querySelector('#fill-demo').addEventListener('click', () => {
    email.value = DEMO_CREDENTIALS.email;
    password.value = DEMO_CREDENTIALS.password;
    password.focus();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (email.value.trim().toLowerCase() !== DEMO_CREDENTIALS.email || password.value !== DEMO_CREDENTIALS.password) {
      error.textContent = 'E-mail ou senha de demonstração incorretos.';
      return;
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify({
      email: DEMO_CREDENTIALS.email,
      name: DEMO_CREDENTIALS.name,
      role: 'Administrador',
      loggedAt: new Date().toISOString()
    }));
    window.location.replace('painel.html');
  });
}

if (hasSession()) {
  window.location.replace('painel.html');
} else {
  renderLogin();
}

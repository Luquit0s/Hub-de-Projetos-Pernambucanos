(function () {
  const { useState, useEffect, createElement: e } = React;

  function Login({ onIrParaCadastro, onIrParaPerfil }) {
    const [username, setUsername] = useState('');
    const [senha, setSenha] = useState('');
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [lembrarUsuario, setLembrarUsuario] = useState(false);
    const [aviso, setAviso] = useState('');
    const [enviando, setEnviando] = useState(false);

    useEffect(() => {
      const usuarioSalvo = localStorage.getItem('usuarioLembrado');
      if (usuarioSalvo) {
        setUsername(usuarioSalvo);
        setLembrarUsuario(true);
      }
    }, []);

    const handleSubmit = async (event) => {
      event.preventDefault();
      setEnviando(true);
      setAviso('');
      if (lembrarUsuario && username) {
        localStorage.setItem('usuarioLembrado', username);
      } else {
        localStorage.removeItem('usuarioLembrado');
      }
      try {
        const tokens = await window.apiRequest('/api/token/', {
          method: 'POST',
          auth: false,
          body: JSON.stringify({ username, password: senha }),
        });
        localStorage.setItem('access', tokens.access);
        localStorage.setItem('refresh', tokens.refresh);
        window.location.href = '/in_projetos.html';
      } catch (error) {
        setAviso(error.status
          ? error.message
          : 'Não foi possível conectar à API. Verifique se o backend está rodando.');
      } finally {
        setEnviando(false);
      }
    };

    return e(
      'div',
      { className: 'login-wrapper' },
      e(
        'div',
        { className: 'login-card' },
        e(
          'section',
          { className: 'login-left' },
          e(
            'div',
            null,
            e('span', { className: 'brand-kicker' }, 'SEU ESPAÇO CRIATIVO'),
            e(
              'h1',
              { className: 'hero-heading' },
              'Boas ideias',
              e('br'),
              'merecem',
              e('br'),
              'continuar.'
            ),
            e(
              'p',
              { className: 'hero-subtext' },
              'Volte ao seu portfólio e dê o próximo passo na sua história criativa.'
            ),
            e(
              'div',
              { className: 'geometric-art', 'aria-hidden': 'true' },
              e('div', { className: 'shape-ring' }),
              e('div', { className: 'shape-square' }),
              e('div', { className: 'shape-circle' })
            )
          ),
          e(
            'p',
            { className: 'left-footer' },
            'Um lugar para criar. Um espaço para ser você.'
          )
        ),

        e(
          'section',
          { className: 'login-right' },
          e(
            'div',
            null,
            e(
              'button',
              {
                type: 'button',
                className: 'top-badge-btn',
                title: 'Ir para o perfil',
                onClick: () => {
                  if (typeof onIrParaPerfil === 'function') {
                    onIrParaPerfil();
                  } else {
                    window.location.href = 'perfil.html';
                  }
                },
              },
              '↗'
            ),
            e('span', { className: 'welcome-kicker' }, 'BEM-VINDO DE VOLTA'),
            e('h2', { className: 'login-title' }, 'Entre no seu espaço.'),
            e('p', { className: 'login-subtitle' }, 'Use seu nome de usuário e senha.'),

            e(
              'form',
              { className: 'login-form', onSubmit: handleSubmit },
              e(
                'div',
                { className: 'input-group' },
                e('label', { htmlFor: 'username' }, 'Nome de usuário'),
                e('input', {
                  id: 'username',
                  type: 'text',
                  className: 'input-control',
                  autoComplete: 'username',
                  placeholder: 'Seu nome de usuário',
                  value: username,
                  onChange: (ev) => setUsername(ev.target.value),
                  required: true,
                })
              ),

              e(
                'div',
                { className: 'input-group' },
                e('label', { htmlFor: 'senha' }, 'Senha'),
                e(
                  'div',
                  { className: 'password-wrapper' },
                  e('input', {
                    id: 'senha',
                    type: mostrarSenha ? 'text' : 'password',
                    className: 'input-control',
                    autoComplete: 'current-password',
                    placeholder: 'Digite sua senha',
                    value: senha,
                    onChange: (ev) => setSenha(ev.target.value),
                    required: true,
                  }),
                  e(
                    'button',
                    {
                      type: 'button',
                      className: 'toggle-password-btn',
                      onClick: () => setMostrarSenha(!mostrarSenha),
                      'aria-label': 'Mostrar ou ocultar senha',
                    },
                    e(
                      'svg',
                      {
                        width: '18',
                        height: '18',
                        viewBox: '0 0 24 24',
                        fill: 'none',
                        stroke: 'currentColor',
                        strokeWidth: '1.8',
                        strokeLinecap: 'round',
                        strokeLinejoin: 'round',
                      },
                      e('path', {
                        d: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z',
                      }),
                      e('circle', { cx: '12', cy: '12', r: '3' })
                    )
                  )
                )
              ),

              e(
                'div',
                { className: 'options-row' },
                e(
                  'label',
                  { className: 'remember-label' },
                  e('input', {
                    type: 'checkbox',
                    checked: lembrarUsuario,
                    onChange: (ev) => setLembrarUsuario(ev.target.checked),
                  }),
                  'Lembrar meu usuário'
                ),
                e(
                  'button',
                  {
                    type: 'button',
                    className: 'link-btn',
                    onClick: () =>
                      setAviso('Recuperação de senha ainda não está disponível.'),
                  },
                  'Esqueci minha senha'
                )
              ),

              aviso ? e('p', { className: 'feedback-msg' }, aviso) : null,

              e(
                'button',
                { type: 'submit', className: 'btn-entrar', disabled: enviando },
                e('span', null, enviando ? 'Entrando…' : 'Entrar'),
                e('span', { 'aria-hidden': 'true' }, '→')
              )
            ),

            e(
              'p',
              { className: 'signup-row' },
              'Ainda não tem uma conta? ',
              e(
                'button',
                {
                  type: 'button',
                  className: 'link-btn',
                  onClick: () => {
                    if (typeof onIrParaCadastro === 'function') {
                      onIrParaCadastro();
                    }
                  },
                },
                'Cadastre-se'
              )
            )
          ),

          e(
            'p',
            { className: 'right-footer' },
            'Sua conta e seus dados são autenticados pela API do Hub.'
          )
        )
      )
    );
  }

  window.Login = Login;
})();
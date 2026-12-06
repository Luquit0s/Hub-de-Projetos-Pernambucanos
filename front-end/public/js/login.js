(function () {
  const { useState, useEffect, createElement: e } = React;
  const API = 'http://localhost:8000';

  function Login({ onIrParaCadastro, onIrParaPerfil }) {
    const [usuario, setUsuario] = useState('');
    const [senha, setSenha] = useState('');
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [lembrar, setLembrar] = useState(false);
    const [aviso, setAviso] = useState('');
    const [enviando, setEnviando] = useState(false);

    useEffect(() => {
      const salvo = localStorage.getItem('usuarioLembrado');
      if (salvo) {
        setUsuario(salvo);
        setLembrar(true);
      }
    }, []);

    const irParaPerfil = () => {
      if (typeof onIrParaPerfil === 'function') {
        onIrParaPerfil();
      } else {
        window.location.href = 'meuperfil.html';
      }
    };

    const handleSubmit = async (event) => {
      event.preventDefault();
      setAviso('');
      if (lembrar && usuario) {
        localStorage.setItem('usuarioLembrado', usuario);
      } else {
        localStorage.removeItem('usuarioLembrado');
      }
      setEnviando(true);
      try {
        const res = await fetch(API + '/api/token/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: usuario.replace(/^@/, '').trim(), password: senha }),
        });
        if (!res.ok) {
          setAviso(
            res.status === 401
              ? 'Usuário/e-mail ou senha incorretos.'
              : 'Erro no servidor (código ' + res.status + '). Confira se o Django foi reiniciado.'
          );
          return;
        }
        const dados = await res.json();
        localStorage.setItem('access', dados.access);
        localStorage.setItem('refresh', dados.refresh);
        irParaPerfil();
      } catch (err) {
        setAviso('Não foi possível conectar ao servidor. Confira se o Django está rodando.');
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
            e('h1', { className: 'hero-heading' }, 'Boas ideias', e('br'), 'merecem', e('br'), 'continuar.'),
            e('p', { className: 'hero-subtext' }, 'Volte ao seu portfólio e dê o próximo passo na sua história criativa.'),
            e(
              'div',
              { className: 'geometric-art', 'aria-hidden': 'true' },
              e('div', { className: 'shape-ring' }),
              e('div', { className: 'shape-square' }),
              e('div', { className: 'shape-circle' })
            )
          ),
          e('p', { className: 'left-footer' }, 'Um lugar para criar. Um espaço para ser você.')
        ),

        e(
          'section',
          { className: 'login-right' },
          e(
            'div',
            null,
            e('span', { className: 'welcome-kicker' }, 'BEM-VINDO DE VOLTA'),
            e('h2', { className: 'login-title' }, 'Entre no seu espaço.'),
            e('p', { className: 'login-subtitle' }, 'Suas ideias esperam por você.'),

            e(
              'form',
              { className: 'login-form', onSubmit: handleSubmit },
              e(
                'div',
                { className: 'input-group' },
                e('label', { htmlFor: 'usuario' }, 'Usuário ou e-mail'),
                e('input', {
                  id: 'usuario',
                  type: 'text',
                  className: 'input-control',
                  placeholder: 'seu usuário ou e-mail',
                  autoComplete: 'username',
                  value: usuario,
                  onChange: (ev) => setUsuario(ev.target.value),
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
                    placeholder: 'Digite sua senha',
                    autoComplete: 'current-password',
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
                      e('path', { d: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z' }),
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
                    checked: lembrar,
                    onChange: (ev) => setLembrar(ev.target.checked),
                  }),
                  'Lembrar meu usuário'
                ),
                e(
                  'button',
                  {
                    type: 'button',
                    className: 'link-btn',
                    onClick: () => setAviso('Recuperação de senha ainda não está disponível.'),
                  },
                  'Esqueci minha senha'
                )
              ),

              aviso ? e('p', { className: 'feedback-msg', role: 'alert' }, aviso) : null,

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
          )
        )
      )
    );
  }

  window.Login = Login;
})();

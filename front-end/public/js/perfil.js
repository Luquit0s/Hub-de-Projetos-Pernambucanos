(function () {
  const { useState, useEffect, createElement: e } = React;

  const iniciais = (nome) =>
    nome.split(/\s+/).filter(Boolean).slice(0, 2).map((parte) => parte[0]).join('').toUpperCase() || '?';

  function usuarioParaPerfil(user) {
    const perfil = user.perfil || {};
    const nomeCompleto = [user.first_name, user.last_name].filter(Boolean).join(' ');
    const username = user.username || '';
    return {
      nomeCompleto,
      nomeUsuario: username.startsWith('@') ? username : `@${username}`,
      nomeUsuarioCampo: username,
      profissaoTitulo: perfil.area_atuacao || 'Área de atuação não informada',
      profissaoCampo: perfil.area_atuacao || '',
      localizacao: perfil.localizacao || '',
      email: user.email || '',
      telefone: perfil.telefone || '',
      site: perfil.site || '',
      sobreHero: perfil.sobre || '',
      sobreCampo: perfil.sobre || '',
      compartilharContato: Boolean(perfil.compartilhar_contato),
    };
  }

  function Perfil() {
    const [abaAtiva, setAbaAtiva] = useState('perfil');
    const [editando, setEditando] = useState(false);
    const [mostrarUsuarioSidebar, setMostrarUsuarioSidebar] = useState(false);
    const [usuario, setUsuario] = useState(usuarioParaPerfil({}));
    const [projetos, setProjetos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [feedback, setFeedback] = useState('');

    useEffect(() => {
      const aoRolar = () => {
        setMostrarUsuarioSidebar(window.scrollY > 220);
      };
      window.addEventListener('scroll', aoRolar);
      return () => window.removeEventListener('scroll', aoRolar);
    }, []);

    useEffect(() => {
      let ativo = true;
      Promise.all([
        window.apiRequest('/api/auth/me/'),
        window.apiRequest('/api/projetos/'),
      ])
        .then(([user, projetosDoUsuario]) => {
          if (!ativo) return;
          setUsuario(usuarioParaPerfil(user));
          setProjetos(Array.isArray(projetosDoUsuario)
            ? projetosDoUsuario
            : projetosDoUsuario.results || []);
        })
        .catch((error) => {
          if (!ativo) return;
          if (error.status === 401) {
            window.location.href = '/login.html';
            return;
          }
          setFeedback(error.message || 'Não foi possível carregar o perfil.');
        })
        .finally(() => {
          if (ativo) setCarregando(false);
        });
      return () => {
        ativo = false;
      };
    }, []);

    const handleChange = (campo) => (ev) => {
      const valor = ev.target.value;
      setUsuario((prev) => {
        const atualizado = { ...prev, [campo]: valor };
        if (campo === 'profissaoCampo') {
          atualizado.profissaoTitulo = valor;
        }
        return atualizado;
      });
    };

    const alternarEdicao = async () => {
      if (!editando) {
        setFeedback('');
        setEditando(true);
        return;
      }

      setSalvando(true);
      setFeedback('');
      const [firstName, ...lastNameParts] = usuario.nomeCompleto.trim().split(/\s+/);
      try {
        const user = await window.apiRequest('/api/auth/me/', {
          method: 'PATCH',
          body: JSON.stringify({
            username: usuario.nomeUsuarioCampo,
            email: usuario.email,
            first_name: firstName || '',
            last_name: lastNameParts.join(' '),
            perfil: {
              area_atuacao: usuario.profissaoCampo,
              localizacao: usuario.localizacao,
              telefone: usuario.telefone,
              site: usuario.site,
              sobre: usuario.sobreCampo,
              compartilhar_contato: usuario.compartilharContato,
            },
          }),
        });
        setUsuario(usuarioParaPerfil(user));
        setEditando(false);
        setFeedback('Perfil salvo.');
      } catch (error) {
        if (error.status === 401) {
          window.location.href = '/login.html';
          return;
        }
        setFeedback(error.message || 'Não foi possível salvar o perfil.');
      } finally {
        setSalvando(false);
      }
    };

    return e(
      'div',
      { className: 'perfil-layout' },

      // BARRA LATERAL
      e(
        'aside',
        { className: 'sidebar' },
        e(
          'div',
          null,
          e(
            'div',
            {
              className: `sidebar-user ${mostrarUsuarioSidebar ? 'visible' : ''}`,
            },
            e(
              'div',
              { className: 'sidebar-avatar', role: 'img', 'aria-label': usuario.nomeCompleto },
              iniciais(usuario.nomeCompleto)
            ),
            e('span', { className: 'sidebar-name' }, usuario.nomeCompleto)
          ),

          e(
            'nav',
            { className: 'sidebar-nav' },
            e(
              'button',
              {
                type: 'button',
                className: `nav-item ${abaAtiva === 'projetos' ? 'active' : ''}`,
                onClick: () => {
                  setAbaAtiva('projetos');
                  document
                    .getElementById('secao-projetos')
                    ?.scrollIntoView({ behavior: 'smooth' });
                },
              },
              e('span', { className: 'dot' }),
              'Projetos'
            ),
            e(
              'button',
              {
                type: 'button',
                className: `nav-item ${abaAtiva === 'perfil' ? 'active' : ''}`,
                onClick: () => {
                  setAbaAtiva('perfil');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                },
              },
              e('span', { className: 'dot' }),
              'Perfil'
            ),
            e(
              'button',
              {
                type: 'button',
                className: `nav-item ${abaAtiva === 'contatos' ? 'active' : ''}`,
                onClick: () => {
                  window.location.href = '/contatos.html';
                },
              },
              e('span', { className: 'dot' }),
              'Contatos'
            )
          )
        ),

        e(
          'div',
          { className: 'sidebar-footer' },
          e(
            'button',
            {
              type: 'button',
              className: 'btn-settings',
              title: 'Voltar para o início',
              onClick: () => {
                window.location.href = '/in_projetos.html';
              },
            },
            e(
              'svg',
              {
                width: '24',
                height: '24',
                viewBox: '0 0 24 24',
                fill: 'none',
                stroke: 'currentColor',
                strokeWidth: '1.7',
                strokeLinecap: 'round',
                strokeLinejoin: 'round',
              },
              e('circle', { cx: '12', cy: '12', r: '3' }),
              e('path', {
                d: 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z',
              })
            )
          )
        )
      ),

      // CONTEÚDO PRINCIPAL
      e(
        'main',
        { className: 'perfil-main' },

        // CABEÇALHO
        e(
          'header',
          { className: 'perfil-header' },
          e('h1', { className: 'perfil-page-title' }, 'Seu Perfil'),
          e(
            'button',
            {
              type: 'button',
              className: `btn-editar ${editando ? 'salvando' : ''}`,
              onClick: alternarEdicao,
              disabled: salvando || carregando,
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
                d: 'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7',
              }),
              e('path', {
                d: 'M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z',
              })
            ),
            salvando ? 'Salvando…' : editando ? 'Salvar' : 'Editar'
          )
        ),
        feedback
          ? e('p', { className: 'profile-feedback', role: 'status' }, feedback)
          : null,

        // BANNER DO PERFIL
        e(
          'section',
          { className: 'hero-card' },
          e(
            'div',
            { className: 'hero-left' },
            e(
              'div',
              { className: 'hero-avatar', role: 'img', 'aria-label': usuario.nomeCompleto },
              iniciais(usuario.nomeCompleto)
            ),
            e('h2', { className: 'hero-name' }, usuario.nomeCompleto),
            e('span', { className: 'hero-handle' }, usuario.nomeUsuario)
          ),
          e(
            'div',
            { className: 'hero-right' },
            e(
              'div',
              null,
              e('h3', { className: 'hero-role' }, usuario.profissaoTitulo),
              e('p', { className: 'hero-bio' }, usuario.sobreHero || 'Adicione uma apresentação ao seu perfil.')
            ),
            e(
              'div',
              { className: 'hero-meta' },
              e('span', null, usuario.email),
              usuario.localizacao ? e('span', null, usuario.localizacao) : null
            )
          )
        ),

        // DADOS PESSOAIS
        e(
          'section',
          { className: 'section-card' },
          e(
            'div',
            { className: 'section-header' },
            e('h2', { className: 'mono-title' }, 'Dados Pessoais:'),
            e('span', { className: 'visibility-note' }, 'Visível apenas para você')
          ),
          e(
            'div',
            { className: 'dados-grid' },
            e(
              'div',
              { className: 'field-box' },
              e('label', null, 'NOME COMPLETO'),
              e('input', {
                type: 'text',
                value: usuario.nomeCompleto,
                onChange: handleChange('nomeCompleto'),
                readOnly: !editando,
              })
            ),
            e(
              'div',
              { className: 'field-box' },
              e('label', null, 'NOME DE USUÁRIO'),
              e('input', {
                type: 'text',
                value: usuario.nomeUsuarioCampo,
                onChange: handleChange('nomeUsuarioCampo'),
                readOnly: !editando,
              })
            ),
            e(
              'div',
              { className: 'field-box' },
              e('label', null, 'PROFISSÃO'),
              e('input', {
                type: 'text',
                value: usuario.profissaoCampo,
                onChange: handleChange('profissaoCampo'),
                readOnly: !editando,
              })
            ),
            e(
              'div',
              { className: 'field-box' },
              e('label', null, 'LOCALIZAÇÃO'),
              e('input', {
                type: 'text',
                value: usuario.localizacao,
                onChange: handleChange('localizacao'),
                readOnly: !editando,
              })
            ),
            e(
              'div',
              { className: 'field-box' },
              e('label', null, 'E-MAIL'),
              e('input', {
                type: 'email',
                value: usuario.email,
                onChange: handleChange('email'),
                readOnly: !editando,
              })
            ),
            e(
              'div',
              { className: 'field-box' },
              e('label', null, 'TELEFONE'),
              e('input', {
                type: 'text',
                value: usuario.telefone,
                onChange: handleChange('telefone'),
                readOnly: !editando,
              })
            ),
            e(
              'div',
              { className: 'field-box' },
              e('label', null, 'SITE'),
              e('input', {
                type: 'text',
                value: usuario.site,
                onChange: handleChange('site'),
                readOnly: !editando,
              })
            ),
            e(
              'div',
              { className: 'field-box full-width' },
              e('label', null, 'SOBRE'),
              e('textarea', {
                value: usuario.sobreCampo,
                onChange: handleChange('sobreCampo'),
                readOnly: !editando,
              })
            ),
            e(
              'label',
              { className: 'contact-sharing-option full-width' },
              e('input', {
                type: 'checkbox',
                checked: usuario.compartilharContato,
                disabled: !editando,
                onChange: (ev) => setUsuario((prev) => ({
                  ...prev,
                  compartilharContato: ev.target.checked,
                })),
              }),
              e(
                'span',
                null,
                'Compartilhar meus dados de contato com pessoas autenticadas',
                e(
                  'small',
                  null,
                  'Ao ativar, seu nome, usuário, e-mail, área, localização, telefone e site aparecem no diretório de contatos.'
                )
              )
            )
          )
        ),

        // MEUS PROJETOS
        e(
          'section',
          { id: 'secao-projetos', className: 'section-card' },
          e(
            'div',
            { className: 'section-header' },
            e('h2', { className: 'mono-title' }, 'Meus Projetos:'),
            e(
              'span',
              { className: 'badge-count' },
              `${projetos.length} ${projetos.length === 1 ? 'Projeto Publicado' : 'Projetos Publicados'}`
            )
          ),
          e(
            'div',
            { className: 'projetos-grid' },
            carregando
              ? e('p', null, 'Carregando projetos…')
              : projetos.length
                ? projetos.map((proj) =>
              e(
                'article',
                { key: proj.id, className: 'projeto-card' },
                e('div', { className: 'projeto-cover', 'aria-hidden': 'true' }, proj.titulo[0]?.toUpperCase() || '?'),
                e(
                  'div',
                  { className: 'projeto-title-box' },
                  e(
                    'h3',
                    null,
                    e('a', { href: `/projeto.html?id=${encodeURIComponent(proj.id)}` }, proj.titulo)
                  )
                ),
                e(
                  'div',
                  { className: 'projeto-desc-box' },
                  e('p', null, proj.descricao)
                )
              )
                )
                : e('p', null, 'Você ainda não publicou nenhum projeto.')
          )
        )
      )
    );
  }

  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(e(Perfil));
})();